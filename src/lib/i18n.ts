import type { Language } from '@/context/LanguageContext';

/**
 * Helper function to select content based on language
 * Returns the Arabic version if language is 'ar' and the field exists,
 * otherwise returns the English version
 */
export function getLocalizedText(
  englishText: string | undefined | null,
  arabicText: string | undefined | null,
  language: Language
): string {
  if (language === 'ar' && arabicText) {
    return arabicText;
  }
  return englishText || '';
}

/**
 * Helper to get localized content from an object with _ar fields
 */
export function getLocalized<T extends Record<string, any>>(
  obj: T,
  field: string,
  language: Language
): string {
  const englishField = obj[field] as string | undefined;
  const arabicField = obj[`${field}_ar`] as string | undefined;
  return getLocalizedText(englishField, arabicField, language);
}
