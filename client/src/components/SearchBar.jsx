import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { usePrefs } from '../lib/prefs';

export default function SearchBar({ initial = '', size = 'lg', autoFocus = false }) {
  const { t } = usePrefs();
  const [q, setQ] = useState(initial);
  const navigate = useNavigate();
  const big = size === 'lg';

  const submit = (e) => {
    e.preventDefault();
    const v = q.trim();
    if (v) navigate(`/search?q=${encodeURIComponent(v)}`);
  };

  return (
    <form role="search" onSubmit={submit} className={`flex w-full items-center gap-2 rounded-2xl bg-white p-2 shadow-lg shadow-navy-900/10 ring-1 ring-navy-100 dark:bg-navy-950 dark:ring-white/10 ${big ? 'sm:p-2.5' : ''}`}>
      <label htmlFor={`search-${size}`} className="sr-only">{t('search.label')}</label>
      <Search className={`ms-2 flex-none text-navy-400 ${big ? 'h-6 w-6' : 'h-5 w-5'}`} aria-hidden="true" />
      <input
        id={`search-${size}`}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t('search.placeholder')}
        maxLength={300}
        autoFocus={autoFocus}
        className={`min-w-0 flex-1 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white ${big ? 'py-2 text-base sm:text-lg' : 'py-1.5'}`}
      />
      <button type="submit" className={`btn-teal flex-none ${big ? 'px-5 py-3' : 'px-4 py-2'}`}>
        {t('search.button')}
      </button>
    </form>
  );
}
