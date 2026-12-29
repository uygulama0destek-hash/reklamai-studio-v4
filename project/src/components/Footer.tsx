import { Sparkles } from 'lucide-react';

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600">
              <Sparkles className="h-4 w-4 text-white" />
            </span>
            <span className="font-extrabold tracking-tight text-slate-900">
              Reklam<span className="text-indigo-600">AI</span> Studio
            </span>
          </a>
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-slate-500">
            <a href="#nasil-calisir" className="transition-colors hover:text-indigo-600">
              Nasıl Çalışır?
            </a>
            <a href="#fiyatlandirma" className="transition-colors hover:text-indigo-600">
              Fiyatlandırma
            </a>
            <a href="#studio" className="transition-colors hover:text-indigo-600">
              Stüdyo
            </a>
          </nav>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © {YEAR} ReklamAI Studio — Tüm hakları saklıdır. Yapay zeka ile üretilen reklam
          görselleri ve metinleri örnek amaçlıdır.
        </div>
      </div>
    </footer>
  );
}
