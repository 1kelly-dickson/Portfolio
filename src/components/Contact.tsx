import { useState, type FormEvent } from 'react';
import { Send, Mail, MessageSquare, User, Tag } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const CONTACT_EMAIL = 'mkellydickson@gmail.com';

type Status = 'idle' | 'sent';

const subjectOptions = [
  'Web Development',
  '3D & Animation',
  'Video & Visual Storytelling',
  'Collaboration',
  'Hire me',
];

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', subject: subjectOptions[0], message: '' });

  useReveal();

  const update = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Hi Kelly,

Name: ${form.name}
Email: ${form.email}

${form.message}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setStatus('sent');
  };

  const inputBase =
    'w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder-ink-400 transition-colors focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/40';

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink-50 to-white" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="reveal">
            <span className="section-label">
              <span className="h-px w-8 bg-cyan-500" />
              Contact
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold text-ink-950 md:text-5xl">
              Let's work together.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-500">
              Got a project, an idea, or a story to tell? Tell me about it — I read every
              message and reply to the ones that fit.
            </p>

            <div className="mt-10 space-y-4">
              <a href="mailto:mkellydickson@gmail.com" className="flex items-center gap-4 text-ink-600 transition-colors hover:text-cyan-600">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-ink-200 bg-ink-50">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-ink-400">Email</span>
                  mkellydickson@gmail.com
                </span>
              </a>
              <div className="flex items-center gap-4 text-ink-600">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-ink-200 bg-ink-50">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-ink-400">Response time</span>
                  Usually within 48 hours
                </span>
              </div>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: '120ms' }}>
            <form onSubmit={handleSubmit} className="card space-y-5 p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-xs font-medium text-ink-500">
                    <User className="h-3.5 w-3.5" /> Name
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="Your name"
                    className={inputBase}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-xs font-medium text-ink-500">
                    <Mail className="h-3.5 w-3.5" /> Email
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="you@email.com"
                    className={inputBase}
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs font-medium text-ink-500">
                  <Tag className="h-3.5 w-3.5" /> What's it about?
                </span>
                <select value={form.subject} onChange={update('subject')} className={inputBase}>
                  {subjectOptions.map((s) => (
                    <option key={s} value={s} className="bg-white">
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs font-medium text-ink-500">
                  <MessageSquare className="h-3.5 w-3.5" /> Message
                </span>
                <textarea
                  value={form.message}
                  onChange={update('message')}
                  rows={5}
                  placeholder="Tell me about your project, idea, or collaboration..."
                  className={`${inputBase} resize-none`}
                />
              </label>

              <button
                type="submit"
                className="btn btn-primary w-full"
              >
                Open Email App <Send className="h-4 w-4" />
              </button>

              {status === 'sent' && (
                <p className="text-center text-sm text-ink-500">
                  Your email app should have opened. If not,{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-cyan-600 underline underline-offset-2"
                  >
                    click here
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
