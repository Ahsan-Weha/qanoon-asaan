import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, CircleHelp, ExternalLink, Gavel, Info, MapPin, MessageCircleQuestion, Phone, SearchX, ThumbsDown, ThumbsUp, Workflow,
} from 'lucide-react';
import RichText from '../components/RichText';
import TopicCard from '../components/TopicCard';
import { JurisdictionBadge, PageHeader, Spinner, VerificationBadge } from '../components/ui';
import { api } from '../lib/api';
import { usePrefs, provinceName } from '../lib/prefs';
import { useSeo } from '../lib/seo';

const EXAMPLES = {
  en: [
    "I uploaded someone's picture online without permission. Is it illegal?",
    'Police kept my brother at the station for two days without a magistrate.',
    'A shop sold me a faulty phone and refuses to repair it.',
    'Someone is sending me threatening messages on WhatsApp.',
  ],
  roman: [
    'Maine kisi ki tasveer bina ijazat online upload ki. Kya ye jurm hai?',
    'Police ne mere bhai ko do din se thane mein rakha hua hai.',
    'Dukaan ne kharab phone becha aur theek karne se inkar kar rahi hai.',
    'Koi mujhe WhatsApp par dhamki ke messages bhej raha hai.',
  ],
  ur: [
    'میں نے کسی کی تصویر بغیر اجازت آن لائن اپ لوڈ کی۔ کیا یہ جرم ہے؟',
    'پولیس نے میرے بھائی کو دو دن سے تھانے میں رکھا ہوا ہے۔',
    'دکان نے خراب فون بیچا اور ٹھیک کرنے سے انکار کر رہی ہے۔',
    'کوئی مجھے واٹس ایپ پر دھمکی کے پیغامات بھیج رہا ہے۔',
  ],
};

