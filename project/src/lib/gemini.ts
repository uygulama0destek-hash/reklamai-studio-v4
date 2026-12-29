import type { AdGoal, PlatformFormat } from '@/types';

const STORAGE_KEY = 'reklamai-gemini-key';
const ENDPOINT =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

export function getStoredApiKey(): string {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && stored.trim()) return stored.trim();
  return (import.meta.env.VITE_GEMINI_API_KEY ?? '').trim();
}

export function saveApiKey(key: string): void {
  const trimmed = key.trim();
  if (trimmed) {
    localStorage.setItem(STORAGE_KEY, trimmed);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function hasApiKey(): boolean {
  return getStoredApiKey().length > 0;
}

const GOAL_INSTRUCTIONS: Record<AdGoal, string> = {
  satis: 'Satışa odaklan, acil eylem çağrısı kullan.',
  bilinirlik: 'Marka bilinirliğine odaklan, merak uyandırıcı ve paylaşılabilir bir dil kullan.',
  indirim: 'İndirim/kaçırma hissini öne çıkar, acele ettir.',
};

const FORMAT_INSTRUCTIONS: Record<PlatformFormat, string> = {
  post: 'Instagram akış gönderisi için (kısa-orta uzunluk).',
  story: 'Instagram Story/Reels için (çok kısa ve vurucu).',
  banner: 'Web banner için (tek cümlelik kısa mesaj).',
};

interface GeminiPart {
  text?: string;
}

interface GeminiResponse {
  candidates?: { content?: { parts?: GeminiPart[] } }[];
  error?: { message?: string; status?: string };
}

export interface GeneratedCopy {
  headline: string;
  description: string;
  hashtags: string[];
}

function parseCopy(json: string): GeneratedCopy {
  const cleaned = json
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const parsed: unknown = JSON.parse(cleaned);
  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error('Beklenmeyen yanıt biçimi');
  }
  const obj = parsed as Record<string, unknown>;
  const headline = typeof obj.headline === 'string' ? obj.headline.trim() : '';
  const description = typeof obj.description === 'string' ? obj.description.trim() : '';
  const hashtags = Array.isArray(obj.hashtags)
    ? obj.hashtags.filter((h): h is string => typeof h === 'string' && h.trim().length > 0)
    : [];
  if (!headline || !description || hashtags.length === 0) {
    throw new Error('Eksik reklam metni alanları');
  }
  return {
    headline,
    description,
    hashtags: hashtags.map((h) => (h.startsWith('#') ? h : `#${h}`)),
  };
}

export async function generateAdCopyWithGemini(opts: {
  apiKey: string;
  productName: string;
  audience: string;
  goal: AdGoal;
  format: PlatformFormat;
  conceptLabel: string;
}): Promise<GeneratedCopy> {
  const prompt = [
    'Sen deneyimli bir Türk pazarlama metin yazarısın.',
    `Ürün: ${opts.productName}`,
    opts.audience ? `Hedef kitle: ${opts.audience}` : '',
    `Reklam amacı: ${GOAL_INSTRUCTIONS[opts.goal]}`,
    `Platform: ${FORMAT_INSTRUCTIONS[opts.format]}`,
    `Görsel konsepti: ${opts.conceptLabel}`,
    'Şunları üret: 1) Dikkat çekici kısa bir başlık, 2) Instagram/Facebook için satış odaklı açıklama metni (2-4 cümle, emojiler olabilir), 3) 5-8 adet hashtag.',
    'SADECE şu biçimde ham JSON döndür, başka hiçbir metin veya markdown ekleme: {"headline": "...", "description": "...", "hashtags": ["...", "..."]}',
  ]
    .filter(Boolean)
    .join('\n');

  const res = await fetch(`${ENDPOINT}?key=${encodeURIComponent(opts.apiKey)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!res.ok) {
    throw new Error(`Gemini isteği başarısız (${res.status})`);
  }

  const data: GeminiResponse = await res.json();
  if (data.error) {
    throw new Error(data.error.message ?? 'Gemini hatası');
  }
  const text = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? '')
    .join('');
  if (!text) throw new Error('Gemini boş yanıt döndürdü');
  return parseCopy(text);
}
