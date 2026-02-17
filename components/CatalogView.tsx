import React, { useState, useContext } from 'react';
import { AppContext, ViewState } from '../types';
import { translations } from '../constants';

interface CatalogItem {
  id: string;
  title: string;
  category: string;
  description?: string;
  price: string;
  icon: string; // Changed from image to icon
  featured: boolean;
  tag?: string;
}

// 1. NUEVA ESTRUCTURA DE DATOS (Servicios Específicos Solicitados)
const CATALOG_DATA: CatalogItem[] = [
  { 
    id: 'nipt',
    title: "Test Prenatal No Invasivo", 
    category: "Genética", 
    description: "Detección segura de anomalías cromosómicas (T21, T18, T13) mediante análisis de sangre materna.",
    price: "545€",
    icon: "child_care",
    featured: true,
    tag: "Recomendado"
  },
  { 
    id: 'gen_salud',
    title: "Test Genéticos para potenciar tu salud", 
    category: "Preventiva", 
    price: "180€",
    icon: "fingerprint",
    featured: false
  },
  { 
    id: 'microbiota',
    title: "Test Microbiota Intestinal Clínico", 
    category: "Digestivo", 
    price: "295€",
    icon: "spa",
    featured: false
  },
  { 
    id: 'intolerancia',
    title: "Test Intolerancia Alimentaria", 
    category: "Nutrición", 
    price: "195€",
    icon: "no_food",
    featured: false
  },
  { 
    id: 'ets',
    title: "Análisis ETS", 
    category: "Salud Sexual", 
    price: "120€",
    icon: "health_and_safety",
    featured: false
  },
  { 
    id: 'vph',
    title: "VPH", 
    category: "Salud Sexual", 
    price: "60€",
    icon: "coronavirus",
    featured: false
  },
  { 
    id: 'cortisol',
    title: "Cortisol", 
    category: "Hormonal", 
    price: "35€",
    icon: "bolt",
    featured: false
  },
  { 
    id: 'testosterona',
    title: "Testosterona", 
    category: "Hormonal", 
    price: "35€",
    icon: "fitness_center",
    featured: false
  },
  { 
    id: 'dao',
    title: "Déficit DAO", 
    category: "Digestivo", 
    price: "75€",
    icon: "medication",
    featured: false
  },
  { 
    id: 'celiaquia',
    title: "Celiaquía", 
    category: "Inmunología", 
    price: "55€",
    icon: "grain",
    featured: false
  }
];

