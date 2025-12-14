import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section id="intro" className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 opacity-90" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-center mb-6">
            <span className="px-3 py-1 border border-gold-500/30 rounded-full text-gold-400 text-xs tracking-widest uppercase bg-gold-500/10">
              Dissertation Showcase
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-400">
            The Impact of COVID-19 on Cost of Living in the UK
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
            A deep dive into how the pandemic reshaped the economy, from consumer price indices to machine learning predictions of inflation.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-sm text-slate-500">
            <div className="text-center">
              <p className="uppercase tracking-wider text-xs font-semibold text-slate-300">Researcher</p>
              <p className="font-serif italic">Mercy Chidimma Onanike</p>
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-800" />
            <div className="text-center">
              <p className="uppercase tracking-wider text-xs font-semibold text-slate-300">Institution</p>
              <p>Northumbria University</p>
            </div>
            <div className="hidden md:block w-px h-8 bg-slate-800" />
            <div className="text-center">
              <p className="uppercase tracking-wider text-xs font-semibold text-slate-300">Degree</p>
              <p>MSc Computer Science</p>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-24 left-1/2 transform -translate-x-1/2"
      >
        <p className="text-xs text-slate-600 animate-bounce">Scroll to explore</p>
      </motion.div>
    </section>
  );
};
