import { useEffect, useId, useRef, useState } from 'react';
import { GLOSSARY, glossaryKey } from '../i18n/glossary';
import { usePrefs } from '../lib/prefs';

/** A difficult legal word with its meaning shown on tap, hover or keyboard focus. */
export function Term({ children, termKey }) {
  const { lang } = usePrefs();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const id = useId();
  const entry = GLOSSARY[glossaryKey(termKey)];

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!entry) return <>{children}</>;
  return (
    <span ref={ref} className="relative inline-block" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className="cursor-help border-b-2 border-dotted border-teal-500 font-semibold text-navy-900 dark:text-teal-200"
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        {children}
      </button>
      {open && (
        <span
          id={id}
          role="tooltip"
          className="absolute start-0 top-full z-30 mt-2 block w-64 max-w-[80vw] rounded-xl bg-navy-950 p-3 text-sm font-normal leading-relaxed text-white shadow-xl dark:bg-white dark:text-navy-950"
        >
          <span className="mb-1 block font-bold text-teal-300 dark:text-teal-700">{children}</span>
          {entry[lang] || entry.en}
        </span>
      )}
    </span>
  );
}

const TERM_RX = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

/** Renders text with [[shown|key]] glossary markup. Plain text only — never HTML. */
export default function RichText({ text, as: Tag = 'span', className }) {
  if (!text) return null;
  const parts = [];
  let last = 0;
  let m;
  TERM_RX.lastIndex = 0;
  while ((m = TERM_RX.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Term key={m.index} termKey={m[2] || m[1]}>
        {m[1]}
      </Term>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <Tag className={className}>{parts}</Tag>;
}

/** Strip glossary markup, e.g. for search snippets and meta descriptions. */
export function plain(text = '') {
  return text.replace(TERM_RX, '$1');
}
