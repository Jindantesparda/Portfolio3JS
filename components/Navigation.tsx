import React from 'react';
import { motion } from 'framer-motion';
import { SOCIALS } from '../constants';
import { Github, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react';

interface NavigationProps {
  isScrolled: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ isScrolled }) => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 transition-all duration-300 ${
        isScrolled ? 'bg-black/50 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="font-bold text-xl tracking-wider text-white">
        MM<span className="text-purple-500">.</span>
      </div>

      <div className="flex gap-4">
        <SocialLink href={SOCIALS.github} icon={<Github size={20} />} />
        <SocialLink href={SOCIALS.linkedin} icon={<Linkedin size={20} />} />
        <SocialLink href={SOCIALS.twitter} icon={<Twitter size={20} />} />
        <SocialLink href={SOCIALS.instagram} icon={<Instagram size={20} />} />
      </div>
    </motion.nav>
  );
};

const SocialLink: React.FC<{ href: string; icon: React.ReactNode }> = ({ href, icon }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-slate-400 hover:text-purple-400 transition-colors hover:scale-110 transform duration-200"
  >
    {icon}
  </a>
);