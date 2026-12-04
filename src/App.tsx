import React, { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OwnerLoginView } from './components/auth/OwnerLoginView';
import { AppShell } from './components/layout/AppShell';
import { CorporateWebsiteApp } from './corporate/components/CorporateWebsiteApp';
import { DalapanAuthProvider, useDalapanAuth } from './context/DalapanAuthContext';
import { BusinessProfileView } from './pages/BusinessProfileView';
import { CommandCenterView } from './pages/CommandCenterView';
import { PlannedModuleView } from './pages/PlannedModuleView';
import { SystemSettingsView } from './pages/SystemSettingsView';
import { subscribeCompanyProfile } from './services/firestoreService';
import { CompanyProfileRecord, NavModuleId } from './types/dalapan';

const DalapanWorkspace: React.FC = () => {
  const { authStatus, firebaseUser } = useDalapanAuth();
  const [activeModule, setActiveModule] = useState<NavModuleId>('command-center');
  const [companyProfile, setCompanyProfile] = useState<CompanyProfileRecord | null>(null);
  const [companyLoading, setCompanyLoading] = useState(true);

  useEffect(() => {
    if (authStatus !== 'authorized' || !firebaseUser) {
      setCompanyProfile(null);
      setCompanyLoading(false);
      return;
    }

    setCompanyLoading(true);
    const unsub = subscribeCompanyProfile(
      firebaseUser.uid,
      (profile) => {
        setCompanyProfile(profile);
        setCompanyLoading(false);
      },
      () => {
        setCompanyLoading(false);
      }
    );

    return () => unsub();
  }, [authStatus, firebaseUser]);

  if (authStatus !== 'authorized') {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        <OwnerLoginView />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <AppShell
        activeModule={activeModule}
        onSelectModule={setActiveModule}
        companyProfile={companyProfile}
      >
        {activeModule === 'command-center' ? (
          <CommandCenterView companyProfile={companyProfile} onNavigate={setActiveModule} />
        ) : activeModule === 'business-profile' ? (
          <BusinessProfileView companyProfile={companyProfile} loading={companyLoading} />
        ) : activeModule === 'system-settings' ? (
          <SystemSettingsView companyProfile={companyProfile} />
        ) : (
          <PlannedModuleView
            moduleId={activeModule}
            onBackToCommandCenter={() => setActiveModule('command-center')}
          />
        )}
      </AppShell>
    </div>
  );
};

export default function App() {
  // Logical separation: public corporate website at root and public paths;
  // private DALAPAN OS preserved cleanly on `/os`.
  const isPrivateOsRoute =
    typeof window !== 'undefined' && window.location.pathname.startsWith('/os');

  if (isPrivateOsRoute) {
    return (
      <ErrorBoundary>
        <DalapanAuthProvider>
          <DalapanWorkspace />
        </DalapanAuthProvider>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <CorporateWebsiteApp />
    </ErrorBoundary>
  );
}
