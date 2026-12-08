import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle, ArrowLeft, BadgeCheck, CircleCheck, CircleX, ExternalLink, FileText, Footprints, Gavel, Info, Lightbulb,
  MapPin, Scale, ThumbsDown, ThumbsUp,
} from 'lucide-react';
import RichText, { plain } from '../components/RichText';
import TopicCard from '../components/TopicCard';
import Icon from '../components/Icon';
import { ErrorState, JurisdictionBadge, Loading, StepTimeline, VerificationBadge, formatDate } from '../components/ui';
import { useFetch } from '../lib/useFetch';
import { mediaUrl } from '../lib/api';
import { usePrefs, provinceName } from '../lib/prefs';
import { useSeo } from '../lib/seo';
import NotFound from './NotFound';

function Block({ icon: I, title, children, tone = 'default', id }) {
  const tones = {
    default: 'card',
    example: 'rounded-2xl border border-teal-200 bg-teal-50 dark:border-teal-400/20 dark:bg-teal-500/10',
    warn: 'rounded-2xl border border-amber-200 bg-amber-50 dark:border-amber-400/20 dark:bg-amber-400/10',
  };
  return (
    <section className={`${tones[tone]} p-5 sm:p-6`} aria-labelledby={id}>
      <h2 id={id} className="mb-3 flex items-center gap-2 text-lg font-extrabold text-navy-950 dark:text-white">
        {I && <I className="h-5 w-5 flex-none text-teal-600 dark:text-teal-300" aria-hidden="true" />}
        {title}
      </h2>
      {children}
    </section>
  );
}

function List({ items, icon: I, iconCls }) {
  return (
    <ul className="space-y-2.5">
      {items.map((s, i) => (
        <li key={i} className="flex gap-2.5">
          <I className={`mt-1 h-5 w-5 flex-none ${iconCls}`} aria-hidden="true" />
          <RichText text={s} />
        </li>
      ))}
    </ul>
  );
}

