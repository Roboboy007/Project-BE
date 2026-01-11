
import React from 'react';
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Activity, 
  Database, 
  Bell 
} from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
  alertsCount: number;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, alertsCount }) => {
  const navItems = [
    { id: View.DASHBOARD, label: 'Control Center', icon: LayoutDashboard },
    { id: View.LIVE_FEED, label: 'Image Analysis', icon: ImageIcon },
    { id: View.TRAINING, label: 'Continuous Learning', icon: Activity },
    { id: View.DATASET, label: 'Roboflow Hub', icon: Database },
    { id: View.ALERTS, label: 'Threat Reports', icon: Bell, badge: alertsCount },
  ];

  return (
    <aside className="w-64 border-r border-slate-800 flex flex-col bg-slate-950">
      <div className="p-6">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-2">Main Menu</div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                activeView === item.id 
                  ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-600/20' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 ${activeView === item.id ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {item.badge && item.badge > 0 && (
                <span className="px-1.5 py-0.5 rounded-md bg-red-600 text-[10px] font-bold text-white leading-none">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-4">
        <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
            <span className="text-xs font-semibold text-slate-300">Edge Node 01</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-[10px]">
              <span className="text-slate-500 uppercase">Inference Load</span>
              <span className="text-emerald-400 font-medium">12%</span>
            </div>
            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[12%]" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
