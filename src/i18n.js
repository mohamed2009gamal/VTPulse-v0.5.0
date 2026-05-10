import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import enCommon from './locales/en/common.json';
import arCommon from './locales/ar/common.json';
import esCommon from './locales/es/common.json';
import frCommon from './locales/fr/common.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    lng: 'en',
    supportedLngs: ['en', 'ar', 'es', 'fr'],
    ns: ['common'],
    defaultNS: 'common',
    debug: process.env.NODE_ENV === 'development',
    interpolation: {
      escapeValue: false
    },
    resources: {
      en: {
        common: enCommon
      },
      ar: {
        common: arCommon
      },
      es: {
        common: esCommon
      },
      fr: {
        common: frCommon
      }
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    },
    react: {
      useSuspense: false
    },
    load: 'languageOnly'
  }, (err) => {
    if (err) {
      console.error('i18next initialization error:', err);
    }
  });

export default i18n;

