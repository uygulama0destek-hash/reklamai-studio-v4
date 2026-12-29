import { CONCEPTS, GOAL_LABELS, FORMAT_META } from '@/lib/mockData';
import type { AdGoal, PlatformFormat } from '@/types';

export function conceptLabel(id: string): string {
  return CONCEPTS.find((c) => c.id === id)?.label ?? CONCEPTS[0].label;
}

export function formatLabelOf(format: PlatformFormat): string {
  return FORMAT_META[format].label;
}

const HEADLINES: Record<AdGoal, string[]> = {
  satis: [
    '{name} ile Farkı Hemen Hisdedin!',
    'Routine\'in Yıldızı: {name}',
    '{name} — Stoklar Hızla Tükeniyor!',
  ],
  bilinirlik: [
    'Herkes {name}\'den Konuşuyor',
    '{name} ile Tanışın: Sıradan Bir Gün Değil',
    'Yeni Favoriniz {name} mi? Keşfedin!',
  ],
  indirim: [
    'Son Gün! {name}\'de Büyük İndirim',
    '{name} Şimdi Çok Daha Uygun',
    'Fırsat Kaçmaz: {name} İndirimde!',
  ],
};

const BODY_BY_GOAL: Record<AdGoal, (name: string, audience: string) => string> = {
  satis: (n, a) =>
    `${n}, ${a || 'senin için'} tasarlandı. Bugün hazır — tıkla, keşfet ve sepete ekle. Sınırlı stok!`,
  bilinirlik: (n, a) =>
    `${a || 'Topluluğumuz'} arasında hızla yayılan ${n}, farkı ilk elden yaşatıyor. Detaylar profilimizde.`,
  indirim: (n, a) =>
    `${n} şimdi indirimde! ${a || 'Sana özel'} fırsatları kaçırmak istemiyorsan acele et — kampanya yakında sona eriyor.`,
};

const HASHTAG_POOL: Record<AdGoal, string[]> = {
  satis: ['satış', 'fırsat', 'hemenal', 'keşfet', 'indirimliürün', 'kalite'],
  bilinirlik: ['yenibiri', 'keşfet', 'marka', 'tendans', 'ilham', 'gündem'],
  indirim: ['indirim', 'kampanya', 'songün', 'fırsat', 'avantajlıfiyat', 'kaçırma'],
};

function seedFrom(name: string, format: PlatformFormat, concept: string): number {
  const raw = `${name}|${format}|${concept}`;
  let h = 0;
  for (let i = 0; i < raw.length; i++) {
    h = (h * 31 + raw.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function generateCopy(
  productName: string,
  audience: string,
  goal: AdGoal,
  format: PlatformFormat,
  concept: string
): { headline: string; description: string; hashtags: string[] } {
  const name = productName.trim() || 'Ürününüz';
  const seed = seedFrom(name, format, concept);

  const heads = HEADLINES[goal];
  const headline = heads[seed % heads.length].replace('{name}', name);

  const description = BODY_BY_GOAL[goal](name, audience.trim());

  const pool = HASHTAG_POOL[goal];
  const base = pool
    .slice(seed % pool.length)
    .concat(pool)
    .slice(0, 6)
    .map((h) => `#${h}`);
  const hashtags = Array.from(new Set(base)).slice(0, 6);

  return { headline, description, hashtags };
}
