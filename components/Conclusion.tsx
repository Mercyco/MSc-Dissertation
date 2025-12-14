import React from 'react';
import { Quote } from 'lucide-react';

export const Conclusion: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-950 border-t border-slate-900">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-8">
          <Quote className="text-slate-700" size={48} />
        </div>
        <h2 className="font-serif text-3xl md:text-5xl text-slate-100 mb-8 leading-tight">
          "The current UK financial state is nearly as it was at the start of 2015, following how COVID-19 erased five years of economic expansion in just over a year."
        </h2>
        <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
          <p>
            This research highlights the severity of the pandemic's impact on the UK Cost of Living. While the lockdown brought temporary relief in transport and clothing costs, the post-pandemic era has been defined by aggressive inflation in essential utilities like Gas and Electricity.
          </p>
          <p>
            The success of the ANN model in predicting these trends offers a vital tool for economists and policymakers to better anticipate and mitigate future economic shocks.
          </p>
        </div>
        
        <footer className="mt-20 pt-10 border-t border-slate-900 text-slate-600 text-sm">
          <p>Based on the Dissertation "The Impact of COVID-19 on Cost of Living in the UK" by Mercy Chidimma Onanike.</p>
          <p className="mt-2">Reimagined for the web.</p>
        </footer>
      </div>
    </section>
  );
};
