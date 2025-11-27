import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import ResultDisplay from './components/ResultDisplay';
import { ArtStyle, LoadingState } from './types';
import { generateStylizedImage } from './services/gemini';
import { Wand2, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<ArtStyle | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setResultUrl(null); // Clear previous result
    setError(null);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setResultUrl(null);
    setError(null);
    setLoadingState('idle');
  };

  const handleGenerate = async () => {
    if (!selectedImage || !selectedStyle) return;

    setLoadingState('processing');
    setError(null);

    try {
      const generatedImage = await generateStylizedImage(
        selectedImage,
        selectedStyle,
        customPrompt
      );
      setResultUrl(generatedImage);
      setLoadingState('success');
    } catch (err: unknown) {
      console.error(err);
      setLoadingState('error');
      let errorMessage = "An unexpected error occurred.";
      if (err instanceof Error) {
        errorMessage = err.message;
        if (errorMessage.includes("API Key")) {
           errorMessage = "Invalid or missing API Key. Please check configuration.";
        }
      }
      setError(errorMessage);
    }
  };

  const isProcessing = loadingState === 'processing';

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-100 selection:bg-indigo-500/30">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Input Controls */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Step 1: Upload */}
            <section>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-700 text-xs text-slate-300">1</span>
                Upload Source
              </h2>
              <ImageUploader 
                onImageSelected={handleImageSelect}
                selectedImage={selectedImage}
                onClear={handleClearImage}
                disabled={isProcessing}
              />
            </section>

            {/* Step 2: Select Style */}
            <section>
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-700 text-xs text-slate-300">2</span>
                Choose Style
              </h2>
              <StyleSelector 
                selectedStyle={selectedStyle}
                onSelect={setSelectedStyle}
                disabled={isProcessing}
              />
            </section>

             {/* Optional: Custom Prompt */}
             <section className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                <label className="text-sm font-semibold text-slate-400 mb-2 block">
                  Optional: Add Details
                </label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="e.g., Make it darker, add more stars, use pastel colors..."
                  disabled={isProcessing}
                  className="w-full bg-slate-950/50 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none h-20 transition-all"
                />
             </section>

             {/* Generate Action */}
             <button
                onClick={handleGenerate}
                disabled={!selectedImage || !selectedStyle || isProcessing}
                className={`
                  w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-lg
                  ${!selectedImage || !selectedStyle 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                    : isProcessing 
                      ? 'bg-indigo-900/50 text-indigo-300 cursor-wait'
                      : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-1'
                  }
                `}
             >
                {isProcessing ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" />
                    Generate Artwork
                  </>
                )}
             </button>
             
             {!process.env.API_KEY && (
                <div className="flex items-start gap-3 p-4 bg-yellow-900/20 border border-yellow-700/50 rounded-lg text-yellow-200/80 text-sm">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <p>Warning: API Key not detected in environment variables. The app will likely fail to generate images.</p>
                </div>
             )}

          </div>

          {/* Right Column: Preview/Result */}
          <div className="lg:col-span-7 flex flex-col gap-6">
             <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-700 text-xs text-slate-300">3</span>
                Result
              </h2>
             
             <div className="sticky top-24">
               <ResultDisplay 
                 resultUrl={resultUrl}
                 loadingState={loadingState}
                 error={error}
               />
               
               {/* Tips / Info */}
               <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-800">
                    <h4 className="font-semibold text-slate-300 mb-2">How it works</h4>
                    <p className="text-sm text-slate-500">
                      We use Google's Gemini 2.5 Flash Image model to analyze your uploaded photo and reconstruct it entirely using the visual language of the selected art style.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-800">
                    <h4 className="font-semibold text-slate-300 mb-2">Best Results</h4>
                    <p className="text-sm text-slate-500">
                      Images with clear subjects and good lighting work best. The 'Oil Painting' and 'Watercolor' styles tend to produce the most consistent artistic results.
                    </p>
                  </div>
               </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
