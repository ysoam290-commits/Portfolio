// src/App.jsx
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education, { Certificates } from './components/Education';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import { useTheme } from './hooks/useTheme';

const pages = {
  home: <>
    <Hero />
    <About />
    <Skills />
    <Experience />
    <Education />
    <Certificates />
    <Projects />
    <Services />
    <Contact />
  </>,
  about: <About />,
  skills: <Skills />,
  experience: <Experience />,
  education: <Education />,
  certificates: <Certificates />,
  projects: <Projects />,
  services: <Services />,
  contact: <Contact />,
};

function readPage() {
  const page = window.location.hash.replace('#', '').toLowerCase();
  return pages[page] ? page : 'home';
}

export default function App() {
  const [page, setPage] = useState(readPage);
  const { theme, toggleTheme } = useTheme();
  const pageRef = useRef(page);
  const pendingSectionRef = useRef(null);
  pageRef.current = page;

  useLayoutEffect(() => {
    if (page !== 'home' || !pendingSectionRef.current) return;
    const target = pendingSectionRef.current;
    pendingSectionRef.current = null;
    requestAnimationFrame(() => {
      if (target === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
      else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [page]);

  useEffect(() => {
    const onRouteChange = () => {
      setPage(readPage());
      if (!pendingSectionRef.current) window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const onHomeSectionRequest = (event) => {
      const target = event.detail?.target || 'home';
      if (pageRef.current === 'home') {
        if (target === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
        else document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      pendingSectionRef.current = target;
      if (window.location.hash === '#home') setPage('home');
      else window.location.hash = 'home';
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('portfolio:home-section', onHomeSectionRequest);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('portfolio:home-section', onHomeSectionRequest);
    };
  }, []);

  return (
    <div className={`app-shell theme-${theme} flex min-h-screen flex-col bg-[#101719] text-white`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main key={page} className="page-view flex-1">
        {pages[page]}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

