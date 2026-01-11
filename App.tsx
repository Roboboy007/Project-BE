
import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Settings, 
  User,
  Zap,
  Target
} from 'lucide-react';
import { View, Detection } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ImageAnalysis from './components/ImageAnalysis';
import TrainingView from './components/TrainingView';
import DatasetManager from './components/DatasetManager';
import AlertsPanel from './components/AlertsPanel';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.DASHBOARD);
  const [alertsCount, setAlertsCount] = useState(4);
  const [isOnline, setIsOnline] = useState(true);

  // Weapon-focused initial detections
  const [detections, setDetections] = useState<Detection[]>([
    {
      id: 'w-101',
      label: 'Assault Rifle (AR-15)',
      confidence: 0.98,
      timestamp: new Date().toISOString(),
      location: 'South Entrance - Gate A',
      status: 'PENDING'
    },
    {
      id: 'w-102',
      label: 'Concealed Handgun',
      confidence: 0.89,
      timestamp: new Date(Date.now() - 1800000).toISOString(),
      location: 'Central Lobby',
      status: 'VERIFIED'
    },
    {
      id: 'w-103',
      label: 'Cold Weapon (Knife)',
      confidence: 0.92,
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      location: 'Staff Parking Area',
      status: 'FALSE_POSITIVE'
    }
  ]);

  const addDetection = (newDetection: Detection) => {
    setDetections(prev => [newDetection, ...prev]);
    if (newDetection.confidence > 0.8) {
      setAlertsCount(prev => prev + 1);
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case View.DASHBOARD:
        return <Dashboard detections={detections} />;
      case View.LIVE_FEED:
        return <ImageAnalysis onDetection={addDetection} />;
      case View.TRAINING:
        return <TrainingView />;
      case View.DATASET:
        return <DatasetManager />;
      case View.ALERTS:
        return <AlertsPanel detections={detections} setDetections={setDetections} />;
      default:
        return <Dashboard detections={detections} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        alertsCount={alertsCount} 
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/80 backdrop-blur-xl z-10">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-red-600 rounded-lg">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-white uppercase">
              Aegis <span className="text-red-500">Weapon Command</span>
            </h1>
            <div className="ml-4 flex items-center gap-2 px-2.5 py-1 rounded-md bg-red-500/10 border border-red-500/20">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]" />
              <span className="text-[10px] uppercase font-black text-red-500 tracking-widest">Live Response</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-4 text-xs font-bold text-slate-400">
              <div className="flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-red-500" />
                <span>Detection Precision: <span className="text-white">99.4%</span></span>
              </div>
              <div className="w-px h-4 bg-slate-800" />
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Inference: <span className="text-white">8.2ms</span></span>
              </div>
            </div>
            <div className="flex items-center gap-3 border-l border-slate-800 pl-6">
              <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400">
                <Settings className="w-5 h-5" />
              </button>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center border border-slate-700 overflow-hidden">
                <User className="w-5 h-5 text-slate-300" />
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
          <div className="h-full w-full p-6">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
