
import React from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  AlertTriangle,
  Clock,
  MapPin,
  Activity,
  ShieldAlert,
  Skull,
  Crosshair
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { Detection } from '../types';

const data = [
  { time: '00:00', threats: 1 },
  { time: '04:00', threats: 0 },
  { time: '08:00', threats: 3 },
  { time: '12:00', threats: 1 },
  { time: '16:00', threats: 6 },
  { time: '20:00', threats: 2 },
  { time: '23:59', threats: 4 },
];

interface DashboardProps {
  detections: Detection[];
}

const StatCard = ({ title, value, change, icon: Icon, color, subValue }: any) => (
  <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-6 rounded-2xl relative overflow-hidden group">
    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
      <Icon className="w-24 h-24" />
    </div>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2.5 rounded-xl ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      {change && (
        <span className="text-xs font-black text-red-500 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> {change}
        </span>
      )}
    </div>
    <div className="flex items-baseline gap-2">
      <div className="text-3xl font-black text-white">{value}</div>
      {subValue && <span className="text-xs font-bold text-slate-500">{subValue}</span>}
    </div>
    <div className="text-[10px] text-slate-500 mt-1 uppercase tracking-[0.2em] font-black">{title}</div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ detections }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Weapon Threats" 
          value={detections.filter(d => d.status === 'PENDING').length} 
          change="+24%" 
          icon={Skull} 
          color="bg-red-500/20 text-red-500" 
          subValue="Critical"
        />
        <StatCard 
          title="Secure Perimeters" 
          value="12" 
          icon={ShieldCheck} 
          color="bg-emerald-500/20 text-emerald-500" 
          subValue="Stable"
        />
        <StatCard 
          title="Weapon Detections (24h)" 
          value="42" 
          change="+8.2%" 
          icon={Crosshair} 
          color="bg-blue-500/20 text-blue-500" 
        />
        <StatCard 
          title="Avg. Response Time" 
          value="1.4" 
          icon={Clock} 
          color="bg-amber-500/20 text-amber-500" 
          subValue="Seconds"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/80 backdrop-blur-md border border-slate-800 p-8 rounded-3xl flex flex-col min-h-[400px]">
          <div className="flex justify-between items-center mb-8">
            <div className="space-y-1">
              <h3 className="font-black text-xl uppercase tracking-tight">Threat Index Frequency</h3>
              <p className="text-xs text-slate-500">Weapon detection spikes mapped across temporal nodes</p>
            </div>
            <div className="flex gap-1.5 p-1 bg-slate-950 rounded-lg border border-slate-800">
              <button className="px-3 py-1.5 text-[10px] font-black uppercase rounded-md text-slate-400">Hourly</button>
              <button className="px-3 py-1.5 text-[10px] font-black uppercase rounded-md bg-red-600 text-white shadow-lg shadow-red-900/20">Daily</button>
            </div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} tick={{ fontWeight: 'bold' }} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} tick={{ fontWeight: 'bold' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', padding: '12px' }}
                  itemStyle={{ color: '#ef4444', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="threats" stroke="#ef4444" fillOpacity={1} fill="url(#colorThreats)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-8 rounded-3xl">
          <h3 className="font-black text-xl uppercase tracking-tight mb-8">Priority Alert Log</h3>
          <div className="space-y-4">
            {detections.slice(0, 6).map((d) => (
              <div key={d.id} className="flex gap-4 p-4 rounded-2xl hover:bg-slate-800/80 transition-all border border-transparent hover:border-slate-700/50 group cursor-pointer">
                <div className={`p-2.5 rounded-xl shrink-0 transition-transform group-hover:scale-110 ${d.label.includes('Rifle') || d.label.includes('Handgun') ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500'}`}>
                  {d.label.includes('Rifle') || d.label.includes('Handgun') ? <ShieldAlert className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-black text-white truncate uppercase">{d.label}</div>
                  <div className="text-[10px] text-slate-500 flex items-center gap-2 font-bold mt-1">
                    <Clock className="w-3 h-3 text-slate-600" /> {new Date(d.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    <span className="text-slate-700">•</span>
                    <MapPin className="w-3 h-3 text-slate-600" /> {d.location}
                  </div>
                </div>
                <div className="ml-auto flex flex-col items-end justify-center">
                   <div className="text-[10px] font-black text-red-500">{(d.confidence * 100).toFixed(0)}%</div>
                   <div className="w-10 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
                     <div className="bg-red-500 h-full" style={{ width: `${d.confidence * 100}%` }} />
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
