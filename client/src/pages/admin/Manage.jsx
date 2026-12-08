import { useCallback, useEffect, useState } from 'react';
import { Copy, Pencil, Plus, Save, Trash2, Upload, X } from 'lucide-react';
import { api, mediaUrl } from '../../lib/api';
import { ErrorState, Loading, Spinner, formatDate } from '../../components/ui';
import Icon, { ICON_NAMES } from '../../components/Icon';
import { useAdmin } from './AdminApp';

const LANGS = [
  ['en', 'English'],
  ['roman', 'Roman Urdu'],
  ['ur', 'اردو'],
];
const emptyCat = () => ({ slug: '', icon: 'scale', order: 100, i18n: { en: { name: '', description: '' }, roman: { name: '', description: '' }, ur: { name: '', description: '' } } });

function CategoryForm({ initial, onSaved, onCancel }) {
  const [c, setC] = useState(initial);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const setI = (l, k, v) => setC((x) => ({ ...x, i18n: { ...x.i18n, [l]: { ...x.i18n[l], [k]: v } } }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^[a-z0-9-]{2,60}$/.test(c.slug)) return setError('Slug: 2–60 lowercase letters, numbers or dashes.');
    if (!c.i18n.en.name.trim()) return setError('English name is required.');
    setBusy(true);
    try {
      const body = { slug: c.slug, icon: c.icon, order: Number(c.order) || 0, i18n: c.i18n };
      if (c._id) await api(`/admin/categories/${c._id}`, { method: 'PUT', body });
      else await api('/admin/categories', { method: 'POST', body });
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="card space-y-4 p-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="c-slug">Slug *</label>
          <input id="c-slug" className="input" value={c.slug} onChange={(e) => setC({ ...c, slug: e.target.value.toLowerCase() })} />
        </div>
        <div>
          <label className="label" htmlFor="c-icon">Icon</label>
          <select id="c-icon" className="input" value={c.icon} onChange={(e) => setC({ ...c, icon: e.target.value })}>
            {ICON_NAMES.map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="c-order">Order</label>
          <input id="c-order" type="number" className="input" value={c.order} onChange={(e) => setC({ ...c, order: e.target.value })} />
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {LANGS.map(([l, label]) => (
          <div key={l} className="space-y-2">
            <label className="label" htmlFor={`c-n-${l}`}>Name — {label}{l === 'en' && ' *'}</label>
            <input id={`c-n-${l}`} dir={l === 'ur' ? 'rtl' : 'ltr'} className="input" value={c.i18n[l].name} onChange={(e) => setI(l, 'name', e.target.value)} />
            <label className="sr-only" htmlFor={`c-d-${l}`}>Description — {label}</label>
            <textarea id={`c-d-${l}`} dir={l === 'ur' ? 'rtl' : 'ltr'} rows={2} className="input text-sm" placeholder="Short description" value={c.i18n[l].description} onChange={(e) => setI(l, 'description', e.target.value)} />
          </div>
        ))}
      </div>
      {error && <p role="alert" className="text-sm font-medium text-rose-600">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className="btn-teal" disabled={busy}>{busy ? <Spinner className="h-4 w-4" /> : <Save className="h-4 w-4" aria-hidden="true" />} Save</button>
        <button type="button" className="btn-ghost" onClick={onCancel}><X className="h-4 w-4" aria-hidden="true" /> Cancel</button>
      </div>
    </form>
  );
}

export function CategoriesPage() {
  const { onContentChange } = useAdmin();
  const [cats, setCats] = useState(null);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState('');

  const load = useCallback(() => api('/admin/categories').then(setCats).catch(setError), []);
  useEffect(() => void load(), [load]);

  const saved = () => {
    setEditing(null);
    onContentChange();
    setNotice('Category saved.');
    load();
  };
  const remove = async (c) => {
    if (!window.confirm(`Delete category "${c.i18n.en.name}"?`)) return;
    try {
      await api(`/admin/categories/${c._id}`, { method: 'DELETE' });
      onContentChange();
      setNotice('Category deleted.');
      load();
    } catch (e) {
      setNotice(`Error: ${e.message}`);
    }
  };

  if (error) return <ErrorState error={error} onRetry={load} />;
  if (!cats) return <Loading />;
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-navy-950 dark:text-white">Categories</h1>
        {!editing && <button type="button" className="btn-teal" onClick={() => setEditing(emptyCat())}><Plus className="h-4 w-4" aria-hidden="true" /> New category</button>}
      </div>
      {notice && <p role="status" className="rounded-lg bg-navy-100 px-4 py-2 text-sm font-medium dark:bg-white/10">{notice}</p>}
      {editing && <CategoryForm initial={editing} onSaved={saved} onCancel={() => setEditing(null)} />}
      <ul className="card divide-y divide-navy-100 dark:divide-white/10">
        {cats.map((c) => (
          <li key={c._id} className="flex items-center gap-3 p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-100 text-navy-700 dark:bg-white/10 dark:text-teal-300"><Icon name={c.icon} className="h-5 w-5" /></span>
            <div className="flex-1">
              <p className="font-semibold text-navy-950 dark:text-white">{c.i18n.en.name} <span className="text-sm font-normal text-slate-500">· {c.i18n.roman.name} · <span dir="rtl">{c.i18n.ur.name}</span></span></p>
              <p className="text-xs text-slate-500">/{c.slug} · order {c.order}</p>
            </div>
            <button type="button" className="btn-ghost px-2 py-1 text-sm" onClick={() => setEditing(JSON.parse(JSON.stringify(c)))}><Pencil className="h-4 w-4" aria-hidden="true" /> Edit</button>
            <button type="button" className="btn-ghost px-2 py-1 text-sm text-rose-600" onClick={() => remove(c)}><Trash2 className="h-4 w-4" aria-hidden="true" /> Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MediaPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [alt, setAlt] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const load = useCallback(() => api('/admin/media').then(setItems).catch(setError), []);
  useEffect(() => void load(), [load]);

  const upload = async (e) => {
    e.preventDefault();
    setMsg('');
    if (!file) return setMsg('Choose an image first.');
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return setMsg('Only PNG, JPEG or WebP images are allowed.');
    if (file.size > 1024 * 1024) return setMsg('Image must be 1 MB or smaller. Please compress it first.');
    if (!alt.trim()) return setMsg('Add a short description (alt text) for accessibility.');
    const form = new FormData();
    form.append('file', file);
    form.append('alt', alt.trim());
    setBusy(true);
    try {
      await api('/admin/media', { method: 'POST', form });
      setFile(null);
      setAlt('');
      e.target.reset();
      setMsg('Uploaded.');
      load();
    } catch (err) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (m) => {
    if (!window.confirm(`Delete "${m.alt || m.filename}"? Topics using it will show no illustration.`)) return;
    try {
      await api(`/admin/media/${m._id}`, { method: 'DELETE' });
      load();
    } catch (err) {
      setMsg(`Error: ${err.message}`);
    }
  };

  if (error) return <ErrorState error={error} onRetry={load} />;
  if (!items) return <Loading />;
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-extrabold text-navy-950 dark:text-white">Educational illustrations</h1>
      <form onSubmit={upload} noValidate className="card flex flex-wrap items-end gap-3 p-5">
        <div>
          <label className="label" htmlFor="m-file">Image (PNG, JPEG, WebP · max 1 MB)</label>
          <input id="m-file" type="file" accept="image/png,image/jpeg,image/webp" className="block text-sm" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </div>
        <div className="min-w-56 flex-1">
          <label className="label" htmlFor="m-alt">Description (alt text) *</label>
          <input id="m-alt" className="input" value={alt} onChange={(e) => setAlt(e.target.value)} placeholder="e.g. Officer checking a driver's licence" />
        </div>
        <button type="submit" className="btn-teal" disabled={busy}>{busy ? <Spinner className="h-4 w-4" /> : <Upload className="h-4 w-4" aria-hidden="true" />} Upload</button>
      </form>
      {msg && <p role="status" className="rounded-lg bg-navy-100 px-4 py-2 text-sm font-medium dark:bg-white/10">{msg}</p>}
      {items.length === 0 ? (
        <p className="card p-6 text-center text-slate-500">No illustrations uploaded yet.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((m) => (
            <li key={m._id} className="card overflow-hidden">
              <img src={mediaUrl(m._id)} alt={m.alt} loading="lazy" className="h-40 w-full bg-navy-50 object-contain" />
              <div className="space-y-1 p-3 text-sm">
                <p className="font-semibold">{m.alt || m.filename}</p>
                <p className="text-xs text-slate-500">{Math.round(m.size / 1024)} KB · {formatDate(m.createdAt)}</p>
                <div className="flex gap-1">
                  <button type="button" className="btn-ghost px-2 py-1 text-xs" onClick={() => navigator.clipboard?.writeText(m._id)}><Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy id</button>
                  <button type="button" className="btn-ghost px-2 py-1 text-xs text-rose-600" onClick={() => remove(m)}><Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
