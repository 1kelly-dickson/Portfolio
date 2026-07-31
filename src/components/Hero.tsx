import { ArrowRight, ArrowDown, Download } from 'lucide-react';
import ParticleField from './ParticleField';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-70" />
      <ParticleField />

      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/20 to-white" />
      <div className="absolute -top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-amber-400/15 blur-[100px]" />

      <div className="container-x relative z-10 pt-24">
        <div className="max-w-4xl">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/70 px-4 py-2 text-xs font-medium text-ink-600 backdrop-blur-sm animate-fade-in"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success-500" />
            </span>
            Available for work
          </div>

          <h1
            className="font-display text-5xl font-extrabold leading-[0.9] tracking-ultra-tight text-ink-950 sm:text-6xl md:text-7xl lg:text-8xl animate-fade-up"
            style={{ animationDelay: '0.2s', opacity: 0 }}
          >
            Mugengana
            <br />
            Kelly Dickson
          </h1>

          <p
            className="mt-4 font-display text-2xl font-semibold text-ink-800 sm:text-3xl md:text-4xl animate-fade-up"
            style={{ animationDelay: '0.35s', opacity: 0 }}
          >
            Software Developer <span className="text-cyan-600">&</span> Visual Creator
          </p>

          <p
            className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-500 animate-fade-up"
            style={{ animationDelay: '0.5s', opacity: 0 }}
          >
            I build digital experiences with code and bring ideas to life through 3D
            animation and visual storytelling.
          </p>

          <div
            className="mt-5 flex flex-wrap items-center gap-3 font-mono text-sm text-ink-400 animate-fade-up"
            style={{ animationDelay: '0.6s', opacity: 0 }}
          >
            <span className="text-cyan-600">Code</span>
            <span className="text-ink-300">×</span>
            <span className="text-amber-600">Animation</span>
            <span className="text-ink-300">×</span>
            <span className="text-rose-600">Film</span>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.75s', opacity: 0 }}
          >
            <a href="/work" className="btn btn-primary group">
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/contact" className="btn btn-ghost group">
              Let's Work Together
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      <a
        href="/pillars"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-400 transition-colors hover:text-cyan-600 md:flex"
      >
        <span className="font-mono text-xs uppercase tracking-mega">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-float" />
      </a>
    </section>
  );
}
