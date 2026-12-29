import { Check, Crop } from 'lucide-react';
import { CONCEPTS, FORMAT_META } from '@/lib/mockData';
import type { PlatformFormat } from '@/types';

export interface Step2Selection {
  concept: string;
  format: PlatformFormat;
}

interface Step2Props {
  selection: Step2Selection;
  onSelect: (v: Step2Selection) => void;
  onBack: () => void;
  onGenerate: () => void;
  canGenerate: boolean;
  hint?: string;
}

const FORMATS: PlatformFormat[] = ['post', 'story', 'banner'];

export function Step2Concept({ selection, onSelect, onBack, onGenerate, canGenerate, hint }: Step2Props) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          1 — Arka Plan Konsepti
        </h3>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CONCEPTS.map((c) => (
            <label key={c.id} className="cursor-pointer">
              <input
                type="radio"
                name="concept"
                className="peer sr-only"
                checked={selection.concept === c.id}
                onChange={() => onSelect({ ...selection, concept: c.id })}
              />
              <div
                className={`relative overflow-hidden rounded-2xl border-2 bg-white transition-all duration-200 peer-checked:border-indigo-600 peer-checked:shadow-[0_12px_30px_-10px_rgb(79_70_229/0.4)] hover:-translate-y-0.5 hover:border-indigo-300 ${
                  selection.concept === c.id ? 'border-indigo-600' : 'border-slate-200'
                }`}
              >
                <div className={`aspect-[4/3] w-full bg-gradient-to-br ${c.gradient}`} />
                <div className="p-3">
                  <p className="text-xs font-bold leading-snug text-slate-800">{c.label}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{c.description}</p>
                </div>
                {selection.concept === c.id && (
                  <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          2 — Platform Formatı
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {FORMATS.map((f) => {
            const meta = FORMAT_META[f];
            const active = selection.format === f;
            return (
              <button
                key={f}
                onClick={() => onSelect({ ...selection, format: f })}
                className={`flex items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  active
                    ? 'border-indigo-600 bg-indigo-50/70 shadow-[0_12px_30px_-10px_rgb(79_70_229/0.35)]'
                    : 'border-slate-200 bg-white hover:border-indigo-300'
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    active ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  <Crop className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-slate-800">
                    {meta.label} <span className="text-slate-400">({meta.ratio})</span>
                  </span>
                  <span className="mt-0.5 block text-xs text-slate-500">{meta.hint}</span>
                </span>
                {active && <Check className="ml-auto h-5 w-5 shrink-0 text-indigo-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {hint && (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700 ring-1 ring-amber-100">
          {hint}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={onBack}
          className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          Geri Dön
        </button>
        <button
          onClick={onGenerate}
          disabled={!canGenerate}
          className={`flex-1 rounded-xl py-3.5 text-sm font-bold transition-all ${
            canGenerate
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/30'
              : 'cursor-not-allowed bg-slate-100 text-slate-400'
          }`}
        >
          Reklamı Oluştur (1 Kredi)
        </button>
      </div>
    </div>
  );
}