export const CatalogView: React.FC = () => {
  const { language, setCurrentView, showNotification } = useContext(AppContext);
  const t = translations[language];
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = CATALOG_DATA.filter(service => 
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleConsult = (serviceName: string) => {
    showNotification(`Seleccionado: ${serviceName}`);
    setCurrentView(ViewState.APPOINTMENT);
  };

  const handleDeadButton = () => {
    showNotification(t.featureUnavailable);
  };

  // 2. RENDERIZADO VISUAL ACTUALIZADO (Iconos)
  const renderCatalog = () => {
    if (filteredServices.length === 0) {
      return (
        <div className="text-center py-10 text-gray-500 animate-in fade-in zoom-in duration-300">
          <span className="material-icons-outlined text-5xl mb-3 text-slate-300">search_off</span>
          <p className="text-sm font-medium" data-i18n="cat_no_results">{t.catNoResults}</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {filteredServices.map((item) => {
          if (item.featured) {
            // Diseño Tarjeta GRANDE (Featured - Icono Gigante)
            return (
              <article 
                key={item.id} 
                className="relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark shadow-xl shadow-primary/10 border-t-4 border-primary group cursor-pointer transition-all hover:shadow-2xl hover:shadow-primary/20 transform hover:-translate-y-1 duration-300"
                onClick={() => handleConsult(item.title)}
              >
                {/* Etiqueta POPULAR */}
                <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-md z-20" data-i18n="cat_popular">
                  {t.catPopular}
                </div>
                
                {/* Fondo Degradado con Icono */}
                <div className="h-44 w-full relative overflow-hidden bg-gradient-to-br from-primary/80 to-emerald-600 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  
                  {/* Icono decorativo de fondo */}
                  <span className="material-icons-round text-white text-9xl absolute -right-4 -bottom-4 opacity-20 transform -rotate-12 group-hover:scale-110 transition-transform duration-700">
                    {item.icon}
                  </span>

                  {/* Icono Principal */}
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/30 z-10 group-hover:scale-110 transition-transform duration-300">
                     <span className="material-icons-round text-white text-5xl">
                        {item.icon}
                     </span>
                  </div>
                  
                  {/* Categoría flotante */}
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="inline-block bg-black/20 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded mb-1" data-i18n={`cat_cat_${item.id}`}>
                      {item.category.toUpperCase()}
                    </span>
                    <h3 className="text-xl font-bold text-white leading-tight drop-shadow-lg" data-i18n={`cat_title_${item.id}`}>
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Info inferior */}
                <div className="p-4 pt-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed" data-i18n={`cat_desc_${item.id}`}>
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3">
                    <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Precio total</p>
                        <span className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight" data-i18n={`cat_price_${item.id}`}>
                        {item.price}
                        </span>
                    </div>
                    <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-slate-900/10 flex items-center gap-2 group-hover:bg-primary group-hover:text-white dark:group-hover:bg-primary dark:group-hover:text-white transition-colors">
                      <span data-i18n="cat_book">{t.catBook}</span>
                      <span className="material-icons-round text-sm">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          } else {
            // Diseño Tarjeta HORIZONTAL (Standard - Icono Box)
            return (
              <article 
                key={item.id} 
                onClick={() => handleConsult(item.title)}
                className="flex items-center gap-4 bg-white dark:bg-surface-dark rounded-xl p-3 shadow-sm border border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all active:scale-[0.98] cursor-pointer group"
              >
                {/* Contenedor de Icono (Sustituye a la imagen) */}
                <div className="w-16 h-16 flex-shrink-0 rounded-xl bg-primary/5 dark:bg-primary/10 flex items-center justify-center text-primary border border-primary/10 shadow-inner group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <span className="material-icons-round text-3xl group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                </div>

                {/* Contenido Central */}
                <div className="flex-1 min-w-0 py-1">
                  <span className="inline-block px-2 py-0.5 rounded text-[9px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1" data-i18n={`cat_cat_${item.id}`}>
                    {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight truncate pr-2" data-i18n={`cat_title_${item.id}`}>
                    {item.title}
                  </h4>
                </div>

                {/* Precio y Acción Derecha */}
                <div className="flex flex-col items-end justify-center gap-1 pl-2 border-l border-slate-50 dark:border-slate-800/50">
                  <span className="text-sm font-bold text-primary" data-i18n={`cat_price_${item.id}`}>
                    {item.price}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors text-slate-300">
                    <span className="material-icons-round text-xs">arrow_forward_ios</span>
                  </div>
                </div>
              </article>
            );
          }
        })}
      </div>
    );
  };

  return (
    <section id="view-services" className="bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-100 font-display min-h-screen flex flex-col antialiased selection:bg-primary/30 w-full max-w-md mx-auto shadow-2xl shadow-slate-200 dark:shadow-black">
      {/* Header Sticky */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-xl border-b border-gray-200 dark:border-primary/10 px-5 py-4 transition-all">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xs font-semibold text-primary tracking-widest uppercase mb-0.5" data-i18n="cat_subtitle">{t.catSubtitle}</h2>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white" data-i18n="cat_title">{t.catTitle}</h1>
          </div>
          <button 
            onClick={handleDeadButton} 
            className="w-10 h-10 rounded-full bg-white dark:bg-surface-dark shadow-sm flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-100 dark:border-slate-800"
          >
            <span className="material-icons-outlined text-slate-600 dark:text-slate-300">person</span>
          </button>
        </div>

        {/* Barra de Búsqueda Restaurada */}
        <div className="relative group">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-icons-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
          </span>
          <input 
            className="block w-full pl-10 pr-3 py-3 border-none rounded-xl bg-white dark:bg-surface-dark shadow-sm ring-1 ring-gray-200 dark:ring-slate-700 focus:ring-2 focus:ring-primary placeholder-slate-400 dark:placeholder-slate-500 text-sm transition-all" 
            placeholder={t.catSearchPlaceholder}
            data-i18n="cat_search_placeholder"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full px-5 py-6 pb-24 space-y-6">
        
        {/* Renderizado del Catálogo */}
        {renderCatalog()}

        {/* Banner de Ayuda */}
        <div className="bg-gradient-to-br from-white to-slate-50 dark:from-surface-dark dark:to-slate-900 rounded-xl p-5 flex gap-4 items-start border border-slate-200 dark:border-slate-800 shadow-sm mt-6">
          <div className="bg-primary/10 p-2.5 rounded-full text-primary">
            <span className="material-icons-outlined text-xl">headset_mic</span>
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900 dark:text-white" data-i18n="cat_help_title">{t.catHelpTitle}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
              <span data-i18n="cat_help_text">{t.catHelpText} </span>
              <button onClick={handleDeadButton} className="text-primary font-bold hover:underline" data-i18n="cat_contact">{t.catContact}</button>.
            </p>
          </div>
        </div>
      </main>
    </section>
  );
};