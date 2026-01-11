
import React from 'react';
import { 
  LayoutDashboard, 
  Target, 
  Activity, 
  Database, 
  Bell,
  ShieldAlert
} from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
  alertsCount: number;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, alertsCount }) => {
  const navItems = [
    { id: View.DASHBOARD, label: 'Command Deck', icon: LayoutDashboard },
    { id: View.LIVE_FEED, label: 'Threat Scanners', icon: Target },
    { id: View.TRAINING, label: 'Neural Training', icon: Activity },
    { id: View.DATASET, label: 'Weapon Datasets', icon: Database },
    { id: View.ALERTS, label: 'Incident Reports', icon: Bell, badge: alertsCount },
  ];

  return (
    <aside className="w-64 border-r border-slate-800 flex flex-col bg-slate-950/50 backdrop-blur-3xl z-20">
      <div className="p-8">
        <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-8 px-2">Operational Nodes</div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group relative ${
                activeView === item.id 
                  ? 'bg-red-600 text-white shadow-xl shadow-red-900/30 ring-1 ring-red-500/50' 
                  : 'text-slate-400 hover:bg-slate-900/50 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${activeView === item.id ? 'text-white' : 'text-slate-500 group-hover:text-red-400'}`} />
                <span className="text-xs font-black uppercase tracking-tight">{item.label}</span>
              </div>
              {item.badge && item.badge > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black leading-none ${
                  activeView === item.id ? 'bg-white text-red-600' : 'bg-red-600 text-white'
                }`}>
                  {item.badge}
                </span>
              )}
              {activeView === item.id && (
                <div className="absolute -left-1 w-1.5 h-6 bg-white rounded-full" />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Mainframe</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-[10px] font-bold">
              <span className="text-slate-500 uppercase">GPU Core</span>
              <span className="text-red-500">88%</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-red-600 h-full w-[88%] shadow-[0_0_10px_#ef4444]" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
