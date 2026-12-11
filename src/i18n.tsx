import { createContext, useContext, useEffect, type ReactNode } from 'react';

export type Locale = 'id';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (idText: string, _enText?: string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'id',
  setLocale: () => {},
  t: (idText) => idText,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = 'id';
    }
  }, []);

  const t = (idText: string, _enText?: string) => idText;

  return (
    <I18nContext.Provider value={{ locale: 'id', setLocale: () => {}, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
