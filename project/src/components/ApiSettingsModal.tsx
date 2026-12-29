import { useEffect, useState } from 'react';
import { KeyRound, X, Check, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { getStoredApiKey, saveApiKey } from '@/lib/gemini';
import { getFalKey, saveFalKey } from '@/lib/falai';
import { getHfKey, saveHfKey } from '@/lib/huggingface';

interface ApiSettingsModalProps {
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
}

function KeyField({
  id,
  label,
  placeholder,
  value,
  onChange,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-12 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
          aria-label={show ? 'Anahtarı gizle' : 'Anahtarı göster'}
        >
          {show ? <EyeOff className="h-[18px] w-[18px]" /> : <Eye className="h-[18px] w-[18px]" />}
        </button>
      </div>
    </div>
  );
}

export function ApiSettingsModal({ open, onClose, onSaved }: ApiSettingsModalProps) {
  const [geminiKey, setGeminiKey] = useState('');
  const [falKey, setFalKey] = useState('');
  const [hfKey, setHfKey] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (open) {
      setGeminiKey(getStoredApiKey());
      setFalKey(getFalKey());
      setHfKey(getHfKey());
      setSaved(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSave = () => {
    saveApiKey(geminiKey);
    saveFalKey(falKey);
    saveHfKey(hfKey);
    setSaved(true);
    onSaved();
    window.setTimeout(onClose, 700);
  };

  const hasAnyKey = Boolean(getStoredApiKey() || getFalKey() || getHfKey());

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="API Ayarları"
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-600/25">
              <KeyRound className="h-5 w-5 text-white" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-900">API Ayarları</h3>
              <p className="text-xs text-slate-500">
                Yapay zeka metinleri ve görselleri için anahtarlarınızı bağlayın
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Kapat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <KeyField
            id="gemini-key"
            label="Gemini API Anahtarı"
            placeholder="AIza... (reklam metinleri için)"
            value={geminiKey}
            onChange={(v) => {
              setGeminiKey(v);
              setSaved(false);
            }}
          />
          <KeyField
            id="fal-key"
            label="Fal.ai API Anahtarı"
            placeholder="kbjt... (görsel üretimi için)"
            value={falKey}
            onChange={(v) => {
              setFalKey(v);
              setSaved(false);
            }}
          />
          <KeyField
            id="hf-key"
            label="Hugging Face Token (Ücretsiz AI Görsel)"
            placeholder="hf_... (ücretsiz AI görsel üretimi için)"
            value={hfKey}
            onChange={(v) => {
              setHfKey(v);
              setSaved(false);
            }}
          />
          <p className="flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-500 ring-1 ring-slate-100">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            Anahtarlarınız yalnızca bu tarayıcıda saklanır, hiçbir sunucuya gönderilmez.
            Gemini anahtarını Google AI Studio'dan, Fal.ai anahtarını fal.ai/dashboard,
            Hugging Face tokenını hf.co/settings/tokens sayfasından alabilirsiniz.
          </p>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={handleSave}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all ${
              saved
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-600/30'
            }`}
          >
            {saved ? (
              <>
                <Check className="h-4 w-4" /> Kaydedildi!
              </>
            ) : (
              'Kaydet'
            )}
          </button>
          {hasAnyKey && (
            <button
              onClick={() => {
                saveApiKey('');
                saveFalKey('');
                saveHfKey('');
                setGeminiKey('');
                setFalKey('');
                setHfKey('');
                onSaved();
              }}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
            >
              Kaldır
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
