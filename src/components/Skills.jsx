import { useState } from 'react';
import { ArrowUpRight, BadgeCheck, Code2, Database, Link2, Monitor, Network, PlugZap, QrCode, Server, ShieldCheck, Smartphone, UsersRound, WalletCards, Waypoints, Wrench, Zap } from 'lucide-react';
import { skills } from '../data/portfolioData';

const iconMap = { Monitor, Server, Database, Wrench, Zap, Network };
const deviconSlugs = {
  C: 'c', 'C++': 'cplusplus', Java: 'java', HTML5: 'html5', CSS3: 'css3',
  'JavaScript (ES6+)': 'javascript', 'React.js': 'react', 'Vue.js': 'vuejs',
  'Tailwind CSS': 'tailwindcss', Bootstrap: 'bootstrap', 'Spring Boot': 'spring',
  PostgreSQL: 'postgresql', MySQL: 'mysql',
  Git: 'git', GitHub: 'github', 'VS Code': 'vscode', 'IntelliJ IDEA': 'intellij',
  Postman: 'postman', 'API Testing (Postman)': 'postman', Figma: 'figma',
};
const conceptIcons = {
  'Basic Networking': Network, 'Responsive Design': Smartphone, 'RESTful APIs': Link2,
  'CRUD Operations': Database, 'Authentication & Authorization': ShieldCheck,
  'Role-Based Access Control': UsersRound, 'Database Design': Database,
  'Database Relationships': Waypoints, 'RESTful API Integration': PlugZap,
  'ABA PayWay': WalletCards, 'KHQR Payment': QrCode, 'Payment Verification': BadgeCheck,
};

function SkillMark({ name }) {
  const [failed, setFailed] = useState(false);
  const slug = deviconSlugs[name];
  const Icon = conceptIcons[name] || Code2;
  if (!slug || failed) return <Icon className="skill-brand-fallback" size={18} aria-hidden="true" />;
  return <img className={`skill-brand-logo ${name === 'GitHub' ? 'is-github' : ''}`} src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.18.0/icons/${slug}/${slug}-original.svg`} alt="" loading="lazy" onError={() => setFailed(true)} />;
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skills[0].category);
  const selected = skills.find(({ category }) => category === activeCategory) || skills[0];
  const CategoryIcon = iconMap[selected.icon] || Monitor;

  return <section id="skills" className="section-wrap section-surface">
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32 font-bold">
      <div className="section-kicker"><span>02</span> THE TOOLKIT</div>
      <div className="mt-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><h2 className="section-heading max-w-xl">The right tools for <span className="text-lime">the job.</span></h2><p className="max-w-md text-sm leading-7 text-slate-400">Explore the languages, frameworks, and tools I use to build practical web experiences.</p></div>

      <div className="skill-tabs mt-10" role="tablist" aria-label="Skill categories">
        {skills.map(({ category, icon }) => {
          const Icon = iconMap[icon] || Monitor;
          const isActive = category === activeCategory;
          return <button key={category} type="button" role="tab" id={`tab-${category}`} aria-selected={isActive} aria-controls="skill-category-panel" className={`skill-tab ${isActive ? 'is-active' : ''}`} onClick={() => setActiveCategory(category)}><Icon size={16} /><span>{category}</span><ArrowUpRight size={13} className="skill-tab-arrow" /></button>;
        })}
      </div>

      <div className="skills-panel" id="skill-category-panel" role="tabpanel" aria-labelledby={`tab-${selected.category}`} key={selected.category}>
        <div className="skills-panel-heading"><div className="flex items-center gap-3"><span className="skill-icon"><CategoryIcon size={19} /></span><div><h3 className="text-lg font-bold text-white">{selected.category}</h3><p className="mt-1 text-xs text-slate-500">{selected.items.length} skills and technologies</p></div></div><span className="font-mono text-xs text-slate-500">0{skills.indexOf(selected) + 1} / 0{skills.length}</span></div>
        <div className="skills-grid">{selected.items.map(({ name }) => <div className="skill-detail" key={name}><span className="skill-detail-icon"><SkillMark name={name} /></span><span className="skill-detail-name">{name}</span><span className="skill-detail-mark" aria-hidden="true">↗</span></div>)}</div>
      </div>
    </div>
  </section>;
}
