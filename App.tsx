import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { ContextSection } from './components/ContextSection';
import { InflationChart } from './components/InflationChart';
import { MLComparison } from './components/MLComparison';
import { Conclusion } from './components/Conclusion';
import { Navigation } from './components/Navigation';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('intro');

  // Simple scroll spy to update active navigation state
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['intro', 'context', 'analysis', 'prediction'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -300 && rect.top <= 400) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="bg-slate-950 min-h-screen selection:bg-gold-500/30">
      <Hero />
      <ContextSection />
      <InflationChart />
      <MLComparison />
      <Conclusion />
      <Navigation activeSection={activeSection} scrollToSection={scrollToSection} />
    </main>
  );
};

export default App;
