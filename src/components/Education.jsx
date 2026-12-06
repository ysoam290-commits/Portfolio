import { ArrowUpRight, Award, Download, GraduationCap } from 'lucide-react';

const education = [
  { period: '2018–2021', school: 'Hun Sen Sen Chey Secondary School', level: 'Secondary School' },
  { period: '2021–2024', school: 'Samdech Techo Hun Sen Suong High School', level: 'High School' },
  { period: '2025–Present', school: 'Royal University of Phnom Penh', level: 'B.Sc. in Information Technology' },
];

const certificates = [
  { title: 'Web-Frontend Development Certificate', issuer: 'ETEC CENTER', detail: 'HTML, CSS, Bootstrap, JavaScript, ReactJS & project courses · December 15, 2025', kind: 'ETEC', href: '/certificates/web-frontend-development.pdf' },
  { title: 'C++ / OOP / Algorithms Certificate', issuer: 'ETEC CENTER', detail: 'Basic & advanced C++, OOP, algorithms & project courses · August 15, 2025', kind: 'ETEC', href: '/certificates/cpp-oop-algorithms.pdf' },
  { title: 'Frontend Development Internship', issuer: 'KRU IT Solution · ETEC CENTER', detail: 'Certificate of completion · April 30, 2026', kind: 'INTERNSHIP', href: '/certificates/frontend-development-internship.pdf' },
  { title: 'CCNA: Introduction to Networks', issuer: 'Cisco Networking Academy', detail: 'Certificate of course completion · September 6, 2026', kind: 'NETWORKING', href: '/certificates/ccna-introduction-to-networks.pdf' },
];

export default function Education() {
  return (
    <section id="education" className="section-wrap section-surface education-page">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="section-kicker"><span>04</span> EDUCATION</div>
        <div className="mt-7 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="education-intro"><h2 className="section-heading">Learning for <span className="text-lime">what&apos;s next.</span></h2><p className="mt-5 max-w-sm text-base leading-7 text-slate-400">My education journey, from secondary school to studying Information Technology.</p></div>
          <div className="education-list">{education.map((item, index) => <article className="education-row" key={item.school}><div className="education-marker"><GraduationCap size={17} /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold text-white">{item.school}</h3><span className="education-period">{item.period}</span></div><p className="mt-1 text-sm text-slate-500">{item.level}</p></div><span className="education-index">0{index + 1}</span></article>)}</div>
        </div>
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section id="certificates" className="section-wrap section-surface certificate-page">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="section-kicker"><span>05</span> CERTIFICATES</div>
        <div className="certificate-intro mt-6"><h1 className="section-heading">Skills built <span className="text-lime">and recognized.</span></h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">Training and coursework that support my work in frontend development and networking.</p></div>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {certificates.map(({ title, issuer, detail, kind, href }) => <article className="certificate-card" key={title}>
            <div className="certificate-topline"><div className="certificate-icon"><Award size={21} /></div><span className="certificate-kind">{kind}</span></div>
            <p className="mt-7 font-mono text-[10px] uppercase tracking-[.14em] text-slate-500">{issuer}</p>
            <h2 className="mt-2 text-lg font-bold leading-snug text-white">{title}</h2>
            <p className="mt-2 min-h-10 text-sm leading-5 text-slate-400">{detail}</p>
            {href ? <div className="mt-5 flex gap-4 border-t border-white/[.07] pt-4"><a href={href} target="_blank" rel="noreferrer" className="certificate-link">View certificate <ArrowUpRight size={14} /></a><a href={href} download className="certificate-link"><Download size={14} /> Download PDF</a></div> : <div className="mt-5 border-t border-white/[.07] pt-4 text-xs text-slate-600">Certificate earned</div>}
          </article>)}
        </div>
      </div>
    </section>
  );
}
