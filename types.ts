
export enum CreativeMode {
  NOVEL = 'NOVEL',
  PUISI = 'PUISI',
  PANTUN = 'PANTUN'
}

export interface GenerationResult {
  title: string;
  content: string;
  metadata?: any;
}

export interface NovelConfig {
  genre: string;
  premise: string;
  tone: string;
}

export interface PuisiConfig {
  theme: string;
  style: string;
}

export interface PantunConfig {
  theme: string;
}
