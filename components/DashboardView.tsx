import React, { useState, useContext } from 'react';
import { AppContext, ViewState } from '../types';
import { translations } from '../constants';

type MetricType = 'glucose' | 'cholesterol' | 'triglycerides';
type TimeRangeType = '1M' | '6M' | '1A';

// 1. ESTRUCTURA DE DATOS MULTI-MÉTRICA
const CHART_DATA: Record<MetricType, Record<TimeRangeType, { data: number[], labels: string[], min: number, max: number, color: string }>> = {
  glucose: {
    '1M': { data: [98, 95, 94, 96, 92], labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'], min: 70, max: 120, color: '#11d483' },
    '6M': { data: [85, 92, 88, 98, 92], labels: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY'], min: 70, max: 120, color: '#11d483' },
    '1A': { data: [108, 95, 88, 92, 90], labels: ['2023', 'Q1', 'Q2', 'Q3', '2024'], min: 70, max: 120, color: '#11d483' }
  },
  cholesterol: {
    '1M': { data: [210, 208, 205, 212, 210], labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'], min: 150, max: 250, color: '#f59e0b' },
    '6M': { data: [190, 195, 200, 205, 210], labels: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY'], min: 150, max: 250, color: '#f59e0b' },
    '1A': { data: [180, 185, 190, 200, 210], labels: ['2023', 'Q1', 'Q2', 'Q3', '2024'], min: 150, max: 250, color: '#f59e0b' }
  },
  triglycerides: {
    '1M': { data: [140, 142, 138, 145, 148], labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'], min: 100, max: 200, color: '#3b82f6' },
    '6M': { data: [130, 135, 140, 145, 148], labels: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY'], min: 100, max: 200, color: '#3b82f6' },
    '1A': { data: [120, 125, 130, 140, 148], labels: ['2023', 'Q1', 'Q2', 'Q3', '2024'], min: 100, max: 200, color: '#3b82f6' }
  }
};

export const DashboardView: React.FC = () => {
  const { language, setCurrentView, showNotification } = useContext(AppContext);
  const t = translations[language];
  
  const [metric, setMetric] = useState<MetricType>('glucose');
  const [timeRange, setTimeRange] = useState<TimeRangeType>('6M');

  // Configuración del Gráfico Actual
  const currentMetricData = CHART_DATA[metric][timeRange];
  const width = 300;
  const height = 120;
  const paddingLeft = 25; 
  const paddingTop = 15;
  const paddingBottom = 20; 
  const chartHeight = height - paddingTop - paddingBottom;
  const chartWidth = width - paddingLeft;
  
  const minVal = currentMetricData.min;
  const maxVal = currentMetricData.max;
  const activeColor = currentMetricData.color;

  // 3. LÓGICA DE RENDERIZADO (SVG)
  const getPoint = (val: number, index: number) => {
    const x = (index / (currentMetricData.data.length - 1)) * chartWidth + paddingLeft;
    const y = paddingTop + chartHeight - ((val - minVal) / (maxVal - minVal)) * chartHeight;
    return { x, y };
  };

  const linePath = currentMetricData.data.map((val, i) => {
    const { x, y } = getPoint(val, i);
    return `${i === 0 ? 'M' : 'L'} ${x},${y}`;
  }).join(' ');

  const areaPath = `${linePath} V ${height - paddingBottom} H ${paddingLeft} Z`;
  const points = currentMetricData.data.map((val, i) => getPoint(val, i));

  // Datos para las tarjetas inferiores (Mock)
  const cholesterolValue = 210;
  const isHighCholesterol = cholesterolValue > 200;

  const handleDeadButton = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    showNotification(t.featureUnavailable);
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    showNotification("Abriendo WhatsApp de soporte...");
  };

  return (
    <section id="view-dashboard" className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 min-h-screen pb-24 relative w-full max-w-md mx-auto shadow-2xl shadow-slate-200 dark:shadow-black">
      
      {/* Botón Flotante WhatsApp */}
      <a 
        href="#" 
        onClick={handleWhatsApp}
        className="fixed bottom-24 right-4 z-[60] bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 rounded-full shadow-lg shadow-emerald-900/20 transition-transform hover:scale-105 active:scale-95 flex items-center justify-center lg:right-[calc(50%-220px+1rem)]"
        aria-label="Contactar por WhatsApp"
      >
        <img alt="WhatsApp" className="w-6 h-6 invert brightness-0 filter" src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"/>
      </a>

      <header className="sticky top-0 z-50 glass-panel border-b border-slate-200/50 dark:border-slate-800/50 px-6 py-4 rounded-b-xl mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img alt="Foto de perfil de la paciente" className="w-10 h-10 rounded-full object-cover border-2 border-primary shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClMv-DW1WobJUP7SpPoRHdJc9a9wWlY28Gx3KJElthHJMOOlzZIigJ9rKOUL8FYUNVEGE3RDYYD1eyrJ7DOHRKcTQw4j6TgqagElOUQa2NUa5RIAKaUUPZIcAguJjCCEjjcvsmxwmPQFk9VVqBcTtIBtvzvdL8ReSEMVtYSZxJyskFfEmGTyv58fouVfUS_6dX4SIJUCOawV5d118capPi5-OqTVkBMDQ6jo_J2wEZ61dQrKFqp--rz_Tx_Y9-tYGUAuoRqzN1TXMr"/>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-white dark:border-background-dark"></div>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium" data-i18n="welcome_user">{t.welcomeUser}</p>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">Ana García</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleDeadButton}
              className="relative p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <span className="material-icons-round text-slate-600 dark:text-slate-300">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button 
              onClick={() => setCurrentView(ViewState.LOGIN)}
              className="relative p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors group"
            >
              <span className="material-icons-round text-slate-600 dark:text-slate-300 group-hover:text-red-500 transition-colors">logout</span>
            </button>
          </div>
        </div>
      </header>
      <main className="px-5 space-y-6">
        <section className="animate-fade-in-up">
          <div className="flex justify-between items-end mb-3">
            <h2 className="text-base font-semibold text-slate-800 dark:text-white" data-i18n="status_title">{t.statusTitle}</h2>
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">ID: #LB-9241</span>
          </div>
          <div className="glass-card p-5 rounded-xl">
            <div className="flex justify-between items-center relative mb-2 px-2">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 dark:bg-slate-700 -z-10 rounded-full"></div>
              <div className="absolute top-1/2 left-0 w-1/2 h-1 bg-primary -z-0 rounded-full"></div>
              <div className="flex flex-col items-center gap-2 z-10">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
                  <span className="material-icons-round text-sm">assignment_turned_in</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2 z-10">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-primary/20 shadow-lg shadow-primary/30 animate-pulse">
                  <span className="material-icons-round text-sm">science</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2 z-10">
                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                  <span className="material-icons-round text-sm">verified_user</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2 z-10">
                <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                  <span className="material-icons-round text-sm">description</span>
                </div>
              </div>
            </div>
            <div className="flex justify-between mt-3 text-center">
              <p className="text-[9px] w-1/4 font-medium text-primary leading-tight" data-i18n="status_received">{t.statusReceived}</p>
              <p className="text-[9px] w-1/4 font-bold text-primary leading-tight" data-i18n="status_processing">{t.statusProcessing}</p>
              <p className="text-[9px] w-1/4 font-medium text-slate-400 dark:text-slate-500 leading-tight" data-i18n="status_validation">{t.statusValidation}</p>
              <p className="text-[9px] w-1/4 font-medium text-slate-400 dark:text-slate-500 leading-tight" data-i18n="status_report">{t.statusReport}</p>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-base font-semibold text-slate-800 dark:text-white mb-3" data-i18n="clinical_evolution">{t.clinicalEvolution}</h2>
          
          <div className="glass-card p-5 rounded-xl">
            <div className="flex justify-between items-center mb-6">
                <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-2">
                  <button 
                    onClick={() => setMetric('glucose')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${metric === 'glucose' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'bg-transparent border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  >
                    {t.chartGlucose}
                  </button>
                  <button 
                    onClick={() => setMetric('cholesterol')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${metric === 'cholesterol' ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20' : 'bg-transparent border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  >
                    {t.chartCholesterol}
                  </button>
                  <button 
                    onClick={() => setMetric('triglycerides')}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${metric === 'triglycerides' ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20' : 'bg-transparent border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  >
                    {t.chartTriglycerides}
                  </button>
                </div>
            </div>
            
            <div className="h-48 w-full relative">
                <span className="absolute top-0 left-0 text-[10px] text-slate-400 font-medium bg-slate-50 dark:bg-slate-800/50 px-1 rounded z-10" data-i18n="chart_unit">{t.chartUnit}</span>
                
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="gradientActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={activeColor} stopOpacity="0.2"/>
                        <stop offset="100%" stopColor={activeColor} stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    
                    {/* Grid dinámico */}
                    {[minVal + 10, minVal + (maxVal-minVal)/2, maxVal - 10].map(val => {
                        const y = getPoint(val, 0).y;
                        return (
                          <g key={val}>
                            <line x1={paddingLeft} y1={y} x2={width} y2={y} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" className="dark:stroke-slate-700" />
                            <text x="0" y={y + 3} fontSize="9" fill="#94a3b8" textAnchor="start">{Math.round(val)}</text>
                          </g>
                        );
                    })}

                    {/* Área y Línea */}
                    <path d={areaPath} fill="url(#gradientActive)" className="transition-all duration-500 ease-in-out" />
                    <path d={linePath} fill="none" stroke={activeColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-all duration-500 ease-in-out" />
                    
                    {/* Puntos interactivos */}
                    {points.map((p, i) => (
                      <circle 
                        key={i} 
                        cx={p.x} 
                        cy={p.y} 
                        r={i === points.length - 1 ? 5 : 3} 
                        fill={i === points.length - 1 ? activeColor : "white"} 
                        stroke={activeColor} 
                        strokeWidth="2" 
                        className="transition-all duration-500 ease-in-out"
                      />
                    ))}
                    
                    {/* Etiquetas eje X */}
                    {currentMetricData.labels.map((label, i) => {
                       const x = getPoint(0, i).x;
                       return (
                         <text key={i} x={x} y={height} fontSize="9" fill="#94a3b8" textAnchor="middle">{label}</text>
                       );
                    })}
                </svg>
            </div>
            
            <div className="flex justify-center gap-4 mt-8">
              {['1M', '6M', '1A'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range as TimeRangeType)}
                  className={`text-xs font-medium px-3 py-1 rounded-full transition-colors ${
                    timeRange === range 
                      ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white font-bold shadow-sm' 
                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-semibold text-slate-800 dark:text-white" data-i18n="bio_title">{t.bioTitle}</h2>
            <button onClick={handleDeadButton} className="text-xs font-medium text-primary hover:text-primary-dark" data-i18n="bio_view_all">{t.bioViewAll}</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4 rounded-xl relative overflow-hidden" onClick={() => setMetric('glucose')}>
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <span className="material-icons-round text-4xl text-primary">water_drop</span>
              </div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide" data-i18n="bio_glucose">{t.bioGlucose}</h3>
              </div>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-2xl font-bold text-slate-800 dark:text-white">92</span>
                <span className="text-xs text-slate-500 font-medium" data-i18n="chart_unit">{t.chartUnit}</span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <div className="bg-primary/10 rounded px-1.5 py-0.5 flex items-center gap-0.5">
                  <span className="material-icons-round text-[10px] text-primary">trending_down</span>
                  <span className="text-[10px] font-bold text-primary">-4%</span>
                </div>
                <span className="text-[10px] text-slate-400" data-i18n="bio_vs_prev">{t.bioVsPrev}</span>
              </div>
            </div>
            
            <div className="glass-card p-4 rounded-xl relative overflow-hidden" onClick={() => setMetric('cholesterol')}>
              <div className="absolute top-0 right-0 p-3 opacity-10">
                <span className="material-icons-round text-4xl text-amber-500">favorite</span>
              </div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className={`w-2 h-2 rounded-full ${isHighCholesterol ? 'bg-amber-500' : 'bg-amber-400'}`}></span>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide" data-i18n="bio_cholesterol">{t.bioCholesterol}</h3>
              </div>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-2xl font-bold text-slate-800 dark:text-white">{cholesterolValue}</span>
                <span className="text-xs text-slate-500 font-medium" data-i18n="chart_unit">{t.chartUnit}</span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                <div className={`rounded px-1.5 py-0.5 flex items-center gap-0.5 ${isHighCholesterol ? 'bg-red-500/10' : 'bg-amber-500/10'}`}>
                  <span className={`material-icons-round text-[10px] ${isHighCholesterol ? 'text-red-500' : 'text-amber-500'}`}>
                    {isHighCholesterol ? 'trending_up' : 'trending_flat'}
                  </span>
                  <span className={`text-[10px] font-bold ${isHighCholesterol ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`}>
                    {isHighCholesterol ? '+12%' : '+1%'}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400" data-i18n="bio_vs_prev">{t.bioVsPrev}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Tarjeta de Consejo */}
        <div 
          id="tip-card" 
          className={`p-4 rounded-xl border-l-4 shadow-sm flex gap-4 items-start transition-colors ${
            isHighCholesterol 
              ? 'bg-amber-50 border-amber-500 dark:bg-amber-900/10 dark:border-amber-600' 
              : 'bg-primary/5 border-primary'
          }`}
        >
          <div className={`p-2 rounded-full flex-shrink-0 flex items-center justify-center ${
            isHighCholesterol 
              ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' 
              : 'bg-primary/10 text-primary'
          }`}>
            <span id="tip-icon" className="material-icons-round text-xl">
              {isHighCholesterol ? 'warning' : 'thumb_up'}
            </span>
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-800 dark:text-white" data-i18n="tip_title">{t.tipTitle}</h3>
            <p id="tip-text" className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed" data-i18n={isHighCholesterol ? "tip_high" : "tip_normal"}>
              {isHighCholesterol ? t.tipHighCholesterol : t.tipNormal}
            </p>
          </div>
        </div>

        <section className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setCurrentView(ViewState.APPOINTMENT)}
            className="bg-primary hover:bg-primary-dark text-white p-4 rounded-xl flex flex-col items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-transform active:scale-95"
          >
            <span className="material-icons-round text-2xl">calendar_today</span>
            <span className="text-xs font-semibold" data-i18n="btn_appointment">{t.btnAppointment}</span>
          </button>
          <button onClick={handleDeadButton} className="glass-card bg-white hover:bg-slate-50 dark:hover:bg-slate-800/50 p-4 rounded-xl flex flex-col items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 transition-colors">
            <span className="material-icons-round text-2xl text-slate-600 dark:text-slate-300">file_download</span>
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300" data-i18n="btn_download">{t.btnDownload}</span>
          </button>
        </section>
      </main>
    </section>
  );
};