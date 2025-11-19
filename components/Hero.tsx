import React from 'react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center perspective-1000 overflow-hidden pt-20">
      
      {/* 3D Background Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingShape delay={0} className="top-1/4 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl" />
        <FloatingShape delay={2} className="bottom-1/3 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-purple-400 font-medium tracking-[0.2em] mb-4 uppercase text-sm md:text-base">
            Computer Scientist
          </h2>
          
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-extrabold text-white tracking-tighter mb-6 relative">
            <span className="relative inline-block">
              Munyaradzi
              <span className="absolute -inset-1 bg-purple-500/20 blur-xl -z-10"></span>
            </span>
            <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
              Mzite
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl leading-relaxed mb-10">
            Blending <span className="text-purple-300">artistic vision</span> with <span className="text-blue-300">computational logic</span>. 
            Passionate about 3D modeling, game development, and innovative software solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
             <a 
               href="#projects" 
               className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-purple-50 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
             >
               View Projects
             </a>
             <a 
               href="#contact" 
               className="px-8 py-4 border border-white/20 text-white font-bold rounded-full hover:bg-white/5 transition-colors backdrop-blur-sm"
             >
               Contact Me
             </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FloatingShape = ({ className, delay }: { className: string, delay: number }) => (
  <motion.div
    className={`absolute ${className}`}
    animate={{
      y: [0, -40, 0],
      rotate: [0, 10, -10, 0],
      scale: [1, 1.1, 1]
    }}
    transition={{
      duration: 8,
      repeat: Infinity,
      delay: delay,
      ease: "easeInOut"
    }}
  />
);