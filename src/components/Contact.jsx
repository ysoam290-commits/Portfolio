import { useRef, useState } from 'react';
import { ArrowUpRight, Github, Mail, MapPin, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../data/portfolioData';

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');
  const [sendFailed, setSendFailed] = useState(false);
  const submissionInProgress = useRef(false);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    if (submissionInProgress.current) return;
    submissionInProgress.current = true;
    setSending(true);
    setNotice('');
    setSendFailed(false);

    try {
      const missingConfig = Object.entries(emailJsConfig)
        .filter(([, value]) => typeof value !== 'string' || !value.trim())
        .map(([key]) => ({
          serviceId: 'VITE_EMAILJS_SERVICE_ID',
          templateId: 'VITE_EMAILJS_TEMPLATE_ID',
          publicKey: 'VITE_EMAILJS_PUBLIC_KEY',
        }[key]));
      if (missingConfig.length > 0) {
        throw new Error(`EmailJS is not configured. Missing: ${missingConfig.join(', ')}. For local development, add them to the project root .env and restart Vite. On Vercel, add them in Project Settings → Environment Variables for the deployment environment, then redeploy.`);
      }

      await emailjs.send(emailJsConfig.serviceId, emailJsConfig.templateId, {
        from_name: form.name,
        from_email: form.email,
        reply_to: form.email,
        subject: form.subject,
        message: form.message,
        to_email: personalInfo.email,
      }, { publicKey: emailJsConfig.publicKey });

      setForm({ name: '', email: '', subject: '', message: '' });
      setNotice('Your message was sent successfully.');
    } catch (error) {
      setSendFailed(true);
      setNotice(error?.text || error?.message || 'EmailJS could not send your message. Check the EmailJS template settings and try again.');
    } finally {
      submissionInProgress.current = false;
      setSending(false);
    }
  };

  return <section id="contact" className="section-wrap section-surface">
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="section-kicker"><span>08</span> START A CONVERSATION</div>
      <div className="contact-panel mt-7 grid overflow-hidden lg:grid-cols-[.85fr_1.15fr]">
        <div className="contact-aside p-7 sm:p-10"><span className="font-mono text-xs tracking-[.18em] text-lime">HAVE A PROJECT IN MIND?</span><h2 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-.045em] text-white sm:text-5xl">Let&apos;s build something <span className="text-lime">useful.</span></h2><p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Tell me what you&apos;re working on. I&apos;m open to conversations about projects, collaboration, and opportunities.</p>
          <div className="mt-10 space-y-4"><a href={`mailto:${personalInfo.email}`} className="contact-detail"><Mail size={17} className="text-lime" /><span>{personalInfo.email}</span><ArrowUpRight size={14} className="ml-auto text-slate-500" /></a><div className="contact-detail"><MapPin size={17} className="text-lime" /><span>Cambodia</span></div><a href={personalInfo.github} target="_blank" rel="noreferrer" className="contact-detail"><Github size={17} className="text-lime" /><span>GitHub profile</span><ArrowUpRight size={14} className="ml-auto text-slate-500" /></a></div>
        </div>
        <form onSubmit={submit} className="space-y-5 p-7 sm:p-10" aria-busy={sending}>
          <div className="grid gap-5 sm:grid-cols-2"><label className="form-label">Your name<input required name="name" autoComplete="name" value={form.name} onChange={update} placeholder="Name" className="form-control" /></label><label className="form-label">Email address<input required type="email" name="email" autoComplete="email" value={form.email} onChange={update} placeholder="you@example.com" className="form-control" /></label></div>
          <label className="form-label">Subject<input required name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" className="form-control" /></label>
          <label className="form-label">Message<textarea required name="message" rows="5" value={form.message} onChange={update} placeholder="A little about your project or idea…" className="form-control resize-y" /></label>
          <button type="submit" disabled={sending} className="button-lime disabled:cursor-wait disabled:opacity-60">{sending ? 'Sending…' : 'Send message'} <Send size={15} /></button>
          {notice && <p role="status" aria-live="polite" className={`text-sm leading-6 ${sendFailed ? 'text-red-400' : 'text-slate-400'}`}>{notice}</p>}
          <p className="text-xs text-slate-500">Your message will be delivered to {personalInfo.email}.</p>
        </form>
      </div>
    </div>
  </section>;
}
