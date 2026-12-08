import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Plus, Save, Trash2 } from 'lucide-react';
import { api, mediaUrl } from '../../lib/api';
import { ErrorState, Loading, Spinner } from '../../components/ui';
import { ICON_NAMES } from '../../components/Icon';
import { PROVINCES } from '../../lib/prefs';
import { useAdmin } from './AdminApp';

const LANG_TABS = [
  ['en', 'English'],
  ['roman', 'Roman Urdu'],
  ['ur', 'اردو'],
];
const TEXT_FIELDS = [
  ['title', 'Title', 1],
  ['summary', 'Short summary (1–2 sentences)', 2],
  ['meaning', 'What does this law/right mean?', 4],
  ['why', 'Why does this law exist?', 2],
  ['example', 'Everyday example', 3],
  ['consequences', 'Possible legal consequences / punishment', 3],
];
const LIST_FIELDS = [
  ['allowed', 'What is allowed'],
  ['notAllowed', 'What is not allowed / behaviour that may violate it'],
  ['exceptions', 'Important exceptions & conditions'],
  ['canDo', 'What you can do'],
  ['avoid', 'What you should avoid'],
  ['steps', 'Step-by-step guide'],
  ['factsNeeded', 'Facts the situation checker should ask about'],
];
const SECTIONS = [
  ['rights', 'Know Your Rights'],
  ['laws', 'Understand the Law'],
  ['police', 'Police Guide'],
  ['crimes', 'Crime & Punishment'],
];
const JURIS_OPTIONS = [['federal', 'Federal'], ...PROVINCES.map((p) => [p.id, p.en])];

const emptyLang = () => ({
  ...Object.fromEntries(TEXT_FIELDS.map(([f]) => [f, ''])),
  ...Object.fromEntries(LIST_FIELDS.map(([f]) => [f, ''])),
});
const emptyForm = () => ({
  slug: '',
  sections: ['laws'],
  category: '',
  icon: 'scale',
  image: '',
  order: 100,
  jurisdiction: { level: 'federal', provinces: [] },
  i18n: { en: emptyLang(), roman: emptyLang(), ur: emptyLang() },
  references: [],
  provincialNotes: [],
  keywords: '',
  related: '',
  status: 'draft',
  published: false,
  lastVerified: '',
  verifiedBy: '',
  reviewNotes: '',
});

function toForm(t) {
  const f = emptyForm();
  const i18n = {};
  for (const [l] of LANG_TABS) {
    const b = t.i18n?.[l] || {};
    i18n[l] = {
      ...Object.fromEntries(TEXT_FIELDS.map(([k]) => [k, b[k] || ''])),
      ...Object.fromEntries(LIST_FIELDS.map(([k]) => [k, (b[k] || []).join('\n')])),
    };
  }
  return {
    ...f,
    slug: t.slug,
    sections: t.sections || [],
    category: t.category || '',
    icon: t.icon || 'scale',
    image: t.image || '',
    order: t.order ?? 100,
    jurisdiction: { level: t.jurisdiction?.level || 'federal', provinces: t.jurisdiction?.provinces || [] },
    i18n,
    references: (t.references || []).map((r) => ({ act: r.act, section: r.section || '', jurisdiction: r.jurisdiction, url: r.url, note: r.note || '' })),
    provincialNotes: (t.provincialNotes || []).map((n) => ({ province: n.province, act: n.act || '', text: { en: n.text?.en || '', roman: n.text?.roman || '', ur: n.text?.ur || '' } })),
    keywords: (t.keywords || []).join(', '),
    related: (t.related || []).join(', '),
    status: t.status,
    published: !!t.published,
    lastVerified: t.lastVerified ? String(t.lastVerified).slice(0, 10) : '',
    verifiedBy: t.verifiedBy || '',
    reviewNotes: t.reviewNotes || '',
  };
}

const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);
const commas = (s) => s.split(/[,\n]/).map((x) => x.trim()).filter(Boolean);

