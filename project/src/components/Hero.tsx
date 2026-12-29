import { useRef, useState, useCallback, useEffect } from 'react';
import {
  ArrowRight,
  Sparkles,
  Check,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const BEFORE_URL =
  'https://images.pexels.com/photos/22884705/pexels-photo-22884705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const AFTER_URL =
  'https://images.pexels.com/photos/33669377/pexels-photo-33669377.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const PROOF_POINTS = [
  'Stüdyo kurulumuna gerek yok',
  'Ajans ücretleri yok',
  'Saniyeler içinde teslim',
];

function scrollToStudio() {
  document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
}

export function Hero() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const move = (e: MouseEvent) => updateFromClientX(e.clientX);
    const touchMove = (e: TouchEvent) =>
      e.touches[0] && updateFromClientX(e.touches[0].clientX);
    const up = () => setDragging(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', touchMove, { passive: true });
    window.addEventListener('mouseup', up);
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('touchmove', touchMove);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchend', up);
    };
  }, [dragging, updateFromClientX]);

  return (
    <section className="bg-grid-slate relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-indigo-200/50 via-violet-100/40 to-transparent blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
            Yapay Zeka Destekli Reklam Stüdyosu
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15] lg:text-[3.4rem] lg:leading-[1.12]">
            Ürün Fotoğrafınızı Saniyeler İçinde{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
              Profesyonel Reklama
            </span>{' '}
            Dönüştürün
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0">
            Küçük işletmelerden büyük markalara — ajans bütçesi ve stüdyo kurulumu
            olmadan, stüdyo kalitesinde görseller ve satış getiren reklam metinleri
            üretin.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <button
              onClick={scrollToStudio}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-indigo-600/25 transition-all hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-indigo-600/30 sm:w-auto"
            >
              Hemen Ücretsiz Dene
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-start">
            {PROOF_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                  <Check className="h-3 w-3 text-emerald-600" />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <div
            ref={containerRef}
            className="relative mx-auto max-w-lg select-none overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-20px_rgb(79_70_229/0.25)]"
            onMouseDown={(e) => {
              setDragging(true);
              updateFromClientX(e.clientX);
            }}
            onTouchStart={(e) => {
              setDragging(true);
              if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
            }}
          >
            <div className="relative aspect-[4/5] w-full">
              <img
                src={AFTER_URL}
                alt="Yapay zeka ile üretilmiş profesyonel reklam görseli"
                className="absolute inset-0 h-full w-full object-cover"
                draggable={false}
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${pos}%` }}
              >
                <img
                  src={BEFORE_URL}
                  alt="Orijinal amatür ürün fotoğrafı"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ width: containerRef.current?.offsetWidth ?? '100%', maxWidth: 'none' }}
                  draggable={false}
                />
              </div>

              <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                Önce
              </span>
              <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30">
                Sonra — ReklamAI
              </span>

              <div
                className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]"
                style={{ left: `${pos}%` }}
              >
                <button
                  aria-label="Karşılaştırma çizgisini kaydır"
                  className={`absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-700 shadow-xl ring-1 ring-slate-200 transition-transform ${
                    dragging ? 'scale-110' : 'hover:scale-105'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs font-medium text-slate-700 shadow-sm backdrop-blur">
                <ImageIcon className="h-4 w-4 text-indigo-500" />
                Sol taraftaki çizgiyi sürükleyin
              </div>
            </div>
          </div>

          <div className="mx-auto mt-4 flex max-w-lg items-center justify-center gap-2 text-xs text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            Gerçek işletmelerin vitrininden örnek dönüşüm
          </div>
        </div>
      </div>
    </section>
  );
}
