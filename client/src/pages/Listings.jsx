import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Gavel, Info, ShieldCheck } from 'lucide-react';
import TopicCard from '../components/TopicCard';
import Icon from '../components/Icon';
import { EmptyState, ErrorState, PageHeader, SkeletonCards } from '../components/ui';
import { useFetch } from '../lib/useFetch';
import { usePrefs, provinceName } from '../lib/prefs';
import { useSeo } from '../lib/seo';
import NotFound from './NotFound';

function TopicGrid({ query }) {
  const { province, t, lang } = usePrefs();
  const path = `/topics?${query}${province ? `&province=${province}` : ''}`;
  const { data, error, loading, reload } = useFetch(path);
  if (error) return <ErrorState error={error} onRetry={reload} />;
  if (loading && !data) return <SkeletonCards />;
  return (
    <>
      <p className="mb-4 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
        <Info className="h-4 w-4" aria-hidden="true" />
        {province ? `${t('common.appliesIn')}: ${provinceName(province, lang)}` : t('common.selectProvinceHint')}
      </p>
      {data?.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((tp) => <TopicCard key={tp.slug} topic={tp} />)}
        </div>
      ) : (
        <EmptyState />
      )}
    </>
  );
}

export function RightsPage() {
  const { t } = usePrefs();
  useSeo(t('rights.title'), t('rights.intro'));
  return (
    <>
      <PageHeader title={t('rights.title')} intro={t('rights.intro')} icon={ShieldCheck} />
      <div className="container-page">
        <TopicGrid query="section=rights" />
      </div>
    </>
  );
}

export function CrimesPage() {
  const { t } = usePrefs();
  useSeo(t('crimes.title'), t('crimes.intro'));
  return (
    <>
      <PageHeader title={t('crimes.title')} intro={t('crimes.intro')} icon={Gavel}>
        <p className="mt-5 flex max-w-2xl gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-950 dark:bg-amber-400/10 dark:text-amber-100">
          <Info className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" /> {t('topic.penaltyWarning')}
        </p>
      </PageHeader>
      <div className="container-page">
        <TopicGrid query="section=crimes" />
      </div>
    </>
  );
}

export function LawsPage() {
  const { t, lang } = usePrefs();
  useSeo(t('laws.title'), t('laws.intro'));
  const cats = useFetch('/categories');
  return (
    <>
      <PageHeader title={t('laws.title')} intro={t('laws.intro')} icon={BookOpen} />
      <div className="container-page">
        {cats.error ? (
          <ErrorState error={cats.error} onRetry={cats.reload} />
        ) : !cats.data ? (
          <SkeletonCards count={8} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cats.data.map((c) => (
              <Link key={c.slug} to={`/laws/${c.slug}`} className="card card-hover flex flex-col p-5">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-100 text-navy-700 dark:bg-white/10 dark:text-teal-300">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <h2 className="text-lg font-bold text-navy-950 dark:text-white">{c.i18n?.[lang]?.name || c.i18n?.en?.name}</h2>
                <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-400">{c.i18n?.[lang]?.description || c.i18n?.en?.description}</p>
                <span className="mt-3 text-xs font-bold text-teal-700 dark:text-teal-300">{t('home.guides', { n: c.count })}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export function CategoryPage() {
  const { category } = useParams();
  const { t, lang } = usePrefs();
  const cats = useFetch('/categories');
  const cat = cats.data?.find((c) => c.slug === category);
  const name = cat ? cat.i18n?.[lang]?.name || cat.i18n?.en?.name : '';
  useSeo(name || t('laws.title'), cat?.i18n?.en?.description);

  if (cats.data && !cat) return <NotFound />;
  return (
    <>
      <PageHeader title={name || '…'} intro={cat ? cat.i18n?.[lang]?.description || cat.i18n?.en?.description : ''}>
        <Link to="/laws" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-300">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /> {t('laws.allCategories')}
        </Link>
      </PageHeader>
      <div className="container-page">
        {cats.error ? <ErrorState error={cats.error} onRetry={cats.reload} /> : <TopicGrid query={`category=${encodeURIComponent(category)}`} />}
      </div>
    </>
  );
}
