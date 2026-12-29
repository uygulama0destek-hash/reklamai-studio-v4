export type AdGoal = 'satis' | 'bilinirlik' | 'indirim';

export type PlatformFormat = 'post' | 'story' | 'banner';

export interface ProductInfo {
  name: string;
  audience: string;
  goal: AdGoal;
}

export interface AdResult {
  headline: string;
  description: string;
  hashtags: string[];
  imageUrl: string;
  productName: string;
  goal: AdGoal;
  conceptLabel: string;
  formatLabel: string;
}

export interface Scenario {
  imageUrl: string;
  productName: string;
  audienceLabel: string;
  goal: AdGoal;
}
