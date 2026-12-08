import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeAlert, CircleHelp, Megaphone, RotateCcw, Siren } from 'lucide-react';
import TopicCard from '../components/TopicCard';
import { ArrestScene, CheckScene, SearchScene } from '../components/Illustrations';
import { ErrorState, PageHeader, SkeletonCards, StepTimeline } from '../components/ui';
import RichText from '../components/RichText';
import { useFetch } from '../lib/useFetch';
import { usePrefs } from '../lib/prefs';
import { useSeo } from '../lib/seo';

const RESULTS = {
  check: {
    slug: 'police-stop-and-vehicle-check',
    en: 'This is a routine check. Stay calm, show your documents and ask the reason politely.',
    roman: 'Ye aam checking hai. Calm rahen, kaghzat dikhayen aur izzat se wajah poochhein.',
    ur: 'یہ عام چیکنگ ہے۔ پرسکون رہیں، کاغذات دکھائیں اور ادب سے وجہ پوچھیں۔',
  },
  search: {
    slug: 'police-search',
    en: 'This is a search. Ask for the legal reason, witnesses, and a list of anything taken. A woman must be searched by a woman.',
    roman: 'Ye talashi hai. Qanooni wajah, gawah aur li gayi cheezon ki list maangein. Aurat ki talashi sirf aurat le.',
    ur: 'یہ تلاشی ہے۔ قانونی وجہ، گواہ اور لی گئی چیزوں کی فہرست مانگیں۔ عورت کی تلاشی صرف عورت لے۔',
  },
  arrest: {
    slug: 'arrest-and-detention',
    en: 'This may be an arrest. Ask why, inform your family, contact a lawyer. You must be produced before a magistrate within 24 hours.',
    roman: 'Ye giraftari ho sakti hai. Wajah poochhein, ghar walon ko batayen, wakeel se rabta karein. 24 ghante mein magistrate ke saamne peshi zaroori hai.',
    ur: 'یہ گرفتاری ہو سکتی ہے۔ وجہ پوچھیں، گھر والوں کو بتائیں، وکیل سے رابطہ کریں۔ 24 گھنٹے میں مجسٹریٹ کے سامنے پیشی ضروری ہے۔',
  },
  unsure: {
    slug: 'police-stop-and-vehicle-check',
    en: 'If you are not sure, calmly ask: "Am I free to go?" Stay respectful and note the officer\'s name.',
    roman: 'Agar yaqeen na ho to sukoon se poochhein: "Kya main ja sakta/sakti hoon?" Izzat se rahen aur officer ka naam note karein.',
    ur: 'اگر یقین نہ ہو تو سکون سے پوچھیں: "کیا میں جا سکتا/سکتی ہوں؟" عزت سے رہیں اور افسر کا نام نوٹ کریں۔',
  },
};

function DecisionTree() {
  const { t, lang } = usePrefs();
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null);
  const qs = [
    { q: t('police.dq1'), yes: 'check' },
    { q: t('police.dq2'), yes: 'search' },
    { q: t('police.dq3'), yes: 'arrest' },
  ];
  const answer = (yes) => {
    if (yes) return setResult(qs[step].yes);
    if (step + 1 < qs.length) setStep(step + 1);
    else setResult('unsure');
  };
  const reset = () => {
    setStep(0);
    setResult(null);
  };

  return (
    <div className="card p-6">
      <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy-950 dark:text-white">
        <CircleHelp className="h-5 w-5 flex-none text-teal-600" aria-hidden="true" /> {t('police.decision')}
      </h2>
      <div className="mt-4" aria-live="polite">
        {!result ? (
          <div key={step} className="animate-fade-up">
            <p className="text-lg font-semibold">{qs[step].q}</p>
            <div className="mt-4 flex gap-3">
              <button type="button" className="btn-teal min-w-24" onClick={() => answer(true)}>{t('police.yes')}</button>
              <button type="button" className="btn-outline min-w-24" onClick={() => answer(false)}>{t('police.no')}</button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-up rounded-xl bg-teal-50 p-4 dark:bg-teal-500/10">
            <p className="font-semibold">{RESULTS[result][lang]}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link to={`/guide/${RESULTS[result].slug}`} className="btn-primary">
                {t('common.readMore')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <button type="button" className="btn-ghost" onClick={reset}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> {t('quiz.again')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PoliceGuide() {
  const { t, tx, province } = usePrefs();
  useSeo(t('police.title'), t('police.intro'));
  const stop = useFetch('/topics/police-stop-and-vehicle-check');
  const guides = useFetch(`/topics?section=police${province ? `&province=${province}` : ''}`);
  const steps = stop.data ? tx(stop.data.topic.i18n, 'steps') : [];

  const compare = [
    { title: t('police.check'), desc: t('police.checkD'), Scene: CheckScene, tone: 'border-t-emerald-500', to: 'police-stop-and-vehicle-check' },
    { title: t('police.search'), desc: t('police.searchD'), Scene: SearchScene, tone: 'border-t-amber-500', to: 'police-search' },
    { title: t('police.arrest'), desc: t('police.arrestD'), Scene: ArrestScene, tone: 'border-t-rose-500', to: 'arrest-and-detention' },
  ];

  return (
    <>
      <PageHeader title={t('police.title')} intro={t('police.intro')} icon={Siren} />
      <div className="container-page space-y-12">
        <section>
          <h2 className="section-title mb-5">{t('police.compare')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {compare.map(({ title, desc, Scene, tone, to }, i) => (
              <Link key={to} to={`/guide/${to}`} className={`card card-hover border-t-4 ${tone} flex flex-col p-5`}>
                <Scene className="mb-3 h-24 w-full" />
                <p className="keep-latin text-xs font-bold uppercase tracking-wide text-slate-500">{i + 1} / 3</p>
                <h3 className="text-xl font-extrabold text-navy-950 dark:text-white">{title}</h3>
                <p className="mt-1.5 text-slate-600 dark:text-slate-400">{desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="mb-5 flex items-center gap-2 text-xl font-extrabold text-navy-950 dark:text-white">
              <BadgeAlert className="h-5 w-5 flex-none text-teal-600" aria-hidden="true" /> {t('police.flowQ')}
            </h2>
            {stop.error ? <ErrorState error={stop.error} onRetry={stop.reload} /> : <StepTimeline steps={steps.map((s, i) => <RichText key={i} text={s} />)} />}
          </div>
          <DecisionTree />
        </section>

        <section>
          <h2 className="section-title mb-5">{t('police.guides')}</h2>
          {guides.error ? <ErrorState error={guides.error} onRetry={guides.reload} /> : !guides.data ? <SkeletonCards count={4} /> : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {guides.data.map((g) => <TopicCard key={g.slug} topic={g} />)}
            </div>
          )}
        </section>

        <section className="card p-6">
          <h2 className="mb-5 flex items-center gap-2 text-xl font-extrabold text-navy-950 dark:text-white">
            <Megaphone className="h-5 w-5 flex-none text-teal-600" aria-hidden="true" /> {t('police.complaint')}
          </h2>
          <StepTimeline steps={[t('police.c1'), t('police.c2'), t('police.c3'), t('police.c4')]} />
          <a href="https://citizenportal.gov.pk/" target="_blank" rel="noopener noreferrer" className="btn-outline mt-5">
            Pakistan Citizen Portal
          </a>
        </section>
      </div>
    </>
  );
}
