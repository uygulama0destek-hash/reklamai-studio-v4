import { useCallback, useRef, useState } from 'react';
import { ImagePlus, Wand2, X } from 'lucide-react';
import { SAMPLE_SCENARIOS, GOAL_LABELS } from '@/lib/mockData';
import type { AdGoal } from '@/types';

export interface ProductDetails {
  name: string;
  audience: string;
  goal: AdGoal;
}

interface Step1Props {
  image: string | null;
  onImage: (v: string | null) => void;
  details: ProductDetails;
  onDetails: (v: ProductDetails) => void;
  onNext: () => void;
}

const GOALS: AdGoal[] = ['satis', 'bilinirlik', 'indirim'];

export function Step1Product({ image, onImage, details, onDetails, onNext }: Step1Props) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const readFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) {
        setError('Lütfen bir görsel dosyası yükleyin (PNG, JPG, WebP).');
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        setError('Dosya çok büyük. En fazla 8 MB yükleyebilirsiniz.');
        return;
      }
      setError(null);
      const reader = new FileReader();
      reader.onload = () => onImage(reader.result as string);
      reader.readAsDataURL(file);
    },
    [onImage]
  );

  const fillSample = (i = 0) => {
    const s = SAMPLE_SCENARIOS[i % SAMPLE_SCENARIOS.length];
    onImage(s.imageUrl);
    onDetails({ name: s.productName, audience: s.audienceLabel, goal: s.goal });
    setError(null);
  };

  const canProceed = image !== null && details.name.trim().length > 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) readFile(f);
            e.target.value = '';
          }}
        />
        {image ? (
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <img
              src={image}
              alt="Yüklenen ürün görseli"
              className="aspect-[4/3] w-full object-contain"
            />
            <button
              onClick={() => onImage(null)}
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-slate-600 shadow-md transition-colors hover:bg-rose-50 hover:text-rose-600"
              aria-label="Görseli kaldır"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-3 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow">
              Görsel hazır
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const f = e.dataTransfer.files?.[0];
              if (f) readFile(f);
            }}
            className={`flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed transition-all duration-200 ${
              dragOver
                ? 'border-indigo-500 bg-indigo-50 scale-[1.01]'
                : 'border-slate-300 bg-slate-50/60 hover:border-indigo-400 hover:bg-indigo-50/50'
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-600/25">
              <ImagePlus className="h-7 w-7 text-white" />
            </span>
            <span className="text-sm font-semibold text-slate-700">
              Ürün görselini buraya sürükleyip bırak
            </span>
            <span className="text-xs text-slate-500">veya tıklayarak seç — PNG, JPG (maks. 8 MB)</span>
          </button>
        )}

        {error && (
          <p className="mt-3 rounded-xl bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-600 ring-1 ring-rose-100">
            {error}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={() => fillSample()}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-all hover:bg-indigo-100 hover:-translate-y-0.5"
          >
            <Wand2 className="h-4 w-4" />
            Örnek Ürün Yükle
          </button>
          <span className="text-xs text-slate-400">
            Test etmek için örnek bir kahve fincanı yükler.
          </span>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="p-name" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Ürün / Marka Adı <span className="text-rose-500">*</span>
          </label>
          <input
            id="p-name"
            type="text"
            value={details.name}
            onChange={(e) => onDetails({ ...details, name: e.target.value })}
            placeholder="Örn: Bloom Kahve — Fil Okur Kahve"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100"
          />
        </div>
        <div>
          <label htmlFor="p-audience" className="mb-1.5 block text-sm font-semibold text-slate-700">
            Hedef Kitle
          </label>
          <input
            id="p-audience"
            type="text"
            value={details.audience}
            onChange={(e) => onDetails({ ...details, audience: e.target.value })}
            placeholder="Örn: Genç profesyoneller, anneler"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {['Genç profesyoneller', 'Anneler', 'Spor meraklıları'].map((s) => (
              <button
                key={s}
                onClick={() => onDetails({ ...details, audience: s })}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div>
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Reklam Amacı</span>
          <div className="grid grid-cols-3 gap-2">
            {GOALS.map((g) => (
              <button
                key={g}
                onClick={() => onDetails({ ...details, goal: g })}
                className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                  details.goal === g
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300 hover:bg-indigo-50'
                }`}
              >
                {GOAL_LABELS[g]}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`w-full rounded-xl py-3.5 text-sm font-bold transition-all ${
            canProceed
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/30'
              : 'cursor-not-allowed bg-slate-100 text-slate-400'
          }`}
        >
          Devam Et — Konsept Seç
        </button>
        {!image && (
          <p className="text-center text-xs text-slate-400">
            Devam etmek için bir ürün görseli yükleyin ve ürün adını girin.
          </p>
        )}
      </div>
    </div>
  );
}
