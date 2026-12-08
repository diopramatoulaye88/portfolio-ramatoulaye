import React from 'react';
import { NavSection } from '../types';
import { Laptop, Palette, TrendingUp, Megaphone } from 'lucide-react';

const items = [
  { icon: <TrendingUp className="w-6 h-6 text-rose-500" />, title: 'Marketing digital', desc: 'Stratégie marketing, visibilité et développement commercial.' },
  { icon: <Megaphone className="w-6 h-6 text-violet-500" />, title: 'Communication digitale', desc: 'Community management et communication sur les réseaux sociaux.' },
  { icon: <Palette className="w-6 h-6 text-emerald-500" />, title: 'Création visuelle', desc: 'Création de contenus et de supports de communication.' },
  { icon: <Laptop className="w-6 h-6 text-cyan-500" />, title: 'Informatique', desc: 'Formation en développement d’applications web et mobile.' },
];

const About: React.FC = () => (
  <section id={NavSection.ABOUT} className="py-20 bg-white scroll-mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">À propos de moi</h2>
        <div className="w-20 h-1 bg-primary-400 mx-auto rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
          <p>Je suis <span className="font-bold text-slate-800">Ramatoulaye Diop</span>, spécialiste du marketing et de la communication digitale, avec une formation en informatique et en ingénierie logicielle.</p>
          <p>Mon parcours associe stratégie, création de contenus et solutions numériques. Cette complémentarité me permet d’aborder un projet à la fois sous l’angle de la communication et sous celui de la technologie.</p>
          <p>Curieuse et polyvalente, je souhaite contribuer à des projets où créativité, rigueur et compréhension des besoins se rencontrent.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item) => <div key={item.title} className="glass-panel p-6 rounded-xl hover:bg-pink-50 transition-colors duration-300">
            <div className="bg-white w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-sm border border-slate-100">{item.icon}</div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">{item.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
          </div>)}
        </div>
      </div>
    </div>
  </section>
);

export default About;