export default function TopicPage() {
  const { slug } = useParams();
  const { t, lang, pick, province } = usePrefs();
  const { data, error, loading, reload } = useFetch(`/topics/${encodeURIComponent(slug)}`);
  const topic = data?.topic;

  const fields = {};
  let usedFallback = false;
  if (topic) {
    for (const f of ['title', 'summary', 'meaning', 'why', 'example', 'allowed', 'notAllowed', 'consequences', 'exceptions', 'canDo', 'avoid', 'steps']) {
      const r = pick(topic.i18n, f);
      fields[f] = r.value;
      if (r.fallback) usedFallback = true;
    }
  }
  useSeo(fields.title, plain(fields.summary || ''));

  if (error?.status === 404) return <NotFound />;
  if (error) return <div className="container-page py-10"><ErrorState error={error} onRetry={reload} /></div>;
  if (loading || !topic) return <Loading />;

  const isCrime = topic.sections.includes('crimes') && !topic.sections.includes('rights');
  const juris = topic.jurisdiction || {};
  const notHere = province && juris.level === 'provincial' && !juris.provinces?.includes(province);
  const myNote = province ? topic.provincialNotes?.find((n) => n.province === province) : null;
  const otherNotes = (topic.provincialNotes || []).filter((n) => n !== myNote);
  const cat = data.category;

  return (
    <article>
      <header className="bg-gradient-to-b from-white to-navy-50 py-10 dark:from-navy-950 dark:to-ink">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm">
            <Link to={cat ? `/laws/${cat.slug}` : '/laws'} className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline dark:text-teal-300">
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              {cat ? cat.i18n?.[lang]?.name || cat.i18n?.en?.name : t('nav.laws')}
            </Link>
          </nav>
          <div className="flex items-start gap-4">
            <span className="hidden h-14 w-14 flex-none items-center justify-center rounded-2xl bg-navy-900 text-teal-300 sm:flex">
              <Icon name={topic.icon} className="h-7 w-7" />
            </span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl dark:text-white">{fields.title}</h1>
              <p className="mt-3 max-w-3xl text-lg text-slate-700 dark:text-slate-300"><RichText text={fields.summary} /></p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <JurisdictionBadge jurisdiction={juris} />
                <VerificationBadge status={topic.status} lastVerified={topic.lastVerified} />
                <span className="text-xs text-slate-500">{t('common.updated')}: <span className="keep-latin">{formatDate(topic.updatedAt, lang)}</span></span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container-page grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-5">
          {usedFallback && (
            <p className="flex items-center gap-2 rounded-xl bg-navy-100 px-4 py-2 text-sm dark:bg-white/10">
              <Info className="h-4 w-4" aria-hidden="true" /> {t('common.translationPending')}
            </p>
          )}
          {notHere && (
            <p role="alert" className="flex gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 font-medium text-rose-950 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-100">
              <AlertTriangle className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" /> {t('common.notInProvince')}
            </p>
          )}
          {myNote && (
            <Block icon={MapPin} title={`${t('topic.forProvince')}: ${provinceName(myNote.province, lang)}`} tone="example" id="my-province">
              <p className="mb-1 text-sm font-semibold text-teal-800 dark:text-teal-200">{myNote.act}</p>
              <p>{myNote.text?.[lang] || myNote.text?.en}</p>
            </Block>
          )}

          {topic.image && (
            <img src={mediaUrl(topic.image)} alt="" loading="lazy" className="w-full rounded-2xl border border-navy-100 bg-white object-contain dark:border-white/10" style={{ maxHeight: 360 }} />
          )}
          {fields.meaning && (
            <Block icon={Lightbulb} title={isCrime ? t('topic.meaning') : t('topic.meaning')} id="meaning">
              <RichText as="p" text={fields.meaning} className="text-[1.05rem]" />
            </Block>
          )}
          {fields.why && (
            <Block icon={Scale} title={t('topic.why')} id="why">
              <RichText as="p" text={fields.why} />
            </Block>
          )}
          {fields.example && (
            <Block icon={FileText} title={t('topic.example')} tone="example" id="example">
              <RichText as="p" text={fields.example} className="text-[1.05rem] italic" />
            </Block>
          )}

          {(fields.allowed.length > 0 || fields.notAllowed.length > 0) && (
            <div className={`grid gap-5 ${fields.allowed.length && fields.notAllowed.length ? 'md:grid-cols-2' : ''}`}>
              {fields.allowed.length > 0 && (
                <Block icon={CircleCheck} title={t('topic.allowed')} id="allowed">
                  <List items={fields.allowed} icon={CircleCheck} iconCls="text-emerald-600" />
                </Block>
              )}
              {fields.notAllowed.length > 0 && (
                <Block icon={CircleX} title={isCrime ? t('topic.offenceBehaviour') : t('topic.notAllowed')} id="not-allowed">
                  <List items={fields.notAllowed} icon={CircleX} iconCls="text-rose-600" />
                </Block>
              )}
            </div>
          )}

          {fields.consequences && (
            <Block icon={Gavel} title={isCrime ? t('topic.punishment') : t('topic.consequences')} tone="warn" id="consequences">
              <RichText as="p" text={fields.consequences} />
              {(isCrime || topic.sections.includes('crimes') || /\d+\s*(years|saal|سال)/i.test(fields.consequences)) && (
                <p className="mt-3 flex gap-2 border-t border-amber-200 pt-3 text-sm font-medium dark:border-amber-400/20">
                  <Info className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" /> {t('topic.penaltyWarning')}
                </p>
              )}
            </Block>
          )}

          {fields.exceptions.length > 0 && (
            <Block icon={Info} title={t('topic.exceptions')} id="exceptions">
              <List items={fields.exceptions} icon={Info} iconCls="text-sky-600" />
            </Block>
          )}

          {(fields.canDo.length > 0 || fields.avoid.length > 0) && (
            <div className="grid gap-5 md:grid-cols-2">
              {fields.canDo.length > 0 && (
                <Block icon={ThumbsUp} title={t('topic.canDo')} id="can-do">
                  <List items={fields.canDo} icon={ThumbsUp} iconCls="text-emerald-600" />
                </Block>
              )}
              {fields.avoid.length > 0 && (
                <Block icon={ThumbsDown} title={t('topic.avoid')} id="avoid">
                  <List items={fields.avoid} icon={ThumbsDown} iconCls="text-rose-600" />
                </Block>
              )}
            </div>
          )}

          {fields.steps.length > 0 && (
            <Block icon={Footprints} title={t('topic.steps')} id="steps">
              <StepTimeline steps={fields.steps.map((s, i) => <RichText key={i} text={s} />)} />
            </Block>
          )}

          {otherNotes.length > 0 && (
            <Block icon={MapPin} title={t('topic.byProvince')} id="provinces">
              <ul className="divide-y divide-navy-100 dark:divide-white/10">
                {otherNotes.map((n) => (
                  <li key={n.province} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-bold text-navy-950 dark:text-white">{provinceName(n.province, lang)} <span className="text-sm font-medium text-slate-500">— {n.act}</span></p>
                    <p className="mt-0.5 text-[0.95rem]">{n.text?.[lang] || n.text?.en}</p>
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </div>

        {/* Sidebar: sources & verification */}
        <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
          <section className="card p-5" aria-labelledby="sources">
            <h2 id="sources" className="mb-3 flex items-center gap-2 text-lg font-extrabold text-navy-950 dark:text-white">
              <BadgeCheck className="h-5 w-5 flex-none text-teal-600" aria-hidden="true" /> {t('topic.sources')}
            </h2>
            <ul className="space-y-3">
              {topic.references.map((r, i) => (
                <li key={i} className="rounded-xl bg-navy-50 p-3 dark:bg-white/5">
                  <p className="keep-latin font-bold leading-snug text-navy-950 dark:text-white">{r.act}</p>
                  {r.section && <p className="keep-latin text-sm font-semibold text-teal-700 dark:text-teal-300">{r.section}</p>}
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{provinceName(r.jurisdiction, lang)}</p>
                  {r.note && <p className="keep-latin mt-1 text-sm text-slate-600 dark:text-slate-400">{r.note}</p>}
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 underline-offset-4 hover:underline dark:text-teal-300">
                    {t('topic.openSource')} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">{t('topic.sourceHint')}</p>
          </section>

          <section className="card p-5 text-sm" aria-label={t('common.lastVerified')}>
            <VerificationBadge status={topic.status} lastVerified={topic.lastVerified} />
            {topic.status === 'verified' ? (
              <p className="mt-2">
                {t('common.lastVerified')}: <strong className="keep-latin">{formatDate(topic.lastVerified, lang)}</strong>
                {topic.verifiedBy && <> · {topic.verifiedBy}</>}
              </p>
            ) : (
              <p className="mt-2 text-slate-600 dark:text-slate-400">{t('common.notVerifiedNote')}</p>
            )}
          </section>
        </aside>
      </div>

      {data.related?.length > 0 && (
        <section className="container-page mt-12">
          <h2 className="section-title mb-5">{t('common.related')}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.related.map((r) => <TopicCard key={r.slug} topic={r} />)}
          </div>
        </section>
      )}
    </article>
  );
}
