import { removeBackground } from '@imgly/background-removal';
import type { PlatformFormat } from '@/types';
import { CONCEPT_SCENE_PROMPTS, FORMAT_DIMENSIONS } from './scenes';
import { generateSceneBlob, getHfKey } from './huggingface';

/* Empty tabletop / podium surfaces only — no objects competing with the product. */
const CONCEPT_BACKDROPS: Record<string, string[]> = {
  minimal: [
    'https://images.pexels.com/photos/7897470/pexels-photo-7897470.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/7135007/pexels-photo-7135007.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
  ],
  marble: [
    'https://images.pexels.com/photos/7911705/pexels-photo-7911705.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/3847501/pexels-photo-3847501.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/6634141/pexels-photo-6634141.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
  ],
  wood: [
    'https://images.pexels.com/photos/6166369/pexels-photo-6166369.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/8490264/pexels-photo-8490264.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/628233/pexels-photo-628233.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
  ],
  neon: [
    'https://images.pexels.com/photos/9488178/pexels-photo-9488178.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/32584470/pexels-photo-32584470.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/15680091/pexels-photo-15680091.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
  ],
  cafe: [
    'https://images.pexels.com/photos/31124637/pexels-photo-31124637.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/279768/pexels-photo-279768.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
    'https://images.pexels.com/photos/8495947/pexels-photo-8495947.jpeg?auto=compress&cs=tinysrgb&h=1300&w=2000',
  ],
};

