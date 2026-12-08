import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck, CircleX, RefreshCw, Trophy } from 'lucide-react';
import { usePrefs } from '../lib/prefs';

/** Runs a set of multiple-choice questions with instant feedback. */
export default function QuizRunner({ questions, onExit, compact = false }) {
  const { t, tx } = usePrefs();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[index];
  const options = tx(q?.i18n, 'options') || [];
  const answered = picked !== null;
  const correct = answered && picked === q.answer;

  const choose = (i) => {
    if (answered) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (index + 1 >= questions.length) return setDone(true);
    setIndex((i) => i + 1);
    setPicked(null);
  };
  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center animate-fade-up" aria-live="polite">
        <Trophy className="h-12 w-12 text-amber-500" aria-hidden="true" />
        <p className="text-2xl font-extrabold text-navy-950 dark:text-white">
          {t('quiz.score', { a: score, b: questions.length })}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className="btn-primary" onClick={restart}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" /> {t('quiz.again')}
          </button>
          {onExit && (
            <button type="button" className="btn-outline" onClick={onExit}>
              {t('quiz.other')}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-500 dark:text-slate-400">
        <span>{t('quiz.of', { a: index + 1, b: questions.length })}</span>
        <span className="flex gap-1" aria-hidden="true">
          {questions.map((_, i) => (
            <span key={i} className={`h-1.5 w-6 rounded-full ${i < index ? 'bg-teal-500' : i === index ? 'bg-navy-700 dark:bg-white' : 'bg-navy-100 dark:bg-white/10'}`} />
          ))}
        </span>
      </div>
      <p className={`font-bold text-navy-950 dark:text-white ${compact ? 'text-lg' : 'text-xl'}`}>{tx(q.i18n, 'q')}</p>
      <div className="mt-4 grid gap-2.5" role="group" aria-label={tx(q.i18n, 'q')}>
        {options.map((opt, i) => {
          const isAnswer = i === q.answer;
          const isPicked = i === picked;
          let cls = 'border-navy-200 bg-white hover:border-navy-400 hover:bg-navy-50 dark:border-white/15 dark:bg-transparent dark:hover:bg-white/5';
          if (answered && isAnswer) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/15 dark:text-emerald-100';
          else if (answered && isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-500/15 dark:text-rose-100';
          else if (answered) cls = 'border-navy-100 opacity-70 dark:border-white/10';
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              disabled={answered}
              aria-pressed={isPicked}
              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-start font-medium transition ${cls} disabled:cursor-default`}
            >
              {answered && isAnswer ? (
                <CircleCheck className="h-5 w-5 flex-none text-emerald-600" aria-hidden="true" />
              ) : answered && isPicked ? (
                <CircleX className="h-5 w-5 flex-none text-rose-600" aria-hidden="true" />
              ) : (
                <span className="keep-latin flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 border-current text-[0.65rem] font-bold opacity-50">
                  {String.fromCharCode(65 + i)}
                </span>
              )}
              {opt}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mt-4 animate-fade-up rounded-xl bg-navy-50 p-4 dark:bg-white/5" aria-live="polite">
          <p className={`font-bold ${correct ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}>
            {correct ? t('quiz.correct') : t('quiz.wrong')}
          </p>
          <p className="mt-1">{tx(q.i18n, 'explanation')}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <Link to={`/guide/${q.topic}`} className="text-sm font-semibold text-teal-700 underline-offset-4 hover:underline dark:text-teal-300">
              {t('quiz.learn')}
            </Link>
            <button type="button" className="btn-primary" onClick={next}>
              {index + 1 >= questions.length ? t('quiz.finish') : t('quiz.next')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
