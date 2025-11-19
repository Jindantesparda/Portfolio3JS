import React from 'react';
import { SOCIALS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black border-t border-white/10 py-12 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-2xl font-bold text-white mb-8">Let's Create Something Amazing</h2>
        
        <div className="flex justify-center gap-8 mb-8 flex-wrap">
          {Object.entries(SOCIALS).map(([key, url]) => (
            <a 
              key={key} 
              href={url} 
              className="text-slate-400 hover:text-white uppercase text-sm tracking-widest transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {key}
            </a>
          ))}
        </div>

        <p className="text-slate-600 text-sm">
          © {new Date().getFullYear()} Munyaradzi Mzite. All rights reserved.
        </p>
      </div>
    </footer>
  );
};