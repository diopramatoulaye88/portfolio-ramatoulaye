import React from 'react';
import { NavSection } from '../types';
import { Briefcase, Calendar, MapPin, ArrowRight } from 'lucide-react';

const experiences = [
  {
    company: 'TSS (Travaux et Services du Sénégal)',
    role: 'Responsable Marketing et Commercial',
    period: 'Octobre 2025 – Octobre 2026',
    location: 'Dakar',
    description: [
      'Participation à la mise en œuvre des actions marketing et commerciales.',
      'Commercialisation et vente de matériel informatique et d’accessoires.',
      'Conseil et accompagnement des clients dans le choix de leurs équipements.',
      'Gestion et animation des réseaux sociaux de l’entreprise.',
      'Création de visuels et de contenus promotionnels.',
      'Installation, configuration et maintenance de matériel informatique.',
      'Diagnostic et réparation de pannes informatiques.',
    ],
  },
  {
    company: 'Loena Fitness Club',
    role: 'Assistante en communication digitale',
    period: null,
    location: 'Thiès',
    description: [
      'Création de supports visuels pour promouvoir les activités du centre sportif.',
      'Animation et gestion des réseaux sociaux.',
      'Participation à l’élaboration de la stratégie de communication digitale.',
      'Promotion des activités et services de la salle de sport.',
      'Contribution à l’amélioration de la visibilité en ligne du centre.',
    ],
  },
  {
    company: 'Multi-Services La Solution',
    role: 'Assistante administrative et commerciale (stage)',
    period: '2021',
    location: 'Thiès',
    description: [
      'Appui aux tâches administratives et à la gestion des documents.',
      'Participation au suivi administratif des activités de l’entreprise.',
      'Accueil, orientation et relation avec les clients.',
      'Assistance aux activités commerciales.',
    ],
  },
];

const Resume: React.FC = () => (
  <section id={NavSection.RESUME} className="py-20 bg-slate-50 scroll-mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Expériences professionnelles</h2>
        <div className="w-20 h-1 bg-primary-400 mx-auto rounded-full"></div>
        <p className="mt-4 text-slate-500">Mon parcours au sein de différentes structures</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 items-start">
        <div className="relative border-l-2 border-primary-200 ml-4 sm:ml-6 space-y-6">
          {experiences.map((experience) => <article key={experience.company} className="relative pl-7 sm:pl-8 group">
            <span className="absolute -left-[9px] top-6 w-4 h-4 bg-white border-4 border-primary-500 rounded-full group-hover:scale-125 transition-transform"></span>
            <div className="bg-white p-5 sm:p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-3">
                <div className="p-3 bg-primary-100 rounded-xl text-primary-600 shrink-0"><Briefcase className="w-5 h-5" /></div>
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">{experience.company}</h3>
                  <p className="text-primary-600 font-medium mt-1">{experience.role}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-slate-500 text-sm">
                {experience.period && <span className="inline-flex items-center"><Calendar className="w-4 h-4 mr-2 text-primary-400" /> {experience.period}</span>}
                <span className="inline-flex items-center"><MapPin className="w-4 h-4 mr-2 text-primary-400" /> {experience.location}</span>
              </div>
              <ul className="mt-4 space-y-2 text-slate-600 text-sm leading-relaxed list-disc pl-5 marker:text-primary-400">
                {experience.description.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>)}
        </div>
        <aside className="rounded-2xl p-7 sm:p-8 text-white shadow-xl relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="absolute -top-5 -right-5 w-28 h-28 bg-primary-500 rounded-full opacity-20 blur-2xl"></div>
          <div className="absolute -bottom-8 -left-4 w-36 h-36 bg-purple-500 rounded-full opacity-20 blur-2xl"></div>
          <div className="relative">
            <p className="text-primary-200 text-sm font-semibold uppercase tracking-wider mb-3">Mon profil</p>
            <h3 className="text-2xl font-bold mb-4">Une approche transversale</h3>
            <p className="text-slate-300 leading-relaxed mb-6">Mon parcours associe marketing, communication digitale, développement commercial et technologies numériques. J'aime concevoir des contenus pertinents, valoriser les marques et contribuer à des projets innovants.</p>
            <a href="mailto:diopramatoulaye88@gmail.com" className="inline-flex items-center text-white font-semibold hover:text-primary-200 transition-colors">Parlons de votre projet <ArrowRight className="ml-2 w-4 h-4" /></a>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default Resume;
