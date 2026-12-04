import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  browserLocalPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth, googleProvider, testFirestoreConnection } from '../lib/firebase';
import { verifyOwnerWithServer } from '../services/apiService';
import {
  ensureMasterCompanyRecord,
  initializeOrSyncOwnerProfile,
  recordAuditLog,
} from '../services/firestoreService';
import { UserProfileRecord } from '../types/dalapan';

export type AuthStatus = 'initializing' | 'unauthenticated' | 'unauthorized' | 'authorized';

interface DalapanAuthContextValue {
  firebaseUser: User | null;
  ownerProfile: UserProfileRecord | null;
  authStatus: AuthStatus;
  authError: string | null;
  firestoreStatus: {
    reachable: boolean;
    offline: boolean;
    message: string;
  };
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const DalapanAuthContext = createContext<DalapanAuthContextValue | null>(null);

export const DalapanAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [ownerProfile, setOwnerProfile] = useState<UserProfileRecord | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatus>('initializing');
  const [authError, setAuthError] = useState<string | null>(null);
  const [firestoreStatus, setFirestoreStatus] = useState({
    reachable: true,
    offline: false,
    message: 'Memeriksa konektivitas Cloud Firestore...',
  });

  const verifyAndLoadOwner = async (user: User) => {
    setAuthError(null);
    try {
      // 1. Mandatory server-side ID Token & Owner allowlist check
      await verifyOwnerWithServer(user);

      // 2. Initialize or sync Firestore /users/{uid} and record audit trail
      const profile = await initializeOrSyncOwnerProfile(user);
      if (profile.status !== 'ACTIVE') {
        throw new Error('Akun Owner sedang dinonaktifkan (SUSPENDED).');
      }

      // 3. Ensure master /company/cv_dalapan_persada record exists (non-fabricated fields)
      await ensureMasterCompanyRecord(user.uid);

      // 4. Refresh connection diagnostic once authenticated
      const conn = await testFirestoreConnection();
      setFirestoreStatus(conn);

      setOwnerProfile(profile);
      setAuthStatus('authorized');
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Akses ditolak: Akun tidak memiliki otorisasi Owner DALAPAN OS.';
      setAuthError(msg);
      setOwnerProfile(null);
      setAuthStatus('unauthorized');
    }
  };

  useEffect(() => {
    let active = true;
    void testFirestoreConnection().then((res) => {
      if (active) setFirestoreStatus(res);
    });

    void setPersistence(auth, browserLocalPersistence).catch(() => {
      // Fallback to default persistence if storage restricted
    });

    const unsub = onAuthStateChanged(auth, (user) => {
      if (!active) return;
      setFirebaseUser(user);
      if (!user) {
        setOwnerProfile(null);
        setAuthStatus('unauthenticated');
        return;
      }
      setAuthStatus('initializing');
      void verifyAndLoadOwner(user);
    });

    return () => {
      active = false;
      unsub();
    };
  }, []);

  const loginWithGoogle = async () => {
    setAuthError(null);
    setAuthStatus('initializing');
    try {
      await setPersistence(auth, browserLocalPersistence);
      const result = await signInWithPopup(auth, googleProvider);
      if (!result.user) {
        setAuthStatus('unauthenticated');
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Proses masuk dengan Google dibatalkan atau gagal.';
      setAuthError(msg);
      setAuthStatus(firebaseUser ? 'unauthorized' : 'unauthenticated');
    }
  };

  const logout = async () => {
    const current = auth.currentUser;
    if (current && authStatus === 'authorized') {
      try {
        await recordAuditLog({
          actorUid: current.uid,
          actorEmail: current.email || '',
          action: 'LOGOUT',
          resourceType: 'auth',
          resourceId: current.uid,
          metadataSummary: `Owner keluar dari sesi DALAPAN OS (${current.email}).`,
        });
      } catch {
        // Proceed with signOut even if audit write fails
      }
    }
    await signOut(auth);
    setOwnerProfile(null);
    setAuthError(null);
    setAuthStatus('unauthenticated');
  };

  const refreshSession = async () => {
    if (auth.currentUser) {
      setAuthStatus('initializing');
      await verifyAndLoadOwner(auth.currentUser);
    }
  };

  return (
    <DalapanAuthContext.Provider
      value={{
        firebaseUser,
        ownerProfile,
        authStatus,
        authError,
        firestoreStatus,
        loginWithGoogle,
        logout,
        refreshSession,
      }}
    >
      {children}
    </DalapanAuthContext.Provider>
  );
};

export function useDalapanAuth(): DalapanAuthContextValue {
  const ctx = useContext(DalapanAuthContext);
  if (!ctx) {
    throw new Error('useDalapanAuth harus digunakan di dalam DalapanAuthProvider.');
  }
  return ctx;
}
