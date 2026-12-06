import { Braces, Database, Layers3, PanelsTopLeft, Smartphone, Waypoints } from 'lucide-react';

const offerings = [
  { title: 'Frontend development', text: 'Responsive interfaces built with React, Vue, and modern CSS.', Icon: PanelsTopLeft },
  { title: 'Backend APIs', text: 'REST APIs and application logic with Java and Spring Boot.', Icon: Braces },
  { title: 'Full-stack applications', text: 'Connected web products from interface through server and data.', Icon: Layers3 },
  { title: 'Database design', text: 'Thoughtful relational data models for PostgreSQL and MySQL.', Icon: Database },
  { title: 'API & payment integration', text: 'Third-party services, ABA PayWay, KHQR, and payment verification.', Icon: Waypoints },
  { title: 'Responsive websites', text: 'Accessible, mobile-friendly experiences for every screen.', Icon: Smartphone },
];

export default function Services() {
  return <section id="services" className="section-wrap bg-[#101719]"><div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
    <div className="section-kicker"><span>07</span> HOW I CAN HELP</div><div className="mt-7 grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><h2 className="section-heading">From first sketch to <span className="text-lime">finished feature.</span></h2><p className="mt-5 max-w-md leading-7 text-slate-400">Flexible development support for teams and people bringing a useful idea to life.</p></div>
    <div className="grid gap-x-6 sm:grid-cols-2">{offerings.map(({ title, text, Icon }, i) => <div key={title} className="service-item"><span className="service-icon"><Icon size={17} /></span><div><h3 className="font-medium text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></div><span className="service-num">0{i + 1}</span></div>)}</div></div>
  </div></section>;
}
