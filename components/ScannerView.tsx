import React, { useContext } from 'react';
import { ViewState, AppContext } from '../types';
import { translations } from '../constants';

interface ScannerViewProps {
  setView: (view: ViewState) => void;
}

export const ScannerView: React.FC<ScannerViewProps> = ({ setView }) => {
  const { language, showNotification } = useContext(AppContext);
  const t = translations[language];

  const handleDeadButton = () => {
    showNotification(t.featureUnavailable);
  };

  return (
    <section id="view-scanner" className="font-display bg-black min-h-screen text-white antialiased overflow-hidden relative w-full max-w-md mx-auto shadow-2xl">
      <div className="absolute inset-0 z-0 bg-slate-900">
        <div className="w-full h-full opacity-40 blur-sm flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1585832770485-e68a5db8e155?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center">
        </div>
      </div>
      <div className="relative z-10 flex flex-col justify-between h-full min-h-screen w-full max-w-md mx-auto">
        <header className="px-6 py-6 flex justify-between items-center w-full">
          <button onClick={() => setView(ViewState.LOGIN)} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-black/60 transition-colors">
            <span className="material-icons-round">close</span>
          </button>
          <div className="bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
            <span className="text-xs font-medium text-white/90 tracking-wide" data-i18n="scan_title">{t.scanTitle}</span>
          </div>
          <button 
            onClick={handleDeadButton}
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-black/60 transition-colors group"
          >
            <span className="material-icons-round group-active:text-primary transition-colors">flash_on</span>
          </button>
        </header>
        <main className="flex-grow flex flex-col items-center justify-center relative">
          <div onClick={() => setView(ViewState.DASHBOARD)} className="relative w-72 h-48 sm:w-80 sm:h-56 cursor-pointer">
            <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-primary rounded-tl-lg shadow-[0_0_15px_rgba(17,212,131,0.5)]"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-primary rounded-tr-lg shadow-[0_0_15px_rgba(17,212,131,0.5)]"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-primary rounded-bl-lg shadow-[0_0_15px_rgba(17,212,131,0.5)]"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-primary rounded-br-lg shadow-[0_0_15px_rgba(17,212,131,0.5)]"></div>
            <div className="absolute top-4 left-4 right-4 h-0.5 bg-primary shadow-[0_0_8px_rgba(17,212,131,0.8)] scan-line opacity-80"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20">
              <span className="material-icons-round text-4xl">add</span>
            </div>
            <div className="absolute inset-4 overflow-hidden opacity-30 mix-blend-overlay">
              <div className="w-full h-full barcode-bg transform scale-150 rotate-1"></div>
            </div>
          </div>
          <div className="mt-8 px-6 text-center max-w-xs animate-pulse">
            <p className="text-white font-medium text-shadow-sm text-lg" data-i18n="scan_instruction">
              {t.scanInstruction}
            </p>
            <p className="text-white/70 text-sm mt-1" data-i18n="scan_frame">
              {t.scanFrame}
            </p>
          </div>
        </main>
        <footer className="px-6 pb-10 w-full flex flex-col items-center gap-6">
          <button 
            onClick={handleDeadButton}
            className="text-sm font-medium text-white/80 hover:text-white underline decoration-white/30 underline-offset-4 transition-colors"
            data-i18n="scan_manual"
          >
            {t.scanManual}
          </button>
          <div className="flex items-center justify-between w-full max-w-sm px-4">
            <button 
              onClick={handleDeadButton}
              className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <span className="material-icons-round text-white text-xl">image</span>
              </div>
              <span className="text-[10px] text-white font-medium" data-i18n="scan_gallery">{t.scanGallery}</span>
            </button>
            <div className="w-16 h-16 rounded-full border-4 border-white/30 p-1 flex items-center justify-center">
              <div onClick={() => setView(ViewState.DASHBOARD)} className="w-full h-full bg-white rounded-full cursor-pointer hover:scale-95 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"></div>
            </div>
            <button 
              onClick={handleDeadButton}
              className="flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
                <span className="material-icons-round text-white text-xl">help_outline</span>
              </div>
              <span className="text-[10px] text-white font-medium" data-i18n="scan_help">{t.scanHelp}</span>
            </button>
          </div>
        </footer>
        <div className="fixed inset-0 pointer-events-none camera-overlay z-[-1]"></div>
      </div>
    </section>
  );
};