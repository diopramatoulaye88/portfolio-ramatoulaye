import React from 'react';
import { Code2, Eye } from 'lucide-react';
import { publicAssetUrl } from '../services/publicAsset';

const Footer: React.FC = () => (
  <footer className="bg-white border-t border-slate-100 py-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-5">
      <a href="#home" className="flex items-center" aria-label="Retour en haut de page">
        <Code2 className="h-6 w-6 text-primary-500" />
        <span className="ml-2 text-lg font-bold text-slate-800 tracking-wide">Ramatoulaye <span className="text-primary-500">Diop</span></span>
      </a>
      <p className="max-w-xl text-sm leading-relaxed text-slate-600 text-center sm:text-left"><span className="font-semibold text-primary-600">Merci pour votre visite !</span> Au plaisir d’échanger avec vous autour de vos projets et de belles opportunités professionnelles.</p>
      <a href={publicAssetUrl('/documents/CV-Ramatoulaye-Diop.pdf')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-primary-700 border border-primary-200 font-semibold shadow-sm hover:shadow-md hover:border-primary-400 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">
        <Eye className="w-4 h-4" /> Consulter mon CV
      </a>
    </div>
  </footer>
);

export default Footer;
