
import React from 'react';
import { 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  AlertTriangle,
  Clock,
  MapPin,
  // Added missing Activity and ShieldAlert icons
  Activity,
  ShieldAlert
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Detection } from '../types';

const data = [
  { time: '00:00', threats: 2 },
  { time: '04:00', threats: 1 },
  { time: '08:00', threats: 4 },
  { time: '12:00', threats: 2 },
  { time: '16:00', threats: 8 },
  { time: '20:00', threats: 3 },
  { time: '23:59', threats: 5 },
];

interface DashboardProps {
  detections: Detection[];
}

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2.5 rounded-xl ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      {change && (
        <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> {change}
        </span>
      )}
    </div>
    <div className="text-2xl font-bold text-white">{value}</div>
    <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">{title}</div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ detections }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Threats" 
          value={detections.filter(d => d.status === 'PENDING').length} 
          change="+12%" 
          icon={AlertTriangle} 
          color="bg-red-500/10 text-red-500" 
        />
        <StatCard 
          title="Safe Corridors" 
          value="18" 
          change="Optimal" 
          icon={ShieldCheck} 
          color="bg-emerald-500/10 text-emerald-500" 
        />
        <StatCard 
          title="Daily Detections" 
          value="1,248" 
          change="+5.2%" 
          icon={Activity} 
          color="bg-blue-500/10 text-blue-500" 
        />
        <StatCard 
          title="Total Protected Area" 
          value="452 km²" 
          icon={MapPin} 
          color="bg-amber-500/10 text-amber-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Threat Distribution (24h)</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-slate-800 rounded-lg text-xs font-medium text-slate-300">Hourly</span>
              <span className="px-3 py-1 bg-emerald-600 rounded-lg text-xs font-medium text-white">Daily</span>
            </div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#ef4444' }}
                />
                <Area type="monotone" dataKey="threats" stroke="#ef4444" fillOpacity={1} fill="url(#colorThreats)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-6">Recent Alerts</h3>
          <div className="space-y-4">
            {detections.slice(0, 5).map((d) => (
              <div key={d.id} className="flex gap-4 p-3 rounded-xl hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-700">
                <div className={`p-2 rounded-lg shrink-0 ${d.label.includes('Firearm') ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
                  {d.label.includes('Firearm') ? <ShieldAlert className="w-5 h-5" /> : <Users className="w-5 h-5" />}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white truncate">{d.label}</div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {new Date(d.timestamp).toLocaleTimeString()} • <MapPin className="w-3 h-3 ml-1" /> {d.location}
                  </div>
                </div>
                <div className="ml-auto flex flex-col items-end gap-1">
                   <div className="text-[10px] font-bold text-emerald-400">{(d.confidence * 100).toFixed(0)}%</div>
                   <div className="w-12 h-1 bg-slate-800 rounded-full overflow-hidden">
                     <div className="bg-emerald-500 h-full" style={{ width: `${d.confidence * 100}%` }} />
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
