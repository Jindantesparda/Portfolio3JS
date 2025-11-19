import React from 'react';
import { TiltCard } from './3d/TiltCard';
import { motion } from 'framer-motion';
import { SOCIALS } from '../constants';

export const About: React.FC = () => {
  return (
    <section id="about" className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-stretch gap-10">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/3"
        >
          <TiltCard className="h-full w-full rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/20 border border-white/10">
            <div 
              className="h-full w-full bg-cover bg-center min-h-[400px]"
              style={{ backgroundImage: "url('https://picsum.photos/800/1200')" }} 
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                 <h3 className="text-2xl font-bold text-white">Africa University</h3>
                 <p className="text-purple-300">B.Sc Computer Science</p>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-2/3 flex flex-col justify-center"
        >
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-white">About Me</h2>
            <div className="h-1 w-20 bg-purple-500 rounded-full"></div>
            
            <p className="text-slate-300 text-lg leading-relaxed">
              I'm a computer science student currently learning at Africa University with a unique CGPA of <span className="text-white font-bold">3.4</span>. 
            </p>
            
            <p className="text-slate-300 text-lg leading-relaxed">
              I stand at the intersection of <span className="text-purple-400">Art</span> and <span className="text-blue-400">Technology</span>. 
              My diverse skillset spans 2D animation, portrait painting, 3D modeling, game development, programming, and digital art. 
              I am a well-rounded versatile individual eager to apply knowledge to exciting projects that push the boundaries of creativity.
            </p>
            
            <div className="pt-6">
              <a href={SOCIALS.github} className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors group">
                <span>Check out my GitHub</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};