import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  History,
  Save,
  Search,
  Settings,
  Shield,
  Users,
} from 'lucide-react';
import { useDalapanAuth } from '../context/DalapanAuthContext';
import { FIRESTORE_COLLECTIONS_REGISTRY } from '../data/modulesRegistry';
import { FIREBASE_META } from '../lib/firebase';
import { formatDateTimeJakarta } from '../lib/formatters';
import { validateSystemConfigWithServer } from '../services/apiService';
import {
  saveSystemSettingsToFirestore,
  subscribeAuditLogs,
  subscribeAuthorizedUsers,
  updateOwnerAuthorizationStatus,
} from '../services/firestoreService';
import { AuditLogRecord, CompanyProfileRecord, UserProfileRecord } from '../types/dalapan';

interface SystemSettingsViewProps {
  companyProfile: CompanyProfileRecord | null;
}

type SettingsTab = 'config' | 'users' | 'database' | 'audit';

export const SystemSettingsView: React.FC<SystemSettingsViewProps> = ({ companyProfile }) => {
  const { firebaseUser, ownerProfile, firestoreStatus } = useDalapanAuth();
  const [activeTab, setActiveTab] = useState<SettingsTab>('config');

  const [displayName, setDisplayName] = useState(ownerProfile?.displayName || '');
  const [savingConfig, setSavingConfig] = useState(false);
  const [configError, setConfigError] = useState<string | null>(null);
  const [configSuccess, setConfigSuccess] = useState<string | null>(null);

  const [usersList, setUsersList] = useState<UserProfileRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [loadingSub, setLoadingSub] = useState(true);
  const [subError, setSubError] = useState<string | null>(null);

  const [collectionSearch, setCollectionSearch] = useState('');
  const [auditSearch, setAuditSearch] = useState('');

  useEffect(() => {
    if (ownerProfile) {
      setDisplayName(ownerProfile.displayName);
    }
  }, [ownerProfile]);

  useEffect(() => {
    if (!firebaseUser) return;
    setLoadingSub(true);
    setSubError(null);

    const unsubUsers = subscribeAuthorizedUsers(
      firebaseUser.uid,
      (items) => {
        setUsersList(items);
        setLoadingSub(false);
      },
      (err) => {
        setSubError(err.message);
        setLoadingSub(false);
      }
    );

    const unsubLogs = subscribeAuditLogs(
      firebaseUser.uid,
      (logs) => {
        setAuditLogs(logs);
      },
      (err) => {
        setSubError(err.message);
      }
    );

    return () => {
      unsubUsers();
      unsubLogs();
    };
  }, [firebaseUser]);

  const handleSaveSystemConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser) return;
    setConfigError(null);
    setConfigSuccess(null);

    if (!displayName.trim()) {
      setConfigError('Nama tampilan Owner wajib diisi.');
      return;
    }

    setSavingConfig(true);
    try {
      const configPayload = {
        timezone: 'Asia/Jakarta' as const,
        currency: 'IDR' as const,
        dateFormat: 'DD/MM/YYYY' as const,
      };
      await validateSystemConfigWithServer(firebaseUser, configPayload);
      await saveSystemSettingsToFirestore({
        ownerUid: firebaseUser.uid,
        actorEmail: firebaseUser.email || '',
        displayName: displayName.trim(),
        ...configPayload,
      });
      setConfigSuccess('Pengaturan sistem berhasil disimpan dan dicatat ke audit log.');
    } catch (err) {
      setConfigError(
        err instanceof Error ? err.message : 'Gagal menyimpan pengaturan sistem.'
      );
    } finally {
      setSavingConfig(false);
    }
  };

  const handleToggleUserStatus = async (userRecord: UserProfileRecord) => {
    if (!firebaseUser) return;
    if (userRecord.uid === firebaseUser.uid) {
      setConfigError('Akun Owner utama yang sedang aktif tidak dapat dinonaktifkan sendiri.');
      return;
    }
    const nextStatus = userRecord.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    try {
      await updateOwnerAuthorizationStatus({
        actorUid: firebaseUser.uid,
        actorEmail: firebaseUser.email || '',
        targetUser: userRecord,
        nextDisplayName: userRecord.displayName,
        nextStatus,
      });
    } catch (err) {
      setSubError(
        err instanceof Error ? err.message : 'Gagal memperbarui otorisasi pengguna.'
      );
    }
  };

  const filteredCollections = FIRESTORE_COLLECTIONS_REGISTRY.filter((c) => {
    const q = collectionSearch.trim().toLowerCase();
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
  });

  const filteredLogs = auditLogs.filter((log) => {
    const q = auditSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      log.action.toLowerCase().includes(q) ||
      log.resourceType.toLowerCase().includes(q) ||
      log.metadataSummary.toLowerCase().includes(q) ||
      log.actorEmail.toLowerCase().includes(q)
    );
  });

  const tabs: { id: SettingsTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'config', label: 'Konfigurasi Sistem', icon: Settings },
    { id: 'users', label: 'Otorisasi Owner', icon: Users },
    { id: 'database', label: 'Fondasi Database (21 Koleksi)', icon: Database },
    { id: 'audit', label: 'Jejak Audit Keamanan', icon: History },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#1D4ED8]">
          Modul 5, 6 &amp; 7 · Keamanan, Otorisasi &amp; Audit Sistem
        </p>
        <h1 className="font-display text-2xl font-bold text-[#0F172A] mt-0.5">
          Pengaturan Sistem &amp; Fondasi Basis Data
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Konfigurasi standar operasional Indonesia, kontrol akses Owner, inspektor 21 koleksi
          Firestore, dan jejak audit tak terubah.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {subError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-900">
          <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
          <span>{subError}</span>
        </div>
      )}

      {/* Tab 1: System Config */}
      {activeTab === 'config' && (
        <form
          onSubmit={(e) => void handleSaveSystemConfig(e)}
          className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 max-w-3xl"
        >
          <h2 className="text-sm font-bold text-[#0F172A] border-b border-slate-100 pb-3">
            Standar Operasional &amp; Preferensi Owner
          </h2>

          {configError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              {configError}
            </div>
          )}
          {configSuccess && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{configSuccess}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Nama Tampilan Owner *
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Zona Waktu Sistem
              </label>
              <input
                type="text"
                disabled
                value={companyProfile?.timezone || 'Asia/Jakarta'}
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Mata Uang Pelaporan
              </label>
              <input
                type="text"
                disabled
                value={companyProfile?.currency || 'IDR'}
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Format Tanggal
              </label>
              <input
                type="text"
                disabled
                value={companyProfile?.dateFormat || 'DD/MM/YYYY'}
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Status Firebase Backend
              </label>
              <input
                type="text"
                disabled
                value={firestoreStatus.offline ? 'Offline' : 'Terhubung (Cloud Firestore)'}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingConfig}
            className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold"
          >
            <Save className="w-4 h-4" />
            <span>{savingConfig ? 'Menyimpan...' : 'Simpan Pengaturan Sistem'}</span>
          </button>
        </form>
      )}

      {/* Tab 2: Owner Authorization */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3 text-xs text-slate-600">
            <Shield className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#0F172A]">Kebijakan Otorisasi Akses Owner</p>
              <p className="mt-1 leading-relaxed">
                Registrasi publik dan akses anonim dinonaktifkan secara permanen di Firebase Auth,
                Firestore Security Rules, dan server Node.js. Hanya akun Google terverifikasi yang
                terotorisasi yang diizinkan mengakses DALAPAN OS.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[600px]">
              <thead className="bg-[#F8FAFC] text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Nama &amp; Email Owner</th>
                  <th className="px-4 py-3 font-semibold">Peran</th>
                  <th className="px-4 py-3 font-semibold">Login Terakhir</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold text-right">Kontrol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loadingSub ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                      Memuat daftar pengguna terotorisasi...
                    </td>
                  </tr>
                ) : usersList.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                      Belum ada catatan pengguna pada koleksi users.
                    </td>
                  </tr>
                ) : (
                  usersList.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <p className="font-bold text-[#0F172A]">{u.displayName}</p>
                        <p className="font-mono text-[11px] text-slate-500">{u.email}</p>
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold text-[#1D4ED8]">{u.role}</td>
                      <td className="px-4 py-3 font-mono tabular-nums text-slate-600">
                        {formatDateTimeJakarta(u.lastLoginAt)}
                      </td>
                      <td className="px-4 py-3 font-semibold">
                        <span
                          className={u.status === 'ACTIVE' ? 'text-emerald-700' : 'text-red-700'}
                        >
                          {u.status === 'ACTIVE' ? 'Aktif' : 'Ditangguhkan'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          disabled={u.uid === firebaseUser?.uid}
                          onClick={() => void handleToggleUserStatus(u)}
                          className="px-3 py-1.5 rounded border border-slate-200 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                        >
                          {u.uid === firebaseUser?.uid
                            ? 'Sesi Utama'
                            : u.status === 'ACTIVE'
                            ? 'Tangguhkan'
                            : 'Aktifkan'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: 21 Database Collections Foundation */}
      {activeTab === 'database' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs space-y-1">
              <p className="font-bold text-[#0F172A]">
                Proyek Firebase: <span className="font-mono">{FIREBASE_META.projectId}</span>
              </p>
              <p className="text-slate-500 font-mono">
                Database ID: {FIREBASE_META.firestoreDatabaseId}
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={collectionSearch}
                onChange={(e) => setCollectionSearch(e.target.value)}
                placeholder="Cari 21 koleksi Firestore..."
                className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[640px]">
              <thead className="bg-[#F8FAFC] text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Nama Koleksi</th>
                  <th className="px-4 py-3 font-semibold">Path Firestore</th>
                  <th className="px-4 py-3 font-semibold">Fungsi Skema</th>
                  <th className="px-4 py-3 font-semibold">Status Build</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCollections.map((col, idx) => (
                  <tr key={col.name} className="hover:bg-slate-50">
                    <td className="px-4 py-2.5 font-mono text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="px-4 py-2.5 font-mono font-bold text-[#0F172A]">{col.name}</td>
                    <td className="px-4 py-2.5 font-mono text-slate-500">{col.path}</td>
                    <td className="px-4 py-2.5 text-slate-600">{col.description}</td>
                    <td className="px-4 py-2.5 font-semibold whitespace-nowrap">
                      <span
                        className={col.functionalInBuild01 ? 'text-emerald-700' : 'text-slate-500'}
                      >
                        {col.buildPhase}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Immutable Audit Logs */}
      {activeTab === 'audit' && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-600">
              <p className="font-bold text-[#0F172A]">Jejak Audit Keamanan (Append-Only)</p>
              <p className="mt-0.5">
                Entri <span className="font-mono">audit_logs</span> bersifat permanen dan ditolak
                untuk diubah atau dihapus oleh aturan keamanan Firestore.
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={auditSearch}
                onChange={(e) => setAuditSearch(e.target.value)}
                placeholder="Filter aksi atau ringkasan..."
                className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="bg-[#F8FAFC] text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Waktu (WIB)</th>
                  <th className="px-4 py-3 font-semibold">Aksi</th>
                  <th className="px-4 py-3 font-semibold">Sumber Daya</th>
                  <th className="px-4 py-3 font-semibold">Aktor</th>
                  <th className="px-4 py-3 font-semibold">Ringkasan Metadata</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      Belum ada catatan audit yang cocok dengan filter pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50">
                      <td className="px-4 py-2.5 font-mono tabular-nums text-slate-600 whitespace-nowrap">
                        {formatDateTimeJakarta(log.createdAt)}
                      </td>
                      <td className="px-4 py-2.5 font-mono font-bold text-[#1D4ED8] whitespace-nowrap">
                        {log.action}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-slate-600 whitespace-nowrap">
                        {log.resourceType}/{log.resourceId}
                      </td>
                      <td className="px-4 py-2.5 text-slate-700 whitespace-nowrap">
                        {log.actorEmail}
                      </td>
                      <td className="px-4 py-2.5 text-slate-600">{log.metadataSummary}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
