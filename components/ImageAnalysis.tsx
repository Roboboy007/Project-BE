
import React, { useState, useCallback } from 'react';
import { Upload, Image as ImageIcon, Zap, ShieldAlert, Crosshair, RefreshCw, Layers, CheckCircle } from 'lucide-react';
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
    // Simulate YOLOv8 processing time
    setTimeout(() => {
      const mockDetections: MockBox[] = [
        { label: 'Firearm', confidence: 0.942, x: 20, y: 30, w: 40, h: 50 },
        { label: 'Human', confidence: 0.885, x: 65, y: 25, w: 25, h: 60 }
      ];
      setResults(mockDetections);
      setIsAnalyzing(false);

      // Trigger global detection logic
      mockDetections.forEach(det => {
        onDetection({
          id: Math.random().toString(36).substr(2, 9),
          label: det.label,
          confidence: det.confidence,
          timestamp: new Date().toISOString(),
          location: 'Manual Upload - Forensic Unit',
          status: 'PENDING'
        });
      });
    }, 2000);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Image Analysis</h2>
          <p className="text-sm text-slate-500">Manual YOLOv8 Object Detection Sandbox</p>
        </div>
        <div className="flex gap-3">
          {image && (
            <button 
              onClick={() => { setImage(null); setResults([]); }}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-medium">Clear Canvas</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        {/* Main Analysis Viewport */}
        <div className="flex-[2] relative bg-slate-950 rounded-3xl overflow-hidden border border-slate-800 flex items-center justify-center group">
          {!image ? (
            <label 
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`w-full h-full flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-300 ${
                dragActive ? 'bg-emerald-500/5 border-2 border-dashed border-emerald-500' : 'hover:bg-slate-900'
              }`}
            >
              <input type="file" className="hidden" onChange={(e) => e.target.files && handleFile(e.target.files[0])} accept="image/*" />
              <div className="p-6 bg-slate-900 rounded-full text-slate-600 group-hover:text-emerald-500 transition-colors border border-slate-800 group-hover:border-emerald-500/30">
                <Upload className="w-10 h-10" />
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-300">Upload Image for Detection</p>
                <p className="text-sm text-slate-500">Drag and drop or click to browse</p>
              </div>
              <div className="mt-4 flex gap-2">
                 <span className="px-2 py-1 bg-slate-900 rounded text-[10px] text-slate-500 font-bold border border-slate-800">PNG</span>
                 <span className="px-2 py-1 bg-slate-900 rounded text-[10px] text-slate-500 font-bold border border-slate-800">JPG</span>
                 <span className="px-2 py-1 bg-slate-900 rounded text-[10px] text-slate-500 font-bold border border-slate-800">WEBP</span>
              </div>
            </label>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center p-8 bg-[#020617]">
              <img src={image} className={`max-w-full max-h-full rounded-lg shadow-2xl transition-all duration-700 ${isAnalyzing ? 'brightness-50 grayscale' : 'brightness-100'}`} alt="Analyze" />
              
              {/* Analysis Overlay UI */}
              <div className="absolute inset-0 pointer-events-none">
                {isAnalyzing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-full h-[2px] bg-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.8)] absolute top-0 animate-[scan_2s_linear_infinite]" />
                    <div className="px-6 py-3 bg-black/80 backdrop-blur-md rounded-2xl border border-emerald-500/20 flex items-center gap-3">
                       <Zap className="w-5 h-5 text-emerald-500 animate-pulse" />
                       <span className="text-sm font-bold tracking-widest text-emerald-500 uppercase">YOLOv8x Inference Engine Running...</span>
                    </div>
                  </div>
                )}

                {!isAnalyzing && results.map((box, i) => (
                  <div 
                    key={i} 
                    className={`absolute border-2 transition-all duration-500 animate-in fade-in zoom-in duration-300 ${
                      box.label === 'Firearm' ? 'border-red-500 bg-red-500/10' : 'border-blue-500 bg-blue-500/10'
                    }`}
                    style={{
                      left: `${box.x}%`,
                      top: `${box.y}%`,
                      width: `${box.w}%`,
                      height: `${box.h}%`
                    }}
                  >
                    <div className={`absolute -top-6 left-0 px-2 py-0.5 rounded-t text-[10px] font-bold text-white whitespace-nowrap ${
                      box.label === 'Firearm' ? 'bg-red-500' : 'bg-blue-500'
                    }`}>
                      {box.label} {(box.confidence * 100).toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Results Panel */}
        <div className="w-full lg:w-80 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col gap-6">
           <div>
             <h3 className="text-lg font-bold flex items-center gap-2">
               <Layers className="w-5 h-5 text-emerald-500" />
               Inference Results
             </h3>
             <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">Detection Log</p>
           </div>

           <div className="flex-1 space-y-3 overflow-auto">
             {!image ? (
               <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                 <ImageIcon className="w-12 h-12 mb-2" />
                 <p className="text-xs font-medium">Waiting for input image...</p>
               </div>
             ) : isAnalyzing ? (
               Array.from({ length: 2 }).map((_, i) => (
                 <div key={i} className="h-16 bg-slate-950/50 rounded-xl animate-pulse border border-slate-800" />
               ))
             ) : results.length > 0 ? (
                results.map((box, i) => (
                  <div key={i} className={`p-4 rounded-2xl border transition-all ${
                    box.label === 'Firearm' ? 'bg-red-500/5 border-red-500/20' : 'bg-blue-500/5 border-blue-500/20'
                  }`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-xs font-bold uppercase tracking-tighter ${box.label === 'Firearm' ? 'text-red-400' : 'text-blue-400'}`}>
                        {box.label}
                      </span>
                      <CheckCircle className={`w-4 h-4 ${box.label === 'Firearm' ? 'text-red-500' : 'text-blue-500'}`} />
                    </div>
                    <div className="flex justify-between items-end">
                      <div className="text-xl font-bold text-white">{(box.confidence * 100).toFixed(1)}%</div>
                      <div className="text-[10px] text-slate-500 font-medium">Confidence Score</div>
                    </div>
                    <div className="mt-2 w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                       <div 
                        className={`h-full ${box.label === 'Firearm' ? 'bg-red-500' : 'bg-blue-500'}`} 
                        style={{ width: `${box.confidence * 100}%` }} 
                       />
                    </div>
                  </div>
                ))
             ) : (
               <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800 text-center">
                 <p className="text-xs text-slate-500">No objects detected.</p>
               </div>
             )}
           </div>

           <div className="pt-4 border-t border-slate-800 space-y-4">
              <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                <span>Processing Latency</span>
                <span className="text-emerald-400">12.4ms</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase text-slate-500">
                <span>Model Version</span>
                <span className="text-slate-300">v8.2.14-large</span>
              </div>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          from { top: 0; }
          to { top: 100%; }
        }
      `}</style>
    </div>
  );
};

export default ImageAnalysis;
