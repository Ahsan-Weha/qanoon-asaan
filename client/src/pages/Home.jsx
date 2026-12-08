import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, BookOpen, ExternalLink, Gift, MapPin, MessageCircleQuestion, Phone, Scale, ShieldCheck } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import TopicCard from '../components/TopicCard';
import Icon from '../components/Icon';
import QuizRunner from '../components/QuizRunner';
import { HeroIllustration } from '../components/Illustrations';
import { ErrorState, SkeletonCards } from '../components/ui';
import { useFetch } from '../lib/useFetch';
import { usePrefs } from '../lib/prefs';
import { useSeo } from '../lib/seo';

function SectionHead({ title, to, text }) {
  const { t } = usePrefs();
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="section-title">{title}</h2>
        {text && <p className="mt-1 text-slate-600 dark:text-slate-400">{text}</p>}
      </div>
      {to && (
        <Link to={to} className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline dark:text-teal-300">
          {t('home.viewAll')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const { t, lang, province } = usePrefs();
  useSeo(null, 'Understand Pakistani laws and your basic rights in simple English, Roman Urdu and Urdu — with official sources.');
  const meta = useFetch('/meta');
  const cats = useFetch('/categories');
  const recent = useFetch(`/topics?sort=recent&limit=6${province ? `&province=${province}` : ''}`);
  const quizzes = useFetch('/quizzes');
  const scenarios = quizzes.data?.find((s) => s.id === 'scenarios');

  const actions = [
    { to: '/rights', icon: ShieldCheck, title: t('home.a1'), desc: t('home.a1d'), tone: 'from-navy-800 to-navy-950 text-white' },
    { to: '/laws', icon: BookOpen, title: t('home.a2'), desc: t('home.a2d'), tone: 'from-white to-navy-50 text-navy-950 dark:from-navy-900 dark:to-navy-950 dark:text-white' },
    { to: '/check', icon: MessageCircleQuestion, title: t('home.a3'), desc: t('home.a3d'), tone: 'from-teal-600 to-teal-700 text-white' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-navy-50 to-navy-50 dark:from-navy-950 dark:via-ink dark:to-ink">
        <div className="container-page grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.25fr_1fr]">
          <div className="animate-fade-up">
            <p className="chip mb-4 bg-teal-100 text-teal-800 dark:bg-teal-500/15 dark:text-teal-200">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" /> {t('brand.core')}
            </p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-5xl dark:text-white">
              {t('brand.tagline')}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-300">{t('home.heroText')}</p>
            <div className="mt-7 max-w-2xl">
              <SearchBar />
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-teal-600" aria-hidden="true" />{t('home.trust1')}</li>
              <li className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-teal-600" aria-hidden="true" />{t('home.trust2')}</li>
              <li className="flex items-center gap-1.5"><Gift className="h-4 w-4 text-teal-600" aria-hidden="true" />{t('home.trust3')}</li>
            </ul>
          </div>
          <HeroIllustration className="mx-auto hidden w-full max-w-md lg:block" />
        </div>
      </section>

      {/* Action cards */}
      <section className="container-page -mt-2 grid gap-4 md:grid-cols-3" aria-label={t('nav.home')}>
        {actions.map(({ to, icon: I, title, desc, tone }) => (
          <Link key={to} to={to} className={`group card card-hover flex flex-col bg-gradient-to-br p-6 ${tone}`}>
            <I className="h-9 w-9 opacity-90" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-extrabold">{title}</h2>
            <p className="mt-1.5 flex-1 opacity-85">{desc}</p>
            <ArrowRight className="mt-4 h-5 w-5 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
          </Link>
        ))}
      </section>

      {/* Popular questions */}
      <section className="container-page mt-16">
        <SectionHead title={t('home.popular')} />
        {meta.error ? (
          <ErrorState error={meta.error} onRetry={meta.reload} />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(meta.data?.popularQuestions || Array.from({ length: 6 })).map((q, i) => (
              <li key={q?.slug || i}>
                {q ? (
                  <Link to={`/guide/${q.slug}`} className="card card-hover flex items-center gap-3 p-4 font-semibold text-navy-900 dark:text-slate-100">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">?</span>
                    <span className="flex-1">{q[lang] || q.en}</span>
                    <ArrowRight className="h-4 w-4 flex-none text-navy-400 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                ) : (
                  <div className="card h-[68px] animate-pulse" />
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Categories */}
      <section className="container-page mt-16">
        <SectionHead title={t('home.categories')} to="/laws" />
        {cats.error ? (
          <ErrorState error={cats.error} onRetry={cats.reload} />
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {(cats.data || Array.from({ length: 8 })).map((c, i) =>
              c ? (
                <Link key={c.slug} to={`/laws/${c.slug}`} className="card card-hover flex flex-col items-start gap-3 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-100 text-navy-700 dark:bg-white/10 dark:text-teal-300">
                    <Icon name={c.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-bold text-navy-950 dark:text-white">{c.i18n?.[lang]?.name || c.i18n?.en?.name}</span>
                  <span className="text-xs font-semibold text-slate-500">{t('home.guides', { n: c.count })}</span>
                </Link>
              ) : (
                <div key={i} className="card h-32 animate-pulse" />
              ),
            )}
          </div>
        )}
      </section>

      {/* Interactive scenarios */}
      <section className="container-page mt-16">
        <div className="grid gap-6 rounded-3xl bg-navy-950 p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">{t('home.scenarios')}</h2>
            <p className="mt-2 text-slate-300">{t('home.scenariosText')}</p>
            <Link to="/quiz" className="btn mt-6 bg-white/10 text-white hover:bg-white/20">
              {t('nav.quiz')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-2xl bg-white p-5 text-slate-800 dark:bg-navy-900 dark:text-slate-100">
            {scenarios ? <QuizRunner questions={scenarios.questions} compact /> : quizzes.error ? <ErrorState error={quizzes.error} onRetry={quizzes.reload} /> : <div className="h-48 animate-pulse rounded-xl bg-navy-50 dark:bg-white/5" />}
          </div>
        </div>
      </section>

      {/* Recent */}
      <section className="container-page mt-16">
        <SectionHead title={t('home.recent')} to="/laws" />
        {recent.error ? <ErrorState error={recent.error} onRetry={recent.reload} /> : !recent.data ? <SkeletonCards count={3} /> : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.data.slice(0, 6).map((tp) => <TopicCard key={tp.slug} topic={tp} />)}
          </div>
        )}
      </section>

      {/* Emergency + resources */}
      <section className="container-page mt-16 grid gap-6 lg:grid-cols-[1fr_2fr]">
        <div className="card border-rose-200 bg-rose-50 p-6 dark:border-rose-400/20 dark:bg-rose-500/10">
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-rose-900 dark:text-rose-100">
            <Phone className="h-5 w-5" aria-hidden="true" /> {t('home.emergency')}
          </h2>
          <ul className="mt-4 space-y-3">
            {(meta.data?.emergency || []).map((e) => (
              <li key={e.number}>
                <a href={`tel:${e.number}`} className="flex items-center gap-3 rounded-xl bg-white p-3 font-semibold text-rose-950 shadow-sm hover:bg-rose-100 dark:bg-white/10 dark:text-white">
                  <span className="keep-latin min-w-14 rounded-lg bg-rose-600 px-2 py-1 text-center text-lg font-extrabold text-white">{e.number}</span>
                  {e[lang] || e.en}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="text-xl font-extrabold text-navy-950 dark:text-white">{t('home.resources')}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {(meta.data?.resources || []).map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex h-full gap-3 rounded-xl border border-navy-100 p-3 hover:border-teal-400 hover:bg-teal-50/50 dark:border-white/10 dark:hover:bg-white/5">
                  <ExternalLink className="mt-1 h-4 w-4 flex-none text-teal-600" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-navy-950 dark:text-white">{(r[lang] || r.en).name}</span>
                    <span className="block text-sm text-slate-600 dark:text-slate-400">{(r[lang] || r.en).desc}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
