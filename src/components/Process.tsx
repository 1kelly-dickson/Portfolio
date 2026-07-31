import { softwareProcess, animationProcess, type ProcessStep } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

function StepColumn({
  title,
  steps,
  accent,
  delay,
}: {
  title: string;
  steps: ProcessStep[];
  accent: 'cyan' | 'amber';
  delay: number;
}) {
  const color = accent === 'cyan' ? 'text-cyan-600' : 'text-amber-600';
  const line = accent === 'cyan' ? 'bg-cyan-400/40' : 'bg-amber-400/40';
  const dot = accent === 'cyan' ? 'bg-cyan-500' : 'bg-amber-500';
  return (
    <div className="reveal" style={{ transitionDelay: `${delay}ms` }}>
      <h3 className="mb-8 font-display text-xl font-bold text-ink-950">{title}</h3>
      <ol className="relative space-y-7">
        <span className={`absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px ${line}`} />
        {steps.map((step) => (
          <li key={step.phase} className="relative pl-8">
            <span className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full ring-4 ring-white ${dot}`} />
            <div className={`font-mono text-xs ${color}`}>{step.phase}</div>
            <div className="mt-1 font-display text-base font-semibold text-ink-950">{step.label}</div>
            <p className="mt-1 text-sm text-ink-500">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Process() {
  useReveal();
  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink-50 to-transparent" />
      <div className="container-x relative">
        <div className="reveal mb-16 max-w-2xl">
          <span className="section-label">
            <span className="h-px w-8 bg-cyan-500" />
            Process
          </span>
          <h2 className="mt-5 font-display text-4xl font-bold text-ink-950 md:text-5xl">
            How the work gets made.
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            I don't just hand over a finished file. Every project moves through a
            considered process — from first idea to final result.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:gap-20">
          <StepColumn title="Software" steps={softwareProcess} accent="cyan" delay={0} />
          <StepColumn title="Animation & Film" steps={animationProcess} accent="amber" delay={120} />
        </div>
      </div>
    </section>
  );
}
