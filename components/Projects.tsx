import React, { useEffect, useState } from 'react';
import { NavSection } from '../types';
import { Image, Megaphone, Video, FileText, X, Filter, ExternalLink } from 'lucide-react';
import { publicAssetUrl } from '../services/publicAsset';

type CategoryId = 'visuels' | 'digital' | 'audiovisuel';
type GalleryItem = {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  file: string;
  type: 'image' | 'video' | 'pdf';
};

const categories = [
  { id: 'visuels' as const, title: 'Créations graphiques', description: 'Conception de visuels publicitaires, affiches promotionnelles et supports graphiques pour valoriser des marques et leurs activités.', icon: <Image className="w-7 h-7" />, tone: 'from-rose-100 to-pink-50', label: 'Visuels & design' },
  { id: 'digital' as const, title: 'Réseaux sociaux', description: 'Création de publications, contenus promotionnels et supports destinés à développer la présence des entreprises sur les réseaux sociaux.', icon: <Megaphone className="w-7 h-7" />, tone: 'from-violet-100 to-fuchsia-50', label: 'Contenus digitaux' },
  { id: 'audiovisuel' as const, title: 'Vidéo & voix off', description: 'Réalisation et montage de contenus vidéo, création de supports audiovisuels et travaux de voix off.', icon: <Video className="w-7 h-7" />, tone: 'from-pink-100 to-orange-50', label: 'Communication audiovisuelle' },
];

const galleryItems: GalleryItem[] = [
  { id: 'toulaye-access-1', title: 'Affiche promotionnelle — Toulaye Access', description: 'Visuel publicitaire pour une sélection de bijoux.', category: 'visuels', file: 'affiche toulayeAcess.png', type: 'image' },
  { id: 'toulaye-access-logo', title: 'Logo — Toulaye Access', description: 'Identité visuelle de la marque Toulaye Access.', category: 'visuels', file: 'My Logo.png', type: 'image' },
  { id: 'email-signature', title: 'Signature e-mail — Ramatoulaye Diop', description: 'Signature professionnelle avec identité visuelle et coordonnées.', category: 'visuels', file: 'Email Signature.png', type: 'image' },
  { id: 'das-logo', title: 'Logo — Digital Alliance Solutions', description: 'Création de logo pour Digital Alliance Solutions.', category: 'visuels', file: 'DASmodify.png', type: 'image' },
  { id: 'ideal-logo', title: 'Logo — Idéal Électromécanique', description: 'Création de logo pour Idéal Électromécanique.', category: 'visuels', file: 'ID_logo.png', type: 'image' },
  { id: 'das-promo', title: 'Visuel promotionnel — Digital Alliance Solutions', description: 'Support de présentation des services numériques.', category: 'digital', file: 'best.png', type: 'image' },
  { id: 'netflix-assistance', title: 'Visuel promotionnel — Assistance Netflix', description: 'Annonce d’un service d’aide à la création de compte et à l’installation de Netflix sur différents appareils.', category: 'digital', file: 'abonnemenNETFLIX.jpeg', type: 'image' },
  { id: 'laptop-elitebook-ad', title: 'Affiche promotionnelle — HP EliteBook 840 G5/G6', description: 'Annonce pour un ordinateur reconditionné, avec présentation de ses caractéristiques.', category: 'digital', file: 'afficheOrdi.jpeg', type: 'image' },
  { id: 'korite-braids', title: 'Visuel promotionnel — Spécial Korité', description: 'Affiche de promotion de coiffures et tresses pour la fête de Korité.', category: 'digital', file: 'afficheTresse.jpeg', type: 'image' },
  { id: 'printer-promo', title: 'Visuel promotionnel — Imprimante Ricoh', description: 'Publication présentant les caractéristiques d’une imprimante professionnelle.', category: 'digital', file: 'ImprimantePro.png', type: 'image' },
  { id: 'laptop-sale', title: 'Visuel promotionnel — Laptop Sale', description: 'Visuel d’une promotion sur des ordinateurs Dell, Lenovo et HP.', category: 'digital', file: 'LaptopSale.png', type: 'image' },
  { id: 'ideal-promo', title: 'Visuel promotionnel — Idéal Électromécanique', description: 'Publication présentant les services de l’entreprise.', category: 'digital', file: 'Ndiack1.png', type: 'image' },
  { id: 'keyboard-promo', title: 'Visuel promotionnel — Clavier QWERTY arabe', description: 'Annonce d’un clavier USB bilingue français-arabe.', category: 'digital', file: 'stockClavier.jpeg', type: 'image' },
  { id: 'tss-services', title: 'Visuel promotionnel — Services TSS', description: 'Présentation des services de vente et de maintenance de matériel informatique.', category: 'digital', file: 'TSSservices.jpeg', type: 'image' },
  { id: 'loena-video', title: 'Vidéo promotionnelle – Loena Fitness Club', description: 'Réalisation et montage d’une vidéo destinée à promouvoir les activités de la salle de sport et à renforcer sa visibilité sur les réseaux sociaux.', category: 'audiovisuel', file: 'LFC.mp4', type: 'video' },
  { id: 'stock-hp-video', title: 'Vidéo promotionnelle — HP EliteBook 840 G5/G6', description: 'Présentation vidéo d’ordinateurs HP EliteBook et de leurs caractéristiques.', category: 'audiovisuel', file: 'stockHp.mp4', type: 'video' },
  { id: 'tss-hp-video', title: 'Vidéo promotionnelle — Matériel informatique TSS', description: 'Présentation vidéo de matériel informatique et des services de TSS.', category: 'audiovisuel', file: 'videoPromoHp.mp4', type: 'video' },
];

