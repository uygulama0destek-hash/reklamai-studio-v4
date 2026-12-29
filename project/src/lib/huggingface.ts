const STORAGE_KEY = 'reklamai-hf-key';
const FLUX_ENDPOINT =
  'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell';

export function getHfKey(): string {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && stored.trim()) return stored.trim();
  return (import.meta.env.VITE_HF_TOKEN ?? '').trim();
}

export function saveHfKey(key: string): void {
  const trimmed = key.trim();
  if (trimmed) {
    localStorage.setItem(STORAGE_KEY, trimmed);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function hasHfKey(): boolean {
  return getHfKey().length > 0;
}

/** Generates a realistic commercial studio scene with FLUX.1-schnell. */
export async function generateSceneBlob(scenePrompt: string, hfToken: string): Promise<Blob> {
  const res = await fetch(FLUX_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${hfToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inputs: scenePrompt }),
  });
  if (!res.ok) {
    throw new Error(`FLUX.1-schnell sahne üretimi başarısız (${res.status})`);
  }
  const blob = await res.blob();
  if (!blob.type.startsWith('image/')) {
    throw new Error('FLUX.1-schnell görsel döndürmedi');
  }
  return blob;
}
