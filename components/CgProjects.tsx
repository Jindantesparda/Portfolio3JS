import React, { useState } from 'react';
import { CG_PROJECTS } from '../constants';
import { TiltCard } from './3d/TiltCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';

interface CgProjectsProps {
  onVideoSelect: (id: string) => void;
}

export const CgProjects: React.FC<CgProjectsProps> = ({ onVideoSelect }) => {
  // Split projects into Featured (Carousel) and Gallery (Grid)
  const featuredProjects = CG_PROJECTS.slice(0, 4);
  const galleryProjects = CG_PROJECTS.slice(4);

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="container mx-auto px-6">
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Computer Graphics</h2>
        <p className="text-slate-400">3D Modeling, Animation & Visual Effects</p>
      </div>

      {/* Featured 3D Carousel */}
      <div className="relative h-[450px] md:h-[500px] w-full mb-20 perspective-1000 flex items-center justify-center">
        <div className="absolute w-full max-w-4xl h-full flex items-center justify-center">
          <AnimatePresence initial={false}>
            {featuredProjects.map((project, index) => {
              // Calculate position relative to current index
              let offset = (index - currentIndex + featuredProjects.length) % featuredProjects.length;
              // Adjust for circular wrapping (so 3 becomes -1 when length is 4)
              if (offset > featuredProjects.length / 2) offset -= featuredProjects.length;
              
              // Only show active, left, and right items
              if (Math.abs(offset) > 1) return null;

              const isActive = offset === 0;
              const isLeft = offset < 0;
              const isRight = offset > 0;

              return (
                <motion.div
                  key={project.videoId}
                  className="absolute w-[85%] md:w-[70%] aspect-video rounded-2xl shadow-2xl shadow-purple-900/30 cursor-pointer bg-slate-900 border border-white/10 overflow-hidden"
                  initial={false}
                  animate={{
                    x: isActive ? 0 : isLeft ? "-60%" : "60%",
                    scale: isActive ? 1 : 0.8,
                    zIndex: isActive ? 20 : 10,
                    rotateY: isActive ? 0 : isLeft ? 25 : -25,
                    opacity: isActive ? 1 : 0.4,
                    filter: isActive ? "blur(0px)" : "blur(2px)"
                  }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  onClick={() => isActive ? onVideoSelect(project.videoId!) : offset < 0 ? prevSlide() : nextSlide()}
                >
                  <div className="relative h-full w-full group">
                    {/* Image */}
                    <img 
                      src={`https://img.youtube.com/vi/${project.videoId}/maxresdefault.jpg`}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${project.videoId}/hqdefault.jpg`;
                      }}
                    />
                    
                    {/* Overlay for Active Item */}
                    {isActive && (
                      <div className="absolute inset-0 bg-black/20 hover:bg-black/40 transition-colors flex items-center justify-center">
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/50 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                        >
                          <Play className="text-white fill-white ml-1" size={32} />
                        </motion.div>
                      </div>
                    )}

                    {/* Caption */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/95 via-black/60 to-transparent text-left">
                      <motion.div
                         animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                      >
                        <span className="inline-block px-3 py-1 bg-purple-600 text-white text-xs font-bold rounded-full mb-2">
                          Featured Project
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">{project.title}</h3>
                        <p className="text-slate-300">{project.date}</p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 md:left-10 z-30 p-3 rounded-full bg-black/50 text-white hover:bg-purple-600 hover:scale-110 transition-all backdrop-blur-sm border border-white/10"
        >
          <ChevronLeft size={28} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 md:right-10 z-30 p-3 rounded-full bg-black/50 text-white hover:bg-purple-600 hover:scale-110 transition-all backdrop-blur-sm border border-white/10"
        >
          <ChevronRight size={28} />
        </button>

        {/* Dots */}
        <div className="absolute -bottom-10 flex gap-3">
          {featuredProjects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "bg-purple-500 w-8" : "bg-slate-600 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-12 mt-24">
         <div className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent flex-1 opacity-50" />
         <span className="text-slate-400 uppercase tracking-widest text-sm">More Works</span>
         <div className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent flex-1 opacity-50" />
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryProjects.map((project, index) => (
          <motion.div
            key={project.videoId}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <TiltCard 
              onClick={() => project.videoId && onVideoSelect(project.videoId)}
              className="cursor-pointer h-full"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-800 border border-white/10 group">
                <img 
                  src={`https://img.youtube.com/vi/${project.videoId}/hqdefault.jpg`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/50">
                    <Play className="text-white fill-white ml-1" size={24} />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                  <h3 className="text-white font-bold truncate">{project.title}</h3>
                  <p className="text-slate-300 text-sm">{project.date}</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