function toPayload(f) {
  const i18n = {};
  for (const [l] of LANG_TABS) {
    const b = f.i18n[l];
    i18n[l] = {
      ...Object.fromEntries(TEXT_FIELDS.map(([k]) => [k, b[k].trim()])),
      ...Object.fromEntries(LIST_FIELDS.map(([k]) => [k, lines(b[k])])),
    };
  }
  return {
    slug: f.slug.trim().toLowerCase(),
    sections: f.sections,
    category: f.category,
    icon: f.icon,
    image: f.image,
    order: Number(f.order) || 0,
    jurisdiction: { level: f.jurisdiction.level, provinces: f.jurisdiction.level === 'federal' ? [] : f.jurisdiction.provinces },
    i18n,
    references: f.references.map((r) => ({ ...r, act: r.act.trim(), section: r.section.trim(), url: r.url.trim(), note: r.note.trim() })),
    provincialNotes: f.provincialNotes,
    keywords: commas(f.keywords),
    related: commas(f.related),
    status: f.status,
    published: f.published,
    lastVerified: f.lastVerified || null,
    verifiedBy: f.verifiedBy.trim(),
    reviewNotes: f.reviewNotes.trim(),
  };
}

function validate(f) {
  const e = {};
  if (!/^[a-z0-9-]{3,80}$/.test(f.slug.trim())) e.slug = 'Use 3–80 lowercase letters, numbers or dashes.';
  if (!f.sections.length) e.sections = 'Choose at least one section.';
  if (!f.i18n.en.title.trim()) e['i18n.en.title'] = 'English title is required.';
  if (f.jurisdiction.level === 'provincial' && !f.jurisdiction.provinces.length) e['jurisdiction.provinces'] = 'Select the province(s) this law applies to.';
  f.references.forEach((r, i) => {
    if (r.act.trim().length < 2) e[`references.${i}.act`] = 'Act name is required.';
    try {
      const u = new URL(r.url.trim());
      if (!/^https?:$/.test(u.protocol)) throw new Error();
    } catch {
      e[`references.${i}.url`] = 'Enter a valid official link (https://…).';
    }
  });
  if (f.published && f.status === 'draft') e.status = 'Drafts cannot be published. Choose a verification status.';
  if (f.published && !f.references.length) e.references = 'Published articles need at least one official source.';
  if (f.status === 'verified' && !f.lastVerified) e.lastVerified = 'Verified articles need a last-verified date.';
  if (f.status === 'verified' && !f.verifiedBy.trim()) e.verifiedBy = 'Record who verified this article.';
  return e;
}

function FieldError({ errors, name }) {
  return errors[name] ? <p className="mt-1 text-sm font-medium text-rose-600">{errors[name]}</p> : null;
}

