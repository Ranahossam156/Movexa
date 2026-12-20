import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';
import { storage, STORAGE_KEYS } from '../storage/storage';
import en from './locales/en.json';
import ar from './locales/ar.json';

export type SupportedLanguage = 'en' | 'ar';

export const initI18n = async () => {
  if (I18nManager.isRTL) {
    I18nManager.allowRTL(false);
    I18nManager.forceRTL(false);
  }

  const savedLang = (await storage.getItem(
    STORAGE_KEYS.LANGUAGE,
  )) as SupportedLanguage | null;
  const lng: SupportedLanguage = savedLang ?? 'en';

  await i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    lng,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  });
};

export const changeAppLanguage = async (lang: SupportedLanguage) => {
  await storage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  await i18n.changeLanguage(lang);
};

export default i18n;
