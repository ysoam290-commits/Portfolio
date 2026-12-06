import { ArrowUpRight, Braces, Database, PanelsTopLeft, Waypoints } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const focus = [
  { icon: PanelsTopLeft, title: 'Interfaces', text: 'Responsive, clear frontends' },
  { icon: Braces, title: 'Application logic', text: 'Reliable backend systems' },
  { icon: Database, title: 'Data & APIs', text: 'Connected, considered foundations' },
];

export default function About() {
  return (
    <section id="about" className="section-wrap section-surface">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="section-kicker"><span>01</span> A LITTLE ABOUT ME</div>
        <div className="mt-7 grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div><h2 className="section-heading">Good software starts with <span className="text-lime">curiosity.</span></h2><p className="mt-6 max-w-lg text-base leading-8 text-slate-400">{personalInfo.bio}</p><a href={personalInfo.github} target="_blank" rel="noreferrer" className="text-link mt-7">More about my work <ArrowUpRight size={16} /></a></div>
          <div className="focus-panel">
            <div className="mb-6 flex items-center justify-between"><span className="font-mono text-xs tracking-[.18em] text-slate-500">HOW I LIKE TO BUILD</span><Waypoints size={19} className="text-lime" /></div>
            <div className="divide-y divide-white/[.07]">
              {focus.map(({ icon: Icon, title, text }, index) => <div key={title} className="flex items-center gap-4 py-5 first:pt-0 last:pb-0"><span className="font-mono text-xs text-slate-600">0{index + 1}</span><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[.08] bg-white/[.03] text-lime"><Icon size={19} /></span><div><h3 className="font-medium text-white">{title}</h3><p className="mt-1 text-sm text-slate-500">{text}</p></div></div>)}
            </div>
            <div className="mt-7 flex items-center gap-2 border-t border-white/[.07] pt-5 text-sm text-slate-400"><span className="status-dot" /> Learning, making, improving — one project at a time.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
