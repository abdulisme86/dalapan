import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  FileCheck2,
  Image as ImageIcon,
  Save,
} from 'lucide-react';
import { useDalapanAuth } from '../context/DalapanAuthContext';
import { formatDateTimeJakarta } from '../lib/formatters';
import {
  ALLOWED_BUSINESS_AREAS,
  BUSINESS_AREA_LABELS,
  validateCompanyProfileInput,
} from '../lib/validation';
import { validateCompanyWithServer } from '../services/apiService';
import {
  createEmptyCompanyDraft,
  saveCompanyProfileToFirestore,
} from '../services/firestoreService';
import { BusinessArea, CompanyProfileRecord } from '../types/dalapan';

interface BusinessProfileViewProps {
  companyProfile: CompanyProfileRecord | null;
  loading: boolean;
}

export const BusinessProfileView: React.FC<BusinessProfileViewProps> = ({
  companyProfile,
  loading,
}) => {
  const { firebaseUser } = useDalapanAuth();
  const [draft, setDraft] = useState<CompanyProfileRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (companyProfile) {
      setDraft(companyProfile);
    } else if (firebaseUser) {
      setDraft(createEmptyCompanyDraft(firebaseUser.uid));
    }
  }, [companyProfile, firebaseUser]);

  if (loading || !draft) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-72 bg-white border border-slate-200 rounded-lg animate-pulse" />
        <div className="h-96 bg-white border border-slate-200 rounded-xl animate-pulse" />
      </div>
    );
  }

  const toggleArea = (area: BusinessArea) => {
    setDraft((prev) => {
      if (!prev) return prev;
      const exists = prev.businessAreas.includes(area);
      const next = exists
        ? prev.businessAreas.filter((a) => a !== area)
        : [...prev.businessAreas, area];
      return { ...prev, businessAreas: next };
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firebaseUser || !draft) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    const clientCheck = validateCompanyProfileInput(draft);
    if (!clientCheck.valid) {
      setErrorMsg(clientCheck.errors[0]);
      return;
    }

    setSaving(true);
    try {
      // 1. Server-side validation check with verified Owner Bearer token
      await validateCompanyWithServer(firebaseUser, clientCheck.sanitized);

      // 2. Persist to Firestore /company/cv_dalapan_persada + write immutable audit log
      await saveCompanyProfileToFirestore({
        ownerUid: firebaseUser.uid,
        actorEmail: firebaseUser.email || '',
        profile: clientCheck.sanitized,
      });

      setSuccessMsg(
        'Profil perusahaan berhasil disimpan ke Cloud Firestore dan dicatat ke jejak audit.'
      );
    } catch (err) {
      let msg = err instanceof Error ? err.message : 'Gagal menyimpan profil perusahaan.';
      try {
        const parsed = JSON.parse(msg) as { error?: string };
        if (parsed.error) msg = parsed.error;
      } catch {
        // plain string
      }
      setErrorMsg(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#1D4ED8]">
            Modul 4 · Master Data Korporasi
          </p>
          <h1 className="font-display text-2xl font-bold text-[#0F172A] mt-0.5">
            Profil Perusahaan — {draft.companyName}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Status Dokumen:{' '}
            <span className="font-mono font-semibold text-[#0F172A]">
              {draft.status === 'ACTIVE' ? 'AKTIF' : 'DRAF (Belum Dilengkapi)'}
            </span>{' '}
            · Pembaruan Terakhir:{' '}
            <span className="font-mono">{formatDateTimeJakarta(draft.updatedAt)}</span>
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-900">
          <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={(e) => void handleSave(e)} className="space-y-6">
        {/* Identity & Logo */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="w-4 h-4 text-[#1D4ED8]" />
            <h2 className="text-sm font-bold text-[#0F172A]">
              1. Identitas Bisnis &amp; Logo Perusahaan
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Nama Perusahaan *
                </label>
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={draft.companyName}
                  onChange={(e) => setDraft({ ...draft, companyName: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Identitas / Tagline Bisnis *
                </label>
                <input
                  type="text"
                  required
                  maxLength={140}
                  value={draft.businessIdentity}
                  onChange={(e) => setDraft({ ...draft, businessIdentity: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                  Bidang Usaha Resmi (Pilih minimal 1) *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {ALLOWED_BUSINESS_AREAS.map((area) => {
                    const checked = draft.businessAreas.includes(area);
                    return (
                      <label
                        key={area}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'bg-blue-50/70 border-[#1D4ED8] text-[#0F172A] font-semibold'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleArea(area)}
                          className="accent-[#1D4ED8]"
                        />
                        <span>{BUSINESS_AREA_LABELS[area]}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Deskripsi Perusahaan
                </label>
                <textarea
                  rows={3}
                  maxLength={2000}
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  placeholder="Tuliskan ringkasan kapabilitas, fokus layanan, dan wilayah operasional perusahaan..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            {/* Logo Editor */}
            <div className="lg:col-span-4 space-y-3">
              <label className="block text-xs font-semibold text-[#0F172A]">
                Logo Perusahaan
              </label>
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col items-center justify-center gap-3 text-center">
                <div className="w-24 h-24 rounded-lg bg-white border border-slate-200 p-2 flex items-center justify-center overflow-hidden">
                  {draft.logoUrl ? (
                    <img
                      src={draft.logoUrl}
                      alt="Pratinjau Logo CV Dalapan Persada"
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <ImageIcon className="w-8 h-8 text-slate-400" />
                  )}
                </div>
                <input
                  type="text"
                  maxLength={500}
                  value={draft.logoUrl}
                  onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value })}
                  placeholder="https://... atau /assets/..."
                  className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-lg bg-white"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      logoUrl: '/assets/aistudio/20260212_024838_72bae351.jpg',
                    })
                  }
                  className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0F172A]"
                >
                  Gunakan Logo Resmi DP Tersimpan
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Address & Contact */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#0F172A] border-b border-slate-100 pb-3">
            2. Alamat Kantor &amp; Informasi Kontak
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="sm:col-span-2 lg:col-span-4">
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Alamat Lengkap Kantor
              </label>
              <input
                type="text"
                maxLength={400}
                value={draft.address}
                onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                placeholder="Isi alamat resmi kantor sesuai domisili usaha"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Kota / Kabupaten
              </label>
              <input
                type="text"
                maxLength={100}
                value={draft.city}
                onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                placeholder="Contoh: Jakarta Selatan"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">Provinsi</label>
              <input
                type="text"
                maxLength={100}
                value={draft.province}
                onChange={(e) => setDraft({ ...draft, province: e.target.value })}
                placeholder="Contoh: DKI Jakarta"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">Kode Pos</label>
              <input
                type="text"
                maxLength={20}
                value={draft.postalCode}
                onChange={(e) => setDraft({ ...draft, postalCode: e.target.value })}
                placeholder="Contoh: 12xxx"
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Email Bisnis Resmi
              </label>
              <input
                type="email"
                maxLength={160}
                value={draft.businessEmail}
                onChange={(e) => setDraft({ ...draft, businessEmail: e.target.value })}
                placeholder="nama@perusahaan.co.id"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Telepon Kantor
              </label>
              <input
                type="text"
                maxLength={40}
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                placeholder="+62 ..."
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                WhatsApp Bisnis
              </label>
              <input
                type="text"
                maxLength={40}
                value={draft.whatsapp}
                onChange={(e) => setDraft({ ...draft, whatsapp: e.target.value })}
                placeholder="+62 ..."
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Situs Web Resmi
              </label>
              <input
                type="url"
                maxLength={200}
                value={draft.website}
                onChange={(e) => setDraft({ ...draft, website: e.target.value })}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* Legal & Tax Information */}
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <FileCheck2 className="w-4 h-4 text-[#1D4ED8]" />
            <h2 className="text-sm font-bold text-[#0F172A]">
              3. Detail Registrasi Usaha &amp; Informasi Perpajakan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Nomor Induk Berusaha (NIB)
              </label>
              <input
                type="text"
                maxLength={64}
                value={draft.nibNumber}
                onChange={(e) => setDraft({ ...draft, nibNumber: e.target.value })}
                placeholder="Belum diisi"
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Akta Pendirian / SK Kemenkumham
              </label>
              <input
                type="text"
                maxLength={120}
                value={draft.aktaPendirian}
                onChange={(e) => setDraft({ ...draft, aktaPendirian: e.target.value })}
                placeholder="Belum diisi"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">Kode KBLI</label>
              <input
                type="text"
                maxLength={200}
                value={draft.kbliCodes}
                onChange={(e) => setDraft({ ...draft, kbliCodes: e.target.value })}
                placeholder="Contoh: 41011, 43211, 43302"
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                NPWP Perusahaan
              </label>
              <input
                type="text"
                maxLength={40}
                value={draft.npwp}
                onChange={(e) => setDraft({ ...draft, npwp: e.target.value })}
                placeholder="Belum diisi"
                className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                Status Pengusaha Kena Pajak (PKP)
              </label>
              <select
                value={draft.pkpStatus}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    pkpStatus: e.target.value as CompanyProfileRecord['pkpStatus'],
                  })
                }
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="BELUM_DIATUR">Belum Diatur</option>
                <option value="NON_PKP">Non-PKP</option>
                <option value="PKP">PKP (Pengusaha Kena Pajak)</option>
              </select>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-xs text-slate-500">
            Seluruh perubahan divalidasi oleh server backend dan dicatat ke jejak audit.
          </p>
          <button
            type="submit"
            disabled={saving}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white text-sm font-semibold"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Memvalidasi & Menyimpan...' : 'Simpan Profil Perusahaan'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
