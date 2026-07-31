import { Briefcase, Star } from 'lucide-react';
import { timeline } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export default function Experience() {
  useReveal();
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="reveal mb-16 max-w-2xl">
          <span className="section-label">
            <span className="h-px w-8 bg-cyan-500" />
            Journey
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-ink-950 md:text-5xl">
            The road so far.
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            A timeline of the work, milestones, and moments that shaped how I create.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl">
          <span className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-cyan-400/50 via-ink-200 to-transparent md:left-1/2" />

          <ol className="space-y-10">
            {timeline.map((item, i) => {
              const isWork = item.type === 'work';
              const Icon = isWork ? Briefcase : Star;
              const left = i % 2 === 0;
              return (
                <li
                  key={`${item.year}-${item.title}`}
                  className="reveal relative pl-12 md:pl-0"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <span
                    className={`absolute left-4 top-1.5 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full ring-4 ring-white md:left-1/2 ${
                      isWork ? 'bg-cyan-500 text-ink-950' : 'bg-amber-500 text-ink-950'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <div className={`md:w-[calc(50%-2.5rem)] ${left ? 'md:mr-auto md:pr-0 md:text-right' : 'md:ml-auto'}`}>
                    <div className="card p-6">
                      <span className="font-mono text-xs text-cyan-600">{item.year}</span>
                      <h3 className="mt-2 font-display text-lg font-bold text-ink-950">{item.title}</h3>
                      <p className="mt-0.5 text-sm font-medium text-ink-600">{item.org}</p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.description}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
