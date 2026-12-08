import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Icon from './Icon';
import { JurisdictionBadge, VerificationBadge } from './ui';
import { usePrefs } from '../lib/prefs';
import { plain } from './RichText';

export default function TopicCard({ topic, showStatus = true }) {
  const { tx, t } = usePrefs();
  return (
    <Link
      to={`/guide/${topic.slug}`}
      className="card card-hover group flex h-full flex-col p-5 focus-visible:outline-2"
    >
      <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-100 text-navy-700 transition group-hover:bg-teal-100 group-hover:text-teal-700 dark:bg-white/10 dark:text-teal-300">
        <Icon name={topic.icon} className="h-5 w-5" />
      </span>
      <h3 className="text-lg font-bold leading-snug text-navy-950 dark:text-white">{tx(topic.i18n, 'title')}</h3>
      <p className="mt-2 flex-1 text-[0.95rem] text-slate-600 dark:text-slate-400">{plain(tx(topic.i18n, 'summary'))}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <JurisdictionBadge jurisdiction={topic.jurisdiction} />
        {showStatus && <VerificationBadge status={topic.status} compact />}
      </div>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 dark:text-teal-300">
        {t('common.readMore')} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
      </span>
    </Link>
  );
}
