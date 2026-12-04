import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CheckSquare,
  FolderKanban,
  Info,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useDalapanAuth } from '../context/DalapanAuthContext';
import { formatDateTimeJakarta, formatIDR } from '../lib/formatters';
import { AiReadinessStatus, fetchAiAssistantStatus } from '../services/apiService';
import { fetchCommandCenterMetrics } from '../services/firestoreService';
import { CommandCenterMetrics, CompanyProfileRecord, NavModuleId } from '../types/dalapan';

interface CommandCenterViewProps {
  companyProfile: CompanyProfileRecord | null;
  onNavigate: (moduleId: NavModuleId) => void;
}

const EMPTY_METRICS: CommandCenterMetrics = {
  businessOverview: {
    activeProjects: 0,
    totalContractValue: 0,
    totalProjectBudget: 0,
    totalActualExpenditure: 0,
    estimatedGrossProfit: 0,
    outstandingReceivables: 0,
  },
  projectPortfolio: {
    active: 0,
    planning: 0,
    inProgress: 0,
    completed: 0,
    onHold: 0,
  },
  financialOverview: {
    availableCashBalance: 0,
    projectExpenses: 0,
    accountsReceivable: 0,
    accountsPayable: 0,
    budgetAmount: 0,
    actualAmount: 0,
  },
  operationalAlerts: {
    projectDelays: 0,
    budgetOverruns: 0,
    pendingProcurement: 0,
    outstandingInvoices: 0,
    qualityHseAlerts: 0,
  },
  ownerApprovals: {
    pendingBudgetApprovals: 0,
    purchaseRequestApprovals: 0,
    purchaseOrderApprovals: 0,
    importantDecisions: 0,
  },
  lastSyncedAt: null,
};

