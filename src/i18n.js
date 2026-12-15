import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import mr from './locales/mr.json';

const savedLanguage = localStorage.getItem('academy-language');

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, mr: { translation: mr } },
  lng: savedLanguage === 'mr' ? 'mr' : 'en',
  fallbackLng: 'en',
  keySeparator: false,
  interpolation: { escapeValue: false },
});

i18n.on('languageChanged', (language) => localStorage.setItem('academy-language', language));

export default i18n;