const assetUrl = (file: string) => publicAssetUrl(`/realisations/${encodeURIComponent(file)}`);

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const filteredItems = activeCategory === 'all' ? galleryItems : galleryItems.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [lightboxItem]);

  return (
    <section id={NavSection.PROJECTS} className="py-20 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Réalisations</h2>
          <div className="w-20 h-1 bg-primary-400 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">Un aperçu de mes créations graphiques, de mes contenus digitaux et de mes projets audiovisuels.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => <article key={category.id} className="group rounded-2xl overflow-hidden border border-slate-200 hover:border-primary-300 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg hover:shadow-primary-500/10">
            <div className={`relative h-48 bg-gradient-to-br ${category.tone} flex items-center justify-center overflow-hidden`}>
              <span className="absolute w-40 h-40 rounded-full bg-white/50 -right-12 -top-14 group-hover:scale-110 transition-transform duration-500"></span>
              <span className="absolute w-28 h-28 rounded-full bg-white/40 -left-8 -bottom-10"></span>
              <div className="relative w-20 h-20 rounded-2xl bg-white/80 shadow-sm flex items-center justify-center text-primary-600 group-hover:scale-105 transition-transform duration-300">{category.icon}</div>
              <span className="absolute left-4 bottom-4 text-xs font-semibold uppercase tracking-wider text-slate-600">{category.label}</span>
              <span className="absolute right-4 top-4 text-xs font-bold text-slate-500/70">0{index + 1}</span>
            </div>
            <div className="p-5 bg-white min-h-[145px]">
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">{category.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{category.description}</p>
            </div>
          </article>)}
        </div>

        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div className="flex items-center gap-2"><Filter className="w-4 h-4 text-primary-500" /><h3 className="text-xl font-bold text-slate-800">Galerie des réalisations</h3></div>
            <div className="flex flex-wrap gap-2" aria-label="Filtrer les réalisations par catégorie">
              <button type="button" onClick={() => setActiveCategory('all')} aria-pressed={activeCategory === 'all'} className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${activeCategory === 'all' ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:text-primary-600'}`}>Tout voir</button>
              {categories.map((category) => <button type="button" key={category.id} onClick={() => setActiveCategory(category.id)} aria-pressed={activeCategory === category.id} className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${activeCategory === category.id ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:text-primary-600'}`}>{category.label}</button>)}
            </div>
          </div>

          {filteredItems.length > 0 ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => <article key={item.id} className="group rounded-2xl overflow-hidden border border-slate-200 hover:border-primary-300 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-lg hover:shadow-primary-500/10 bg-white">
              <div className="relative h-64 bg-slate-50 flex items-center justify-center overflow-hidden">
                {item.type === 'image' && <button type="button" onClick={() => setLightboxItem(item)} aria-label={`Agrandir : ${item.title}`} className="w-full h-full p-2 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500">
                  <img src={assetUrl(item.file)} alt={item.title} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
                </button>}
                {item.type === 'video' && <video controls playsInline preload="metadata" className="w-full h-full object-contain" aria-label={item.title}><source src={assetUrl(item.file)} type="video/mp4" />Votre navigateur ne peut pas lire cette vidéo.</video>}
                {item.type === 'pdf' && <a href={assetUrl(item.file)} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center gap-3 text-primary-600 hover:text-primary-700" aria-label={`Ouvrir ${item.title} dans un nouvel onglet`}><FileText className="w-14 h-14" /><span className="inline-flex items-center text-sm font-semibold">Ouvrir le PDF <ExternalLink className="w-4 h-4 ml-1" /></span></a>}
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary-500">{categories.find((category) => category.id === item.category)?.label}</span>
                <h4 className="text-lg font-bold text-slate-800 mt-1 mb-2 group-hover:text-primary-600 transition-colors">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            </article>)}
          </div> : <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">Aucune réalisation de cette catégorie n’est disponible pour le moment.</div>}

        </div>
      </div>

      {lightboxItem && <div role="dialog" aria-modal="true" aria-label={lightboxItem.title} onClick={(event) => { if (event.target === event.currentTarget) setLightboxItem(null); }} className="fixed inset-0 z-[60] bg-slate-950/90 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center">
        <button type="button" onClick={() => setLightboxItem(null)} aria-label="Fermer l’image agrandie" className="absolute top-4 right-4 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"><X className="w-6 h-6" /></button>
        <figure className="max-w-6xl max-h-full flex flex-col items-center">
          <img src={assetUrl(lightboxItem.file)} alt={lightboxItem.title} className="max-h-[78vh] max-w-full object-contain rounded-lg shadow-2xl" />
          <figcaption className="text-white text-center mt-4 font-medium">{lightboxItem.title}</figcaption>
        </figure>
      </div>}
    </section>
  );
};

export default Projects;
