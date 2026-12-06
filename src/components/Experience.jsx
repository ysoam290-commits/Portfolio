import { ArrowUpRight, BriefcaseBusiness, Code2, GitBranch, Smartphone } from 'lucide-react';

const responsibilities = [
  { icon: Code2, text: 'Developed responsive web interfaces using HTML, CSS, JavaScript, Vue.js, and React.js.' },
  { icon: GitBranch, text: 'Used Git and GitHub for version control and project collaboration.' },
  { icon: Smartphone, text: 'Fixed UI issues and improved website responsiveness.' },
  { icon: BriefcaseBusiness, text: 'Collaborated with teammates on practical frontend development projects.' },
];

export default function Experience() {
  return (
    <section id="experience" className="section-wrap bg-[#101719]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="section-kicker"><span>03</span> EXPERIENCE</div>
        <div className="mt-7 grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div>
            <h2 className="section-heading">Learning by <span className="text-lime">building.</span></h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Hands-on experience building and improving real frontend interfaces as part of a collaborative team.</p>
          </div>
          <article className="experience-card">
            <div className="experience-timeline"><span /></div>
            <div className="experience-content">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="experience-duration">10 WEEKS</span>
                <span className="font-mono text-[10px] uppercase tracking-[.15em] text-slate-600">Frontend</span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white">Frontend Intern</h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-lime">ETEC CENTER <ArrowUpRight size={13} /></p>
              <div className="my-6 h-px bg-white/[.07]" />
              <ul className="grid gap-4 sm:grid-cols-2">
                {responsibilities.map(({ icon: Icon, text }) => <li key={text} className="flex gap-3 text-sm leading-6 text-slate-400"><Icon size={16} className="mt-1 shrink-0 text-slate-500" /><span>{text}</span></li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">{['HTML', 'CSS', 'JavaScript', 'Vue.js', 'React.js', 'Git', 'GitHub'].map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
