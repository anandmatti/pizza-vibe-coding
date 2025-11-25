export interface PizzaSpecial {
  name: string;
  ingredients: string;
  price: string;
  theme: string;
}

export enum BrandVoice {
  CASUAL = 'Casual & Friendly',
  EDGY = 'Edgy & Bold',
  WHOLESOME = 'Wholesome & Family',
  UPSCALE = 'Upscale & Elegant',
  CHAOTIC = 'Chaotic & Unhinged',
}

export interface StyleSettings {
  voice: BrandVoice;
  humorLevel: number; // 1-10
  useTrends: boolean;
}

export interface CaptionResult {
  content: string;
  tone: string;
  hashtags: string[];
}

export interface SavedCaption extends CaptionResult {
  id: string;
  timestamp: number;
}