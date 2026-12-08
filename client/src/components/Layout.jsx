import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Globe, MapPin, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { usePrefs, PROVINCES } from '../lib/prefs';
import { LANGS } from '../i18n/strings';
import { Disclaimer } from './ui';

const NAV = [
  ['/rights', 'nav.rights'],
  ['/laws', 'nav.laws'],
  ['/police', 'nav.police'],
  ['/crimes', 'nav.crimes'],
  ['/check', 'nav.checker'],
  ['/quiz', 'nav.quiz'],
];

export function Logo({ className = '' }) {
  const { t } = usePrefs();
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label={`${t('brand.name')} — ${t('nav.home')}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9 flex-none" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#0b1f3a" />
        <path d="M32 13v34M20 47h24M18 22h28" stroke="#5eead4" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M18 22l-6 13a7 7 0 0 0 12 0zM46 22l-6 13a7 7 0 0 0 12 0z" fill="#93c5fd" />
      </svg>
      <span className="leading-tight">
        <span className="block text-lg font-extrabold text-navy-950 dark:text-white">{t('brand.name')}</span>
      </span>
    </Link>
  );
}

function LanguageSelect({ id }) {
  const { lang, setLang, t } = usePrefs();
  return (
    <div className="flex items-center gap-1.5">
      <Globe className="h-4 w-4 text-navy-500 dark:text-slate-400" aria-hidden="true" />
      <label htmlFor={id} className="sr-only">{t('pref.language')}</label>
      <select id={id} value={lang} onChange={(e) => setLang(e.target.value)} className="rounded-lg border border-navy-200 bg-white py-1.5 ps-2 pe-7 text-sm font-semibold text-navy-900 dark:border-white/15 dark:bg-navy-950 dark:text-slate-100">
        {LANGS.map((l) => (
          <option key={l.id} value={l.id}>{l.label}</option>
        ))}
      </select>
    </div>
  );
}

function ProvinceSelect({ id }) {
  const { province, setProvince, t, lang } = usePrefs();
  return (
    <div className="flex items-center gap-1.5">
      <MapPin className="h-4 w-4 text-navy-500 dark:text-slate-400" aria-hidden="true" />
      <label htmlFor={id} className="sr-only">{t('pref.province')}</label>
      <select id={id} value={province} onChange={(e) => setProvince(e.target.value)} className="max-w-[11rem] rounded-lg border border-navy-200 bg-white py-1.5 ps-2 pe-7 text-sm font-semibold text-navy-900 dark:border-white/15 dark:bg-navy-950 dark:text-slate-100">
        <option value="">{t('pref.allPakistan')}</option>
        {PROVINCES.map((p) => (
          <option key={p.id} value={p.id}>{p[lang]}</option>
        ))}
      </select>
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme, t } = usePrefs();
  const dark = theme === 'dark';
  return (
    <button type="button" onClick={toggleTheme} className="btn-ghost p-2" aria-label={dark ? t('pref.light') : t('pref.dark')} title={dark ? t('pref.light') : t('pref.dark')}>
      {dark ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
    </button>
  );
}

const linkCls = ({ isActive }) =>
  `whitespace-nowrap rounded-lg px-3 py-2 text-[0.95rem] font-semibold transition ${
    isActive ? 'bg-navy-100 text-navy-950 dark:bg-white/10 dark:text-white' : 'text-slate-600 hover:text-navy-950 dark:text-slate-300 dark:hover:text-white'
  }`;

function Header() {
  const { t } = usePrefs();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => void (document.body.style.overflow = '');
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-ink/90">
      <div className="hidden bg-navy-950 text-white md:block">
        <div className="container-page flex h-11 items-center gap-4 text-sm">
          <p className="font-semibold text-teal-300">{t('brand.tagline')}</p>
          <div className="ms-auto flex items-center gap-4 [&_select]:border-white/20 [&_select]:bg-navy-900 [&_select]:text-white [&_svg]:text-teal-300">
            <LanguageSelect id="lang-desktop" />
            <ProvinceSelect id="prov-desktop" />
          </div>
        </div>
      </div>
      <div className="container-page flex h-16 items-center gap-3">
        <Logo />
        <nav aria-label="Main" className="ms-4 hidden flex-1 items-center gap-0.5 xl:flex">
          {NAV.map(([to, key]) => (
            <NavLink key={to} to={to} className={linkCls}>{t(key)}</NavLink>
          ))}
        </nav>
        <span className="ms-auto xl:ms-0" />
        <ThemeToggle />
        <button type="button" className="btn-ghost p-2 xl:hidden" onClick={() => setOpen(true)} aria-label={t('nav.menu')} aria-expanded={open} aria-controls="mobile-menu">
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {open && createPortal(
        <div className="fixed inset-0 z-50 xl:hidden" id="mobile-menu" role="dialog" aria-modal="true" aria-label={t('nav.menu')}>
          <button type="button" className="absolute inset-0 bg-navy-950/50" aria-label={t('nav.close')} onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 end-0 flex w-80 max-w-[85vw] animate-fade-up flex-col gap-4 overflow-y-auto bg-white p-5 shadow-2xl dark:bg-navy-950">
            <div className="flex items-center justify-between">
              <Logo />
              <button type="button" className="btn-ghost p-2" onClick={() => setOpen(false)} aria-label={t('nav.close')}>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              <NavLink to="/" end className={linkCls}>{t('nav.home')}</NavLink>
              {NAV.map(([to, key]) => (
                <NavLink key={to} to={to} className={linkCls}>{t(key)}</NavLink>
              ))}
              <NavLink to="/about" className={linkCls}>{t('nav.about')}</NavLink>
            </nav>
            <div className="mt-2 flex flex-col gap-3 border-t border-navy-100 pt-4 dark:border-white/10">
              <LanguageSelect id="lang-mobile" />
              <ProvinceSelect id="prov-mobile" />
            </div>
          </div>
        </div>,
        document.body,
      )}
    </header>
  );
}

function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="mt-16 bg-navy-950 text-slate-300">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="text-xl font-extrabold text-white">{t('brand.name')}</p>
          <p className="mt-1 font-semibold text-teal-300">{t('brand.tagline')}</p>
          <p className="mt-3 text-sm text-slate-400">{t('footer.made')}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
          {[...NAV, ['/about', 'nav.about']].map(([to, key]) => (
            <Link key={to} to={to} className="hover:text-white">{t(key)}</Link>
          ))}
        </nav>
        <div className="text-sm">
          <p className="mb-2 font-bold text-white">{t('home.emergency')}</p>
          <ul className="space-y-1.5">
            <li><a href="tel:15" className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4" aria-hidden="true" /><span className="keep-latin font-bold">15</span> — Police</a></li>
            <li><a href="tel:1122" className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4" aria-hidden="true" /><span className="keep-latin font-bold">1122</span> — Rescue</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('disclaimer.short')}</p>
          <Link to="/admin" className="hover:text-white">{t('footer.admin')}</Link>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { t } = usePrefs();
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:shadow">
        {t('nav.skip')}
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <div className="container-page mt-12">
        <Disclaimer />
      </div>
      <Footer />
    </div>
  );
}
