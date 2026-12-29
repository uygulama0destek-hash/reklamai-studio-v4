import { Upload, Palette, Rocket } from 'lucide-react';

const STEPS = [
  {
    icon: Upload,
    step: '1',
    title: 'Ürününüzü Yükleyin',
    desc: 'Telefonla çekilmiş basit bir fotoğraf yeterli. Yapay zeka ürünü otomatik olarak arka plandan ayırır.',
  },
  {
    icon: Palette,
    step: '2',
    title: 'Konsept Seçin',
    desc: 'Minimalist stüdyodan lüks mermer atmosferine; markanıza uyan sahneyi ve reklam formatını belirleyin.',
  },
  {
    icon: Rocket,
    step: '3',
    title: 'Reklamınız Hazır',
    desc: 'Saniyeler içinde stüdyo kalitesinde görseliniz ve satış odaklı Türkçe reklam metniniz hazır.',
  },
];

export function HowItWorks() {
  return (
    <section id="nasil-calisir" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-600 ring-1 ring-indigo-100">
            3 Kolay Adım
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.2]">
            Nasıl Çalışır?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
            Tasarım bilgisi ya da pahalı ekipman gerekmez. Üç adımda reklamınız hazır.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="group relative rounded-2xl border border-slate-100 bg-slate-50/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-100 hover:bg-white hover:shadow-[0_16px_40px_-16px_rgb(79_70_229/0.2)]"
            >
              <span className="absolute right-6 top-6 text-5xl font-extrabold text-slate-100 transition-colors group-hover:text-indigo-100">
                {s.step}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-600/20">
                <s.icon className="h-6 w-6 text-white" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
