import React, { useState, useContext } from 'react';
import { ViewState, Language, Translations, AppContext } from '../types';
import { Loader2 } from 'lucide-react';

interface LoginViewProps {
  setView: (view: ViewState) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

export const LoginView: React.FC<LoginViewProps> = ({ setView, language, setLanguage, t }) => {
  const { showNotification } = useContext(AppContext);
  const [isLoading, setIsLoading] = useState(false);
  const [dni, setDni] = useState('');
  const [sample, setSample] = useState('');

  const handleSampleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.toUpperCase();
    
    // Magic Logic: If user types numbers and it doesn't start with M-, prepend it
    // If input is empty, clear it.
    if (value.length > 0 && /^\d/.test(value)) {
      value = 'M-' + value;
    } else if (value.length > 0 && !value.startsWith('M-') && value.length < 3) {
      // Allow typing "M" or "M-" naturally without duplication
    }
    
    setSample(value);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      // Mock Login Logic
      if (dni === '12345678' && sample.toUpperCase() === 'M-2026') {
        setView(ViewState.DASHBOARD);
      } else {
        showNotification(t.errorLogin);
      }
    }, 1000);
  };

  const handleHelp = (e: React.MouseEvent) => {
    e.preventDefault();
    showNotification("Contacte con soporte: 900 123 456");
  };

  return (
    <section id="view-login" className="font-display bg-pattern min-h-screen text-slate-800 dark:text-slate-100 antialiased selection:bg-primary selection:text-white flex flex-col justify-between w-full max-w-md mx-auto shadow-2xl shadow-slate-200 dark:shadow-black">
      <header className="relative z-10 px-6 py-4 flex justify-between items-center w-full max-w-md mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-icons-round text-lg">science</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white"><span data-i18n="app_name">{t.appName}</span><span className="text-primary">Rabassa</span></span>
        </div>
        <div className="glass-panel rounded-full px-1 py-1 flex items-center gap-1">
          <button 
            onClick={() => setLanguage(Language.ESP)}
            className={`px-3 py-1 rounded-full text-xs font-bold shadow-sm border ${language === Language.ESP ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-100 dark:border-slate-700' : 'bg-transparent text-slate-500 dark:text-slate-400 border-transparent hover:text-primary transition-colors'}`}
          >
            ESP
          </button>
          <button 
            onClick={() => setLanguage(Language.CAT)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${language === Language.CAT ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm border border-slate-100 dark:border-slate-700 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-primary transition-colors'}`}
          >
            CAT
          </button>
          <button 
            onClick={() => setLanguage(Language.ENG)}
            className={`px-3 py-1 rounded-full text-xs font-medium ${language === Language.ENG ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm border border-slate-100 dark:border-slate-700 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-primary transition-colors'}`}
          >
            ENG
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col justify-center px-6 w-full max-w-md mx-auto relative z-10 pb-8">
        <div className="mb-8 text-center animate-fade-in-up">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2" data-i18n="welcome">{t.welcome}</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm" data-i18n="sub">{t.sub}</p>
        </div>
        <div className="glass-panel rounded-2xl p-6 sm:p-8 w-full transition-all duration-300">
          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="group">
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1" htmlFor="dni" data-i18n="dni_label">
                {t.dniLabel}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons-round text-primary/60 text-xl">badge</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm" 
                  id="dni" 
                  inputMode="numeric" 
                  name="dni" 
                  pattern="[0-9]*" 
                  placeholder={t.dniPlaceholder} 
                  data-i18n="dni_placeholder"
                  type="number" 
                  required 
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                />
              </div>
              <p className="mt-1.5 ml-1 text-xs text-primary/80 font-medium" data-i18n="dni_hint">
                {t.dniHint}
              </p>
            </div>
            <div className="group">
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1" htmlFor="sample" data-i18n="sample_label">
                {t.sampleLabel}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons-round text-primary/60 text-xl">biotech</span>
                </div>
                <input 
                  className="block w-full pl-10 pr-4 py-3 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm uppercase" 
                  id="sample" 
                  name="sample" 
                  placeholder={t.samplePlaceholder}
                  data-i18n="sample_placeholder"
                  type="text" 
                  required
                  value={sample}
                  onChange={handleSampleChange}
                />
              </div>
            </div>

            <button 
              className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold py-3.5 px-4 rounded-xl hover:bg-slate-800 dark:hover:bg-slate-200 focus:ring-4 focus:ring-slate-200 dark:focus:ring-slate-700 transition-all shadow-lg shadow-slate-200 dark:shadow-slate-900/50 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed" 
              type="submit"
              disabled={isLoading}
              data-i18n="login_btn"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                </>
              ) : (
                <>
                  <span>{t.loginBtn}</span>
                  <span className="material-icons-round text-sm">arrow_forward</span>
                </>
              )}
            </button>
          </form>
          <div className="relative my-6">
            <div aria-hidden="true" className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-transparent text-xs text-slate-400 font-medium bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm rounded-full" data-i18n="or_text">
                {t.orText}
              </span>
            </div>
          </div>
          <button onClick={() => setView(ViewState.SCANNER)} className="group w-full flex items-center justify-center gap-3 bg-[#11d483] text-white font-semibold py-3.5 px-4 rounded-xl hover:bg-[#0eb36d] focus:ring-4 focus:ring-[#11d483]/30 transition-all shadow-lg shadow-[#11d483]/25 transform active:scale-[0.98]" type="button">
            <span className="material-icons-round bg-white/20 rounded-md p-1 group-hover:scale-110 transition-transform">qr_code_scanner</span>
            <span data-i18n="scan_btn">{t.scanBtn}</span>
          </button>
        </div>
        <div className="mt-8 text-center">
          <a onClick={handleHelp} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-primary transition-colors cursor-pointer" href="#">
            <span className="material-icons-round text-base">help_outline</span>
            <span data-i18n="help">{t.help}</span>
          </a>
        </div>
      </main>

      <footer className="w-full max-w-md mx-auto px-6 py-6 text-center z-10">
        <div className="flex flex-col items-center gap-4">
          <div className="glass-panel p-3 rounded-xl w-full flex flex-col items-center gap-2 mb-2">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="material-icons-round text-primary text-sm">location_on</span>
              <span className="text-xs font-medium" data-i18n="location">{t.location}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="material-icons-round text-primary text-sm">schedule</span>
              <span className="text-xs font-medium" data-i18n="schedule">{t.schedule}</span>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-600">
            © 2026 Laboratorio Dr. Rabassa. Todos los derechos reservados.
          </p>
        </div>
      </footer>
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl opacity-60 mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '4s' }}></div>
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl opacity-50 mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '6s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm h-64 bg-primary/5 rounded-full blur-[100px]"></div>
      </div>
    </section>
  );
};