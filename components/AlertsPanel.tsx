
import React from 'react';
import { ShieldAlert, MapPin, Clock, CheckCircle, XCircle, MoreVertical, MessageSquare, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Detection } from '../types';

interface AlertsPanelProps {
  detections: Detection[];
  setDetections: React.Dispatch<React.SetStateAction<Detection[]>>;
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ detections, setDetections }) => {
  const updateStatus = (id: string, status: Detection['status']) => {
    setDetections(prev => prev.map(d => d.id === id ? { ...d, status } : d));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-black uppercase tracking-tight">Incident Reports</h2>
          <p className="text-sm text-slate-500 font-bold uppercase">Weapon Detection Audit & Verification</p>
        </div>
        <div className="flex gap-3">
           <button className="px-6 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">
             Export Forensics
           </button>
           <button className="px-6 py-2.5 bg-red-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-red-900/20 hover:bg-red-700 transition-all">
             Critical Summary
           </button>
        </div>
      </div>

      <div className="space-y-6">
        {detections.length === 0 ? (
          <div className="bg-slate-900/50 backdrop-blur-md border border-slate-800 p-24 rounded-3xl text-center border-dashed">
             <ShieldCheck className="w-16 h-16 text-slate-700 mx-auto mb-6" />
             <p className="text-slate-400 font-black uppercase tracking-widest">No Active Threat Vectors</p>
          </div>
        ) : (
          detections.map((d) => (
            <div 
              key={d.id} 
              className={`bg-slate-900/80 backdrop-blur-xl border-2 transition-all rounded-[2rem] overflow-hidden group ${
                d.status === 'PENDING' ? 'border-red-500/50 shadow-[0_0_40px_rgba(239,68,68,0.1)]' : 'border-slate-800'
              }`}
            >
              <div className="p-8 flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-80 aspect-video rounded-2xl bg-black flex items-center justify-center relative overflow-hidden shrink-0 ring-1 ring-slate-800 shadow-2xl">
                  <img src={`https://picsum.photos/600/400?random=${d.id}`} className={`w-full h-full object-cover transition-all duration-700 ${d.status === 'PENDING' ? 'scale-110' : 'grayscale group-hover:grayscale-0'}`} alt="Evidence" />
                  <div className={`absolute inset-0 ${d.status === 'PENDING' ? 'bg-red-500/10' : 'bg-slate-950/40'} mix-blend-overlay`} />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <div className="px-2 py-1 bg-red-600 text-[9px] font-black text-white rounded uppercase tracking-[0.2em] shadow-lg">Evidence #0{d.id.slice(-2)}</div>
                    {d.status === 'PENDING' && <div className="px-2 py-1 bg-white text-[9px] font-black text-red-600 rounded uppercase tracking-[0.2em] shadow-lg animate-pulse">Critical</div>}
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <h3 className="text-2xl font-black text-white flex items-center gap-3 uppercase tracking-tighter">
                          {d.label}
                          {d.status === 'PENDING' && <AlertTriangle className="w-6 h-6 text-red-500" />}
                        </h3>
                        <div className="flex flex-wrap gap-6 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                          <span className="flex items-center gap-2 px-3 py-1 bg-slate-950 rounded-full border border-slate-800"><MapPin className="w-3.5 h-3.5 text-red-500" /> {d.location}</span>
                          <span className="flex items-center gap-2 px-3 py-1 bg-slate-950 rounded-full border border-slate-800"><Clock className="w-3.5 h-3.5 text-red-500" /> {new Date(d.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                         <div className="text-right">
                            <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Confidence</div>
                            <div className={`text-2xl font-black ${d.confidence > 0.9 ? 'text-red-500' : 'text-amber-500'}`}>
                              {(d.confidence * 100).toFixed(1)}%
                            </div>
                         </div>
                         <button className="p-2 hover:bg-slate-800 rounded-xl text-slate-500 transition-colors"><MoreVertical className="w-6 h-6" /></button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-slate-800/50 pt-6">
                    <div className="flex gap-3">
                      <button 
                        onClick={() => updateStatus(d.id, 'VERIFIED')}
                        className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          d.status === 'VERIFIED' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' : 'bg-slate-950 border border-slate-800 text-slate-500 hover:text-white'
                        }`}
                      >
                        <CheckCircle className="w-4 h-4" /> Valid Threat
                      </button>
                      <button 
                        onClick={() => updateStatus(d.id, 'FALSE_POSITIVE')}
                        className={`flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          d.status === 'FALSE_POSITIVE' ? 'bg-slate-700 text-white' : 'bg-slate-950 border border-slate-800 text-slate-500 hover:text-white'
                        }`}
                      >
                        <XCircle className="w-4 h-4" /> False Positive
                      </button>
                    </div>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-red-600/10 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all">
                      <MessageSquare className="w-4 h-4" />
                      Tactical Dispatch
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;
