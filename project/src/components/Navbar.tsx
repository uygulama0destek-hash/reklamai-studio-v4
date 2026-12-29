import { useEffect, useState } from 'react';
import { Sparkles, Zap, Menu, X, Settings } from 'lucide-react';

interface NavbarProps {
  credits: number;
  onBuyCredits: () => void;
  onOpenApiSettings: () => void;
  hasKey: boolean;
}

const LINKS = [
  { href: '#nasil-calisir', label: 'Nasıl Çalışır?' },
  { href: '#fiyatlandirma', label: 'Fiyatlandırma' },
];

export function Navbar({ credits, onBuyCredits, onOpenApiSettings, hasKey }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-600/25">
            <Sparkles className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900">
            Reklam<span className="text-indigo-600">AI</span> Studio
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={onBuyCredits}
            className="group flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 py-1.5 pl-3 pr-1.5 text-sm font-semibold text-indigo-700 transition-all hover:border-indigo-300 hover:bg-indigo-100"
          >
            <Zap className="h-4 w-4 fill-amber-400 text-amber-500" />
            Kredi: {credits} Hak
            <span className="ml-1 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white transition-transform group-hover:rotate-90">
              +
            </span>
          </button>
          <button
            onClick={onOpenApiSettings}
            className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-600 transition-all hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <Settings className="h-4 w-4" />
            API Ayarları
            <span
              className={`h-1.5 w-1.5 rounded-full ${hasKey ? 'bg-emerald-500' : 'bg-amber-400'}`}
              title={hasKey ? 'API anahtarı aktif' : 'API anahtarı girilmedi'}
            />
          </button>
          <a
            href="#studio"
            className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/20"
          >
            Stüdyoyu Aç
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onBuyCredits}
            className="flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 py-1.5 pl-2.5 pr-1.5 text-xs font-semibold text-indigo-700"
          >
            <Zap className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
            {credits}
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
              +
            </span>
          </button>
          <button
            onClick={onOpenApiSettings}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100"
            aria-label="API Ayarları"
          >
            <Settings className="h-5 w-5" />
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100"
            aria-label="Menü"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 md:hidden animate-fade-in">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onOpenApiSettings();
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Settings className="h-4 w-4" />
            API Ayarları
          </button>
          <a
            href="#studio"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-xl bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white"
          >
            Stüdyoyu Aç
          </a>
        </div>
      )}
    </header>
  );
}