export const CommandCenterView: React.FC<CommandCenterViewProps> = ({
  companyProfile,
  onNavigate,
}) => {
  const { firebaseUser, ownerProfile } = useDalapanAuth();
  const [metrics, setMetrics] = useState<CommandCenterMetrics>(EMPTY_METRICS);
  const [aiStatus, setAiStatus] = useState<AiReadinessStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [aiPromptDraft, setAiPromptDraft] = useState('');
  const [aiPreviewNotice, setAiPreviewNotice] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    if (!firebaseUser) return;
    setLoading(true);
    setError(null);
    try {
      const [agg, ai] = await Promise.all([
        fetchCommandCenterMetrics(firebaseUser.uid),
        fetchAiAssistantStatus(firebaseUser),
      ]);
      setMetrics(agg);
      setAiStatus(ai);
    } catch (err) {
      let msg = err instanceof Error ? err.message : 'Gagal memuat ringkasan Pusat Komando.';
      try {
        const parsed = JSON.parse(msg) as { error?: string };
        if (parsed.error) msg = parsed.error;
      } catch {
        // plain string
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [firebaseUser]);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const totalAlerts =
    metrics.operationalAlerts.projectDelays +
    metrics.operationalAlerts.budgetOverruns +
    metrics.operationalAlerts.pendingProcurement +
    metrics.operationalAlerts.outstandingInvoices +
    metrics.operationalAlerts.qualityHseAlerts;

  const totalApprovals =
    metrics.ownerApprovals.pendingBudgetApprovals +
    metrics.ownerApprovals.purchaseRequestApprovals +
    metrics.ownerApprovals.purchaseOrderApprovals +
    metrics.ownerApprovals.importantDecisions;

  const isCompanyDraft =
    !companyProfile ||
    companyProfile.status === 'DRAFT' ||
    !companyProfile.address ||
    !companyProfile.businessEmail;

  const handleAiPreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAiPreviewNotice(
      'Permintaan belum dapat dieksekusi: DALAPAN AI Assistant masih berstatus Dalam Pengembangan (Target Build 06) dan belum terhubung ke data bisnis operasional.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8]">
            DALAPAN OS · Pusat Komando Eksekutif Owner
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mt-0.5">
            Pusat Komando {companyProfile?.companyName || 'CV Dalapan Persada'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Owner Aktif: {ownerProfile?.displayName || firebaseUser?.email} · Sinkronisasi
            Firestore:{' '}
            <span className="font-mono">
              {metrics.lastSyncedAt ? formatDateTimeJakarta(metrics.lastSyncedAt) : 'Memuat...'}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => void loadDashboard()}
            disabled={loading}
            className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0F172A] disabled:opacity-60 whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Muat Ulang Data</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('business-profile')}
            className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold whitespace-nowrap"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Profil Perusahaan</span>
          </button>
        </div>
      </div>

      {/* Onboarding Prompt if Company Profile is still empty */}
      {isCompanyDraft && !loading && (
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-[#0F172A]">
                Lengkapi Profil Perusahaan CV Dalapan Persada
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Alamat kantor, email bisnis, nomor NIB, NPWP, dan data legalitas belum diisi.
                Sistem sengaja tidak mengisi data fiktif.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('business-profile')}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold shrink-0 w-fit"
          >
            <span>Lengkapi Profil</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-red-900">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadDashboard()}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-red-700 text-white font-semibold shrink-0 w-fit"
          >
            Coba Lagi
          </button>
        </div>
      )}

      {/* SECTION A — BUSINESS OVERVIEW */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#1D4ED8]" />
            <span>A. Ringkasan Bisnis (Business Overview)</span>
          </h2>
          <span className="text-[11px] text-slate-500">
            Data riil dari Cloud Firestore (nilai nol jika belum ada catatan)
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-xl bg-white border border-slate-200 p-4 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {[
              {
                label: 'Proyek Aktif',
                value: String(metrics.businessOverview.activeProjects),
                sub: 'Perencanaan & Berjalan',
              },
              {
                label: 'Total Nilai Kontrak',
                value: formatIDR(metrics.businessOverview.totalContractValue),
                sub: 'Akumulasi proyek',
              },
              {
                label: 'Total Anggaran Proyek',
                value: formatIDR(metrics.businessOverview.totalProjectBudget),
                sub: 'RAB disetujui',
              },
              {
                label: 'Pengeluaran Aktual',
                value: formatIDR(metrics.businessOverview.totalActualExpenditure),
                sub: 'Biaya terealisasi',
              },
              {
                label: 'Estimasi Laba Kotor',
                value: formatIDR(metrics.businessOverview.estimatedGrossProfit),
                sub: 'Kontrak - Aktual',
              },
              {
                label: 'Piutang Belum Tertagih',
                value: formatIDR(metrics.businessOverview.outstandingReceivables),
                sub: 'Faktur terbuka',
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-2"
              >
                <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                <p className="font-mono text-lg font-bold text-[#0F172A] tabular-nums truncate">
                  {kpi.value}
                </p>
                <p className="text-[11px] text-slate-400">{kpi.sub}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SECTION B & C — PROJECT PORTFOLIO & FINANCIAL OVERVIEW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* B. Project Portfolio */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <FolderKanban className="w-4 h-4 text-[#1D4ED8]" />
              <span>B. Portofolio Proyek</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('project-management')}
              className="text-xs font-semibold text-[#1D4ED8] hover:underline"
            >
              Status Modul →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: 'Aktif', val: metrics.projectPortfolio.active },
              { label: 'Perencanaan', val: metrics.projectPortfolio.planning },
              { label: 'Berjalan', val: metrics.projectPortfolio.inProgress },
              { label: 'Selesai', val: metrics.projectPortfolio.completed },
              { label: 'Ditahan', val: metrics.projectPortfolio.onHold },
            ].map((item) => (
              <div
                key={item.label}
                className="p-3 rounded-lg bg-[#F8FAFC] border border-slate-200 text-center"
              >
                <p className="font-mono text-xl font-bold text-[#0F172A] tabular-nums">
                  {item.val}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">{item.label}</p>
              </div>
            ))}
          </div>

          {metrics.projectPortfolio.active === 0 &&
          metrics.projectPortfolio.completed === 0 &&
          metrics.projectPortfolio.onHold === 0 ? (
            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs text-slate-600 leading-relaxed">
              Belum ada data proyek tercatat pada koleksi{' '}
              <span className="font-mono text-[#0F172A]">projects</span>. Input dan manajemen proyek
              akan diaktifkan pada <span className="font-semibold">Build 02 — Manajemen Proyek</span>.
            </div>
          ) : null}
        </section>

        {/* C. Financial Overview */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <Wallet className="w-4 h-4 text-[#1D4ED8]" />
              <span>C. Ringkasan Keuangan</span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('finance-cost-control')}
              className="text-xs font-semibold text-[#1D4ED8] hover:underline"
            >
              Status Modul →
            </button>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {[
              {
                label: 'Saldo Kas Tersedia',
                value: formatIDR(metrics.financialOverview.availableCashBalance),
              },
              {
                label: 'Total Beban Proyek',
                value: formatIDR(metrics.financialOverview.projectExpenses),
              },
              {
                label: 'Piutang Usaha (Accounts Receivable)',
                value: formatIDR(metrics.financialOverview.accountsReceivable),
              },
              {
                label: 'Utang Usaha (Accounts Payable)',
                value: formatIDR(metrics.financialOverview.accountsPayable),
              },
              {
                label: 'Perbandingan Anggaran vs Realisasi',
                value: `${formatIDR(metrics.financialOverview.budgetAmount)} / ${formatIDR(
                  metrics.financialOverview.actualAmount
                )}`,
              },
            ].map((row) => (
              <div key={row.label} className="py-2.5 flex items-center justify-between gap-4">
                <span className="text-slate-600">{row.label}</span>
                <span className="font-mono font-bold text-[#0F172A] tabular-nums text-right">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* SECTION D & E — OPERATIONAL ALERTS & OWNER APPROVAL CENTER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* D. Operational Alerts */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#D97706]" />
              <span>D. Peringatan Operasional</span>
            </h2>
            <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
              Total: {totalAlerts}
            </span>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {[
              { label: 'Keterlambatan Proyek', count: metrics.operationalAlerts.projectDelays },
              { label: 'Pembengkakan Anggaran', count: metrics.operationalAlerts.budgetOverruns },
              { label: 'Pengadaan Tertunda', count: metrics.operationalAlerts.pendingProcurement },
              { label: 'Faktur Jatuh Tempo', count: metrics.operationalAlerts.outstandingInvoices },
              {
                label: 'Peringatan Mutu & K3 (HSE)',
                count: metrics.operationalAlerts.qualityHseAlerts,
              },
            ].map((alertRow) => (
              <div key={alertRow.label} className="py-2.5 flex items-center justify-between">
                <span className="text-slate-700">{alertRow.label}</span>
                <span
                  className={`font-mono font-bold tabular-nums ${
                    alertRow.count > 0 ? 'text-red-700' : 'text-slate-500'
                  }`}
                >
                  {alertRow.count}
                </span>
              </div>
            ))}
          </div>

          {totalAlerts === 0 && (
            <p className="text-[11px] text-slate-500 pt-1">
              Tidak ada peringatan aktif. Pemantauan otomatis berjalan saat proyek dan transaksi
              mulai dicatat pada Build 02–05.
            </p>
          )}
        </section>

        {/* E. Owner Approval Center */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <h2 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#1D4ED8]" />
              <span>E. Pusat Persetujuan Owner</span>
            </h2>
            <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
              Antrean: {totalApprovals}
            </span>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {[
              {
                label: 'Persetujuan Anggaran Proyek',
                count: metrics.ownerApprovals.pendingBudgetApprovals,
              },
              {
                label: 'Persetujuan Permintaan Pembelian (PR)',
                count: metrics.ownerApprovals.purchaseRequestApprovals,
              },
              {
                label: 'Persetujuan Purchase Order (PO)',
                count: metrics.ownerApprovals.purchaseOrderApprovals,
              },
              {
                label: 'Keputusan Bisnis Penting',
                count: metrics.ownerApprovals.importantDecisions,
              },
            ].map((item) => (
              <div key={item.label} className="py-2.5 flex items-center justify-between">
                <span className="text-slate-700">{item.label}</span>
                <span className="font-mono font-bold text-[#0F172A] tabular-nums">
                  {item.count}
                </span>
              </div>
            ))}
          </div>

          {totalApprovals === 0 && (
            <p className="text-[11px] text-slate-500 pt-1">
              Belum ada item menunggu persetujuan Owner pada koleksi{' '}
              <span className="font-mono">approvals</span>.
            </p>
          )}
        </section>
      </div>

      {/* SECTION F — DALAPAN AI ASSISTANT PLACEHOLDER */}
      <section className="bg-[#0F172A] text-white rounded-xl border border-slate-800 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#1D4ED8]/20 border border-[#1D4ED8]/40 text-[#60A5FA] flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <h2 className="font-display text-base font-bold text-white">
                  F. DALAPAN AI Assistant
                </h2>
                <span className="text-slate-400">·</span>
                <span className="font-mono text-[#FBBF24]">
                  Status: Dalam Pengembangan (Target Build 06)
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-3xl">
                {aiStatus?.message ||
                  'Antarmuka khusus asisten eksekutif berbasis Gemini API untuk analisis risiko proyek, arus kas, dan efisiensi pengadaan. Belum terhubung ke data bisnis operasional pada Build 01.'}
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-300 space-y-1 shrink-0 font-mono">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>
                Koneksi Data Bisnis:{' '}
                <strong className="text-amber-300">Belum Aktif (Build 01)</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>
                Server Gemini API:{' '}
                <strong className="text-slate-200">
                  {aiStatus?.serverApiKeyPrepared
                    ? 'Siap di Server (Terkunci Aman)'
                    : 'Menunggu Secret Server'}
                </strong>
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleAiPreviewSubmit} className="space-y-3">
          <label className="block text-xs font-medium text-slate-300">
            Pratinjau Antarmuka Instruksi Owner (Belum Terhubung ke Data Operasional)
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={aiPromptDraft}
              onChange={(e) => {
                setAiPromptDraft(e.target.value);
                setAiPreviewNotice(null);
              }}
              placeholder="Contoh mendatang: Ringkas proyek dengan potensi pembengkakan biaya..."
              className="flex-1 min-h-[42px] px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#60A5FA]"
            />
            <button
              type="submit"
              className="min-h-[42px] px-5 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Cek Kesiapan AI
            </button>
          </div>
          {aiPreviewNotice && (
            <div className="p-3 rounded-lg bg-slate-900/90 border border-amber-500/40 text-xs text-amber-200">
              {aiPreviewNotice}
            </div>
          )}
        </form>
      </section>
    </div>
  );
};
