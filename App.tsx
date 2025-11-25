import React, { useState, useEffect } from 'react';
import { INITIAL_PIZZA_STATE, INITIAL_STYLE_STATE } from './constants';
import { PizzaSpecial, StyleSettings, CaptionResult, SavedCaption } from './types';
import { generateCaptions } from './services/geminiService';
import { InputForm } from './components/InputForm';
import { StyleControls } from './components/StyleControls';
import { CaptionResultCard } from './components/CaptionResultCard';
import { SavedCaptionsDrawer } from './components/SavedCaptionsDrawer';
import { Sparkles, History, Flame, Pizza, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [pizzaData, setPizzaData] = useState<PizzaSpecial>(INITIAL_PIZZA_STATE);
  const [styleSettings, setStyleSettings] = useState<StyleSettings>(INITIAL_STYLE_STATE);
  const [results, setResults] = useState<CaptionResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedCaptions, setSavedCaptions] = useState<SavedCaption[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Load saved captions from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('sliceSocial_saved');
    if (saved) {
      setSavedCaptions(JSON.parse(saved));
    }
  }, []);

  // Save to local storage whenever savedCaptions changes
  useEffect(() => {
    localStorage.setItem('sliceSocial_saved', JSON.stringify(savedCaptions));
  }, [savedCaptions]);

  const handlePizzaChange = (field: keyof PizzaSpecial, value: string) => {
    setPizzaData(prev => ({ ...prev, [field]: value }));
  };

  const handleGenerate = async () => {
    if (!pizzaData.name || !pizzaData.ingredients) {
      setError("Please fill in the Pizza Name and Ingredients to get started!");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const generated = await generateCaptions(pizzaData, styleSettings);
      setResults(generated);
    } catch (err) {
      setError("Oops! The oven is overheating. Please try again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCaption = (caption: CaptionResult) => {
    const newSaved: SavedCaption = {
      ...caption,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    // Avoid duplicates
    if (!savedCaptions.some(c => c.content === caption.content)) {
      setSavedCaptions(prev => [newSaved, ...prev]);
    }
  };

  const handleRemoveSaved = (id: string) => {
    setSavedCaptions(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-orange-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-pizza-red p-2 rounded-lg text-white">
              <Pizza className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-display text-gray-900 tracking-tight">SliceSocial</h1>
          </div>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-pizza-red transition-colors bg-orange-50 px-4 py-2 rounded-full"
          >
            <History className="w-4 h-4" />
            Saved ({savedCaptions.length})
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input Controls */}
          <div className="lg:col-span-5 space-y-6">
            <InputForm data={pizzaData} onChange={handlePizzaChange} />
            <StyleControls settings={styleSettings} onChange={setStyleSettings} />
            
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-pizza-red text-white text-xl font-display py-4 rounded-xl shadow-lg shadow-orange-200 hover:shadow-orange-300 hover:-translate-y-1 transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex justify-center items-center gap-3"
            >
              {loading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Baking Captions...
                </>
              ) : (
                <>
                  <Flame className="w-6 h-6 fill-current" />
                  Generate Fresh Captions
                </>
              )}
            </button>
            {error && (
              <div className="bg-red-50 text-red-500 p-4 rounded-xl text-center text-sm font-medium">
                {error}
              </div>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7">
            {results.length > 0 ? (
              <div className="space-y-6 animate-fadeIn">
                 <div className="flex justify-between items-end border-b border-orange-200 pb-4">
                    <div>
                      <h2 className="text-3xl font-display text-gray-800">Fresh Out The Oven</h2>
                      <p className="text-gray-500">Select your favorite to copy or save.</p>
                    </div>
                    <button 
                      onClick={handleGenerate} 
                      disabled={loading}
                      className="text-sm font-bold text-pizza-red hover:text-orange-600 flex items-center gap-1"
                    >
                      <Sparkles className="w-4 h-4" />
                      Regenerate
                    </button>
                 </div>
                 
                 <div className="grid gap-4">
                   {results.map((caption, index) => (
                     <CaptionResultCard 
                        key={index} 
                        caption={caption} 
                        onSave={handleSaveCaption}
                      />
                   ))}
                 </div>
              </div>
            ) : (
              // Empty State
              <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-white rounded-3xl border-2 border-dashed border-orange-200 opacity-60">
                <div className="bg-orange-100 p-6 rounded-full mb-6">
                  <Pizza className="w-12 h-12 text-pizza-orange" />
                </div>
                <h3 className="text-xl font-bold text-gray-400 mb-2">Ready to cook?</h3>
                <p className="text-gray-400 max-w-xs mx-auto">
                  Fill in your daily special details on the left and hit generate to get 5 fresh caption options.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <SavedCaptionsDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        savedCaptions={savedCaptions}
        onRemove={handleRemoveSaved}
      />
    </div>
  );
};

export default App;