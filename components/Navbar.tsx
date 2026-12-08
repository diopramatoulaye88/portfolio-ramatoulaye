import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { NavSection } from '../types';

const navLinks = [
  { id: NavSection.HOME, label: 'Accueil' },
  { id: NavSection.ABOUT, label: 'À propos' },
  { id: NavSection.RESUME, label: 'Expériences' },
  { id: 'formation', label: 'Formation' },
  { id: NavSection.SKILLS, label: 'Compétences' },
  { id: NavSection.PROJECTS, label: 'Réalisations' },
  { id: NavSection.CONTACT, label: 'Contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav aria-label="Navigation principale" className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button type="button" aria-label="Retour à l’accueil" className="flex items-center" onClick={() => scrollToSection(NavSection.HOME)}>
            <Sparkles className="h-7 w-7 text-primary-500" />
            <span className="ml-2 max-w-[210px] sm:max-w-none text-lg sm:text-xl font-bold text-slate-800 tracking-wide leading-tight">Mon univers professionnel</span>
          </button>
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-1 lg:space-x-3">
              {navLinks.map((link) => <button key={link.id} onClick={() => scrollToSection(link.id)} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${scrolled ? 'text-slate-600 hover:text-primary-600' : 'text-slate-700 hover:text-primary-600 hover:bg-white/50'}`}>{link.label}</button>)}
            </div>
          </div>
          <button type="button" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={isOpen} className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-primary-600 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-primary-500">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {isOpen && <div className="md:hidden bg-white border-t border-slate-100 shadow-lg"><div className="px-4 pt-2 pb-3 space-y-1">
        {navLinks.map((link) => <button key={link.id} onClick={() => scrollToSection(link.id)} className="text-slate-600 hover:text-primary-600 hover:bg-pink-50 block w-full text-left px-3 py-3 rounded-md text-base font-medium">{link.label}</button>)}
      </div></div>}
    </nav>
  );
};

export default Navbar;
