import React, { useEffect, useState } from 'react';
import { ArrowRight, Linkedin, Mail, Phone, X } from 'lucide-react';
import { NavSection } from '../types';
import { publicAssetUrl } from '../services/publicAsset';

const Hero: React.FC = () => {
  const [viewer, setViewer] = useState<'photo' | null>(null);
  useEffect(() => {
    if (viewer !== 'photo') return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setViewer(null); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [viewer]);
  const scrollToContact = () => {
    document.getElementById(NavSection.CONTACT)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={NavSection.HOME} className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 -z-10 overflow-hidden bg-gradient-to-b from-pink-50/80 to-white">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-200/40 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
        <div className="flex-1 text-center md:text-left mb-10 md:mb-0">
          <p className="text-primary-600 font-bold tracking-wider uppercase text-xs sm:text-sm mb-3 bg-primary-100 inline-block px-3 py-2 rounded-full">Marketing digital · Communication · Ingénierie logicielle</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            Ramatoulaye <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-purple-600">Diop</span>
          </h1>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto md:mx-0 mb-8 leading-relaxed">
            Je conjugue marketing et communication digitale, création de contenus et culture informatique pour imaginer des expériences de marque cohérentes et des solutions numériques utiles.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <button onClick={scrollToContact} className="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-primary-500/30 flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600">
              Échanger avec moi <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <div className="flex space-x-4 mt-2 sm:mt-0 sm:ml-4">
              <a href="https://wa.me/221781981452" target="_blank" rel="noopener noreferrer" aria-label="Me contacter sur WhatsApp" className="p-2 bg-white rounded-full text-slate-500 hover:text-[#25D366] hover:bg-green-50 transition-colors shadow-sm border border-slate-100"><Phone className="h-6 w-6" /></a>
              <a href="mailto:diopramatoulaye88@gmail.com" aria-label="M’envoyer un e-mail" className="p-2 bg-white rounded-full text-slate-500 hover:text-primary-600 hover:bg-pink-50 transition-colors shadow-sm border border-slate-100"><Mail className="h-6 w-6" /></a>
              <a href="https://www.linkedin.com/in/ramatoulaye-diop-7519442a2/" target="_blank" rel="noopener noreferrer" aria-label="Voir mon profil LinkedIn" className="p-2 bg-white rounded-full text-slate-500 hover:text-[#0A66C2] hover:bg-blue-50 transition-colors shadow-sm border border-slate-100"><Linkedin className="h-6 w-6" /></a>
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-500">Marketing & communication digitale · Création visuelle · Solutions numériques</p>
        </div>

        <div className="flex-1 flex justify-center relative w-full">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 border-2 border-dashed border-primary-300 rounded-full"></div>
            <button type="button" onClick={() => setViewer('photo')} aria-label="Agrandir ma photo de profil" className="absolute inset-4 bg-gradient-to-br from-white via-pink-50 to-purple-100 rounded-full overflow-hidden border-4 border-white shadow-2xl shadow-primary-500/20 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-primary-500">
              <img
                src={publicAssetUrl('/assets/RMprofil.jpeg')}
                alt="Ramatoulaye Diop"
                className="w-full h-full object-cover"
                style={{ objectPosition: '50% 25%' }}
              />
            </button>
            <div className="absolute top-0 right-0 bg-white p-3 rounded-xl shadow-lg border border-pink-100 flex items-center animate-bounce" style={{ animationDuration: '3s' }}>
              <span className="text-2xl mr-2" aria-hidden="true">🎨</span><span className="text-xs sm:text-sm font-bold text-slate-700">Création visuelle</span>
            </div>
            <div className="absolute bottom-6 -left-2 sm:bottom-10 sm:-left-10 bg-white p-3 rounded-xl shadow-lg border border-pink-100 flex items-center animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
              <span className="text-2xl mr-2" aria-hidden="true">💻</span><span className="text-xs sm:text-sm font-bold text-slate-700">Marketing & numérique</span>
            </div>
          </div>
        </div>
      </div>
      {viewer === 'photo' && <div role="dialog" aria-modal="true" aria-label="Photo de profil agrandie" onClick={(event) => { if (event.target === event.currentTarget) setViewer(null); }} className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center">
        <button type="button" onClick={() => setViewer(null)} aria-label="Fermer la photo agrandie" className="absolute top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20"><X className="w-6 h-6" /></button>
        <img src={publicAssetUrl('/assets/RMprofil.jpeg')} alt="Ramatoulaye Diop" className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl" />
      </div>}
    </section>
  );
};

export default Hero;
