import React from 'react';
import { EDUCATION } from '../constants';
import { motion } from 'framer-motion';

export const Education: React.FC = () => {
  return (
    <section className="container mx-auto px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Education & Certifications</h2>
      
      <div className="relative max-w-3xl mx-auto">
        {/* Vertical Line */}
        <div className="absolute left-0 md:left-1/2 h-full w-px bg-gradient-to-b from-purple-500 to-transparent -translate-x-1/2 md:translate-x-0" />

        <div className="space-y-12">
          {EDUCATION.map((edu, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Content Card */}
              <div className="flex-1 ml-8 md:ml-0">
                <div className="bg-slate-900/80 border border-white/10 p-6 rounded-xl hover:border-purple-500/50 transition-colors">
                  <span className="text-purple-400 text-sm font-mono mb-2 block">{edu.period}</span>
                  <h3 className="text-xl font-bold text-white mb-1">{edu.title}</h3>
                  <p className="text-slate-400">{edu.institution}</p>
                </div>
              </div>

              {/* Center Dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-purple-500 rounded-full -translate-x-[9px] md:-translate-x-1/2 mt-6 border-4 border-[#050505]" />
              
              {/* Empty space for opposite side */}
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};