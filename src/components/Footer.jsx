import { ArrowUpRight, Github, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const links = [
  ['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'],
  ['Education', '#education'], ['Certificates', '#certificates'], ['Projects', '#projects'], ['Contact', '#contact'],
];

export default function Footer() {
  const goToHomeSection = (event, href) => {
    event.preventDefault();
    window.dispatchEvent(new CustomEvent('portfolio:home-section', { detail: { target: href.slice(1) } }));
  };

  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="footer-top">
          <div className="footer-intro">
            <a href="#home" className="footer-brand">
              <span className="brand-mark">YS</span>
              <span><strong>Y SOAM<span className="text-lime">.</span></strong><small>Full-Stack Web Developer</small></span>
            </a>
            <p className="footer-note">Building responsive interfaces and practical web applications from Cambodia.</p>
            <div className="footer-socials">
              <a className="social-link" href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
              <a className="social-link" href={`mailto:${personalInfo.email}`} aria-label="Email"><Mail size={16} /></a>
            </div>
          </div>

          <div className="footer-navigation">
            <span className="footer-label">EXPLORE</span>
            <nav className="footer-links" aria-label="Footer navigation">
              {links.map(([label, href]) => <a key={label} href={href} onClick={(event) => goToHomeSection(event, href)}>{label}</a>)}
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Y Soam · Cambodia</span>
          <a className="footer-email" href={`mailto:${personalInfo.email}`}>{personalInfo.email}<ArrowUpRight size={14} /></a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">Back to top <span>↑</span></button>
        </div>
      </div>
    </footer>
  );
}
