import { useRef, useState } from 'react';
import { ArrowUpRight, Github, Mail, MapPin, Send } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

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

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _replyto: form.email,
          subject: form.subject,
          message: form.message,
          _subject: `Portfolio message: ${form.subject}`,
          _template: 'table',
        }),
      });
      let result;
      try {
        result = await response.json();
      } catch {
        if (response.status === 524) {
          throw new Error('FormSubmit timed out (Cloudflare 524). Delivery was not confirmed; check your inbox before trying again.');
        }
        const code = response.status ? ` (${response.status})` : '';
        throw new Error(`The form service returned an unreadable response${code}. Your message was not confirmed.`);
      }
      const confirmed = result?.success === true || result?.success === 'true';
      if (!response.ok || !confirmed) {
        if (/activation/i.test(result?.message || '')) {
          throw new Error(`FormSubmit requires activation. Check ${personalInfo.email} for its activation email and confirm the form before accepting messages.`);
        }
        throw new Error(result?.message || `The form service did not confirm delivery${response.status ? ` (${response.status})` : ''}. Please try again later.`);
      }

      setForm({ name: '', email: '', subject: '', message: '' });
      setNotice(result?.message || 'Your message was sent successfully.');
    } catch (error) {
      setSendFailed(true);
      if (error.name === 'AbortError') {
        setNotice('The request timed out. Delivery was not confirmed; please check your inbox before trying again.');
      } else if (!navigator.onLine) {
        setNotice('You appear to be offline. Reconnect and try sending your message again.');
      } else {
        setNotice(error.message || 'The message could not be sent. Please try again or email me directly.');
      }
    } finally {
      window.clearTimeout(timeoutId);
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
