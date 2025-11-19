import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS, LANGUAGES } from '../constants';
import { TiltCard } from './3d/TiltCard';

export const Skills: React.FC = () => {
  return (
    <section className="container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Arsenal</h2>
        <p className="text-slate-400">Tools I use to bring imagination to life</p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {SKILLS.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <TiltCard className="group h-full">
              <div className="h-full p-6 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-colors flex flex-col items-center justify-center gap-3">
                <div className={`w-2 h-2 rounded-full ${skill.category === 'tech' ? 'bg-blue-500' : 'bg-purple-500'}`} />
                <h3 className="text-lg font-medium text-white text-center">{skill.name}</h3>
                <span className="text-xs text-slate-500 uppercase tracking-widest">{skill.category}</span>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {LANGUAGES.map((lang, index) => (
          <motion.div
            key={lang.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="bg-slate-900/50 p-4 rounded-lg border border-slate-800 flex justify-between items-center"
          >
            <span className="text-slate-200 font-medium">{lang.name}</span>
            <span className="text-purple-400 text-sm">{lang.level}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};