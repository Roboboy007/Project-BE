
import React, { useState, useEffect } from 'react';
import { Activity, RefreshCcw, Zap, Brain, Target, BarChart3, Database } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const INITIAL_METRICS = Array.from({ length: 20 }, (_, i) => ({
  epoch: i + 1,
  loss: 0.8 - (i * 0.03) + (Math.random() * 0.05),
  mAP: 0.65 + (i * 0.015) + (Math.random() * 0.02)
}));

const TrainingView: React.FC = () => {
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [isTraining, setIsTraining] = useState(true);

  useEffect(() => {
    if (!isTraining) return;

    const interval = setInterval(() => {
      setMetrics(prev => {
        const lastEpoch = prev[prev.length - 1];
        const nextEpoch = {
          epoch: lastEpoch.epoch + 1,
          loss: Math.max(0.1, lastEpoch.loss - (Math.random() * 0.005)),
          mAP: Math.min(0.99, lastEpoch.mAP + (Math.random() * 0.003))
        };
        return [...prev.slice(1), nextEpoch];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isTraining]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Continuous Training</h2>
          <p className="text-sm text-slate-500">YOLOv8 Adaptive Fine-tuning Pipeline</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsTraining(!isTraining)}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all ${
              isTraining ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-emerald-600 text-white'
            }`}
          >
            {isTraining ? <Activity className="w-4 h-4" /> : <RefreshCcw className="w-4 h-4" />}
            {isTraining ? 'PAUSE TRAINING' : 'RESUME TRAINING'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="p-4 rounded-full bg-blue-500/10 text-blue-500 mb-4">
               <Target className="w-8 h-8" />
            </div>
            <div className="text-3xl font-bold text-white">{(metrics[metrics.length-1].mAP * 100).toFixed(1)}%</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">mAP@.50</div>
         </div>
         <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="p-4 rounded-full bg-amber-500/10 text-amber-500 mb-4">
               <Brain className="w-8 h-8" />
            </div>
            <div className="text-3xl font-bold text-white">{(metrics[metrics.length-1].loss).toFixed(4)}</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">Total Loss</div>
         </div>
         <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-500 mb-4">
               <Database className="w-8 h-8" />
            </div>
            <div className="text-3xl font-bold text-white">12.5k</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">Training Samples</div>
         </div>
         <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center">
            <div className="p-4 rounded-full bg-purple-500/10 text-purple-500 mb-4">
               <Zap className="w-8 h-8" />
            </div>
            <div className="text-3xl font-bold text-white">30s</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">Update Frequency</div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl h-[350px]">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-500" />
            Accuracy Progression (mAP)
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={metrics}>
              <defs>
                <linearGradient id="colorMap" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="epoch" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} domain={['dataMin - 0.05', 1]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                itemStyle={{ color: '#10b981' }}
              />
              <Area type="monotone" dataKey="mAP" stroke="#10b981" fillOpacity={1} fill="url(#colorMap)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl h-[350px]">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-red-500" />
            Training Loss Decay
          </h3>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={metrics}>
               <defs>
                <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="epoch" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                itemStyle={{ color: '#ef4444' }}
              />
              <Area type="monotone" dataKey="loss" stroke="#ef4444" fillOpacity={1} fill="url(#colorLoss)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
         <h3 className="font-bold mb-4">Training Console Log</h3>
         <div className="bg-black/50 rounded-xl p-4 mono text-[11px] text-emerald-400 space-y-1 h-32 overflow-auto custom-scrollbar border border-slate-800">
            <div>[INFO] Epoch {metrics[metrics.length-1].epoch}: Model weights successfully updated...</div>
            <div>[SYSTEM] Ingesting 14 new human-verified threat samples from Sector 4-B...</div>
            <div>[MODEL] YOLOv8 backbone fine-tuning in progress...</div>
            <div className="text-slate-500">[DEBUG] Learning Rate: 0.0001 (Cosine Decay applied)</div>
            <div>[INFO] Validation set evaluation: mAP@.5:0.95 = {(metrics[metrics.length-1].mAP * 0.75).toFixed(3)}</div>
            <div className="animate-pulse">_</div>
         </div>
      </div>
    </div>
  );
};

export default TrainingView;
