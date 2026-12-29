import type { AdGoal, PlatformFormat, Scenario } from '@/types';

export const SAMPLE_SCENARIOS: Scenario[] = [
  {
    imageUrl:
      'https://images.pexels.com/photos/38811155/pexels-photo-38811155.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    productName: 'Bloom Kahve — Fil Okur Kahve Çekirdeği',
    audienceLabel: 'Genç profesyoneller',
    goal: 'satis' as AdGoal,
  },
  {
    imageUrl:
      'https://images.pexels.com/photos/13516791/pexels-photo-13516791.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    productName: 'Lumia Cilt Bakım Serumu',
    audienceLabel: '25-40 yaş anneler',
    goal: 'bilinirlik' as AdGoal,
  },
  {
    imageUrl:
      'https://images.pexels.com/photos/18708750/pexels-photo-18708750.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    productName: 'Noir El Kremi',
    audienceLabel: 'Lüks tüketici segmenti',
    goal: 'indirim' as AdGoal,
  },
];

export const GOAL_LABELS: Record<AdGoal, string> = {
  satis: 'Satış Odaklı',
  bilinirlik: 'Marka Bilinirliği',
  indirim: 'İndirim Duyurusu',
};

export const GOAL_BADGE_STYLES: Record<AdGoal, string> = {
  satis: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  bilinirlik: 'bg-amber-50 text-amber-700 ring-amber-200',
  indirim: 'bg-rose-50 text-rose-700 ring-rose-200',
};

export interface FormatMeta {
  ratio: string;
  label: string;
  className: string;
  hint: string;
}

export const FORMAT_META: Record<PlatformFormat, FormatMeta> = {
  post: {
    ratio: '1:1',
    label: 'Instagram Post',
    className: 'aspect-square',
    hint: 'Kare — akış gönderileri için ideal',
  },
  story: {
    ratio: '9:16',
    label: 'Instagram Story / Reels',
    className: 'aspect-[9/16]',
    hint: 'Dikey — tam ekran hikayeler için',
  },
  banner: {
    ratio: '16:9',
    label: 'Web Banner',
    className: 'aspect-video',
    hint: 'Yatay — web sitesi ve reklam ağları',
  },
};

export interface ConceptMeta {
  id: string;
  label: string;
  description: string;
  gradient: string;
  ring: string;
  emojiBg: string;
}

export const CONCEPTS: ConceptMeta[] = [
  {
    id: 'minimal',
    label: 'Minimalist Stüdyo',
    description: 'Temiz fon, yumuşak gölgeler',
    gradient: 'from-slate-100 to-slate-200',
    ring: 'peer-checked:ring-indigo-500 peer-checked:border-indigo-500',
    emojiBg: 'bg-slate-200/70',
  },
  {
    id: 'marble',
    label: 'Lüks Mermer & Gün Işığı',
    description: 'Premium his, sıcak ışık',
    gradient: 'from-amber-50 to-stone-200',
    ring: 'peer-checked:ring-amber-500 peer-checked:border-amber-500',
    emojiBg: 'bg-amber-100',
  },
  {
    id: 'wood',
    label: 'Doğal Ahşap & Bitkiler',
    description: 'Organik, sıcak atmosfer',
    gradient: 'from-emerald-50 to-emerald-100',
    ring: 'peer-checked:ring-emerald-500 peer-checked:border-emerald-500',
    emojiBg: 'bg-emerald-100',
  },
  {
    id: 'neon',
    label: 'Neon & Modern',
    description: 'Genç, enerjik, iddialı',
    gradient: 'from-cyan-200 via-fuchsia-300 to-rose-300',
    ring: 'peer-checked:ring-fuchsia-500 peer-checked:border-fuchsia-500',
    emojiBg: 'bg-fuchsia-100',
  },
  {
    id: 'cafe',
    label: 'Cafe / Yaşam Alanı',
    description: 'Samimi, günlük kullanım hissi',
    gradient: 'from-orange-50 to-orange-100',
    ring: 'peer-checked:ring-orange-500 peer-checked:border-orange-500',
    emojiBg: 'bg-orange-100',
  },
];
