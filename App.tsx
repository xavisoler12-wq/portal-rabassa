import React, { useState, useEffect } from 'react';
import { ViewState, Language, AppContext } from './types';
import { translations } from './constants';
import { LoginView } from './components/LoginView';
import { ScannerView } from './components/ScannerView';
import { DashboardView } from './components/DashboardView';
import { CatalogView } from './components/CatalogView';
import { AppointmentView } from './components/AppointmentView';
import { ChatAssistant } from './components/ChatAssistant';
import { BottomNav } from './components/BottomNav';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LOGIN);
  const [language, setLanguage] = useState<Language>(Language.ESP);
  const [showChat, setShowChat] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const t = translations[language];

  const toggleChat = () => {
    setShowChat(!showChat);
  };

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.LOGIN:
        return <LoginView setView={setCurrentView} language={language} setLanguage={setLanguage} t={t} />;
      case ViewState.SCANNER:
        return <ScannerView setView={setCurrentView} />;
      case ViewState.DASHBOARD:
        return <DashboardView />;
      case ViewState.CATALOG:
        return <CatalogView />;
      case ViewState.APPOINTMENT:
        return <AppointmentView setView={setCurrentView} />;
      default:
        return <LoginView setView={setCurrentView} language={language} setLanguage={setLanguage} t={t} />;
    }
  };

  const showNavigation = currentView === ViewState.DASHBOARD || currentView === ViewState.CATALOG;

  return (
    <AppContext.Provider value={{ language, setLanguage, currentView, setCurrentView, showNotification }}>
      <div className="min-h-screen w-full relative">
        {renderView()}
        
        {showNavigation && (
          <BottomNav 
            currentView={currentView} 
            setView={setCurrentView} 
            onToggleChat={toggleChat}
          />
        )}

        {showNavigation && (
          <ChatAssistant 
            isOpen={showChat} 
            onToggle={toggleChat} 
            t={t}
          />
        )}

        {/* Global Toast Notification */}
        {notification && (
          <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[100] animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3">
              <span className="material-icons-round text-[#11d483] text-sm">info</span>
              <span className="text-xs font-semibold tracking-wide">{notification}</span>
            </div>
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}