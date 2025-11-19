import React from 'react';
import { PROGRAMMING_PROJECTS } from '../constants';
import { TiltCard } from './3d/TiltCard';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const ProgrammingProjects: React.FC = () => {
  return (
    <section id="projects" className="container mx-auto px-6">
      <div className="flex flex-col gap-4 mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Software Engineering</h2>
        <p className="text-slate-400 max-w-xl">Solving real-world problems with code. Highlights include award-winning innovation at POTRAZ 2025.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROGRAMMING_PROJECTS.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <TiltCard className="h-full">
              <div className="h-full bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl border border-white/10 relative group">
                <div className="absolute top-6 right-6 text-slate-600 group-hover:text-white transition-colors">
                  <ArrowUpRight size={24} />
                </div>
                
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-bold mb-3">
                    {project.date}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                  {project.tech?.map(t => (
                    <span key={t} className="text-xs font-medium text-slate-500 px-2 py-1 bg-black/30 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};