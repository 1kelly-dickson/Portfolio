import { Code, Box, Video, ArrowRight, Check } from 'lucide-react';
import { services, type Service } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

const iconMap = { code: Code, cube: Box, video: Video };
const accentMap = {
  cyan: { text: 'text-cyan-600', bg: 'bg-cyan-400/10', btn: 'text-cyan-600' },
  amber: { text: 'text-amber-600', bg: 'bg-amber-400/10', btn: 'text-amber-600' },
  rose: { text: 'text-rose-600', bg: 'bg-rose-400/10', btn: 'text-rose-600' },
};

function ServiceCard({ service, delay }: { service: Service; delay: number }) {
  const Icon = iconMap[service.icon];
  const a = accentMap[service.accent];
  return (
    <article
      className="reveal card group flex flex-col p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(15,23,42,0.2)]"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className={`grid h-14 w-14 place-items-center rounded-2xl ${a.bg} ${a.text}`}>
        <Icon className="h-7 w-7" strokeWidth={1.5} />
      </span>

      <h3 className="mt-6 font-display text-2xl font-bold text-ink-950">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink-500">{service.description}</p>

      <ul className="mt-6 space-y-2.5">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2.5 text-sm text-ink-600">
            <Check className={`h-4 w-4 ${a.text}`} />
            {f}
          </li>
        ))}
      </ul>

      <a
        href="/contact"
        className={`mt-7 inline-flex items-center gap-1.5 text-sm font-medium ${a.btn} transition-all hover:gap-2.5`}
      >
        More info...
        <ArrowRight className="h-4 w-4" />
      </a>
    </article>
  );
}

export default function Services() {
  useReveal();
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="reveal mb-16 max-w-2xl">
          <span className="section-label">
            <span className="h-px w-8 bg-cyan-500" />
            Services
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-ink-950 md:text-5xl">
            What I can build for you.
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            Three ways to work together — whether you need a product, a visual, or a story.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} delay={i * 120} />
          ))}
        </div>

        <div className="reveal mt-10 flex flex-col items-center gap-4 rounded-2xl border border-ink-200 bg-gradient-to-r from-ink-50 to-white p-8 text-center md:flex-row md:justify-between md:text-left">
          <p className="font-display text-xl font-semibold text-ink-950 md:text-2xl">
            Have an idea? <span className="text-gradient-cyan">Let's build it.</span>
          </p>
          <a href="/contact" className="btn btn-primary group">
            Start a project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
