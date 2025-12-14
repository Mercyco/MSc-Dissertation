import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShoppingCart, Home } from 'lucide-react';

export const ContextSection: React.FC = () => {
  const cards = [
    {
      icon: TrendingUp,
      title: "The Economic Crisis",
      text: "The aftermath of COVID-19 created profound economic shifts. The Pound Sterling declined, and the economy faced its worst quarterly decline since 1948 during the first lockdown."
    },
    {
      icon: ShoppingCart,
      title: "Consumer Shifts",
      text: "Lockdowns forced a change in spending. Transport costs plummeted due to remote work, while demand for groceries and household utilities surged as life moved indoors."
    },
    {
      icon: Home,
      title: "The Housing Factor",
      text: "Housing services and energy bills became critical pressure points. Post-pandemic, gas and electricity prices saw unprecedented spikes, driving the cost of living crisis."
    }
  ];

  return (
    <section id="context" className="py-24 px-6 bg-slate-900 relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-slate-100 mb-6">The Context</h2>
          <p className="text-slate-400 text-lg leading-relaxed max-w-3xl">
            Cost of living is defined as the money necessary to maintain a certain standard of living. 
            Before the pandemic, inflation was relatively stable. The arrival of COVID-19 erased five years 
            of economic expansion in just over a year, creating a unique dataset of economic disruption.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700/50 hover:border-gold-500/30 transition-colors"
            >
              <div className="w-12 h-12 bg-slate-950 rounded-lg flex items-center justify-center mb-6 text-gold-400">
                <card.icon size={24} />
              </div>
              <h3 className="text-xl font-medium text-slate-100 mb-4">{card.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
