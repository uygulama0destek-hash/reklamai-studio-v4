import type { PlatformFormat } from '@/types';

export const CONCEPT_PROMPTS: Record<string, string> = {
  minimal:
    'clean minimalist studio backdrop, seamless light grey background, soft even lighting with gentle shadows, premium commercial product photography, ultra sharp focus, high resolution',
  marble:
    'luxury white marble countertop with warm natural sunlight and soft shadows, elegant premium atmosphere, subtle golden highlights, commercial product photography, ultra sharp focus, high resolution',
  wood: 'natural rustic wooden table surrounded by green plants, warm daylight, organic cozy atmosphere, commercial product photography, ultra sharp focus, high resolution',
  neon: 'modern neon-lit scene with vibrant cyan and pink neon lights, dark futuristic background, glossy reflective surface, bold energetic commercial product photography, ultra sharp focus, high resolution',
  cafe: 'cozy cafe table with warm ambient lighting, blurred coffee shop background, inviting lifestyle scene, commercial product photography, ultra sharp focus, high resolution',
};

export const CONCEPT_SCENE_PROMPTS: Record<string, string> = {
  minimal:
    'empty minimalist architectural studio pedestal with soft spotlight, clean seamless backdrop, minimalist commercial photography backdrop, blurred background, no objects on table, empty center surface, 8k',
  marble:
    'empty luxury white marble countertop with warm sunlight, minimalist commercial photography backdrop, blurred background, no objects on table, empty center surface, 8k',
  wood: 'empty dark rustic wooden cafe table with warm bokeh lights in background, commercial product photography surface, no items on table, blurred background, empty center surface, 8k',
  neon: 'empty glossy dark slate surface with vibrant indigo and cyan neon glow reflections, futuristic commercial photography backdrop, no objects on table, empty center surface, 8k',
  cafe: 'empty warm espresso-toned cafe table with soft bokeh lights in background, sunlit commercial photography surface, no items on table, blurred background, empty center surface, 8k',
};

export const FORMAT_HINTS: Record<PlatformFormat, string> = {
  post: 'square 1:1 composition',
  story: 'vertical 9:16 composition',
  banner: 'wide horizontal 16:9 composition',
};

export const FORMAT_DIMENSIONS: Record<PlatformFormat, { width: number; height: number }> = {
  post: { width: 1024, height: 1024 },
  story: { width: 720, height: 1280 },
  banner: { width: 1280, height: 720 },
};
