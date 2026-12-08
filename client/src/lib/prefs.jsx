import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translate } from '../i18n/strings';

const PrefsContext = createContext(null);
const read = (k, fallback) => {
  try {
    return localStorage.getItem(k) ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (k, v) => {
  try {
    v ? localStorage.setItem(k, v) : localStorage.removeItem(k);
  } catch {
    /* ignore */
  }
};

let urduFontLoaded = false;
function loadUrduFont() {
  if (urduFontLoaded) return;
  urduFontLoaded = true;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap';
  document.head.appendChild(link);
}

export function PrefsProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = read('qa-lang', null);
    return ['en', 'roman', 'ur'].includes(saved) ? saved : 'en';
  });
  const [province, setProvinceState] = useState(() => read('qa-province', ''));
  const [theme, setThemeState] = useState(() => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'));

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang === 'ur' ? 'ur' : lang === 'roman' ? 'ur-Latn' : 'en';
    html.dir = lang === 'ur' ? 'rtl' : 'ltr';
    if (lang === 'ur') loadUrduFont();
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const setLang = useCallback((l) => {
    setLangState(l);
    write('qa-lang', l);
  }, []);
  const setProvince = useCallback((p) => {
    setProvinceState(p);
    write('qa-province', p);
  }, []);
  const toggleTheme = useCallback(() => {
    setThemeState((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      write('qa-theme', next);
      return next;
    });
  }, []);

  const value = useMemo(() => {
    const t = (key, vars) => translate(lang, key, vars);
    /** Pick a localised field from an i18n object, falling back to English. */
    const pick = (i18n, field) => {
      const v = i18n?.[lang]?.[field];
      const hasValue = Array.isArray(v) ? v.length > 0 : !!v;
      if (hasValue) return { value: v, fallback: false };
      const en = i18n?.en?.[field];
      return { value: en ?? (Array.isArray(v) ? [] : ''), fallback: lang !== 'en' && !!(Array.isArray(en) ? en.length : en) };
    };
    const tx = (i18n, field) => pick(i18n, field).value;
    return { lang, setLang, province, setProvince, theme, toggleTheme, t, tx, pick, rtl: lang === 'ur' };
  }, [lang, province, theme, setLang, setProvince, toggleTheme]);

  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error('usePrefs must be used inside PrefsProvider');
  return ctx;
}

export const PROVINCES = [
  { id: 'punjab', en: 'Punjab', roman: 'Punjab', ur: 'پنجاب' },
  { id: 'sindh', en: 'Sindh', roman: 'Sindh', ur: 'سندھ' },
  { id: 'kp', en: 'Khyber Pakhtunkhwa', roman: 'Khyber Pakhtunkhwa', ur: 'خیبر پختونخوا' },
  { id: 'balochistan', en: 'Balochistan', roman: 'Balochistan', ur: 'بلوچستان' },
  { id: 'ict', en: 'Islamabad (ICT)', roman: 'Islamabad (ICT)', ur: 'اسلام آباد' },
];

export function provinceName(id, lang = 'en') {
  if (id === 'federal') return { en: 'Federal', roman: 'Wafaqi', ur: 'وفاقی' }[lang];
  const p = PROVINCES.find((x) => x.id === id);
  return p ? p[lang] : id;
}
