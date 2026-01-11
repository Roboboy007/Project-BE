
import React, { useState, useCallback } from 'react';
import { Upload, Image as ImageIcon, Zap, ShieldAlert, Crosshair, RefreshCw, Layers, CheckCircle, Target, Search } from 'lucide-react';
import { Detection } from '../types';

interface ImageAnalysisProps {
  onDetection: (detection: Detection) => void;
}

interface MockBox {
  label: string;
  confidence: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

const ImageAnalysis: React.FC<ImageAnalysisProps> = ({ onDetection }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<MockBox[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target?.result as string);
      setResults([]);
      runInference();
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const runInference = () => {
    setIsAnalyzing(true);
    // Simulate high-end GPU processing
    setTimeout(() => {
      const weaponTypes = [
        { label: 'Assault Rifle', confidence: 0.982 },
        { label: 'Semi-Auto Pistol', confidence: 0.941 },
        { label: 'Concealed Blade', confidence: 0.887 },
        { label: 'Weaponized Object', confidence: 0.812 }
      ];
      
      const count = Math.floor(Math.random() * 2) + 1;
      const mockDetections: MockBox[] = Array.from({ length: count }).map((_, i) => {
        const type = weaponTypes[Math.floor(Math.random() * weaponTypes.length)];
        return {
          label: type.label,
          confidence: type.confidence,
          x: 15 + Math.random() * 50,
          y: 15 + Math.random() * 40,
          w: 20 + Math.random() * 20,
          h: 30 + Math.random() * 30
        };
      });

      setResults(mockDetections);
      setIsAnalyzing(false);

      mockDetections.forEach(det => {
        onDetection({
          id: `manual-${Math.random().toString(36).substr(2, 5)}`,
          label: det.label,
          confidence: det.confidence,
          timestamp: new Date().toISOString(),
          location: 'Forensic Lab Upload',
          status: 'PENDING'
        });
      });
    }, 2400);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-3xl font-black uppercase tracking-tight">Forensic Analysis</h2>
          <p className="text-sm text-slate-500 font-bold">YOLOv8x Deep Scan Engine</p>
        </div>
        <div className="flex gap-3">
          {image && (
            <button 
              onClick={() => { setImage(null); setResults([]); }}
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 transition-all text-slate-400 font-black text-xs uppercase"
            >
              <RefreshCw className="w-4 h-4" />
              Reset Buffer
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        <div className="flex-[3] relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 flex items-center justify-center group shadow-2xl">
          {!image ? (
            <label 
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`w-full h-full flex flex-col items-center justify-center gap-6 cursor-pointer transition-all duration-500 ${
                dragActive ? 'bg-red-500/10 border-2 border-dashed border-red-500 shadow-[inset_0_0_50px_rgba(239,68,68,0.2)]' : 'hover:bg-slate-900/50'
              }`}
            >
              <input type="file" className="hidden" onChange={(e) => e.target.files && handleFile(e.target.files[0])} accept="image/*" />
              <div className="relative">
                <div className="absolute inset-0 bg-red-500/20 blur-2xl rounded-full" />
                <div className="relative p-8 bg-slate-900 rounded-3xl text-slate-600 group-hover:text-red-500 transition-all border-2 border-slate-800 group-hover:border-red-500/50 group-hover:scale-110">
                  <Upload className="w-12 h-12" />
                </div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-xl font-black text-white uppercase tracking-widest">Load Threat Evidence</p>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Raw Image Ingestion Port</p>
              </div>
            </label>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center p-12 bg-black/40">
              {/* Camera Grid Lines */}
              <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
              
              <img src={image} className={`max-w-full max-h-full rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-1000 ${isAnalyzing ? 'brightness-[0.3] blur-[2px]' : 'brightness-100'}`} alt="Analyze" />
              
              <div className="absolute inset-0 pointer-events-none">
                {isAnalyzing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-full h-[3px] bg-red-500 shadow-[0_0_30px_#ef4444] absolute top-0 animate-[scan_1.5s_linear_infinite]" />
                    <div className="px-8 py-4 bg-red-950/80 backdrop-blur-xl rounded-2xl border border-red-500/30 flex items-center gap-4 threat-pulse">
                       <Search className="w-6 h-6 text-red-500 animate-spin" />
                       <span className="text-sm font-black tracking-[0.2em] text-red-500 uppercase">Analyzing Pixels...</span>
                    </div>
                  </div>
                )}

                {!isAnalyzing && results.map((box, i) => (
                  <div 
                    key={i} 
                    className="absolute border-2 border-red-500 bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-in zoom-in duration-500"
                    style={{
                      left: `${box.x}%`,
                      top: `${box.y}%`,
                      width: `${box.w}%`,
                      height: `${box.h}%`
                    }}
                  >
                    <div className="absolute -top-7 left-0 px-3 py-1 bg-red-600 text-[10px] font-black text-white uppercase tracking-wider shadow-lg flex items-center gap-2">
                      <Target className="w-3 h-3" />
                      {box.label} {(box.confidence * 100).toFixed(1)}%
                    </div>
                    {/* Corner Crosshairs */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-white" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-white" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="w-full lg:w-96 bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col gap-8 shadow-2xl">
           <div>
             <h3 className="text-xl font-black flex items-center gap-3 uppercase tracking-tight">
               <Crosshair className="w-6 h-6 text-red-500" />
               Threat Extraction
             </h3>
             <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-black mt-2">Classified Identifiers</p>
           </div>

           <div className="flex-1 space-y-4 overflow-auto pr-2 custom-scrollbar">
             {!image ? (
               <div className="h-full flex flex-col items-center justify-center text-center opacity-20 space-y-4">
                 <Target className="w-16 h-16" />
                 <p className="text-xs font-black uppercase tracking-widest">Awaiting Feed Ingestion</p>
               </div>
             ) : isAnalyzing ? (
               Array.from({ length: 2 }).map((_, i) => (
                 <div key={i} className="h-24 bg-slate-950/50 rounded-2xl animate-pulse border border-slate-800" />
               ))
             ) : results.length > 0 ? (
                results.map((box, i) => (
                  <div key={i} className="p-5 rounded-2xl border-2 border-red-500/20 bg-red-500/5 hover:bg-red-500/10 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-red-500">
                        {box.label}
                      </span>
                      <ShieldAlert className="w-5 h-5 text-red-500" />
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="text-3xl font-black text-white">{(box.confidence * 100).toFixed(1)}%</div>
                      <div className="text-[10px] text-slate-500 font-black uppercase">Accuracy</div>
                    </div>
                    <div className="mt-4 w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                       <div 
                        className="h-full bg-red-600 shadow-[0_0_8px_#ef4444]" 
                        style={{ width: `${box.confidence * 100}%` }} 
                       />
                    </div>
                  </div>
                ))
             ) : (
               <div className="p-8 bg-slate-950 rounded-2xl border border-slate-800 text-center space-y-2">
                 <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto" />
                 <p className="text-xs text-slate-500 font-black uppercase">No Threats Identified</p>
               </div>
             )}
           </div>

           <div className="pt-6 border-t border-slate-800 space-y-5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Backbone</span>
                <span className="text-xs font-bold text-white">YOLOv8-X Large</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Inference State</span>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-black rounded uppercase">Optimized</span>
              </div>
              <button className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl shadow-red-900/20">
                Log to Evidence Cache
              </button>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          from { top: -5%; }
          to { top: 105%; }
        }
      `}</style>
    </div>
  );
};

export default ImageAnalysis;
