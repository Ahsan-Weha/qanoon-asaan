import { AlertCircle, BadgeCheck, CircleHelp, Info, LoaderCircle, MapPin, RefreshCw } from 'lucide-react';
import { usePrefs, provinceName } from '../lib/prefs';

export function Spinner({ className = 'h-5 w-5' }) {
  return <LoaderCircle className={`animate-spin ${className}`} aria-hidden="true" />;
}

export function Loading({ label }) {
  const { t } = usePrefs();
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-16 text-navy-700 dark:text-slate-300">
      <Spinner /> <span>{label || t('common.loading')}</span>
    </div>
  );
}

export function SkeletonCards({ count = 6 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card animate-pulse p-5">
          <div className="mb-4 h-11 w-11 rounded-xl bg-navy-100 dark:bg-white/10" />
          <div className="mb-2 h-5 w-2/3 rounded bg-navy-100 dark:bg-white/10" />
          <div className="h-4 w-full rounded bg-navy-50 dark:bg-white/5" />
          <div className="mt-2 h-4 w-4/5 rounded bg-navy-50 dark:bg-white/5" />
        </div>
      ))}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  const { t } = usePrefs();
  const msg = error?.status === 0 ? t('common.network') : error?.status === 404 ? error.message : t('common.error');
  return (
    <div role="alert" className="card flex flex-col items-center gap-3 p-8 text-center">
      <AlertCircle className="h-8 w-8 text-rose-500" aria-hidden="true" />
      <p className="font-medium">{msg}</p>
      {onRetry && error?.status !== 404 && (
        <button type="button" className="btn-outline" onClick={onRetry}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" /> {t('common.retry')}
        </button>
      )}
    </div>
  );
}

export function EmptyState({ children }) {
  const { t } = usePrefs();
  return (
    <div className="card flex flex-col items-center gap-2 p-8 text-center text-slate-600 dark:text-slate-400">
      <CircleHelp className="h-8 w-8 text-navy-300" aria-hidden="true" />
      {children || t('common.empty')}
    </div>
  );
}

export function PageHeader({ title, intro, icon: IconC, children }) {
  return (
    <header className="bg-gradient-to-b from-white to-navy-50 py-10 sm:py-14 dark:from-navy-950 dark:to-ink">
      <div className="container-page">
        {IconC && (
          <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">
            <IconC className="h-6 w-6" aria-hidden="true" />
          </span>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl dark:text-white">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-lg text-slate-600 dark:text-slate-300">{intro}</p>}
        {children}
      </div>
    </header>
  );
}

export function VerificationBadge({ status, lastVerified, compact = false }) {
  const { t, lang } = usePrefs();
  if (status === 'verified') {
    return (
      <span className="chip bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
        {t('common.verified')}
        {!compact && lastVerified && <span className="keep-latin font-medium"> · {formatDate(lastVerified, lang)}</span>}
      </span>
    );
  }
  return (
    <span className="chip bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
      <Info className="h-3.5 w-3.5" aria-hidden="true" />
      {t('common.needsVerification')}
    </span>
  );
}

export function JurisdictionBadge({ jurisdiction }) {
  const { t, lang } = usePrefs();
  const level = jurisdiction?.level || 'federal';
  if (level === 'federal')
    return <span className="chip bg-navy-100 text-navy-800 dark:bg-white/10 dark:text-slate-200"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{t('common.federal')}</span>;
  if (level === 'mixed')
    return <span className="chip bg-sky-100 text-sky-900 dark:bg-sky-500/15 dark:text-sky-200"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{t('common.mixed')}</span>;
  const names = (jurisdiction.provinces || []).map((p) => provinceName(p, lang)).join(', ');
  return (
    <span className="chip bg-violet-100 text-violet-900 dark:bg-violet-500/15 dark:text-violet-200">
      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
      {t('common.provincial')}
      {jurisdiction.provinces?.length > 0 && jurisdiction.provinces.length < 5 && `: ${names}`}
    </span>
  );
}

export function Disclaimer({ className = '' }) {
  const { t } = usePrefs();
  return (
    <aside className={`flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100 ${className}`}>
      <Info className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" />
      <p>
        <strong>{t('disclaimer.title')}: </strong>
        {t('disclaimer.short')}
      </p>
    </aside>
  );
}

export function StepTimeline({ steps }) {
  return (
    <ol className="relative space-y-4">
      {steps.map((s, i) => (
        <li key={i} className="flex gap-4">
          <span className="keep-latin relative flex h-9 w-9 flex-none items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white shadow-sm">
            {i + 1}
            {i < steps.length - 1 && <span className="absolute top-9 h-[calc(100%+0.5rem)] w-0.5 bg-teal-200 dark:bg-teal-500/30" aria-hidden="true" />}
          </span>
          <span className="pt-1">{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function formatDate(d, lang = 'en') {
  if (!d) return '';
  try {
    return new Date(d).toLocaleDateString(lang === 'ur' ? 'ur-PK' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return '';
  }
}
