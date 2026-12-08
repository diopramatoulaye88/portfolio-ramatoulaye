import React, { useState } from 'react';
import DocumentViewer from './DocumentViewer';
import { GraduationCap, Award, BookOpen, Scroll, BadgeCheck, Monitor, MousePointer2, Megaphone, Sparkles, Eye } from 'lucide-react';
import { publicAssetUrl } from '../services/publicAsset';

const diplomas = [
  { id: 0, degree: 'Master 2 en Ingénierie logicielle', school: 'Statut : inscription validée · Mention : cours à venir', year: '2025–2026', document: '/documents/Attestation-Inscription-M2.pdf', action: "Voir l'attestation d'inscription", icon: <GraduationCap className="w-6 h-6 text-white" />, color: 'bg-gradient-to-br from-primary-400 to-primary-600' },
  { id: 1, degree: 'Licence en Développement d’Applications Web et Mobile', school: 'Université Cheikh Hamidou Kane (UN-CHK) · Mention Bien', year: '2023–2024', document: '/documents/Diplome-Licence.pdf', action: 'Voir le dipl\u00f4me', icon: <Award className="w-6 h-6 text-white" />, color: 'bg-gradient-to-br from-blue-400 to-blue-600' },
  { id: 2, degree: 'Baccalauréat série L2', school: 'Lycée Ahmadou Ndack Seck, Thiès', year: '2020 – 2021', document: '/documents/Diplome-Baccalaureat.pdf', action: 'Voir le dipl\u00f4me', icon: <BookOpen className="w-6 h-6 text-white" />, color: 'bg-gradient-to-br from-emerald-400 to-emerald-600' },
  { id: 3, degree: 'Brevet de Fin d’Études Moyennes (BFEM)', school: 'CEM Ahmadou Ba Sampathé, Thiès', year: '2016 – 2017', document: '/documents/Diplome-BFEM.pdf', action: 'Voir le dipl\u00f4me', icon: <Scroll className="w-6 h-6 text-white" />, color: 'bg-gradient-to-br from-amber-400 to-amber-600' },
];

const certificates = [
  { id: 1, title: 'Attestation en Marketing digital', organization: 'FORCE-N', year: '2024–2025', document: '/documents/Attestation-Marketing-Digital.pdf', icon: <Megaphone />, color: 'bg-gradient-to-br from-rose-400 to-rose-600' },
  { id: 2, title: 'Attestation en Intelligence artificielle (IA)', organization: 'FORCE-N', year: '2025–2026', document: '/documents/Attestation-Intelligence-Artificielle.pdf', icon: <Sparkles />, color: 'bg-gradient-to-br from-violet-400 to-violet-600' },
  { id: 3, title: 'Compétences numériques fondamentales', organization: 'SIMPLON Sénégal, CERIP Thiès', year: '2024–2025', document: '/documents/Attestation-Simplon.pdf', icon: <Monitor />, color: 'bg-gradient-to-br from-red-500 to-red-700' },
  { id: 5, title: 'Attestation de formation \u2013 Informatique et notions fondamentales', organization: 'Digital Unify \u2013 ST Foundation', location: 'Thi\u00e8s, S\u00e9n\u00e9gal', year: '2019', status: 'Formation suivie avec succ\u00e8s.', document: '/documents/Attestation-Informatique-Fondamentale.pdf', icon: <Monitor />, color: 'bg-gradient-to-br from-sky-400 to-sky-600' },
];

const Certifications: React.FC = () => {
  const [activeDocument, setActiveDocument] = useState<{ title: string; src: string } | null>(null);
  return (
  <>
  <section id="formation" className="py-16 bg-white border-t border-slate-100 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center"><GraduationCap className="mr-3 text-primary-500 shrink-0" /> Formation</h2>
          <p className="text-slate-500 mt-2 ml-1">Parcours académique et études en cours</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {diplomas.map((item) => <article key={item.id} className="glass-panel p-6 rounded-xl flex items-start gap-4 hover:shadow-lg transition-all duration-300 border border-slate-100 group">
            <div className={`w-14 h-14 shrink-0 ${item.color} rounded-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform mt-1`}>{item.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary-600 transition-colors leading-tight">{item.degree}</h3>
                <span className="self-start text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-full whitespace-nowrap">{item.year}</span>
              </div>
              <p className="text-slate-600 text-sm font-medium mt-2">{item.school}</p>
              {'document' in item && item.document && <button type="button" onClick={() => setActiveDocument({ title: item.degree, src: publicAssetUrl(item.document!) })} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"><Eye className="w-4 h-4" />{item.action}</button>}
            </div>
          </article>)}
        </div>
      </div>
      <div>
        <div className="mb-8 pt-8 border-t border-dashed border-slate-200">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center"><BadgeCheck className="mr-3 text-primary-500 shrink-0" /> Certificats & attestations</h2>
          <p className="text-slate-500 mt-2 ml-1">Formations professionnelles et compétences complémentaires.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((item) => <article key={item.id} className="bg-white p-6 rounded-xl flex flex-col border border-slate-200 hover:border-primary-200 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-20 h-20 ${item.color} opacity-5 rounded-bl-full -mr-4 -mt-4`}></div>
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 ${item.color} bg-opacity-10 rounded-lg text-primary-700`}><span className="[&>svg]:w-6 [&>svg]:h-6">{item.icon}</span></div>
              <span className="text-xs font-bold px-2 py-1 bg-slate-50 text-slate-500 border border-slate-100 rounded-full">{item.year}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">{item.title}</h3>
            <p className="text-slate-500 text-sm font-medium mt-auto pt-2 border-t border-slate-50">{item.organization}</p>
            {'location' in item && <p className="text-slate-500 text-sm mt-1">{item.location}</p>}
            {'status' in item && <p className="text-slate-600 text-sm mt-2">{item.status}</p>}
            {'document' in item && item.document && <button type="button" onClick={() => setActiveDocument({ title: item.title, src: publicAssetUrl(item.document!) })} className="mt-4 inline-flex items-center gap-2 self-start text-sm font-semibold text-primary-600 hover:text-primary-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"><Eye className="w-4 h-4" /> Voir l'attestation</button>}
          </article>)}
        </div>
      </div>
    </div>
  </section>
  {activeDocument && <DocumentViewer title={activeDocument.title} src={activeDocument.src} onClose={() => setActiveDocument(null)} />}
  </>
  );
};

export default Certifications;
