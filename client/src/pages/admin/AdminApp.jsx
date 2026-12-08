import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { ExternalLink, FolderTree, Image, LayoutDashboard, LogIn, LogOut, Plus } from 'lucide-react';
import { api, auth } from '../../lib/api';
import { clearFetchCache } from '../../lib/useFetch';
import { Loading, Spinner } from '../../components/ui';
import { useSeo } from '../../lib/seo';
import Dashboard from './Dashboard';
import TopicEditor from './TopicEditor';
import { CategoriesPage, MediaPage } from './Manage';

const AdminCtx = createContext(null);
export const useAdmin = () => useContext(AdminCtx);

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.');
    if (!password) return setError('Enter your password.');
    setBusy(true);
    try {
      const res = await api('/auth/login', { method: 'POST', body: { email, password } });
      auth.set(res.token);
      onLogin(res.admin);
    } catch (err) {
      setError(err.status === 0 ? 'Cannot reach the server.' : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 p-4">
      <form onSubmit={submit} noValidate className="w-full max-w-sm rounded-2xl bg-white p-7 shadow-2xl dark:bg-navy-900">
        <h1 className="text-2xl font-extrabold text-navy-950 dark:text-white">Admin sign in</h1>
        <p className="mt-1 text-sm text-slate-500">Qanoon Asaan content management</p>
        <label htmlFor="email" className="label mt-6">Email</label>
        <input id="email" type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label htmlFor="password" className="label mt-4">Password</label>
        <input id="password" type="password" autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p role="alert" className="mt-4 rounded-lg bg-rose-50 p-3 text-sm font-medium text-rose-800 dark:bg-rose-500/10 dark:text-rose-200">{error}</p>}
        <button type="submit" className="btn-primary mt-6 w-full" disabled={busy}>
          {busy ? <Spinner className="h-4 w-4" /> : <LogIn className="h-4 w-4" aria-hidden="true" />} Sign in
        </button>
        <Link to="/" className="mt-4 block text-center text-sm text-slate-500 hover:underline">← Back to website</Link>
      </form>
    </div>
  );
}

const navCls = ({ isActive }) =>
  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`;

export default function AdminApp() {
  useSeo('Admin');
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(!!auth.token);
  const navigate = useNavigate();

  useEffect(() => {
    // Admin UI is English-only and LTR regardless of the public language choice.
    const html = document.documentElement;
    const prev = { dir: html.dir, lang: html.lang };
    html.dir = 'ltr';
    html.lang = 'en';
    return () => {
      html.dir = prev.dir;
      html.lang = prev.lang;
    };
  }, []);

  useEffect(() => {
    if (!auth.token) return;
    api('/auth/me')
      .then((r) => setAdmin(r.admin))
      .catch(() => auth.set(null))
      .finally(() => setChecking(false));
  }, []);

  const logout = useCallback(() => {
    auth.set(null);
    setAdmin(null);
    navigate('/admin');
  }, [navigate]);

  useEffect(() => {
    const onLogout = () => setAdmin(null);
    window.addEventListener('qa-logout', onLogout);
    return () => window.removeEventListener('qa-logout', onLogout);
  }, []);

  if (checking) return <Loading />;
  if (!admin) return <Login onLogin={setAdmin} />;

  return (
    <AdminCtx.Provider value={{ admin, logout, onContentChange: clearFetchCache }}>
      <div className="min-h-screen bg-navy-50 dark:bg-ink">
        <header className="bg-navy-950 text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
            <Link to="/admin" className="text-lg font-extrabold">Qanoon Asaan <span className="font-medium text-teal-300">Admin</span></Link>
            <nav className="flex flex-wrap gap-1 sm:ms-6" aria-label="Admin">
              <NavLink to="/admin" end className={navCls}><LayoutDashboard className="h-4 w-4" aria-hidden="true" />Topics</NavLink>
              <NavLink to="/admin/topics/new" className={navCls}><Plus className="h-4 w-4" aria-hidden="true" />New topic</NavLink>
              <NavLink to="/admin/categories" className={navCls}><FolderTree className="h-4 w-4" aria-hidden="true" />Categories</NavLink>
              <NavLink to="/admin/media" className={navCls}><Image className="h-4 w-4" aria-hidden="true" />Illustrations</NavLink>
            </nav>
            <div className="ms-auto flex items-center gap-2 text-sm">
              <a href="/" target="_blank" rel="noreferrer" className="hidden items-center gap-1 text-slate-300 hover:text-white sm:inline-flex">View site <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></a>
              <span className="hidden text-slate-400 md:inline">{admin.email}</span>
              <button type="button" onClick={logout} className="btn px-3 py-1.5 text-sm text-white hover:bg-white/10">
                <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
              </button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8">
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="topics/new" element={<TopicEditor />} />
            <Route path="topics/:id" element={<TopicEditor />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </main>
      </div>
    </AdminCtx.Provider>
  );
}
