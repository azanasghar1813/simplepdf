export interface LanguageDefinition {
  code: string;
  locale: string;
  name: string;
  nativeName: string;
  countryCode: string;
  isRTL: boolean;
  isEnabled: boolean;
  isPublished: boolean;
}

export const ALL_LANGUAGES: Record<string, LanguageDefinition> = {
  en: { code: 'en', locale: 'en-US', name: 'English', nativeName: 'English', countryCode: 'US', isRTL: false, isEnabled: true, isPublished: true },
  es: { code: 'es', locale: 'es-ES', name: 'Spanish', nativeName: 'Español', countryCode: 'ES', isRTL: false, isEnabled: true, isPublished: true },
  pt: { code: 'pt', locale: 'pt-BR', name: 'Portuguese', nativeName: 'Português', countryCode: 'BR', isRTL: false, isEnabled: true, isPublished: true },
  de: { code: 'de', locale: 'de-DE', name: 'German', nativeName: 'Deutsch', countryCode: 'DE', isRTL: false, isEnabled: true, isPublished: true },
  fr: { code: 'fr', locale: 'fr-FR', name: 'French', nativeName: 'Français', countryCode: 'FR', isRTL: false, isEnabled: true, isPublished: true },
  ar: { code: 'ar', locale: 'ar-SA', name: 'Arabic', nativeName: 'العربية', countryCode: 'SA', isRTL: true, isEnabled: true, isPublished: true },
  hi: { code: 'hi', locale: 'hi-IN', name: 'Hindi', nativeName: 'हिन्दी', countryCode: 'IN', isRTL: false, isEnabled: true, isPublished: true },
  ur: { code: 'ur', locale: 'ur-PK', name: 'Urdu', nativeName: 'اردو', countryCode: 'PK', isRTL: true, isEnabled: true, isPublished: true },
};

export const DEFAULT_LANGUAGE = 'en';

export function getPublishedLanguages(): LanguageDefinition[] {
  return Object.values(ALL_LANGUAGES).filter((l) => l.isEnabled && l.isPublished);
}

export function isRTL(langCode: string): boolean {
  return Boolean(ALL_LANGUAGES[langCode]?.isRTL);
}

export function isPublishedLanguage(langCode: string): boolean {
  return Boolean(ALL_LANGUAGES[langCode]?.isEnabled && ALL_LANGUAGES[langCode]?.isPublished);
}
