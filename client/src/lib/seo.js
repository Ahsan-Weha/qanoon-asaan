import { useEffect } from 'react';

const SITE = 'Qanoon Asaan';

function setMeta(name, content, attr = 'name') {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSeo(title, description) {
  useEffect(() => {
    const full = title ? `${title} — ${SITE}` : `${SITE} — Understand Your Rights. Know Your Laws.`;
    document.title = full;
    setMeta('og:title', full, 'property');
    if (description) {
      setMeta('description', description);
      setMeta('og:description', description, 'property');
    }
  }, [title, description]);
}
