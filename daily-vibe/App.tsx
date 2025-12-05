import React, { useState, useEffect } from 'react';
import LionRabbit from './components/LionRabbit';
import CoffeeMachine from './components/CoffeeMachine';
import NewsSection from './components/NewsSection';
import { AFFIRMATIONS, getRandomAffirmation, MAX_DAILY_CLICKS } from './constants';
import { DailyState } from './types';
import { Coffee, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [dailyState, setDailyState] = useState<DailyState>({
    count: 0,
    date: new Date().toLocaleDateString(),
    generatedAffirmations: []
  });
  
  const [currentAffirmation, setCurrentAffirmation] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Load state from local storage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('dailyVibeState');
    const today = new Date().toLocaleDateString();

    if (savedState) {
      const parsed: DailyState = JSON.parse(savedState);
      if (parsed.date === today) {
        setDailyState(parsed);
      } else {
        // Reset for new day
        const newState = { count: 0, date: today, generatedAffirmations: [] };
        setDailyState(newState);
        localStorage.setItem('dailyVibeState', JSON.stringify(newState));
      }
    } else {
      const newState = { count: 0, date: today, generatedAffirmations: [] };
      setDailyState(newState);
      localStorage.setItem('dailyVibeState', JSON.stringify(newState));
    }
  }, []);

  const handleBrew = () => {
    if (dailyState.count >= MAX_DAILY_CLICKS) return;

    // Get random affirmation excluding ones used today (if we tracked indices properly, simplified here)
    const { text } = getRandomAffirmation([]); 
    
    const newState = {
      ...dailyState,
      count: dailyState.count + 1,
      generatedAffirmations: [...dailyState.generatedAffirmations, { id: Date.now(), text, category: 'work' as const }] // Simplified cat
    };

    setDailyState(newState);
    localStorage.setItem('dailyVibeState', JSON.stringify(newState));
    
    setCurrentAffirmation(text);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setCurrentAffirmation(null);
  };

  const remaining = MAX_DAILY_CLICKS - dailyState.count;

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f0eb] font-sans text-starbucks-dark">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 px-6 sticky top-0 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-starbucks-green p-2 rounded-full text-white">
              <Coffee size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-wider text-starbucks-green">Daily Vibe</h1>
          </div>
          <div className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
            今日剩余: <span className="text-starbucks-green font-bold text-sm">{remaining}</span> / {MAX_DAILY_CLICKS}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center">
        
        {/* Hero Section: Rabbit + Machine */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center justify-items-center mb-16">
          
          {/* Left: Character */}
          <div className="flex flex-col items-center">
             <div className="mb-6 relative">
                <div className="absolute inset-0 bg-starbucks-light rounded-full blur-3xl opacity-30 transform scale-150"></div>
                <LionRabbit />
             </div>
             <p className="text-sm text-gray-500 italic mt-4 max-w-xs text-center">
               "Hi, I'm your Vibe Keeper. Click me!"
             </p>
          </div>

          {/* Right: Interaction */}
          <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-xl border border-gray-100 w-full max-w-sm">
             <CoffeeMachine 
               onBrew={handleBrew} 
               disabled={remaining <= 0}
             />
          </div>

        </div>

        {/* Generated Card Modal Overlay */}
        {showModal && currentAffirmation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={closeModal}>
            <div 
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fade-in border-t-8 border-starbucks-green transform transition-all scale-100" 
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                ✕
              </button>

              <div className="text-center">
                <div className="w-16 h-16 bg-starbucks-light rounded-full flex items-center justify-center mx-auto mb-6 text-starbucks-green">
                  <Coffee size={32} />
                </div>
                
                <h3 className="text-starbucks-green text-sm font-bold tracking-widest uppercase mb-4">
                  Today's Vibe
                </h3>
                
                <p className="text-xl md:text-2xl font-serif text-gray-800 leading-relaxed mb-8">
                  “{currentAffirmation}”
                </p>
                
                <div className="flex justify-center">
                  <button 
                    onClick={closeModal}
                    className="flex items-center gap-2 text-sm text-starbucks-green hover:underline font-medium"
                  >
                     收下这份祝福 <RotateCcw size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* News Section */}
        <NewsSection />

      </main>

      {/* Footer */}
      <footer className="bg-starbucks-dark text-white/80 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm mb-2">Daily Vibe &copy; {new Date().getFullYear()}</p>
          <p className="text-xs text-white/50">
            Replenish your soul, one cup at a time.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default App;
