import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { INFLATION_DATA } from '../constants';
import { Era } from '../types';
import { motion } from 'framer-motion';

export const InflationChart: React.FC = () => {
  const [selectedEra, setSelectedEra] = useState<Era>(Era.POST_COVID);
  const data = INFLATION_DATA[selectedEra];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg shadow-xl">
          <p className="text-slate-200 font-semibold mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <section id="analysis" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Controls & Narrative */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-slate-100 mb-4">Time Series Analysis</h2>
              <p className="text-slate-400 leading-relaxed">
                A comparative analysis of Consumer Price Index (CPI) variables reveals the distinct impact of the pandemic phases.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Select Era</h3>
              <div className="flex flex-col space-y-2">
                {Object.values(Era).map((era) => (
                  <button
                    key={era}
                    onClick={() => setSelectedEra(era)}
                    className={`text-left px-4 py-3 rounded-lg transition-all duration-300 border ${
                      selectedEra === era
                        ? 'bg-slate-800 border-gold-500/50 text-gold-400'
                        : 'bg-transparent border-slate-800 text-slate-400 hover:bg-slate-900'
                    }`}
                  >
                    <span className="font-medium">{era}</span>
                  </button>
                ))}
              </div>
            </div>

            <motion.div
              key={selectedEra}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-slate-900/50 p-6 rounded-xl border border-slate-800"
            >
              <h4 className="text-slate-200 font-medium mb-2">Key Insight: {selectedEra}</h4>
              <p className="text-sm text-slate-400">
                {selectedEra === Era.PRE_COVID && "Inflation hovered around 1.8% to 2.0%. Gas and electricity prices were relatively stable or declining (-9% for gas in early 2019)."}
                {selectedEra === Era.DURING_COVID && "A dramatic drop in Transport (-2.0%) and Clothing (-3.0%) due to lockdowns. Food prices remained stable but showed slight fluctuations."}
                {selectedEra === Era.POST_COVID && "The most severe impact. Gas skyrocketed (+28%) and Electricity (+18%) drove the overall inflation to over 6%. Transport costs also surged as the world reopened."}
              </p>
            </motion.div>
          </div>

          {/* Chart */}
          <div className="lg:col-span-8 h-[500px] bg-slate-900 rounded-2xl p-4 border border-slate-800 shadow-2xl">
             <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 20,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="period" stroke="#64748b" tick={{fill: '#64748b'}} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b'}} label={{ value: 'Inflation Rate (%)', angle: -90, position: 'insideLeft', fill: '#64748b' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{paddingTop: '20px'}} />
                
                <Line type="monotone" dataKey="inflation" name="Overall Inflation" stroke="#f59e0b" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                <Line type="monotone" dataKey="gas" name="Gas" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="electricity" name="Electricity" stroke="#f97316" strokeWidth={2} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="transport" name="Transport" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="food" name="Food" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};