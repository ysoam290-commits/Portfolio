import { ArrowUpRight, Github, Layers3, ShoppingBag, WalletCards } from 'lucide-react';
import { personalInfo, projects } from '../data/portfolioData';

const icons = [Layers3, ShoppingBag, WalletCards];
const art = ['project-art-store', 'project-art-shop', 'project-art-pay'];

export default function Projects() {
  return (
    <section id="projects" className="section-wrap bg-[#101719]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="section-kicker"><span>06</span> SELECTED WORK</div>
        <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><h2 className="section-heading">Projects with a <span className="text-lime">purpose.</span></h2><p className="mt-4 max-w-xl text-slate-400">A few practical builds exploring the full journey from user experience to backend logic.</p></div><a href="https://github.com/ysoam290-commits" target="_blank" rel="noreferrer" className="text-link">GitHub profile <ArrowUpRight size={16} /></a></div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {projects.map(({ title, description, tags, features, github, demo }, index) => {
            const Icon = icons[index];
            const sourceUrl = github || personalInfo.github;
            return <article key={title} className="project-card group">
              <a href={sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on GitHub`} className="block">
              <div className={`project-art ${art[index]}`}><span className="project-index">0{index + 1} / 03</span><div className="project-orbit"><Icon size={43} strokeWidth={1.2} /></div><span className="project-art-label">{index === 0 ? 'INVENTORY / OPERATIONS' : index === 1 ? 'COMMERCE / EXPERIENCE' : 'PAYMENTS / INTEGRATION'}</span></div>
              <div className="p-6"><div className="flex items-start justify-between gap-3"><h3 className="text-xl font-semibold tracking-tight text-white">{title}</h3><ArrowUpRight size={18} className="mt-1 shrink-0 text-slate-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" /></div><p className="mt-3 min-h-[88px] text-sm leading-6 text-slate-400">{description}</p><div className="mt-4 flex flex-wrap gap-2">{tags.slice(0, 4).map((tag) => <span key={tag} className="tech-tag">{tag}</span>)}</div><div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/[.07] pt-4">{features.slice(0, 3).map((feature) => <span key={feature} className="text-xs text-slate-500">+ {feature}</span>)}</div><div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><Github size={14} /><span>{github ? 'View source on GitHub' : 'View GitHub profile'}</span></div></div>
              </a>
              {demo && <div className="px-6 pb-6"><a href={demo} target="_blank" rel="noopener noreferrer" className="text-link">Open live website <ArrowUpRight size={15} /></a></div>}
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
