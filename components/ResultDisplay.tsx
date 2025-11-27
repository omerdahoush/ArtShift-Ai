import React from 'react';
import { Download, Sparkles, AlertCircle } from 'lucide-react';
import { LoadingState } from '../types';

interface ResultDisplayProps {
  resultUrl: string | null;
  loadingState: LoadingState;
  error: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ resultUrl, loadingState, error }) => {
  const handleDownload = () => {
    if (resultUrl) {
      const link = document.createElement('a');
      link.href = resultUrl;
      link.download = `artshift-generated-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (error) {
    return (
      <div className="w-full h-64 md:h-[400px] rounded-2xl bg-red-900/10 border border-red-900/50 flex flex-col items-center justify-center p-8 text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold text-red-400 mb-2">Generation Failed</h3>
        <p className="text-red-300/70 text-sm max-w-md">{error}</p>
      </div>
    );
  }

  if (loadingState === 'processing') {
    return (
      <div className="w-full h-64 md:h-[400px] rounded-2xl bg-slate-800/30 border border-slate-700 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(99,102,241,0.3)_360deg)] animate-spin-slow rounded-full opacity-30" />
        </div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin mb-6" />
          <h3 className="text-xl font-bold text-white animate-pulse">Creating Masterpiece...</h3>
          <p className="text-slate-400 mt-2 text-sm">Applying artistic style</p>
        </div>
      </div>
    );
  }

  if (resultUrl) {
    return (
      <div className="relative group w-full h-auto min-h-[300px] md:h-[400px] bg-slate-950 rounded-2xl overflow-hidden border-2 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
        <img 
          src={resultUrl} 
          alt="Generated Artwork" 
          className="w-full h-full object-contain"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
           <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
           >
             <Download className="w-5 h-5" />
             Download Artwork
           </button>
        </div>

        <div className="absolute top-4 left-4 px-3 py-1 bg-indigo-600/90 backdrop-blur-md rounded-full text-xs font-bold text-white shadow-lg border border-indigo-400/30 flex items-center gap-2">
          <Sparkles className="w-3 h-3" />
          Generated Result
        </div>
      </div>
    );
  }

  // Idle State
  return (
    <div className="w-full h-64 md:h-[400px] rounded-2xl bg-slate-900/50 border border-slate-800 border-dashed flex flex-col items-center justify-center text-slate-600">
      <Sparkles className="w-12 h-12 mb-4 opacity-20" />
      <p className="text-sm font-medium">Your masterpiece will appear here</p>
    </div>
  );
};

export default ResultDisplay;
