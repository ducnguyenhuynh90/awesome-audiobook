export type SupportedLanguage = 'vi' | 'en' | 'fr' | 'es' | 'ja' | 'ko' | 'zh';

export interface BookSection {
  id: string;
  title: string;
  text: string;
  keywords: string[];
}

export interface BookSummary {
  bookTitle: string;
  author: string;
  language: SupportedLanguage;
  synopsis: string;
  sections: BookSection[];
}

export interface SectionAudio {
  sectionId: string;
  audioBase64: string;
  mimeType: 'audio/wav';
}

export interface UnsplashImage {
  id: string;
  url: string;
  thumbUrl: string;
  altDescription: string;
  credit: { name: string; link: string };
}

export interface SectionImages {
  sectionId: string;
  images: UnsplashImage[];
}

export type GenerationStep = 'idle' | 'summary' | 'tts' | 'images' | 'done' | 'error';

export interface GenerationState {
  step: GenerationStep;
  summary: BookSummary | null;
  audios: SectionAudio[];
  images: SectionImages[];
  error: string | null;
}

export const LANGUAGE_CONFIG: Record<SupportedLanguage, { label: string; locale: string }> = {
  vi: { label: 'Tiếng Việt', locale: 'Vietnamese' },
  en: { label: 'English', locale: 'English' },
  fr: { label: 'Français', locale: 'French' },
  es: { label: 'Español', locale: 'Spanish' },
  ja: { label: '日本語', locale: 'Japanese' },
  ko: { label: '한국어', locale: 'Korean' },
  zh: { label: '中文', locale: 'Chinese (Simplified)' },
};
