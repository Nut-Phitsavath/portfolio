import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative z-10 min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <div className="hazard" aria-hidden="true" />
      <Projects />
      <div className="hazard" aria-hidden="true" />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
