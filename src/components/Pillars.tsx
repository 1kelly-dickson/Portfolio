import { Code, Box, Video } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const pillars = [
  {
    icon: Code,
    label: 'Code',
    title: 'Software Development',
    desc: 'Interactive web applications and digital experiences built with modern technology.',
    accent: 'cyan',
    stack: 'React · Sql · Git',
  },
  {
    icon: Box,
    label: 'Create',
    title: '3D Animation & Digital Art',
    desc: 'Worlds, characters, and motion brought to life through modeling, lighting, and rendering.',
    accent: 'amber',
    stack: 'Blender',
  },
  {
    icon: Video,
    label: 'Capture',
    title: 'Videography & Visual Storytelling',
    desc: 'Stories told through cinematography, direction, and editing — from concept to final cut.',
    accent: 'rose',
    stack: 'Direction · Edit · DaVinci Resolve',
  },
] as const;

const accentMap = {
  cyan: {
    text: 'text-cyan-600',
    border: 'group-hover:border-cyan-400/60',
    glow: 'group-hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.35)]',
    bg: 'bg-cyan-400/10',
    line: 'bg-cyan-400',
  },
  amber: {
    text: 'text-amber-600',
    border: 'group-hover:border-amber-400/60',
    glow: 'group-hover:shadow-[0_20px_50px_-20px_rgba(251,191,36,0.35)]',
    bg: 'bg-amber-400/10',
    line: 'bg-amber-400',
  },
  rose: {
    text: 'text-rose-600',
    border: 'group-hover:border-rose-400/60',
    glow: 'group-hover:shadow-[0_20px_50px_-20px_rgba(251,113,133,0.35)]',
    bg: 'bg-rose-400/10',
    line: 'bg-rose-400',
  },
};

export default function Pillars() {
  useReveal();
  return (
    <section id="pillars" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="reveal mb-16 max-w-2xl">
          <span className="section-label">
            <span className="h-px w-8 bg-cyan-500" />
            The Three Pillars
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-ink-950 md:text-5xl">
            One creator, three disciplines that amplify each other.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => {
            const a = accentMap[p.accent];
            const Icon = p.icon;
            return (
              <article
                key={p.label}
                className={`reveal card group p-8 ${a.border} ${a.glow}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${a.bg} ${a.text}`}>
                    <Icon className="h-7 w-7" strokeWidth={1.5} />
                  </span>
                  <span className={`font-mono text-xs uppercase tracking-mega ${a.text}`}>
                    {p.label}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-ink-950">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">{p.desc}</p>

                <div className="mt-6 flex items-center gap-3">
                  <span className={`h-px flex-1 ${a.line} opacity-40`} />
                  <span className="font-mono text-xs text-ink-400">{p.stack}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
