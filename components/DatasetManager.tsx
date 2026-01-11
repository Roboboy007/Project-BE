
import React, { useState } from 'react';
import { Database, Link as LinkIcon, Download, CheckCircle2, ShieldAlert, Cloud, ExternalLink } from 'lucide-react';

const DatasetManager: React.FC = () => {
  const [apiKey, setApiKey] = useState('');
  const [projectId, setProjectId] = useState('wildlife-weapons-v2');

  const datasets = [
    { name: 'Weapon Detection (Roboflow)', samples: 4500, status: 'Active', source: 'Roboflow' },
    { name: 'Human Forest Presence', samples: 3200, status: 'Synced', source: 'Kaggle' },
    { name: 'Infrared Night Vision', samples: 1800, status: 'Pending', source: 'Custom S3' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Data Hub Integration</h2>
        <p className="text-slate-400">Connect your Roboflow or Kaggle workspaces for automated dataset pipeline</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-400">
                <Cloud className="w-8 h-8" />
             </div>
             <div>
               <h3 className="font-bold text-lg">Roboflow Universe</h3>
               <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Workspace Connection</p>
             </div>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase px-1">API Key</label>
              <input 
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="rf_••••••••••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase px-1">Project Identifier</label>
              <input 
                type="text"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all"
              />
            </div>
            <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Establish Connection
            </button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl flex flex-col justify-center items-center text-center space-y-4">
          <Database className="w-16 h-16 text-slate-700" />
          <h3 className="font-bold text-xl">Cloud Auto-Sync</h3>
          <p className="text-sm text-slate-400">The system automatically downloads new annotated frames from Roboflow every 2 hours to keep the YOLOv8 model current.</p>
          <div className="w-full p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Next Sync</span>
            <span className="text-emerald-400 text-sm font-bold">1h 42m</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h3 className="font-bold">Active Training Datasets</h3>
          <button className="text-xs text-emerald-400 font-bold flex items-center gap-1 hover:underline">
            Browse Roboflow Universe <ExternalLink className="w-3 h-3" />
          </button>
        </div>
        <div className="divide-y divide-slate-800">
          {datasets.map((ds, idx) => (
            <div key={idx} className="p-6 flex items-center justify-between hover:bg-slate-800/20 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${ds.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-800 text-slate-500'}`}>
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-white">{ds.name}</div>
                  <div className="text-xs text-slate-500">{ds.source} • {ds.samples} annotated frames</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                 <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${
                   ds.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 
                   ds.status === 'Synced' ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'
                 }`}>
                   {ds.status}
                 </span>
                 <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
                   <Download className="w-4 h-4" />
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DatasetManager;
