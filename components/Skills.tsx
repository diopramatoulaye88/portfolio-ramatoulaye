import React from 'react';
import { NavSection } from '../types';
import { Megaphone, Palette, Laptop, TrendingUp } from 'lucide-react';

const groups = [
  { title: 'Marketing digital', icon: <TrendingUp className="w-5 h-5" />, items: ['Stratégie marketing', 'Développement commercial', 'Visibilité digitale', 'Promotion de produits et services'] },
  { title: 'Communication digitale', icon: <Megaphone className="w-5 h-5" />, items: ['Community management', 'Gestion des réseaux sociaux', 'Création de contenus', 'Stratégie de communication digitale'] },
  { title: 'Création visuelle et audiovisuelle', icon: <Palette className="w-5 h-5" />, items: ['Création de supports de communication', 'Conception de visuels publicitaires', 'Création graphique', 'Canva', 'Voix off', 'Montage vidéo'] },
  { title: 'Informatique et développement', icon: <Laptop className="w-5 h-5" />, items: ['Développement d’applications web et mobile', 'Programmation', 'Gestion de bases de données', 'Maintenance informatique', 'Solutions numériques'] },
];

const Skills: React.FC = () => (
  <section id={NavSection.SKILLS} className="py-20 bg-slate-50 relative scroll-mt-20">
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Compétences</h2>
        <div className="w-20 h-1 bg-primary-400 mx-auto rounded-full"></div>
        <p className="mt-4 text-slate-500">Des compétences complémentaires en communication, création et numérique</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {groups.map((group) => <article key={group.title} className="glass-panel rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-shadow">
          <div className="w-11 h-11 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center mb-4">{group.icon}</div>
          <h3 className="text-lg font-bold text-slate-800 mb-4">{group.title}</h3>
          <ul className="space-y-3">{group.items.map((item) => <li key={item} className="flex items-start text-sm text-slate-600"><span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-1.5 mr-2.5 shrink-0"></span><span className="min-w-0">{item}</span></li>)}</ul>
        </article>)}
      </div>
      <div className="mt-8 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Outils et environnements</h3>
        <div className="flex flex-wrap gap-3" style={{ columnGap: '0.75rem', rowGap: '0.75rem' }}>{['Visual Studio Code (VS Code)', 'HTML', 'CSS', 'JavaScript', 'Java', 'MySQL', 'Outils bureautiques', 'Réseaux sociaux'].map((tool) => <span key={tool} className="inline-flex items-center px-3 py-1.5 bg-white text-primary-700 rounded-full text-sm border border-primary-200 hover:bg-primary-50 transition-colors font-medium">{tool}</span>)}</div>
        <div className="mt-6 pt-5 border-t border-dashed border-slate-200">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <h4 className="text-base font-bold text-slate-800">Technologies en cours d’apprentissage</h4>
            <span className="px-2 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-medium">En apprentissage</span>
          </div>
          <div className="flex flex-wrap gap-3" style={{ columnGap: '0.75rem', rowGap: '0.75rem' }}>{['Angular', 'React', 'Spring Boot'].map((technology) => <span key={technology} className="inline-flex items-center px-3 py-1.5 bg-slate-50 text-slate-600 rounded-full text-sm border border-slate-200 hover:bg-slate-100 transition-colors font-medium">{technology}</span>)}</div>
        </div>
      </div>
    </div>
  </section>
);

export default Skills;
