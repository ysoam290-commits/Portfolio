import { ArrowDown, ArrowUpRight, Download, Github, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import portrait from './Image/IMG_7863.png';

export default function Hero() {
  return (
    <section id="home" className="hero-section relative flex min-h-[760px] items-center overflow-hidden pt-28 sm:min-h-[820px]">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="hero-glow absolute -right-24 top-24 h-96 w-96 rounded-full" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1.15fr_.85fr]">
        <div className="relative z-10">
          <div className="eyebrow mb-7"><span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="mx-2 text-white/20">/</span> CAMBODIA</div>
          <p className="mb-3 font-mono text-sm tracking-wide text-lime">Hello, I&apos;m</p>
          <h1 className="max-w-3xl text-6xl font-bold leading-[.94] tracking-[-.065em] text-white sm:text-7xl lg:text-[6.4rem]">Y Soam</h1>
          <h2 className="mt-6 max-w-2xl text-2xl font-bold leading-tight tracking-[-.035em] text-white sm:text-3xl">Full-Stack Web Developer</h2>
          <p className="mt-2 max-w-xl text-lg font-bold leading-7 text-lime sm:text-xl">Thoughtful interfaces. Reliable systems. Real-world impact.</p>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">I turn ideas into responsive web experiences, practical APIs, and connected systems — from the first interface to the data behind it.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="button-lime">Explore my work <ArrowDown size={16} /></a>
            <a href={`mailto:${personalInfo.email}`} className="button-outline">Get in touch <ArrowUpRight size={16} /></a>
            <a href="/Y-Soam-CV.pdf" download="Y-Soam-CV.pdf" className="button-outline"><Download size={16} /> Download my CV</a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-lime" /> Cambodia</span>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white"><Github size={15} /> GitHub <ArrowUpRight size={12} /></a>
            <a href={`mailto:${personalInfo.email}`} className="transition hover:text-white">{personalInfo.email}</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:mt-8">
          <div className="portrait-frame absolute -inset-3 rotate-3 rounded-[2rem]" />
          <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#111b20] shadow-2xl">
            <img src={portrait} alt="Y Soam" className="h-[470px] w-full object-cover object-center sm:h-[540px]" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-1/2 h-16 w-px bg-gradient-to-b from-lime/50 to-transparent" />
    </section>
  );
}
