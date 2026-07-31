import { Code, Box, Video } from 'lucide-react';
import { skillGroups, type SkillGroup } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

const iconMap = { code: Code, cube: Box, video: Video };
const accentMap = {
  cyan: { text: 'text-cyan-600', border: 'border-cyan-400/40', chip: 'hover:border-cyan-400/60 hover:text-cyan-700' },
  amber: { text: 'text-amber-600', border: 'border-amber-400/40', chip: 'hover:border-amber-400/60 hover:text-amber-700' },
  rose: { text: 'text-rose-600', border: 'border-rose-400/40', chip: 'hover:border-rose-400/60 hover:text-rose-700' },
};

function SkillCard({ group, delay }: { group: SkillGroup; delay: number }) {
  const Icon = iconMap[group.icon];
  const a = accentMap[group.accent];
  return (
    <article
      className={`reveal card group p-8 ${a.border}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="mb-6 flex items-center gap-4">
        <span className={`grid h-12 w-12 place-items-center rounded-xl bg-ink-100 ${a.text}`}>
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </span>
        <h3 className="font-display text-xl font-bold text-ink-950">{group.title}</h3>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className={`rounded-lg border border-ink-200 bg-ink-50 px-3 py-1.5 text-sm text-ink-600 transition-colors ${a.chip}`}
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Skills() {
  useReveal();
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink-50 to-transparent" />
      <div className="container-x relative">
        <div className="reveal mb-16 max-w-2xl">
          <span className="section-label">
            <span className="h-px w-8 bg-cyan-500" />
            Skills & Tools
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-ink-950 md:text-5xl">
            The range, organized.
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            Only the technologies and crafts I actually know and use — grouped by
            discipline for a quick read.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((g, i) => (
            <SkillCard key={g.title} group={g} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