export interface ComposeAdOptions {
  uploadedImage: string;
  concept: string;
  format: PlatformFormat;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!src.startsWith('data:') && !src.startsWith('blob:')) img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Görsel yüklenemedi: ${src.slice(0, 60)}`));
    img.src = src;
  });
}

function dataUriToBlob(dataUri: string): Blob {
  const [meta, data] = dataUri.split(',');
  const mime = meta.match(/data:(.*?);/)?.[1] ?? 'image/png';
  const binary = atob(data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

/** Downscales large uploads so the on-device model stays fast. */
async function resizeForRemoval(dataUri: string, maxDim: number): Promise<Blob> {
  const img = await loadImage(dataUri);
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  if (scale === 1) return dataUriToBlob(dataUri);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.width * scale);
  canvas.height = Math.round(img.height * scale);
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  return blob ?? dataUriToBlob(canvas.toDataURL('image/png'));
}

/** Finds the non-transparent bounding box so empty padding doesn't float the product. */
function trimTransparentBounds(img: HTMLImageElement): {
  x: number;
  y: number;
  w: number;
  h: number;
} {
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext('2d')!;
  ctx.drawImage(img, 0, 0);
  let data: Uint8ClampedArray;
  try {
    data = ctx.getImageData(0, 0, c.width, c.height).data;
  } catch {
    return { x: 0, y: 0, w: img.width, h: img.height };
  }
  let minX = c.width;
  let minY = c.height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < c.height; y++) {
    for (let x = 0; x < c.width; x++) {
      if (data[(y * c.width + x) * 4 + 3] > 16) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return { x: 0, y: 0, w: img.width, h: img.height };
  return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}

async function loadBackdrop(concept: string): Promise<HTMLImageElement> {
  const urls = CONCEPT_BACKDROPS[concept] ?? CONCEPT_BACKDROPS.minimal;
  const shuffled = [...urls].sort(() => Math.random() - 0.5);
  for (const url of shuffled) {
    try {
      return await loadImage(url);
    } catch {
      // Try the next photo for this concept.
    }
  }
  return loadImage(gradientBackdrop(concept));
}

/** Last-resort rich gradient (never a flat solid color). */
function gradientBackdrop(concept: string): string {
  const canvas = document.createElement('canvas');
  canvas.width = 2000;
  canvas.height = 2000;
  const ctx = canvas.getContext('2d')!;
  const palettes: Record<string, [string, string, string]> = {
    minimal: ['#faf7f1', '#efe9df', '#cfc6b8'],
    marble: ['#fdfaf3', '#f6ecd9', '#e2cf9f'],
    wood: ['#8f6844', '#6f4e37', '#4a3322'],
    neon: ['#0b1020', '#1e2a4a', '#0a0e1a'],
    cafe: ['#6f4e37', '#54382a', '#2f2118'],
  };
  const [a, b, c] = palettes[concept] ?? palettes.minimal;
  const grad = ctx.createRadialGradient(700, 600, 200, 1000, 1000, 1500);
  grad.addColorStop(0, a);
  grad.addColorStop(0.6, b);
  grad.addColorStop(1, c);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 2000, 2000);
  return canvas.toDataURL('image/png');
}

/**
 * Full pipeline: client-side AI background removal, a FLUX-generated empty
 * studio scene when a HF token is available, otherwise real empty-surface
 * photography — composited full-bleed with layered grounded contact shadows.
 */
export async function composeProductAdImage(opts: ComposeAdOptions): Promise<string> {
  const { width, height } = FORMAT_DIMENSIONS[opts.format];
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas desteklenmiyor');

  const productBlob = await resizeForRemoval(opts.uploadedImage, 1024);
  const cutoutBlob = await removeBackground(productBlob, {
    device: 'gpu',
    model: 'isnet_fp16',
    output: { format: 'image/png' },
  });
  const cutoutImg = await loadImage(URL.createObjectURL(cutoutBlob));

  let sceneImg: HTMLImageElement | null = null;
  const hfToken = getHfKey();
  if (hfToken) {
    try {
      const scenePrompt =
        CONCEPT_SCENE_PROMPTS[opts.concept] ?? CONCEPT_SCENE_PROMPTS.minimal;
      const sceneBlob = await generateSceneBlob(scenePrompt, hfToken);
      sceneImg = await loadImage(URL.createObjectURL(sceneBlob));
    } catch (err) {
      console.error('[ReklamAI] Hugging Face sahne üretimi başarısız:', err);
    }
  }
  if (!sceneImg) {
    sceneImg = await loadBackdrop(opts.concept);
  }

  // Scene: scale to cover the full canvas, center-crop.
  const cover = Math.max(width / sceneImg.width, height / sceneImg.height);
  const sceneW = sceneImg.width * cover;
  const sceneH = sceneImg.height * cover;
  ctx.drawImage(sceneImg, (width - sceneW) / 2, (height - sceneH) / 2, sceneW, sceneH);

  // Trim transparent padding so the product sits exactly where we draw it.
  const box = trimTransparentBounds(cutoutImg);
  const srcW = Math.max(1, box.w);
  const srcH = Math.max(1, box.h);

  // Product: prominent, centered on the table zone of the scene.
  const maxW = width * 0.6;
  const maxH = height * 0.56;
  const fit = Math.min(maxW / srcW, maxH / srcH);
  const prodW = srcW * fit;
  const prodH = srcH * fit;
  const prodX = (width - prodW) / 2;
  const prodY = height * 0.54 - prodH * 0.5;
  const baseY = prodY + prodH;

  const s = Math.min(width, height) / 1080;

  // Layer 1: wide soft ambient occlusion under the product.
  ctx.save();
  ctx.filter = 'blur(18px)';
  ctx.fillStyle = 'rgba(45,35,25,0.30)';
  ctx.beginPath();
  ctx.ellipse(width / 2, baseY - 4 * s, prodW * 0.55, 34 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  // Layer 2: tighter, darker core touching the base edge.
  ctx.filter = 'blur(8px)';
  ctx.fillStyle = 'rgba(30,22,14,0.38)';
  ctx.beginPath();
  ctx.ellipse(width / 2, baseY - 2 * s, prodW * 0.38, 18 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  // Layer 3: crisp contact line where the product meets the surface.
  ctx.filter = 'blur(3px)';
  ctx.fillStyle = 'rgba(20,14,8,0.42)';
  ctx.beginPath();
  ctx.ellipse(width / 2, baseY - s, prodW * 0.26, 8 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Product: subtle lighting blend + drop shadow for depth.
  ctx.save();
  ctx.shadowColor = 'rgba(20,14,8,0.30)';
  ctx.shadowBlur = 30 * s;
  ctx.shadowOffsetY = 12 * s;
  ctx.filter = 'brightness(1.03) contrast(1.04) saturate(1.02)';
  ctx.drawImage(cutoutImg, box.x, box.y, srcW, srcH, prodX, prodY, prodW, prodH);
  ctx.restore();

  return canvas.toDataURL('image/png');
}
