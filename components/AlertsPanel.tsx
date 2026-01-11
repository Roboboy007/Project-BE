
import React from 'react';
import { ShieldAlert, MapPin, Clock, CheckCircle, XCircle, MoreVertical, MessageSquare } from 'lucide-react';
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
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Threat Reports</h2>
          <p className="text-sm text-slate-500">Incident history and verification center</p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-sm font-bold text-slate-300">
             Export CSV
           </button>
           <button className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold">
             Generate PDF Summary
           </button>
        </div>
      </div>

      <div className="space-y-4">
        {detections.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 p-12 rounded-3xl text-center">
             <ShieldAlert className="w-12 h-12 text-slate-700 mx-auto mb-4" />
             <p className="text-slate-500 font-medium">No active threat reports for the last 24 hours.</p>
          </div>
        ) : (
          detections.map((d) => (
            <div 
              key={d.id} 
              className={`bg-slate-900 border transition-all rounded-3xl overflow-hidden ${
                d.status === 'PENDING' ? 'border-red-500/30 ring-1 ring-red-500/10' : 'border-slate-800'
              }`}
            >
              <div className="p-6 flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-64 aspect-video rounded-2xl bg-slate-950 flex items-center justify-center relative overflow-hidden shrink-0 border border-slate-800">
                  <img src={`https://picsum.photos/400/225?random=${d.id}`} className="w-full h-full object-cover" alt="Event Capture" />
                  <div className="absolute inset-0 bg-red-500/10 mix-blend-overlay" />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-red-600 text-[9px] font-bold text-white rounded uppercase">Event Snap</div>
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                          {d.label}
                          {d.status === 'PENDING' && <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                          <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {d.location}</span>
                          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {new Date(d.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                         <div className="text-right">
                            <div className="text-[10px] font-bold text-slate-500 uppercase">Certainty</div>
                            <div className={`text-lg font-bold ${d.confidence > 0.9 ? 'text-emerald-400' : 'text-amber-400'}`}>
                              {(d.confidence * 100).toFixed(1)}%
                            </div>
                         </div>
                         <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-500"><MoreVertical className="w-5 h-5" /></button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
                    <div className="flex gap-2">
                      <button 
                        onClick={() => updateStatus(d.id, 'VERIFIED')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          d.status === 'VERIFIED' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20' : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <CheckCircle className="w-3.5 h-3.5" /> VERIFIED
                      </button>
                      <button 
                        onClick={() => updateStatus(d.id, 'FALSE_POSITIVE')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                          d.status === 'FALSE_POSITIVE' ? 'bg-red-500/20 text-red-400 border border-red-500/20' : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5" /> FALSE POSITIVE
                      </button>
                    </div>
                    <button className="flex items-center gap-2 text-xs font-bold text-emerald-500 hover:underline">
                      <MessageSquare className="w-3.5 h-3.5" />
                      Notify Forest Ranger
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
