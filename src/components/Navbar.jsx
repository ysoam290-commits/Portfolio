import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(() => window.location.hash.slice(1) || 'home');
  useEffect(() => {
    const updateActive = () => setActiveSection(window.location.hash.slice(1) || 'home');
    window.addEventListener('hashchange', updateActive);
    return () => window.removeEventListener('hashchange', updateActive);
  }, []);
  const goTo = (href) => {
    setMenuOpen(false);
    const destination = href.slice(1);
    if (window.location.hash === href) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = destination;
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-0 pt-0">
      <nav className="nav-shell mx-auto flex h-[72px] w-full items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Main navigation">
        <a href="#home" onClick={(e) => { e.preventDefault(); goTo('#home'); }} className="flex items-center gap-3" aria-label="Y Soam, home">
          <span className="text-[22px] font-extrabold tracking-[-.04em] text-white sm:text-[27px]">Y SOAM</span>
        </a>
        <div className="hidden items-center gap-2 xl:flex">
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} onClick={(e) => { e.preventDefault(); goTo(href); }} className={`nav-link ${activeSection === href.slice(1) ? 'is-active' : ''}`}>{label}</a>
          ))}
        </div>
        <a href="#contact" onClick={(e) => { e.preventDefault(); goTo('#contact'); }} className="nav-cta hidden xl:inline-flex">Contact me</a>
        <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
        <button type="button" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white xl:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
      </nav>
      {menuOpen && <div className="nav-mobile mx-auto mt-1 w-full p-3 xl:hidden">{[{ label: 'About', href: '#about' }, ...navLinks, { label: 'Contact me', href: '#contact' }].map(({ label, href }) => <a key={label} href={href} onClick={(e) => { e.preventDefault(); goTo(href); }} className="block px-4 py-3 text-sm text-slate-100 hover:bg-white/5">{label}</a>)}</div>}
    </header>
  );
}
