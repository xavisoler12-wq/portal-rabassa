import React, { useState, useContext } from 'react';
import { ViewState, AppContext } from '../types';
import { translations } from '../constants';

interface AppointmentViewProps {
  setView: (view: ViewState) => void;
}

export const AppointmentView: React.FC<AppointmentViewProps> = ({ setView }) => {
  const { language, showNotification } = useContext(AppContext);
  const t = translations[language];
  const [selectedService, setSelectedService] = useState<number>(1);
  const [selectedTime, setSelectedTime] = useState<string>('09:00');
  const [selectedDate, setSelectedDate] = useState<number>(18);

  // Calendar for February 2026
  // Feb 1, 2026 is a Sunday. 
  // Grid columns: L(0), M(1), X(2), J(3), V(4), S(5), D(6).
  // Offset = 6 (Monday to Saturday are empty).
  const offset = 6; 
  const days = Array.from({ length: 28 }, (_, i) => i + 1);

  const handleConfirm = () => {
    showNotification(t.aptSuccess);
    setTimeout(() => {
      setView(ViewState.DASHBOARD);
    }, 1000);
  };

  return (
    <section id="view-appointment" className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen flex flex-col antialiased animate-in slide-in-from-right duration-300 font-display w-full max-w-md mx-auto shadow-2xl shadow-slate-200 dark:shadow-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-4 py-4 flex items-center gap-4 border-b border-slate-200 dark:border-slate-800">
        <button 
          onClick={() => setView(ViewState.DASHBOARD)} 
          className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="material-icons-round text-slate-600 dark:text-slate-300">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold" data-i18n="apt_title">{t.aptTitle}</h1>
      </header>

      <main className="flex-1 px-5 py-6 pb-24 space-y-8 max-w-md mx-auto w-full">
        {/* Service Selector */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1" data-i18n="apt_select_service">{t.aptSelectService}</h2>
          <div className="space-y-3">
            <div 
              onClick={() => setSelectedService(1)}
              className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition-all ${selectedService === 1 ? 'bg-primary/10 border-primary shadow-sm ring-1 ring-primary' : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 hover:border-primary/50'}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedService === 1 ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                <span className="material-icons-round">science</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm" data-i18n="apt_service_1">{t.aptService1}</h3>
                <p className="text-xs text-slate-500"><span data-i18n="apt_duration">{t.aptDuration}</span>: 15 <span data-i18n="apt_min">{t.aptMin}</span></p>
              </div>
              {selectedService === 1 && <span className="material-icons-round text-primary">check_circle</span>}
            </div>

            <div 
              onClick={() => setSelectedService(2)}
              className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition-all ${selectedService === 2 ? 'bg-primary/10 border-primary shadow-sm ring-1 ring-primary' : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 hover:border-primary/50'}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedService === 2 ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                <span className="material-icons-round">inventory_2</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm" data-i18n="apt_service_2">{t.aptService2}</h3>
                <p className="text-xs text-slate-500"><span data-i18n="apt_duration">{t.aptDuration}</span>: 5 <span data-i18n="apt_min">{t.aptMin}</span></p>
              </div>
              {selectedService === 2 && <span className="material-icons-round text-primary">check_circle</span>}
            </div>

            <div 
              onClick={() => setSelectedService(3)}
              className={`p-4 rounded-xl border flex items-center gap-4 cursor-pointer transition-all ${selectedService === 3 ? 'bg-primary/10 border-primary shadow-sm ring-1 ring-primary' : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 hover:border-primary/50'}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedService === 3 ? 'bg-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                <span className="material-icons-round">medical_services</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-sm" data-i18n="apt_service_3">{t.aptService3}</h3>
                <p className="text-xs text-slate-500"><span data-i18n="apt_duration">{t.aptDuration}</span>: 30 <span data-i18n="apt_min">{t.aptMin}</span></p>
              </div>
              {selectedService === 3 && <span className="material-icons-round text-primary">check_circle</span>}
            </div>
          </div>
        </div>

        {/* Date Selector */}
        <div className="space-y-3">
          <div className="flex justify-between items-end px-1">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider" data-i18n="apt_month">{t.aptMonth}</h2>
          </div>
          <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="grid grid-cols-7 gap-1 text-center mb-3">
              {['L','M','X','J','V','S','D'].map(d => (
                <span key={d} className="text-[10px] font-bold text-slate-400">{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 place-items-center">
              {[...Array(offset)].map((_, i) => <div key={`empty-${i}`} className="w-8 h-8"></div>)}
              {days.map(day => {
                const isSelected = day === selectedDate;
                const isPast = day < 18;
                return (
                  <button
                    key={day}
                    disabled={isPast}
                    onClick={() => !isPast && setSelectedDate(day)}
                    className={`w-9 h-9 rounded-full text-xs font-medium flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105 font-bold'
                        : isPast 
                          ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Time Selector */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1" data-i18n="apt_hours">{t.aptHours}</h2>
          <div className="flex flex-wrap gap-3">
            {['08:30', '09:00', '09:15'].map(time => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  selectedTime === time
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent shadow-md'
                    : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-700 text-slate-600 hover:border-slate-300'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleConfirm}
          className="w-full bg-[#11d483] hover:bg-[#0fb872] text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-4"
          data-i18n="apt_confirm"
        >
          <span>{t.aptConfirm}</span>
          <span className="material-icons-round">check_circle</span>
        </button>
      </main>
    </section>
  );
};