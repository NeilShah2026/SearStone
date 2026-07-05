import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SiteStateProvider } from './context/SiteState';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import Header from './components/Header';
import Footer from './components/Footer';
import Loader from './components/Loader';
import Home from './pages/Home';
import RecipeDetail from './pages/RecipeDetail';

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.state?.scrollTo) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);
  return null;
}

function useIntroLoader(reduceMotion) {
  const [visible, setVisible] = useState(!reduceMotion);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false);
      return;
    }
    const t1 = setTimeout(() => setFading(true), 1900);
    const t2 = setTimeout(() => setVisible(false), 1900 + 750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduceMotion]);

  return { visible, fading };
}

function AppShell() {
  const reduceMotion = usePrefersReducedMotion();
  const { visible, fading } = useIntroLoader(reduceMotion);

  return (
    <div className="app-shell">
      {visible && <Loader fading={fading} />}
      <ScrollManager />
      <Header />
      <Routes>
        <Route path="/" element={<Home reduceMotion={reduceMotion} />} />
        <Route path="/recipes/:id" element={<RecipeDetail reduceMotion={reduceMotion} />} />
        <Route path="*" element={<Home reduceMotion={reduceMotion} />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteStateProvider>
        <AppShell />
      </SiteStateProvider>
    </BrowserRouter>
  );
}
