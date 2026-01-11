
import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Settings, 
  User,
  Zap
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
  const [alertsCount, setAlertsCount] = useState(3);
  const [isOnline, setIsOnline] = useState(true);

  // Mock global state for detections
  const [detections, setDetections] = useState<Detection[]>([
    {
      id: '1',
      label: 'Firearm Detected',
      confidence: 0.94,
      timestamp: new Date().toISOString(),
      location: 'Sector 4-B',
      status: 'PENDING'
    },
    {
      id: '2',
      label: 'Human Presence',
      confidence: 0.88,
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      location: 'Northern Perimeter',
      status: 'VERIFIED'
    }
  ]);

  const addDetection = (newDetection: Detection) => {
    setDetections(prev => [newDetection, ...prev]);
    if (newDetection.label.toLowerCase().includes('firearm')) {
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
        {/* Top Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-6 h-6 text-emerald-500" />
            <h1 className="text-xl font-bold tracking-tight text-white">EcoGuard <span className="text-emerald-500">AI</span></h1>
            <div className="ml-4 flex items-center gap-2 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-red-500'} animate-pulse`} />
              <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">System Active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>YOLOv8x - Static Analysis Mode</span>
            </div>
            <div className="flex items-center gap-3 border-l border-slate-800 pl-6">
              <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-slate-400" />
              </button>
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                <User className="w-5 h-5 text-slate-400" />
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-auto p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
