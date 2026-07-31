import { Sparkles } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const stats = [
  { value: '3', label: 'Disciplines acquired' },
  { value: '2+', label: 'Projects in progress' },
  { value: '∞', label: 'Ideas in the queue' },
];

export default function About() {
  useReveal();
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink-50 to-transparent" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div className="reveal">
            <span className="section-label">
              <span className="h-px w-8 bg-cyan-500" />
              About
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold text-ink-950 md:text-5xl">
              Working at the intersection of technology and visual storytelling.
            </h2>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="card p-5 text-center">
                  <div className="font-display text-3xl font-extrabold text-gradient-cyan">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs leading-tight text-ink-400">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: '120ms' }}>
            <div className="space-y-5 text-lg leading-relaxed text-ink-600">
              <p>
                I'm a multidisciplinary creator working at the intersection of
                technology and visual storytelling.
              </p>
              <p>
                As a <span className="text-cyan-600">software developer</span>, I build
                interactive digital experiences and applications using modern web
                technologies.
              </p>
              <p>
                As an <span className="text-amber-600">3D animator</span> and visual
                creator, I explore worlds through animation, design, and digital art.
              </p>
              <p>
                Through <span className="text-rose-600">videography and directing</span>,
                I tell stories through images, movement, and sound.
              </p>
              <p className="flex items-start gap-3 rounded-2xl border border-ink-200 bg-ink-50 p-5 text-base text-ink-700">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600" />
                These disciplines may seem different, but they all come from the same
                place: my curiosity to create, experiment, and bring ideas to life.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
