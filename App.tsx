import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProgrammingProjects } from './components/ProgrammingProjects';
import { CgProjects } from './components/CgProjects';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Skills } from './components/Skills';
import { Navigation } from './components/Navigation';
import { VideoModal } from './components/VideoModal';
import { AnimatePresence } from 'framer-motion';

export default function App() {
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] selection:bg-purple-500 selection:text-white overflow-x-hidden">
      {/* Global Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]" />
      </div>

      <Navigation isScrolled={isScrolled} />

      <main className="relative z-10 flex flex-col gap-24 md:gap-32 pb-20">
        <Hero />
        <About />
        <Skills />
        <ProgrammingProjects />
        <CgProjects onVideoSelect={setSelectedVideoId} />
        <Education />
      </main>

      <Footer />

      <AnimatePresence>
        {selectedVideoId && (
          <VideoModal 
            videoId={selectedVideoId} 
            onClose={() => setSelectedVideoId(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}