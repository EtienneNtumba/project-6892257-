import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

const LANGUAGE_STORAGE_KEY = 'preferred_language';

export const useLanguage = () => {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  };

  return {
    currentLanguage: i18n.language,
    changeLanguage,
    t,
  };
};