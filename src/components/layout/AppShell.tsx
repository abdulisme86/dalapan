import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Calculator,
  ChevronDown,
  ClipboardCheck,
  FileText,
  FolderKanban,
  HardHat,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  ShieldCheck,
  ShoppingCart,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useDalapanAuth } from '../../context/DalapanAuthContext';
import { DALAPAN_MODULES } from '../../data/modulesRegistry';
import { formatDateTimeJakarta } from '../../lib/formatters';
import { CompanyProfileRecord, NavModuleId } from '../../types/dalapan';

const MODULE_ICONS: Record<NavModuleId, React.ComponentType<{ className?: string }>> = {
  'command-center': LayoutDashboard,
  'business-profile': Building2,
  'business-development': Briefcase,
  'project-management': FolderKanban,
  'engineering-estimation': Calculator,
  procurement: ShoppingCart,
  'inventory-logistics': Package,
  'site-operations': HardHat,
  'quality-hse': ClipboardCheck,
  'finance-cost-control': Wallet,
  'document-management': FileText,
  'business-intelligence': BarChart3,
  'system-settings': Settings,
};

interface AppShellProps {
  activeModule: NavModuleId;
  onSelectModule: (id: NavModuleId) => void;
  companyProfile: CompanyProfileRecord | null;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeModule,
  onSelectModule,
  companyProfile,
  children,
}) => {
  const { ownerProfile, firebaseUser, firestoreStatus, logout } = useDalapanAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const activeDef =
    DALAPAN_MODULES.find((m) => m.id === activeModule) ?? DALAPAN_MODULES[0];

  const isCompanyIncomplete =
    !companyProfile ||
    companyProfile.status === 'DRAFT' ||
    !companyProfile.address ||
    !companyProfile.businessEmail;

  const systemNotifications = [
    ...(isCompanyIncomplete
      ? [
          {
            id: 'notif-company-draft',
            title: 'Profil Perusahaan Belum Lengkap',
            detail:
              'Lengkapi alamat, kontak resmi, email bisnis, serta data NIB/NPWP CV Dalapan Persada.',
            actionLabel: 'Buka Profil Perusahaan',
            onAction: () => {
              onSelectModule('business-profile');
              setNotifOpen(false);
            },
          },
        ]
      : []),
    {
      id: 'notif-firestore',
      title: firestoreStatus.offline ? 'Koneksi Firestore Terputus' : 'Basis Data Firestore Aktif',
      detail: firestoreStatus.message,
      actionLabel: 'Lihat Pengaturan Sistem',
      onAction: () => {
        onSelectModule('system-settings');
        setNotifOpen(false);
      },
    },
    {
      id: 'notif-build',
      title: 'DALAPAN OS Build 01 — Fondasi Aktif',
      detail:
        'Modul Pusat Komando, Profil Perusahaan, Keamanan, Audit Log, dan Pengaturan Sistem siap digunakan.',
      actionLabel: 'Tutup',
      onAction: () => setNotifOpen(false),
    },
  ];

  const sections: Array<
    'Fondasi Aktif (Build 01)' | 'Operasional Proyek' | 'Kendali & Analitik' | 'Sistem'
  > = ['Fondasi Aktif (Build 01)', 'Operasional Proyek', 'Kendali & Analitik', 'Sistem'];

  const handleSelect = (id: NavModuleId) => {
    onSelectModule(id);
    setSidebarOpen(false);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#0F172A] text-white">
      {/* Brand Lockup */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800 shrink-0">
        <button
          type="button"
          onClick={() => handleSelect('command-center')}
          className="flex items-center gap-2.5 text-left min-w-0"
        >
          <div className="w-9 h-9 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
            <img
              src={
                companyProfile?.logoUrl || '/assets/aistudio/20260212_024838_72bae351.jpg'
              }
              alt="Logo CV Dalapan Persada"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold tracking-tight text-white truncate">
              DALAPAN OS
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              {companyProfile?.companyName || 'CV Dalapan Persada'}
            </p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Tutup menu samping"
          className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* 13 Main Modules */}
      <nav
        aria-label="Navigasi Utama DALAPAN OS"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        {sections.map((sec) => {
          const items = DALAPAN_MODULES.filter((m) => m.section === sec);
          return (
            <div key={sec} className="space-y-1">
              <p className="px-2.5 text-[11px] font-semibold text-slate-400 tracking-wide">
                {sec}
              </p>
              {items.map((mod) => {
                const Icon = MODULE_ICONS[mod.id];
                const active = activeModule === mod.id;
                const isPlanned = mod.status === 'PLANNED';
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => handleSelect(mod.id)}
                    className={`w-full min-h-[40px] flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-medium transition-colors text-left ${
                      active
                        ? 'bg-[#1D4ED8] text-white font-semibold'
                        : isPlanned
                        ? 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                        : 'text-slate-200 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{mod.label}</span>
                    </span>
                    {isPlanned && (
                      <span className="font-mono text-[10px] text-slate-400 shrink-0">
                        {mod.targetBuild}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Bottom Owner Summary */}
      <div className="p-3 border-t border-slate-800 text-[11px] text-slate-400 space-y-1 shrink-0">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-slate-200">Build 01 · v1.0</span>
          <span className="font-mono">Asia/Jakarta</span>
        </div>
        <p className="truncate text-slate-400">
          {ownerProfile?.email || firebaseUser?.email}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-[268px] shrink-0 border-r border-slate-800 sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile / Tablet Drawer Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-[280px] max-w-[85vw] h-full z-10 shadow-2xl">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Navigation Header with Breadcrumb, Notification Area & User Profile Menu */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka navigasi DALAPAN OS"
              className="lg:hidden min-w-[42px] min-h-[42px] flex items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] hover:bg-slate-50 shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs min-w-0">
              <button
                type="button"
                onClick={() => onSelectModule('command-center')}
                className="font-semibold text-slate-500 hover:text-[#0F172A] whitespace-nowrap hidden sm:inline"
              >
                DALAPAN OS
              </button>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <span className="text-slate-500 whitespace-nowrap hidden md:inline">
                {activeDef.section}
              </span>
              <span className="text-slate-300 hidden md:inline">/</span>
              <span className="font-bold text-[#0F172A] truncate">{activeDef.label}</span>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Notification Area */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((p) => !p);
                  setProfileMenuOpen(false);
                }}
                aria-label="Buka area notifikasi sistem"
                className="min-h-[40px] min-w-[40px] px-2.5 py-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 text-xs font-medium"
              >
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">Notifikasi</span>
                <span className="font-mono text-[11px] font-bold text-[#1D4ED8] tabular-nums">
                  {systemNotifications.length}
                </span>
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-xl shadow-lg p-4 space-y-3 z-40">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-xs font-bold text-[#0F172A]">
                      Notifikasi Sistem &amp; Fondasi
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">
                      {systemNotifications.length} item
                    </span>
                  </div>
                  <div className="space-y-2.5 max-h-80 overflow-y-auto">
                    {systemNotifications.map((n) => (
                      <div
                        key={n.id}
                        className="p-3 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-1.5"
                      >
                        <p className="text-xs font-bold text-[#0F172A]">{n.title}</p>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{n.detail}</p>
                        <button
                          type="button"
                          onClick={n.onAction}
                          className="text-[11px] font-semibold text-[#1D4ED8] hover:underline"
                        >
                          {n.actionLabel}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileMenuOpen((p) => !p);
                  setNotifOpen(false);
                }}
                className="min-h-[40px] flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-left"
              >
                <div className="w-7 h-7 rounded-md bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                  <User className="w-3.5 h-3.5" />
                </div>
                <div className="hidden md:block leading-tight max-w-[150px]">
                  <p className="text-xs font-bold text-[#0F172A] truncate">
                    {ownerProfile?.displayName || 'Owner'}
                  </p>
                  <p className="text-[10px] text-slate-500 font-mono">OWNER</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-lg p-3 space-y-2 z-40">
                  <div className="px-2 py-1.5 border-b border-slate-100 space-y-0.5">
                    <p className="text-xs font-bold text-[#0F172A] truncate">
                      {ownerProfile?.displayName}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{ownerProfile?.email}</p>
                    <p className="text-[10px] font-mono text-[#1D4ED8] pt-0.5">
                      Login: {formatDateTimeJakarta(ownerProfile?.lastLoginAt)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule('business-profile');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full min-h-[38px] flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 text-left"
                  >
                    <Building2 className="w-4 h-4 text-slate-500" />
                    <span>Profil Perusahaan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule('system-settings');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full min-h-[38px] flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-100 text-left"
                  >
                    <ShieldCheck className="w-4 h-4 text-slate-500" />
                    <span>Pengaturan &amp; Log Audit</span>
                  </button>
                  <div className="pt-1 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        void logout();
                      }}
                      className="w-full min-h-[38px] flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-semibold text-red-700 hover:bg-red-50 text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Keluar Aman (Logout)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white px-4 sm:px-6 py-3 text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2">
          <span>
            DALAPAN OS v1.0 · Build 01: Foundation &amp; Owner Command Center · CV Dalapan Persada
          </span>
          <span className="flex items-center gap-1.5 font-mono">
            <Activity className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span>Zona Waktu: Asia/Jakarta (WIB) · Mata Uang: IDR</span>
          </span>
        </footer>
      </div>
    </div>
  );
};
