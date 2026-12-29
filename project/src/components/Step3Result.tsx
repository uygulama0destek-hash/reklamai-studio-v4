import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  RefreshCw,
  Hash,
  Megaphone,
  Type,
  Sparkles,
} from 'lucide-react';
import { GOAL_BADGE_STYLES } from '@/lib/mockData';
import type { AdResult } from '@/types';

interface Step3Props {
  result: AdResult;
  onRegenerate: () => void;
  onNewAd: () => void;
}

function CopyCard({
  icon: Icon,
  title,
  text,
  multiline,
}: {
  icon: typeof Type;
  title: string;
  text: string;
  multiline?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-200 hover:shadow-[0_12px_32px_-14px_rgb(79_70_229/0.25)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Icon className="h-4 w-4" />
          </span>
          <h4 className="text-sm font-bold text-slate-800">{title}</h4>
        </div>
        <button
          onClick={copy}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            copied
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
              : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" /> Kopyalandı!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" /> Kopyala
            </>
          )}
        </button>
      </div>
      <p
        className={`mt-3 text-sm leading-relaxed text-slate-700 ${
          multiline ? '' : 'text-base font-bold text-slate-900'
        }`}
      >
        {text}
      </p>
    </div>
  );
}

export function Step3Result({ result, onRegenerate, onNewAd }: Step3Props) {
  const [downloaded, setDownloaded] = useState(false);

  const download = () => {
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `reklamai-${result.productName.toLowerCase().replace(/[^a-z0-9]+/gi, '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-[0_20px_50px_-20px_rgb(79_70_229/0.3)]">
          <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              {result.conceptLabel}
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${GOAL_BADGE_STYLES[result.goal]}`}
              >
                {result.formatLabel}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-center bg-[repeating-conic-gradient(#f1f5f9_0%_25%,#ffffff_0%_50%)] bg-[length:20px_20px] p-6">
            <img
              src={result.imageUrl}
              alt="Üretilen reklam görseli"
              className="max-h-[460px] w-auto max-w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={download}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/30 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {downloaded ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
            {downloaded ? 'İndirildi!' : 'Görseli İndir (PNG)'}
          </button>
          <button
            onClick={onRegenerate}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-indigo-200 bg-white px-5 py-3.5 text-sm font-bold text-indigo-700 transition-all hover:border-indigo-400 hover:bg-indigo-50"
          >
            <RefreshCw className="h-4 w-4" />
            Yeniden Üret
          </button>
        </div>
        <button
          onClick={onNewAd}
          className="mt-3 w-full rounded-xl px-5 py-3 text-sm font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          Yeni Bir Reklam Oluştur
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Yapay Zeka Reklam Metinleri</h3>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
            {result.productName}
          </span>
        </div>
        <CopyCard icon={Type} title="Dikkat Çekici Başlık" text={result.headline} />
        <CopyCard icon={Megaphone} title="Instagram / Facebook Açıklaması" text={result.description} multiline />
        <CopyCard
          icon={Hash}
          title="Etkileşimli Hashtagler"
          text={result.hashtags.join(' ')}
          multiline
        />
        <p className="rounded-xl bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500 ring-1 ring-slate-100">
          İpucu: Başlığı görselin üzerindeki boş alana, açıklamayı gönderi metnine ekleyerek
          etkileşimi %40'a kadar artırabilirsiniz.
        </p>
      </div>
    </div>
  );
}