function MatchCard({ m, index }) {
  const { t, tx, lang } = usePrefs();
  const canDo = tx(m.i18n, 'canDo');
  const avoid = tx(m.i18n, 'avoid');
  const facts = tx(m.i18n, 'factsNeeded');
  return (
    <article className="card animate-fade-up overflow-hidden" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="border-b border-navy-100 bg-navy-50/60 p-5 dark:border-white/10 dark:bg-white/5">
        <div className="flex flex-wrap items-center gap-2">
          <JurisdictionBadge jurisdiction={m.jurisdiction} />
          <VerificationBadge status={m.status} compact />
          {!m.appliesToProvince && (
            <span className="chip bg-rose-100 text-rose-900 dark:bg-rose-500/15 dark:text-rose-200">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> {t('checker.notInProvince')}
            </span>
          )}
        </div>
        <h3 className="mt-2 text-xl font-extrabold text-navy-950 dark:text-white">{tx(m.i18n, 'title')}</h3>
        <p className="mt-1 text-slate-700 dark:text-slate-300"><RichText text={tx(m.i18n, 'summary')} /></p>
      </div>
      <div className="space-y-5 p-5">
        <div>
          <h4 className="mb-1 font-bold text-navy-950 dark:text-white">{t('checker.whatLaw')}</h4>
          <RichText as="p" text={tx(m.i18n, 'meaning')} />
        </div>
        {m.provincialNote && (
          <div className="rounded-xl bg-teal-50 p-3 text-sm dark:bg-teal-500/10">
            <p className="flex items-center gap-1.5 font-bold"><MapPin className="h-4 w-4" aria-hidden="true" />{provinceName(m.provincialNote.province, lang)} — {m.provincialNote.act}</p>
            <p className="mt-1">{m.provincialNote.text?.[lang] || m.provincialNote.text?.en}</p>
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {canDo.length > 0 && (
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300"><ThumbsUp className="h-4 w-4" aria-hidden="true" />{t('topic.canDo')}</h4>
              <ul className="list-disc space-y-1 ps-5 text-[0.95rem]">{canDo.map((s, i) => <li key={i}><RichText text={s} /></li>)}</ul>
            </div>
          )}
          {avoid.length > 0 && (
            <div>
              <h4 className="mb-2 flex items-center gap-1.5 font-bold text-rose-800 dark:text-rose-300"><ThumbsDown className="h-4 w-4" aria-hidden="true" />{t('topic.avoid')}</h4>
              <ul className="list-disc space-y-1 ps-5 text-[0.95rem]">{avoid.map((s, i) => <li key={i}><RichText text={s} /></li>)}</ul>
            </div>
          )}
        </div>
        {tx(m.i18n, 'consequences') && (
          <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-400/10">
            <h4 className="mb-1 flex items-center gap-1.5 font-bold"><Gavel className="h-4 w-4" aria-hidden="true" />{t('topic.consequences')}</h4>
            <RichText as="p" text={tx(m.i18n, 'consequences')} className="text-[0.95rem]" />
            {/\d+\s*(years|saal|سال)/i.test(tx(m.i18n, 'consequences')) && <p className="mt-2 text-xs font-medium opacity-80">{t('topic.penaltyWarning')}</p>}
          </div>
        )}
        {facts.length > 0 && (
          <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 dark:border-sky-400/20 dark:bg-sky-500/10">
            <h4 className="mb-2 flex items-center gap-1.5 font-bold text-sky-900 dark:text-sky-200"><CircleHelp className="h-4 w-4" aria-hidden="true" />{t('checker.facts')}</h4>
            <ul className="list-disc space-y-1 ps-5 text-[0.95rem]">{facts.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </div>
        )}
        <div>
          <h4 className="mb-2 font-bold text-navy-950 dark:text-white">{t('topic.sources')}</h4>
          <ul className="flex flex-wrap gap-2">
            {m.references.map((r, i) => (
              <li key={i}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="keep-latin inline-flex items-center gap-1 rounded-lg border border-navy-200 px-2.5 py-1 text-sm hover:border-teal-400 dark:border-white/15">
                  {r.act}{r.section ? ` — ${r.section}` : ''} <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Link to={`/guide/${m.slug}`} className="btn-primary">
          {t('common.readMore')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function Checker() {
  const { t, lang, province } = usePrefs();
  useSeo(t('nav.checker'), t('checker.intro'));
  const [text, setText] = useState('');
  const [state, setState] = useState({ loading: false, error: '', result: null });
  const [touched, setTouched] = useState(false);
  const resultsRef = useRef(null);
  const tooShort = text.trim().length < 8;

  const run = async (value = text) => {
    setTouched(true);
    if (value.trim().length < 8) return;
    setState({ loading: true, error: '', result: null });
    try {
      const result = await api('/check', { method: 'POST', body: { text: value.trim(), lang, ...(province ? { province } : {}) } });
      setState({ loading: false, error: '', result });
      setTimeout(() => resultsRef.current?.focus(), 50);
    } catch (e) {
      setState({ loading: false, error: e.status === 0 ? t('common.network') : e.message || t('common.error'), result: null });
    }
  };

  const r = state.result;
  return (
    <>
      <PageHeader title={t('checker.title')} intro={t('checker.intro')} icon={MessageCircleQuestion} />
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="min-w-0">
          <form
            className="card p-5 sm:p-6"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              run();
            }}
          >
            <label htmlFor="situation" className="label text-base">{t('checker.label')}</label>
            <textarea
              id="situation"
              rows={4}
              maxLength={1000}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder={t('checker.placeholder')}
              aria-invalid={touched && tooShort}
              aria-describedby="situation-help"
              className="input resize-y text-base"
            />
            <div id="situation-help" className="mt-1.5 flex justify-between text-sm">
              <span className={touched && tooShort ? 'font-medium text-rose-600' : 'text-slate-500'}>
                {touched && tooShort ? t('checker.minLength') : ' '}
              </span>
              <span className="keep-latin text-slate-400">{text.length}/1000</span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="submit" className="btn-teal px-6 py-3" disabled={state.loading}>
                {state.loading ? <><Spinner className="h-4 w-4" /> {t('checker.checking')}</> : t('checker.button')}
              </button>
              {province && <span className="chip bg-navy-100 text-navy-800 dark:bg-white/10 dark:text-slate-200"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{provinceName(province, lang)}</span>}
            </div>
            <div className="mt-5">
              <p className="mb-2 text-sm font-semibold text-slate-500">{t('checker.examples')}</p>
              <div className="flex flex-wrap gap-2">
                {EXAMPLES[lang].map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    className="rounded-full border border-navy-200 bg-white px-3 py-1.5 text-start text-sm hover:border-teal-400 hover:bg-teal-50 dark:border-white/15 dark:bg-transparent dark:hover:bg-white/5"
                    onClick={() => {
                      setText(ex);
                      run(ex);
                    }}
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          </form>

          <div ref={resultsRef} tabIndex={-1} className="mt-8 space-y-5 focus:outline-none" aria-live="polite">
            {state.error && <p role="alert" className="rounded-xl bg-rose-50 p-4 font-medium text-rose-900 dark:bg-rose-500/10 dark:text-rose-100">{state.error}</p>}
            {r?.emergency && (
              <p role="alert" className="flex gap-3 rounded-2xl bg-rose-600 p-4 font-semibold text-white">
                <Phone className="mt-0.5 h-5 w-5 flex-none" aria-hidden="true" /> {t('checker.emergency')}
              </p>
            )}
            {r?.noMatch && (
              <div className="card flex flex-col items-center gap-3 p-8 text-center">
                <SearchX className="h-10 w-10 text-navy-300" aria-hidden="true" />
                <h2 className="text-xl font-extrabold text-navy-950 dark:text-white">{t('checker.noMatch')}</h2>
                <p className="max-w-lg text-slate-600 dark:text-slate-400">{t('checker.noMatchText')}</p>
                <p className="max-w-lg rounded-xl bg-navy-50 p-3 text-start text-sm text-slate-700 dark:bg-white/5 dark:text-slate-300">
                  <strong>{t('checker.tipsTitle')}</strong> {t('checker.tips')}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Link to="/rights" className="btn-outline">{t('nav.rights')}</Link>
                  <Link to="/laws" className="btn-outline">{t('nav.laws')}</Link>
                </div>
              </div>
            )}
            {r?.noMatch && r.suggestions?.length > 0 && (
              <section>
                <h2 className="mb-3 text-lg font-extrabold text-navy-950 dark:text-white">{t('checker.suggestions')}</h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {r.suggestions.map((s) => <TopicCard key={s.slug} topic={s} />)}
                </div>
              </section>
            )}
            {r?.matches?.length > 0 && (
              <>
                <h2 className="text-xl font-extrabold text-navy-950 dark:text-white">{t('checker.results')}</h2>
                {r.matches.map((m, i) => <MatchCard key={m.slug} m={m} index={i} />)}
              </>
            )}
            {r && (
              <p className="flex gap-2 rounded-xl bg-navy-100 p-4 text-sm dark:bg-white/10">
                <Info className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" /> {t('checker.disclaimer')}
              </p>
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <div className="card p-5 text-sm">
            <h2 className="mb-2 flex items-center gap-2 font-extrabold text-navy-950 dark:text-white">
              <Workflow className="h-4 w-4 text-teal-600" aria-hidden="true" /> {t('checker.howItWorks')}
            </h2>
            <p className="text-slate-600 dark:text-slate-400">{t('checker.howText')}</p>
          </div>
          <div className="card p-5 text-sm">
            <p className="text-slate-600 dark:text-slate-400">{t('checker.disclaimer')}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
