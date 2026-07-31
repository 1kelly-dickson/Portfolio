import { useMemo, useState } from 'react';
import { ArrowUpRight, Github, ExternalLink, Clock } from 'lucide-react';
import { projects, type Category } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

type Filter = 'all' | Category;

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All Work' },
  { key: 'software', label: 'Software' },
  { key: '3d', label: '3D & Animation' },
  { key: 'video', label: 'Video & Film' },
];

const accentByCategory: Record<Category, { ring: string; text: string; dot: string }> = {
  software: { ring: 'group-hover:border-cyan-400/60', text: 'text-cyan-400', dot: 'bg-cyan-400' },
  '3d': { ring: 'group-hover:border-amber-400/60', text: 'text-amber-400', dot: 'bg-amber-400' },
  video: { ring: 'group-hover:border-rose-400/60', text: 'text-rose-400', dot: 'bg-rose-400' },
};

export default function Work() {
  const [active, setActive] = useState<Filter>('all');
  const visible = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  useReveal([active]);

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="reveal mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="section-label">
              <span className="h-px w-8 bg-cyan-500" />
              Selected Work
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold text-ink-950 md:text-5xl">
              The heart of it all.
            </h2>
            <p className="mt-4 text-lg text-ink-500">
              Real projects across code, 3D, and film — each one a story of a problem,
              a process, and a finished product.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  active === f.key
                    ? 'bg-cyan-500 text-ink-950'
                    : 'border border-ink-200 text-ink-600 hover:border-ink-300 hover:text-ink-950'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => {
            const a = accentByCategory[p.category];
            return (
              <article
                key={p.id}
                className={`reveal card group flex flex-col overflow-hidden ${a.ring}`}
                style={{ transitionDelay: `${(i % 3) * 100}ms` }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full bg-ink-950/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm ${a.text}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} />
                      {p.categoryLabel}
                    </span>
                  </div>
                  {p.featured && (
                    <div className="absolute right-4 top-4">
                      <span className="rounded-full bg-cyan-400 px-2.5 py-1 text-xs font-bold text-ink-950">
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink-950">{p.title}</h3>
                      <p className="mt-1 text-sm text-ink-500">{p.subtitle}</p>
                    </div>
                    <span className="font-mono text-xs text-ink-400">{p.year}</span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-500">{p.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>

                  <div className="mt-4 text-xs text-ink-400">
                    <span className="text-ink-300">Role · </span>{p.role}
                  </div>

                  {p.status === 'coming_soon' ? (
                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-600">
                        <Clock className="h-3.5 w-3.5" />
                        Coming Soon
                      </span>
                      <span className="text-xs text-ink-400">Not yet deployed</span>
                    </div>
                  ) : (
                    <div className="mt-6 flex flex-wrap gap-3 pt-2">
                      {p.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-700 transition-colors hover:text-cyan-600"
                        >
                          {link.icon === 'github' ? (
                            <Github className="h-4 w-4" />
                          ) : (
                            <ExternalLink className="h-4 w-4" />
                          )}
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
