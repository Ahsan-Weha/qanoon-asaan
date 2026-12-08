import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Eye, EyeOff, Pencil, Plus, Search } from 'lucide-react';
import { api } from '../../lib/api';
import { ErrorState, Loading, formatDate } from '../../components/ui';
import { useAdmin } from './AdminApp';

export const STATUS_STYLE = {
  verified: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  needs_verification: 'bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200',
  draft: 'bg-slate-200 text-slate-700 dark:bg-white/10 dark:text-slate-300',
};
export const STATUS_LABEL = { verified: 'Verified', needs_verification: 'Needs verification', draft: 'Draft' };

function Stat({ label, value, tone = '' }) {
  return (
    <div className={`card p-4 ${tone}`}>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-extrabold text-navy-950 dark:text-white">{value ?? '—'}</p>
    </div>
  );
}

export default function Dashboard() {
  const { onContentChange } = useAdmin();
  const [stats, setStats] = useState(null);
  const [topics, setTopics] = useState(null);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ status: '', section: '', q: '' });
  const [busyId, setBusyId] = useState(null);
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    setError(null);
    try {
      const qs = new URLSearchParams(Object.entries(filters).filter(([, v]) => v)).toString();
      const [s, t] = await Promise.all([api('/admin/stats'), api(`/admin/topics${qs ? `?${qs}` : ''}`)]);
      setStats(s);
      setTopics(t);
    } catch (e) {
      setError(e);
    }
  }, [filters]);

  useEffect(() => {
    const id = setTimeout(load, filters.q ? 250 : 0);
    return () => clearTimeout(id);
  }, [load, filters.q]);

  const review = async (topic, body, msg) => {
    setBusyId(topic._id);
    setNotice('');
    try {
      await api(`/admin/topics/${topic._id}/review`, { method: 'PATCH', body });
      onContentChange();
      setNotice(msg);
      await load();
    } catch (e) {
      setNotice(`Error: ${e.message}`);
    } finally {
      setBusyId(null);
    }
  };

  if (error) return <ErrorState error={error} onRetry={load} />;
  if (!stats || !topics) return <Loading />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-navy-950 dark:text-white">Legal topics</h1>
        <Link to="/admin/topics/new" className="btn-teal"><Plus className="h-4 w-4" aria-hidden="true" /> New topic</Link>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <Stat label="Total topics" value={stats.total} />
        <Stat label="Published" value={stats.published} />
        <Stat label="Verified" value={stats.status.verified} />
        <Stat label="Needs verification" value={stats.status.needs_verification} />
        <Stat label="Drafts" value={stats.status.draft} />
      </div>

      {stats.status.needs_verification > 0 && (
        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-950 dark:bg-amber-400/10 dark:text-amber-100">
          <strong>{stats.status.needs_verification} published topic(s) await legal review.</strong> A qualified reviewer should check each one
          against the official text, then mark it verified. Visitors see an “Awaiting legal review” label until then.
        </p>
      )}

      <div className="card flex flex-wrap items-end gap-3 p-4">
        <div className="min-w-48 flex-1">
          <label htmlFor="f-q" className="label">Search</label>
          <div className="relative">
            <Search className="pointer-events-none absolute start-3 top-3 h-4 w-4 text-slate-400" aria-hidden="true" />
            <input id="f-q" className="input ps-9" placeholder="Title or slug" value={filters.q} onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))} />
          </div>
        </div>
        <div>
          <label htmlFor="f-status" className="label">Status</label>
          <select id="f-status" className="input" value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}>
            <option value="">All</option>
            <option value="verified">Verified</option>
            <option value="needs_verification">Needs verification</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <div>
          <label htmlFor="f-section" className="label">Section</label>
          <select id="f-section" className="input" value={filters.section} onChange={(e) => setFilters((f) => ({ ...f, section: e.target.value }))}>
            <option value="">All</option>
            <option value="rights">Rights</option>
            <option value="laws">Laws</option>
            <option value="police">Police</option>
            <option value="crimes">Crimes</option>
          </select>
        </div>
      </div>

      {notice && <p role="status" className="rounded-lg bg-navy-100 px-4 py-2 text-sm font-medium dark:bg-white/10">{notice}</p>}

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[56rem] text-sm">
          <thead className="border-b border-navy-100 text-start text-xs uppercase tracking-wide text-slate-500 dark:border-white/10">
            <tr>
              <th className="p-3 text-start">Topic</th>
              <th className="p-3 text-start">Sections</th>
              <th className="p-3 text-start">Status</th>
              <th className="p-3 text-start">Sources</th>
              <th className="p-3 text-start">Last verified</th>
              <th className="p-3 text-start">Updated</th>
              <th className="p-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-100 dark:divide-white/10">
            {topics.length === 0 && (
              <tr><td colSpan={7} className="p-6 text-center text-slate-500">No topics match these filters.</td></tr>
            )}
            {topics.map((tp) => (
              <tr key={tp._id} className="align-top hover:bg-navy-50/60 dark:hover:bg-white/5">
                <td className="p-3">
                  <Link to={`/admin/topics/${tp._id}`} className="font-semibold text-navy-950 hover:underline dark:text-white">{tp.i18n?.en?.title || tp.slug}</Link>
                  <p className="text-xs text-slate-500">/{tp.slug} · {tp.jurisdiction?.level}</p>
                </td>
                <td className="p-3 text-slate-600 dark:text-slate-400">{tp.sections.join(', ')}</td>
                <td className="p-3">
                  <span className={`chip ${STATUS_STYLE[tp.status]}`}>{STATUS_LABEL[tp.status]}</span>
                  <p className="mt-1 text-xs text-slate-500">{tp.published ? 'Published' : 'Hidden'}</p>
                </td>
                <td className={`p-3 font-semibold ${tp.referenceCount ? '' : 'text-rose-600'}`}>{tp.referenceCount}</td>
                <td className="p-3">{tp.lastVerified ? `${formatDate(tp.lastVerified)}${tp.verifiedBy ? ` · ${tp.verifiedBy}` : ''}` : '—'}</td>
                <td className="p-3">{formatDate(tp.updatedAt)}</td>
                <td className="p-3">
                  <div className="flex justify-end gap-1">
                    {tp.status !== 'verified' && (
                      <button type="button" disabled={busyId === tp._id} className="btn-ghost px-2 py-1 text-xs" title="Mark verified today"
                        onClick={() => window.confirm(`Confirm that "${tp.i18n?.en?.title}" has been checked against the official law text?`) && review(tp, { status: 'verified' }, 'Marked as verified.')}>
                        <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" /> Verify
                      </button>
                    )}
                    {tp.status !== 'draft' && (
                      <button type="button" disabled={busyId === tp._id} className="btn-ghost px-2 py-1 text-xs" title={tp.published ? 'Unpublish' : 'Publish'}
                        onClick={() => review(tp, { status: tp.status, published: !tp.published }, tp.published ? 'Unpublished.' : 'Published.')}>
                        {tp.published ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                        {tp.published ? 'Hide' : 'Publish'}
                      </button>
                    )}
                    <Link to={`/admin/topics/${tp._id}`} className="btn-ghost px-2 py-1 text-xs"><Pencil className="h-4 w-4" aria-hidden="true" /> Edit</Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
