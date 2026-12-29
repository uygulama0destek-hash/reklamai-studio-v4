import { Sparkles, Zap } from 'lucide-react';

export function CTA() {
  return (
    <section className="bg-white pb-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-700 px-6 py-16 text-center shadow-[0_32px_80px_-24px_rgb(79_70_229/0.5)] sm:px-16">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
          <div className="relative">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <Zap className="h-7 w-7 text-amber-300" />
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl sm:leading-[1.2]">
              İlk Reklamınızı Ücretsiz Üretmeye Hazır mısınız?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-indigo-100">
              Kredi kartı gerekmez. 3 ücretsiz kredi ile hemen bugün ilk stüdyo kalitesinde
              reklamınızı oluşturun.
            </p>
            <a
              href="#studio"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-indigo-700 shadow-xl transition-all hover:-translate-y-0.5 hover:shadow-2xl"
            >
              <Sparkles className="h-5 w-5" />
              Hemen Ücretsiz Dene
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
