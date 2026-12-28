import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Footer, Header } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import CaseStudy from './pages/CaseStudy.jsx';
import PlaygroundDetail from './pages/PlaygroundDetail.jsx';

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' }));
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  return null;
}

export default function App() {
  return <>
  <ScrollManager />
  <Header />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/projects/:slug" element={<CaseStudy />} />
    <Route path="/playground/:slug" element={<PlaygroundDetail />} />
    <Route path="*" element={<CaseStudy />} />
  </Routes>
  <Footer />
  </>;
}
