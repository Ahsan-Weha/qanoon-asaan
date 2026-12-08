import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, BookOpen, ExternalLink, GraduationCap, Languages, MapPin, Search as SearchIcon, ShieldCheck } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import TopicCard from '../components/TopicCard';
import Icon from '../components/Icon';
import QuizRunner from '../components/QuizRunner';
import { EmptyState, ErrorState, PageHeader, SkeletonCards } from '../components/ui';
import { useFetch } from '../lib/useFetch';
import { usePrefs } from '../lib/prefs';
import { useSeo } from '../lib/seo';

export function QuizPage() {
  const { t, tx } = usePrefs();
  useSeo(t('quiz.title'), t('quiz.intro'));
  const { data, error, reload } = useFetch('/quizzes');
  const [active, setActive] = useState(null);
  const sets = (data || []).filter((s) => !s.hidden);
  const current = sets.find((s) => s.id === active);

  return (
    <>
      <PageHeader title={t('quiz.title')} intro={t('quiz.intro')} icon={GraduationCap} />
      <div className="container-page">
        {error ? (
          <ErrorState error={error} onRetry={reload} />
        ) : !data ? (
          <SkeletonCards count={5} />
        ) : current ? (
          <div className="card mx-auto max-w-2xl p-6 sm:p-8">
            <button type="button" className="btn-ghost -ms-3 mb-3 px-3 py-1.5 text-sm" onClick={() => setActive(null)}>
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" /> {t('quiz.other')}
            </button>
            <h2 className="mb-5 text-2xl font-extrabold text-navy-950 dark:text-white">{tx(current.i18n, 'title')}</h2>
            <QuizRunner key={current.id} questions={current.questions} onExit={() => setActive(null)} />
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sets.map((s) => (
              <button key={s.id} type="button" onClick={() => setActive(s.id)} className="card card-hover flex flex-col items-start p-5 text-start">
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span className="text-lg font-bold text-navy-950 dark:text-white">{tx(s.i18n, 'title')}</span>
                <span className="mt-1 flex-1 text-slate-600 dark:text-slate-400">{tx(s.i18n, 'description')}</span>
                <span className="mt-3 text-sm font-semibold text-teal-700 dark:text-teal-300">{t('quiz.questions', { n: s.questions.length })} · {t('quiz.start')} →</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export function SearchPage() {
  const { t } = usePrefs();
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim();
  useSeo(q ? `${t('search.resultsFor')}: ${q}` : t('search.title'));
  const { data, error, loading, reload } = useFetch(q ? `/search?q=${encodeURIComponent(q)}` : null);

  return (
    <>
      <PageHeader title={t('search.title')} icon={SearchIcon}>
        <div className="mt-6 max-w-2xl">
          <SearchBar key={q} initial={q} size="sm" />
        </div>
      </PageHeader>
      <div className="container-page">
        {!q ? (
          <EmptyState>{t('search.empty')}</EmptyState>
        ) : error ? (
          <ErrorState error={error} onRetry={reload} />
        ) : loading || !data ? (
          <SkeletonCards count={3} />
        ) : data.results.length === 0 ? (
          <EmptyState>
            <p>{t('search.none')}</p>
            <Link to="/check" className="btn-teal mt-2">{t('search.tryChecker')}</Link>
          </EmptyState>
        ) : (
          <>
            <p className="mb-4 text-slate-600 dark:text-slate-400">
              {t('search.resultsFor')}: <strong className="text-navy-950 dark:text-white">“{q}”</strong>
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.results.map((tp) => <TopicCard key={tp.slug} topic={tp} />)}
            </div>
            <p className="mt-6 text-sm">
              <Link to="/check" className="font-semibold text-teal-700 hover:underline dark:text-teal-300">{t('search.tryChecker')} →</Link>
            </p>
          </>
        )}
      </div>
    </>
  );
}

const ABOUT = {
  en: {
    mission: 'Qanoon Asaan helps ordinary Pakistanis understand their basic rights and laws in simple language. Search a question, read a short guide, and open the official source if you want more detail.',
    points: [
      ['Accuracy first', 'Every guide names the Act, the section and the jurisdiction, and links to an official government portal. We would rather have fewer guides than unverified ones.'],
      ['Clear verification status', 'Each guide shows whether a legal reviewer has verified it, and when. Guides awaiting review are clearly marked.'],
      ['Federal vs provincial', 'Some laws apply across Pakistan; others differ by province. Choose your province at the top to see the rules where you live.'],
      ['Three languages', 'All guides are written in Simple English, Roman Urdu and Urdu. Difficult legal words are explained when you tap them.'],
      ['No invented law', 'The situation checker only matches your words to existing guides. It never makes up laws, sections or punishments, and tells you when it has no reliable answer.'],
    ],
    disclaimer: 'Qanoon Asaan provides general educational information only. It is not legal advice and does not create a lawyer–client relationship. Laws change and every case depends on its facts. For your own situation, consult a qualified lawyer or the relevant authority.',
    sources: 'Official sources we use',
  },
  roman: {
    mission: 'Qanoon Asaan aam Pakistaniyon ko unke bunyadi huqooq aur qawaneen aasan zaban mein samajhne mein madad deta hai. Sawal talash karein, chhoti guide parhein, aur mazeed tafseel ke liye official source kholein.',
    points: [
      ['Pehle durustagi', 'Har guide Act, dafa aur ikhtiyar-e-samaat batati hai aur sarkari portal ka link deti hai. Ghair tasdeeq shuda guides se behtar hai ke guides kam hon.'],
      ['Wazeh tasdeeqi status', 'Har guide batati hai ke qanooni reviewer ne tasdeeq ki ya nahi, aur kab. Review ki muntazir guides wazeh taur par nishan zada hain.'],
      ['Wafaqi aur soobai', 'Kuch qawaneen poore Pakistan mein laagu hain; kuch har soobe mein alag. Upar apna soobah chunein.'],
      ['Teen zabanein', 'Tamam guides Simple English, Roman Urdu aur Urdu mein hain. Mushkil qanooni alfaaz par tap karne se matlab nazar aata hai.'],
      ['Koi banawati qanoon nahi', 'Situation checker sirf aapke alfaaz ko mojooda guides se milata hai. Ye kabhi qanoon, dafa ya saza nahi ghadta.'],
    ],
    disclaimer: 'Qanoon Asaan sirf aam taleemi maloomat deta hai. Ye qanooni mashwara nahi. Qawaneen badalte hain aur har case apne haqaiq par munhasir hai. Apne case ke liye qabil wakeel ya mutalliqa idare se rabta karein.',
    sources: 'Hamare official sources',
  },
  ur: {
    mission: 'قانون آسان عام پاکستانیوں کو ان کے بنیادی حقوق اور قوانین آسان زبان میں سمجھنے میں مدد دیتا ہے۔ سوال تلاش کریں، مختصر گائیڈ پڑھیں، اور مزید تفصیل کے لیے سرکاری ماخذ کھولیں۔',
    points: [
      ['پہلے درستگی', 'ہر گائیڈ ایکٹ، دفعہ اور دائرہ اختیار بتاتی ہے اور سرکاری پورٹل کا لنک دیتی ہے۔ غیر تصدیق شدہ گائیڈز سے بہتر ہے کہ گائیڈز کم ہوں۔'],
      ['واضح تصدیقی حیثیت', 'ہر گائیڈ بتاتی ہے کہ قانونی جائزہ کار نے تصدیق کی یا نہیں، اور کب۔ جائزے کی منتظر گائیڈز واضح طور پر نشان زدہ ہیں۔'],
      ['وفاقی اور صوبائی', 'کچھ قوانین پورے پاکستان میں لاگو ہیں؛ کچھ ہر صوبے میں الگ۔ اوپر اپنا صوبہ چنیں۔'],
      ['تین زبانیں', 'تمام گائیڈز آسان انگریزی، رومن اردو اور اردو میں ہیں۔ مشکل قانونی الفاظ پر ٹیپ کرنے سے مطلب نظر آتا ہے۔'],
      ['کوئی بناوٹی قانون نہیں', 'صورتحال چیکر صرف آپ کے الفاظ کو موجودہ گائیڈز سے ملاتا ہے۔ یہ کبھی قانون، دفعہ یا سزا نہیں گھڑتا۔'],
    ],
    disclaimer: 'قانون آسان صرف عام تعلیمی معلومات فراہم کرتا ہے۔ یہ قانونی مشورہ نہیں۔ قوانین بدلتے ہیں اور ہر کیس اپنے حقائق پر منحصر ہے۔ اپنے کیس کے لیے قابل وکیل یا متعلقہ ادارے سے رابطہ کریں۔',
    sources: 'ہمارے سرکاری ماخذ',
  },
};
const POINT_ICONS = [BadgeCheck, ShieldCheck, MapPin, Languages, BookOpen];

export function AboutPage() {
  const { t, lang } = usePrefs();
  const c = ABOUT[lang];
  useSeo(t('about.title'), ABOUT.en.mission);
  const meta = useFetch('/meta');
  return (
    <>
      <PageHeader title={t('about.title')} intro={c.mission} />
      <div className="container-page space-y-10">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {c.points.map(([title, text], i) => {
            const I = POINT_ICONS[i];
            return (
              <div key={title} className="card p-5">
                <I className="h-6 w-6 text-teal-600" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-bold text-navy-950 dark:text-white">{title}</h2>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{text}</p>
              </div>
            );
          })}
        </div>
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-400/20 dark:bg-amber-400/10">
          <h2 className="text-xl font-extrabold">{t('disclaimer.title')}</h2>
          <p className="mt-2">{c.disclaimer}</p>
        </section>
        <section>
          <h2 className="section-title mb-4">{c.sources}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(meta.data?.resources || []).map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="card card-hover flex h-full gap-3 p-4">
                  <ExternalLink className="mt-1 h-4 w-4 flex-none text-teal-600" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold text-navy-950 dark:text-white">{(r[lang] || r.en).name}</span>
                    <span className="block text-sm text-slate-600 dark:text-slate-400">{(r[lang] || r.en).desc}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
