import React, { useEffect } from 'react';
import { X } from 'lucide-react';

type DocumentViewerProps = {
  title: string;
  src: string;
  onClose: () => void;
};

const DocumentViewer: React.FC<DocumentViewerProps> = ({ title, src, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label={title} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }} className="fixed inset-0 z-[70] bg-slate-950/85 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center">
      <div className="w-full max-w-5xl h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 border-b border-slate-200">
          <h2 className="font-semibold text-slate-800 truncate">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Fermer la fenêtre" className="shrink-0 p-2 rounded-full text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500"><X className="w-5 h-5" /></button>
        </div>
        <iframe title={title} src={`${src}#toolbar=0&navpanes=0&view=FitH`} className="w-full flex-1 min-h-0" />
      </div>
    </div>
  );
};

export default DocumentViewer;
