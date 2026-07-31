import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Pillars from '@/components/Pillars';
import About from '@/components/About';
import Work from '@/components/Work';
import Skills from '@/components/Skills';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (scrollTop / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-white">
      <div className="pointer-events-none fixed inset-0 noise opacity-[0.02]" />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <About />
        <Work />
        <Skills />
        <Services />
        <Process />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