function Fieldset({ title, children, hint }) {
  return (
    <fieldset className="card p-5">
      <legend className="sr-only">{title}</legend>
      <h2 className="text-lg font-extrabold text-navy-950 dark:text-white">{title}</h2>
      {hint && <p className="mt-0.5 text-sm text-slate-500">{hint}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </fieldset>
  );
}

export default function TopicEditor() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const { onContentChange } = useAdmin();
  const [form, setForm] = useState(isNew ? emptyForm() : null);
  const [loadError, setLoadError] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [tab, setTab] = useState('en');
  const [categories, setCategories] = useState([]);
  const [media, setMedia] = useState([]);

  useEffect(() => {
    api('/admin/categories').then(setCategories).catch(() => {});
    api('/admin/media').then(setMedia).catch(() => {});
    if (!isNew) {
      api(`/admin/topics/${id}`).then((t) => setForm(toForm(t))).catch(setLoadError);
    }
  }, [id, isNew]);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const setLang = (l, k, v) => setForm((f) => ({ ...f, i18n: { ...f.i18n, [l]: { ...f.i18n[l], [k]: v } } }));
  const setRef = (i, k, v) => setForm((f) => ({ ...f, references: f.references.map((r, j) => (j === i ? { ...r, [k]: v } : r)) }));
  const setNote = (i, patch) => setForm((f) => ({ ...f, provincialNotes: f.provincialNotes.map((n, j) => (j === i ? { ...n, ...patch } : n)) }));
  const toggleIn = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const errorList = useMemo(() => Object.entries(errors), [errors]);

  const save = async (e) => {
    e.preventDefault();
    setMessage('');
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return window.scrollTo({ top: 0, behavior: 'smooth' });
    setSaving(true);
    try {
      const payload = toPayload(form);
      const saved = isNew
        ? await api('/admin/topics', { method: 'POST', body: payload })
        : await api(`/admin/topics/${id}`, { method: 'PUT', body: payload });
      onContentChange();
      setMessage('Saved successfully.');
      if (isNew) navigate(`/admin/topics/${saved._id}`, { replace: true });
      else setForm(toForm(saved));
    } catch (err) {
      const fieldErrs = Object.fromEntries((err.details || []).map((d) => [d.path, d.message]));
      setErrors(Object.keys(fieldErrs).length ? fieldErrs : { _: err.message });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Permanently delete "${form.i18n.en.title || form.slug}"? This cannot be undone.`)) return;
    try {
      await api(`/admin/topics/${id}`, { method: 'DELETE' });
      onContentChange();
      navigate('/admin');
    } catch (err) {
      setErrors({ _: err.message });
    }
  };

  if (loadError) return <ErrorState error={loadError} />;
  if (!form) return <Loading />;
  const L = form.i18n[tab];
  const rtl = tab === 'ur';

  return (
    <form onSubmit={save} noValidate className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link to="/admin" className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> All topics</Link>
          <h1 className="text-2xl font-extrabold text-navy-950 dark:text-white">{isNew ? 'New topic' : form.i18n.en.title || form.slug}</h1>
        </div>
        <div className="flex gap-2">
          {!isNew && form.published && form.status !== 'draft' && (
            <a href={`/guide/${form.slug}`} target="_blank" rel="noreferrer" className="btn-outline"><ExternalLink className="h-4 w-4" aria-hidden="true" /> View</a>
          )}
          <button type="submit" className="btn-teal" disabled={saving}>{saving ? <Spinner className="h-4 w-4" /> : <Save className="h-4 w-4" aria-hidden="true" />} Save</button>
        </div>
      </div>

      {message && <p role="status" className="rounded-lg bg-emerald-50 px-4 py-2 font-medium text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-200">{message}</p>}
      {errorList.length > 0 && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-100">
          <p className="font-bold">Please fix the following:</p>
          <ul className="mt-1 list-disc ps-5">{errorList.map(([k, v]) => <li key={k}>{k !== '_' && <code className="me-1">{k}</code>}{v}</li>)}</ul>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-5">
          <Fieldset title="Explanations" hint="Write for an ordinary person. Short sentences. Mark difficult words like [[FIR|fir]] to show a tooltip. List fields: one item per line.">
            <div role="tablist" aria-label="Language" className="flex gap-1 rounded-xl bg-navy-50 p-1 dark:bg-white/5">
              {LANG_TABS.map(([l, label]) => (
                <button key={l} type="button" role="tab" aria-selected={tab === l} onClick={() => setTab(l)}
                  className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold ${tab === l ? 'bg-white shadow dark:bg-navy-800' : 'text-slate-600 dark:text-slate-400'}`}>
                  {label}
                </button>
              ))}
            </div>
            {TEXT_FIELDS.map(([k, label, rows]) => (
              <div key={k}>
                <label htmlFor={`${tab}-${k}`} className="label">{label}{k === 'title' && tab === 'en' && ' *'}</label>
                {rows === 1 ? (
                  <input id={`${tab}-${k}`} dir={rtl ? 'rtl' : 'ltr'} className="input" value={L[k]} onChange={(e) => setLang(tab, k, e.target.value)} />
                ) : (
                  <textarea id={`${tab}-${k}`} dir={rtl ? 'rtl' : 'ltr'} rows={rows} className="input" value={L[k]} onChange={(e) => setLang(tab, k, e.target.value)} />
                )}
                <FieldError errors={errors} name={`i18n.${tab}.${k}`} />
              </div>
            ))}
            <div className="grid gap-4 md:grid-cols-2">
              {LIST_FIELDS.map(([k, label]) => (
                <div key={k}>
                  <label htmlFor={`${tab}-${k}`} className="label">{label}</label>
                  <textarea id={`${tab}-${k}`} dir={rtl ? 'rtl' : 'ltr'} rows={4} className="input text-sm" value={L[k]} onChange={(e) => setLang(tab, k, e.target.value)} placeholder="One item per line" />
                </div>
              ))}
            </div>
          </Fieldset>

          <Fieldset title="Official legal references" hint="Every published article must cite at least one official source: Act name, section, jurisdiction and link.">
            <FieldError errors={errors} name="references" />
            {form.references.map((r, i) => (
              <div key={i} className="rounded-xl border border-navy-100 p-4 dark:border-white/10">
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="label" htmlFor={`ref-act-${i}`}>Act name *</label>
                    <input id={`ref-act-${i}`} className="input" value={r.act} onChange={(e) => setRef(i, 'act', e.target.value)} />
                    <FieldError errors={errors} name={`references.${i}.act`} />
                  </div>
                  <div>
                    <label className="label" htmlFor={`ref-sec-${i}`}>Section / Article</label>
                    <input id={`ref-sec-${i}`} className="input" value={r.section} onChange={(e) => setRef(i, 'section', e.target.value)} />
                  </div>
                  <div>
                    <label className="label" htmlFor={`ref-j-${i}`}>Jurisdiction</label>
                    <select id={`ref-j-${i}`} className="input" value={r.jurisdiction} onChange={(e) => setRef(i, 'jurisdiction', e.target.value)}>
                      {JURIS_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor={`ref-url-${i}`}>Official source link *</label>
                    <input id={`ref-url-${i}`} type="url" className="input" value={r.url} onChange={(e) => setRef(i, 'url', e.target.value)} placeholder="https://pakistancode.gov.pk/…" />
                    <FieldError errors={errors} name={`references.${i}.url`} />
                  </div>
                </div>
                <label className="label mt-3" htmlFor={`ref-note-${i}`}>Note (what this section says)</label>
                <input id={`ref-note-${i}`} className="input" value={r.note} onChange={(e) => setRef(i, 'note', e.target.value)} />
                <button type="button" className="btn-ghost mt-2 px-2 py-1 text-sm text-rose-600" onClick={() => set({ references: form.references.filter((_, j) => j !== i) })}>
                  <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove
                </button>
              </div>
            ))}
            <button type="button" className="btn-outline" onClick={() => set({ references: [...form.references, { act: '', section: '', jurisdiction: 'federal', url: '', note: '' }] })}>
              <Plus className="h-4 w-4" aria-hidden="true" /> Add reference
            </button>
          </Fieldset>

          <Fieldset title="Province-specific notes" hint="Explain how the rule differs in each province. Never present a provincial law as applying to all of Pakistan.">
            {form.provincialNotes.map((n, i) => (
              <div key={i} className="rounded-xl border border-navy-100 p-4 dark:border-white/10">
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="label" htmlFor={`pn-p-${i}`}>Province</label>
                    <select id={`pn-p-${i}`} className="input" value={n.province} onChange={(e) => setNote(i, { province: e.target.value })}>
                      {PROVINCES.map((p) => <option key={p.id} value={p.id}>{p.en}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor={`pn-a-${i}`}>Provincial Act</label>
                    <input id={`pn-a-${i}`} className="input" value={n.act} onChange={(e) => setNote(i, { act: e.target.value })} />
                  </div>
                </div>
                {LANG_TABS.map(([l, label]) => (
                  <div key={l} className="mt-3">
                    <label className="label" htmlFor={`pn-${l}-${i}`}>Note — {label}</label>
                    <textarea id={`pn-${l}-${i}`} dir={l === 'ur' ? 'rtl' : 'ltr'} rows={2} className="input text-sm" value={n.text[l]} onChange={(e) => setNote(i, { text: { ...n.text, [l]: e.target.value } })} />
                  </div>
                ))}
                <button type="button" className="btn-ghost mt-2 px-2 py-1 text-sm text-rose-600" onClick={() => set({ provincialNotes: form.provincialNotes.filter((_, j) => j !== i) })}>
                  <Trash2 className="h-4 w-4" aria-hidden="true" /> Remove
                </button>
              </div>
            ))}
            <button type="button" className="btn-outline" onClick={() => set({ provincialNotes: [...form.provincialNotes, { province: 'punjab', act: '', text: { en: '', roman: '', ur: '' } }] })}>
              <Plus className="h-4 w-4" aria-hidden="true" /> Add province note
            </button>
          </Fieldset>
        </div>

        <div className="space-y-5">
          <Fieldset title="Verification & publishing">
            <div>
              <label className="label" htmlFor="status">Verification status</label>
              <select id="status" className="input" value={form.status} onChange={(e) => set({ status: e.target.value })}>
                <option value="draft">Draft</option>
                <option value="needs_verification">Needs verification</option>
                <option value="verified">Verified by legal reviewer</option>
              </select>
              <FieldError errors={errors} name="status" />
            </div>
            <label className="flex items-center gap-2 font-semibold">
              <input type="checkbox" className="h-4 w-4 accent-teal-600" checked={form.published} onChange={(e) => set({ published: e.target.checked })} />
              Published (visible to the public)
            </label>
            <div>
              <label className="label" htmlFor="lastVerified">Last verified date</label>
              <input id="lastVerified" type="date" className="input" value={form.lastVerified} max={new Date().toISOString().slice(0, 10)} onChange={(e) => set({ lastVerified: e.target.value })} />
              <FieldError errors={errors} name="lastVerified" />
            </div>
            <div>
              <label className="label" htmlFor="verifiedBy">Verified by</label>
              <input id="verifiedBy" className="input" value={form.verifiedBy} onChange={(e) => set({ verifiedBy: e.target.value })} placeholder="Reviewer name" />
              <FieldError errors={errors} name="verifiedBy" />
            </div>
            <div>
              <label className="label" htmlFor="reviewNotes">Internal review notes</label>
              <textarea id="reviewNotes" rows={3} className="input text-sm" value={form.reviewNotes} onChange={(e) => set({ reviewNotes: e.target.value })} />
            </div>
          </Fieldset>

          <Fieldset title="Placement">
            <div>
              <label className="label" htmlFor="slug">URL slug *</label>
              <input id="slug" className="input" value={form.slug} onChange={(e) => set({ slug: e.target.value })} placeholder="e.g. police-search" />
              <FieldError errors={errors} name="slug" />
            </div>
            <div>
              <p className="label">Sections *</p>
              {SECTIONS.map(([v, l]) => (
                <label key={v} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" className="h-4 w-4 accent-teal-600" checked={form.sections.includes(v)} onChange={() => set({ sections: toggleIn(form.sections, v) })} /> {l}
                </label>
              ))}
              <FieldError errors={errors} name="sections" />
            </div>
            <div>
              <label className="label" htmlFor="category">Law category</label>
              <select id="category" className="input" value={form.category} onChange={(e) => set({ category: e.target.value })}>
                <option value="">— None —</option>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.i18n?.en?.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="icon">Icon</label>
                <select id="icon" className="input" value={form.icon} onChange={(e) => set({ icon: e.target.value })}>
                  {ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="order">Order</label>
                <input id="order" type="number" min="0" className="input" value={form.order} onChange={(e) => set({ order: e.target.value })} />
              </div>
            </div>
          </Fieldset>

          <Fieldset title="Jurisdiction">
            {[
              ['federal', 'Federal — applies across Pakistan'],
              ['mixed', 'Federal rule with provincial differences'],
              ['provincial', 'Provincial only'],
            ].map(([v, l]) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input type="radio" name="level" className="h-4 w-4 accent-teal-600" checked={form.jurisdiction.level === v} onChange={() => set({ jurisdiction: { ...form.jurisdiction, level: v } })} /> {l}
              </label>
            ))}
            {form.jurisdiction.level !== 'federal' && (
              <div className="rounded-lg bg-navy-50 p-3 dark:bg-white/5">
                <p className="label">Applies in</p>
                {PROVINCES.map((p) => (
                  <label key={p.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" className="h-4 w-4 accent-teal-600" checked={form.jurisdiction.provinces.includes(p.id)}
                      onChange={() => set({ jurisdiction: { ...form.jurisdiction, provinces: toggleIn(form.jurisdiction.provinces, p.id) } })} /> {p.en}
                  </label>
                ))}
                <FieldError errors={errors} name="jurisdiction.provinces" />
              </div>
            )}
          </Fieldset>

          <Fieldset title="Illustration">
            <label className="label" htmlFor="image">Educational illustration</label>
            <select id="image" className="input" value={form.image} onChange={(e) => set({ image: e.target.value })}>
              <option value="">— None —</option>
              {media.map((m) => <option key={m._id} value={m._id}>{m.alt || m.filename}</option>)}
            </select>
            {form.image && <img src={mediaUrl(form.image)} alt="" className="mt-2 max-h-40 rounded-lg border border-navy-100" />}
            <Link to="/admin/media" className="text-sm font-semibold text-teal-700 hover:underline">Upload a new illustration →</Link>
          </Fieldset>

          <Fieldset title="Search & checker">
            <div>
              <label className="label" htmlFor="keywords">Keywords (comma separated, any language)</label>
              <textarea id="keywords" rows={4} className="input text-sm" value={form.keywords} onChange={(e) => set({ keywords: e.target.value })} />
            </div>
            <div>
              <label className="label" htmlFor="related">Related topic slugs</label>
              <input id="related" className="input text-sm" value={form.related} onChange={(e) => set({ related: e.target.value })} />
            </div>
          </Fieldset>

          {!isNew && (
            <button type="button" className="btn w-full border border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-400/30 dark:text-rose-300 dark:hover:bg-rose-500/10" onClick={remove}>
              <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete topic
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
