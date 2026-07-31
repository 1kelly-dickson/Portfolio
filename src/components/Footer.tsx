import { Github, Linkedin, Youtube, Instagram, Dribbble, ArrowUp } from 'lucide-react';
import { socials, navLinks } from '@/data/portfolio';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
  instagram: Instagram,
  dribbble: Dribbble,
};

export default function Footer() {
  return (
    <footer className="relative border-t border-ink-200 bg-ink-50">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="/home" className="group flex items-center gap-2.5">
              <img
                src="/universal_profile.jpeg"
                alt="MKD logo"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-ink-200"
              />
              <span className="font-display text-lg font-bold tracking-tight text-ink-950">MKD</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              Mugengana Kelly Dickson — Building digital
              experiences through code, animation, and visual storytelling.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => {
                const Icon = iconMap[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-ink-200 bg-white text-ink-500 transition-all hover:border-cyan-400/60 hover:text-cyan-600"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-ink-400">
              Navigate
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-600 transition-colors hover:text-cyan-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-ink-400">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-600">
              <li><a href="mailto:mkellydickson@gmail.com" className="transition-colors hover:text-cyan-600">mkellydickson@gmail.com</a></li>
              <li><a href="/contact" className="transition-colors hover:text-cyan-600">Start a project</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-ink-200 pt-8 md:flex-row">
          <p className="text-xs text-ink-400">
            &copy; {new Date().getFullYear()} Mugengana Kelly Dickson. All rights reserved.
          </p>
          <a
            href="/home"
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-500 transition-colors hover:text-cyan-600"
          >
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full border border-ink-300">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
