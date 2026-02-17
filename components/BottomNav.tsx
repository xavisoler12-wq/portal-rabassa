import React, { useContext } from 'react';
import { AppContext, ViewState } from '../types';
import { translations } from '../constants';

interface BottomNavProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  onToggleChat?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView, onToggleChat }) => {
  const { language, showNotification } = useContext(AppContext);
  const t = translations[language];

  const handleDeadButton = () => {
    showNotification(t.featureUnavailable);
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white/90 dark:bg-background-dark/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
      <div className="flex justify-between items-center max-w-md mx-auto pb-4">
        <button 
          onClick={() => setView(ViewState.DASHBOARD)}
          className={`flex flex-col items-center gap-1 ${currentView === ViewState.DASHBOARD ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors'}`}
          data-i18n="nav_panel"
        >
          <span className="material-icons-round">dashboard</span>
          <span className="text-[10px] font-medium">{t.navPanel}</span>
        </button>
        <button 
          onClick={handleDeadButton}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          data-i18n="nav_history"
        >
          <span className="material-icons-round">history</span>
          <span className="text-[10px] font-medium">{t.navHistory}</span>
        </button>
        <button 
          onClick={() => setView(ViewState.CATALOG)}
          className={`relative -top-5 w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-primary/40 active:scale-90 transition-transform ${currentView === ViewState.CATALOG ? 'bg-primary text-white' : 'bg-primary text-white'}`}
        >
          <span className="material-icons-round text-2xl">{currentView === ViewState.CATALOG ? 'medical_services' : 'add'}</span>
        </button>
        <button 
          onClick={onToggleChat}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          data-i18n="nav_support"
        >
          <span className="material-icons-round">chat_bubble</span>
          <span className="text-[10px] font-medium">{t.navSupport}</span>
        </button>
        <button 
          onClick={handleDeadButton}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          data-i18n="nav_profile"
        >
          <span className="material-icons-round">person</span>
          <span className="text-[10px] font-medium">{t.navProfile}</span>
        </button>
      </div>
    </nav>
  );
};