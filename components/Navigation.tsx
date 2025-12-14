import React from 'react';
import { BookOpen, BarChart2, BrainCircuit, Info } from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  scrollToSection: (id: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, scrollToSection }) => {
  const navItems = [
    { id: 'intro', label: 'Introduction', icon: Info },
    { id: 'context', label: 'Context', icon: BookOpen },
    { id: 'analysis', label: 'Analysis', icon: BarChart2 },
    { id: 'prediction', label: 'Prediction', icon: BrainCircuit },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-slate-900/80 backdrop-blur-md border border-slate-700 rounded-full px-4 py-2 shadow-2xl">
      <ul className="flex items-center space-x-6">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className={`flex flex-col items-center justify-center p-2 rounded-full transition-all duration-300 ${
                  isActive ? 'text-gold-400 transform -translate-y-1' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon size={20} />
                <span className={`text-[10px] mt-1 ${isActive ? 'opacity-100' : 'opacity-0'} transition-opacity absolute -bottom-5 whitespace-nowrap`}>
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
