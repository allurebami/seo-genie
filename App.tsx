import React, { useState } from 'react';
import { generateSeoData } from './services/geminiService';
import { SeoResult, LoadingState } from './types';
import SeoCard from './components/SeoCard';
import { 
  Search, 
  LinkIcon, 
  FileText, 
  Tag, 
  Heading, 
  Wand2, 
  AlertCircle, 
  Loader2 
} from './components/Icons';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [result, setResult] = useState<SeoResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!inputText.trim()) return;

    setLoadingState(LoadingState.LOADING);
    setErrorMsg(null);
    setResult(null);

    try {
      const data = await generateSeoData(inputText);
      setResult(data);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error) {
      console.error(error);
      setLoadingState(LoadingState.ERROR);
      setErrorMsg("Une erreur est survenue lors de la génération. Veuillez réessayer.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary-100 selection:text-primary-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary-600 p-2 rounded-lg">
              <Wand2 className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500">
              SEO Génie
            </h1>
          </div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Optimisez votre contenu en un clic
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Input */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <label htmlFor="articleContent" className="block text-sm font-semibold text-slate-700 mb-2">
                Votre Article
              </label>
              <div className="relative">
                <textarea
                  id="articleContent"
                  className="w-full h-96 p-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none transition-all text-sm leading-relaxed text-slate-700 placeholder:text-slate-400"
                  placeholder="Collez le contenu de votre article ici..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <div className="absolute bottom-4 right-4 text-xs text-slate-400 bg-white/80 px-2 py-1 rounded backdrop-blur-sm">
                  {inputText.length} caractères
                </div>
              </div>
              
              <div className="mt-6">
                <button
                  onClick={handleGenerate}
                  disabled={loadingState === LoadingState.LOADING || !inputText.trim()}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-white transition-all transform active:scale-[0.98] ${
                    loadingState === LoadingState.LOADING || !inputText.trim()
                      ? 'bg-slate-300 cursor-not-allowed'
                      : 'bg-primary-600 hover:bg-primary-700 shadow-lg shadow-primary-500/30'
                  }`}
                >
                  {loadingState === LoadingState.LOADING ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyse en cours...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5" />
                      Générer les Métatadonnées
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {loadingState === LoadingState.ERROR && (
              <div className="bg-red-50 text-red-700 p-4 rounded-xl flex items-center gap-3 border border-red-100 animate-pulse">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm font-medium">{errorMsg}</p>
              </div>
            )}
          </div>

          {/* Right Column: Output */}
          <div className="space-y-6">
            {loadingState === LoadingState.IDLE && (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                <Wand2 className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-center font-medium">Les résultats de l'analyse s'afficheront ici.</p>
                <p className="text-sm text-center mt-2 opacity-70">Collez votre texte à gauche pour commencer.</p>
              </div>
            )}

            {loadingState === LoadingState.LOADING && (
              <div className="space-y-4 animate-pulse">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white h-32 rounded-xl border border-slate-100 shadow-sm p-4">
                    <div className="h-4 bg-slate-100 rounded w-1/3 mb-4"></div>
                    <div className="space-y-2">
                      <div className="h-3 bg-slate-100 rounded w-full"></div>
                      <div className="h-3 bg-slate-100 rounded w-5/6"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {loadingState === LoadingState.SUCCESS && result && (
              <div className="space-y-4">
                <SeoCard 
                  title="Expression Clé Principale" 
                  icon={<Search size={18} />} 
                  content={result.mainKeyword}
                  delay={0}
                />
                
                <SeoCard 
                  title="Slug URL" 
                  icon={<LinkIcon size={18} />} 
                  content={result.slug}
                  delay={100}
                />
                
                <SeoCard 
                  title="Méta Description" 
                  icon={<FileText size={18} />} 
                  content={result.metaDescription}
                  delay={200}
                />
                
                <SeoCard 
                  title="Suggestions de Sous-titres (H2)" 
                  icon={<Heading size={18} />} 
                  content={result.subtitles}
                  delay={300}
                />
                
                <SeoCard 
                  title="Étiquettes / Tags" 
                  icon={<Tag size={18} />} 
                  content={result.tags}
                  isList={true}
                  delay={400}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Global Style for animations */}
      <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;