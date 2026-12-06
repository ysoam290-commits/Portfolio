// src/hooks/useActiveSection.js
import { useState, useEffect } from 'react';

export function useActiveSection(sections) {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 100;
      let current = 'home';
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && scrollY >= el.offsetTop) current = id;
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  return activeSection;
}

