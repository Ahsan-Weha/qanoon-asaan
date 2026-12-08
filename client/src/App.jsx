import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { Loading } from './components/ui';
import Home from './pages/Home';
import { CategoryPage, CrimesPage, LawsPage, RightsPage } from './pages/Listings';
import TopicPage from './pages/TopicPage';
import PoliceGuide from './pages/PoliceGuide';
import Checker from './pages/Checker';
import { AboutPage, QuizPage, SearchPage } from './pages/Misc';
import NotFound from './pages/NotFound';

// The admin panel is loaded only when visited, keeping the public bundle small.
const AdminApp = lazy(() => import('./pages/admin/AdminApp'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="rights" element={<RightsPage />} />
        <Route path="laws" element={<LawsPage />} />
        <Route path="laws/:category" element={<CategoryPage />} />
        <Route path="guide/:slug" element={<TopicPage />} />
        <Route path="police" element={<PoliceGuide />} />
        <Route path="crimes" element={<CrimesPage />} />
        <Route path="check" element={<Checker />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="search" element={<SearchPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route
        path="admin/*"
        element={
          <Suspense fallback={<Loading />}>
            <AdminApp />
          </Suspense>
        }
      />
    </Routes>
  );
}
