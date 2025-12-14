import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { MODEL_METRICS } from '../constants';

export const MLComparison: React.FC = () => {
  return (
    <section id="prediction" className="py-24 px-6 bg-slate-900 relative">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-slate-100 mb-4">Machine Learning Predictions</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            The research deployed three advanced models (ANN, CNN, LSTM) to predict inflation based on correlated variables. 
            The goal: an 8-month forecast to aid policymakers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Explanation */}
          <div className="space-y-6">
            <h3 className="text-2xl font-medium text-slate-100">The Winner: Artificial Neural Networks (ANN)</h3>
            <p className="text-slate-400 leading-relaxed">
              While Long Short-Term Memory (LSTM) models are often favored for time-series data, this research found that 
              <strong className="text-gold-400"> ANN outperformed both CNN and LSTM</strong>.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="w-2 h-2 mt-2 rounded-full bg-gold-500 mr-4 flex-shrink-0"></span>
                <span className="text-slate-300 text-sm">
                  <strong className="block text-slate-200">Lower RMSE</strong>
                  Root Mean Square Error was lowest for ANN (5.20), indicating the highest precision in predicting inflation rates.
                </span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 mt-2 rounded-full bg-blue-500 mr-4 flex-shrink-0"></span>
                <span className="text-slate-300 text-sm">
                  <strong className="block text-slate-200">Hybrid Potential</strong>
                  The study suggests that future research could benefit from a hybrid ANN-SVM model for even greater accuracy.
                </span>
              </li>
            </ul>
          </div>

          {/* Chart */}
          <div className="h-[400px] bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
            <h4 className="text-center text-slate-400 text-sm mb-6 uppercase tracking-widest">Model Error Comparison (Lower is Better)</h4>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={MODEL_METRICS} layout="vertical" margin={{ left: 40, right: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="model" type="category" stroke="#94a3b8" width={50} tick={{fontSize: 14, fontWeight: 'bold'}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
                />
                <Bar dataKey="rmse" name="RMSE Score" radius={[0, 4, 4, 0]} barSize={40}>
                  {MODEL_METRICS.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.model === 'ANN' ? '#f59e0b' : '#334155'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};
