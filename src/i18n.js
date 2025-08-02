import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import UZB from './lang/uz.json';
import RUS from './lang/ru.json';
import ENG from './lang/en.json';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: ENG,
    },
    ru: {
      translation: RUS,
    },
    uz: {
      translation: UZB,
    },
  },
  lng: 'en',
});
