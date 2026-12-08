import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { usePrefs } from '../lib/prefs';
import { useSeo } from '../lib/seo';

export default function NotFound() {
  const { t } = usePrefs();
  useSeo(t('notFound.title'));
  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <Compass className="h-14 w-14 text-navy-300" aria-hidden="true" />
      <h1 className="mt-4 text-3xl font-extrabold text-navy-950 dark:text-white">{t('notFound.title')}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{t('notFound.text')}</p>
      <Link to="/" className="btn-primary mt-6">{t('notFound.home')}</Link>
    </div>
  );
}
