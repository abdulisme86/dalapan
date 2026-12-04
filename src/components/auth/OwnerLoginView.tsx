import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Lock,
  LogOut,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { useDalapanAuth } from '../../context/DalapanAuthContext';
import { FIREBASE_META } from '../../lib/firebase';

export const OwnerLoginView: React.FC = () => {
  const { authStatus, authError, firestoreStatus, firebaseUser, loginWithGoogle, logout, refreshSession } =
    useDalapanAuth();

  const isLoading = authStatus === 'initializing';
  const isUnauthorized = authStatus === 'unauthorized';

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-5xl w-full bg-white rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Navy Corporate Panel */}
        <div className="lg:col-span-5 bg-[#0F172A] text-white p-7 sm:p-9 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/assets/aistudio/20260212_024838_72bae351.jpg"
                  alt="Logo CV Dalapan Persada"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-display text-base font-bold tracking-tight text-white">
                  DALAPAN OS
                </p>
                <p className="text-xs text-slate-300">CV Dalapan Persada · Total Building Solutions</p>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold text-[#60A5FA]">
                Build 01 — Foundation &amp; Owner Command Center · v1.0
              </p>
              <h1 className="font-display text-2xl font-bold text-white leading-snug text-balance">
                Sistem Operasi Bisnis Internal Terpusat
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Platform kendali khusus Owner untuk pengelolaan proyek sipil, MEP, interior &amp;
                fit-out, furniture custom, serta pengadaan bahan bangunan.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <span>Akses dibatasi ketat hanya untuk akun Owner terotorisasi (Deny by Default).</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <span>Tanpa pendaftaran publik, tanpa akun tamu, dan seluruh sesi diaudit.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
              <span>
                Standar Operasional: Asia/Jakarta (WIB) · Rupiah (IDR) · DD/MM/YYYY
              </span>
            </div>
          </div>
        </div>

        {/* Right Auth & Initialization Panel */}
        <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6 bg-white">
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Autentikasi Owner Resmi
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Masuk menggunakan akun Google terverifikasi yang telah ditetapkan sebagai Owner
                CV Dalapan Persada.
              </p>
            </div>

            {isUnauthorized && (
              <div className="p-4 rounded-lg border border-red-200 bg-red-50 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                  <div className="text-xs text-red-900 space-y-1">
                    <p className="font-bold">Akses Ditolak oleh Kebijakan Keamanan</p>
                    <p>{authError || 'Akun ini tidak memiliki izin Owner pada DALAPAN OS.'}</p>
                    {firebaseUser?.email && (
                      <p className="font-mono text-[11px] text-red-800">
                        Akun saat ini: {firebaseUser.email}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pl-6">
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-700 text-white text-xs font-semibold hover:bg-red-800"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Keluar &amp; Ganti Akun</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void refreshSession()}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-300 bg-white text-red-800 text-xs font-semibold hover:bg-red-100"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Periksa Ulang Otorisasi</span>
                  </button>
                </div>
              </div>
            )}

            {authError && !isUnauthorized && (
              <div className="p-4 rounded-lg border border-amber-200 bg-amber-50 flex items-start gap-2.5 text-xs text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <div className="space-y-3">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => void loginWithGoogle()}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Memverifikasi Sesi &amp; Otorisasi Server...</span>
                  </>
                ) : (
                  <>
                    <span>Masuk dengan Google (Owner Terotorisasi)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* Owner Account Initialization Procedure */}
            <div className="p-5 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                Prosedur Inisialisasi Akun Owner
              </h3>
              <ol className="space-y-2 text-xs text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[#1D4ED8]">01.</span>
                  <span>
                    Otorisasi Owner ditetapkan di sisi server (aturan keamanan Firestore &amp;
                    verifikasi token backend) tanpa menyimpan kata sandi bawaan di kode sumber.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[#1D4ED8]">02.</span>
                  <span>
                    Pada login pertama Owner terotorisasi, sistem otomatis membuat dokumen profil
                    pada koleksi <span className="font-mono text-[#0F172A]">users</span> dan entri
                    awal <span className="font-mono text-[#0F172A]">company/cv_dalapan_persada</span>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-bold text-[#1D4ED8]">03.</span>
                  <span>
                    Setiap inisialisasi, login berhasil, dan logout dicatat otomatis ke koleksi
                    audit tak terubah (<span className="font-mono text-[#0F172A]">audit_logs</span>).
                  </span>
                </li>
              </ol>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2
                className={`w-3.5 h-3.5 ${
                  firestoreStatus.offline ? 'text-red-600' : 'text-emerald-600'
                }`}
              />
              <span>{firestoreStatus.message}</span>
            </span>
            <span className="font-mono text-[11px]">Project: {FIREBASE_META.projectId}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
