import React, { useState } from 'react';
import { NavSection } from '../types';
import { Send, MapPin, Phone, Mail, Linkedin } from 'lucide-react';
import { createContactMailto } from '../services/contactMailto.js';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setFeedback('Veuillez remplir les trois champs avant de continuer.');
      return;
    }

    setFeedback('Votre application de messagerie va s’ouvrir. Si rien ne se passe, envoyez votre message à diopramatoulaye88@gmail.com.');
    window.location.href = createContactMailto({ name, email, message });
  };

  return (
    <section id={NavSection.CONTACT} className="py-20 bg-slate-50 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Contact</h2>
          <div className="w-20 h-1 bg-primary-400 mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500">Parlons de vos projets et de vos opportunités.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-slate-800">Entrons en contact</h3>
            <p className="text-slate-600 leading-relaxed">Je suis intéressée par les opportunités en marketing digital, communication digitale, community management et projets numériques.</p>
            <div className="space-y-6 mt-8">
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-white shadow-sm border border-primary-100 rounded-lg flex items-center justify-center text-primary-500"><MapPin className="w-6 h-6" /></div><div><h4 className="text-slate-800 font-medium">Localisation</h4><p className="text-slate-500">Thiès, Sénégal</p></div></div>
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-white shadow-sm border border-primary-100 rounded-lg flex items-center justify-center text-primary-500"><Mail className="w-6 h-6" /></div><div><h4 className="text-slate-800 font-medium">E-mail</h4><a href="mailto:diopramatoulaye88@gmail.com" className="text-slate-500 hover:text-primary-600 transition-colors break-all">diopramatoulaye88@gmail.com</a></div></div>
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-white shadow-sm border border-primary-100 rounded-lg flex items-center justify-center text-primary-500"><Phone className="w-6 h-6" /></div><div><h4 className="text-slate-800 font-medium">Téléphone / WhatsApp</h4><a href="https://wa.me/221781981452" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary-600 transition-colors font-medium">+221 78 198 14 52</a></div></div>
              <a href="https://www.linkedin.com/in/ramatoulaye-diop-7519442a2/" target="_blank" rel="noopener noreferrer" className="inline-flex w-full sm:w-fit items-center justify-center gap-3 px-5 py-3 rounded-xl border border-primary-200 bg-white text-slate-700 font-semibold shadow-sm hover:border-primary-300 hover:bg-primary-50 transition-colors">
                <Linkedin className="w-5 h-5 text-[#0A66C2]" />
                Voir mon profil LinkedIn
              </a>
            </div>
          </div>
          <div className="glass-panel p-6 sm:p-8 rounded-2xl bg-white shadow-lg border border-slate-100">
            <form onSubmit={handleSubmit} onInvalidCapture={() => setFeedback('Vérifiez les champs obligatoires et le format de votre adresse e-mail.')} className="space-y-6">
              <div><label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nom complet</label><input type="text" id="name" name="name" autoComplete="name" required value={formState.name} onChange={(e) => { setFormState({ ...formState, name: e.target.value }); setFeedback(''); }} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors" placeholder="Votre nom" /></div>
              <div><label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label><input type="email" id="email" name="email" autoComplete="email" required value={formState.email} onChange={(e) => { setFormState({ ...formState, email: e.target.value }); setFeedback(''); }} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors" placeholder="votre@email.com" /></div>
              <div><label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label><textarea id="message" name="message" required rows={4} value={formState.message} onChange={(e) => { setFormState({ ...formState, message: e.target.value }); setFeedback(''); }} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-slate-800 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors" placeholder="Bonjour Ramatoulaye, je vous contacte au sujet de…"></textarea></div>
              <button type="submit" className="w-full py-3 rounded-lg font-bold flex items-center justify-center bg-primary-500 hover:bg-primary-600 text-white transition-all duration-300 shadow-md hover:shadow-lg">Préparer un e-mail <Send className="ml-2 h-5 w-5" /></button>
              {feedback && <p role="status" aria-live="polite" className="text-sm text-center text-slate-600">{feedback}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
