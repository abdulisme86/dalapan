import React from 'react';
import { ArrowLeft, Construction, Database, ShieldCheck } from 'lucide-react';
import { DALAPAN_MODULES } from '../data/modulesRegistry';
import { NavModuleId } from '../types/dalapan';

interface PlannedModuleViewProps {
  moduleId: NavModuleId;
  onBackToCommandCenter: () => void;
}

export const PlannedModuleView: React.FC<PlannedModuleViewProps> = ({
  moduleId,
  onBackToCommandCenter,
}) => {
  const mod = DALAPAN_MODULES.find((m) => m.id === moduleId);
  if (!mod) return null;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#0F172A] text-[#60A5FA] flex items-center justify-center shrink-0">
            <Construction className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-mono font-semibold text-[#1D4ED8]">
              Status Pengembangan · Terjadwal pada {mod.targetBuild}
            </p>
            <h1 className="font-display text-2xl font-bold text-[#0F172A]">{mod.label}</h1>
            <p className="text-sm text-slate-600 leading-relaxed pt-1">{mod.description}</p>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-2.5 text-xs">
          <div className="flex items-center gap-2 font-bold text-[#0F172A]">
            <Database className="w-4 h-4 text-[#1D4ED8]" />
            <span>Fondasi Koleksi Firestore Sudah Disiapkan di Build 01</span>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Skema JSON, aturan keamanan default-deny, dan struktur referensi proyek untuk modul ini
            sudah didokumentasikan pada <span className="font-mono">firebase-blueprint.json</span>{' '}
            dan <span className="font-mono">firestore.rules</span>:
          </p>
          <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-[#0F172A]">
            {mod.plannedCollections.map((col) => (
              <span key={col} className="px-2.5 py-1 rounded bg-white border border-slate-200">
                /{col}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-lg border border-slate-200 bg-white flex items-start gap-2.5 text-xs text-slate-600">
          <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
          <span>
            Sesuai aturan pengembangan bertahap, fitur operasional modul ini baru akan dibangun
            setelah Owner meninjau dan menyetujui Build 01.
          </span>
        </div>

        <div>
          <button
            type="button"
            onClick={onBackToCommandCenter}
            className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Pusat Komando</span>
          </button>
        </div>
      </div>
    </div>
  );
};
