import React from 'react';

export enum ViewState {
  LOGIN = 'LOGIN',
  SCANNER = 'SCANNER',
  DASHBOARD = 'DASHBOARD',
  CATALOG = 'CATALOG',
  APPOINTMENT = 'APPOINTMENT'
}

export enum Language {
  ESP = 'esp',
  CAT = 'cat',
  ENG = 'eng'
}

export interface Translations {
  // Global
  appName: string;
  loading: string;

  // Login
  welcome: string;
  sub: string;
  dniLabel: string;
  dniPlaceholder: string;
  dniHint: string;
  sampleLabel: string;
  samplePlaceholder: string;
  loginBtn: string;
  orText: string;
  scanBtn: string;
  help: string;
  location: string;
  schedule: string;
  errorLogin: string;
  featureUnavailable: string;
  
  // Dashboard
  welcomeUser: string;
  statusTitle: string;
  statusReceived: string;
  statusProcessing: string;
  statusValidation: string;
  statusReport: string;
  clinicalEvolution: string;
  chartGlucose: string;
  chartCholesterol: string;
  chartTriglycerides: string;
  chartUnit: string;
  bioTitle: string;
  bioViewAll: string;
  bioGlucose: string;
  bioCholesterol: string;
  bioVsPrev: string;
  tipTitle: string;
  tipHighCholesterol: string;
  tipNormal: string;
  btnAppointment: string;
  btnDownload: string;

  // Catalog
  catTitle: string;
  catSubtitle: string;
  catSearchPlaceholder: string;
  catConsult: string;
  catBook: string;
  catPopular: string;
  catNoResults: string;
  catHelpTitle: string;
  catHelpText: string;
  catContact: string;

  // Appointment
  aptTitle: string;
  aptSelectService: string;
  aptDuration: string;
  aptMin: string;
  aptService1: string;
  aptService2: string;
  aptService3: string;
  aptMonth: string;
  aptHours: string;
  aptConfirm: string;
  aptSuccess: string;
  
  // Scanner
  scanTitle: string;
  scanInstruction: string;
  scanFrame: string;
  scanManual: string;
  scanGallery: string;
  scanHelp: string;
  
  // Chat
  chatHelper: string;
  chatPlaceholder: string;
  chatWelcome: string;
  chatThinking: string;

  // Nav
  navPanel: string;
  navHistory: string;
  navServices: string;
  navSupport: string;
  navProfile: string;
}

export interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  showNotification: (message: string) => void;
}

export const AppContext = React.createContext<AppContextType>({} as AppContextType);