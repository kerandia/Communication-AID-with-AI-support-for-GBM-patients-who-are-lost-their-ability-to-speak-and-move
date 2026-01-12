import React, { useState, useEffect } from 'react';
import { predictSentences, speakText } from '../services/geminiService';
import { Send, Delete, Sparkles } from 'lucide-react';

const SmartType: React.FC = () => {
  const [input, setInput] = useState('');
  const [predictions, setPredictions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Debounce prediction
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (input.length >= 2) {
        setLoading(true);
        const results = await predictSentences(input);
        setPredictions(results);
        setLoading(false);
      } else {
        setPredictions([]);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [input]);

  const handleSpeak = (text: string) => {
    speakText(text);
    setInput('');
    setPredictions([]);
  };

  return (
    <div className="h-full flex flex-col bg-gray-950 p-4">
      {/* Input Area */}
      <div className="relative mb-6">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Buraya yazın..."
          className="w-full bg-gray-900 border-2 border-indigo-500/30 rounded-2xl p-4 text-2xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none h-32"
        />
        {input && (
          <button
            onClick={() => setInput('')}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white"
          >
            <Delete className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Predictions */}
      <div className="flex-1 overflow-y-auto">
        <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          Yapay Zeka Önerileri
        </h3>
        
        <div className="space-y-3">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-pulse text-indigo-400">Düşünüyor...</div>
            </div>
          ) : predictions.length > 0 ? (
            predictions.map((pred, idx) => (
              <button
                key={idx}
                onClick={() => handleSpeak(pred)}
                className="w-full text-left p-5 bg-gray-900 hover:bg-gray-800 border border-gray-800 rounded-xl transition-colors active:bg-indigo-900/20 group"
              >
                <p className="text-xl text-indigo-100 group-hover:text-white transition-colors">{pred}</p>
              </button>
            ))
          ) : (
             <div className="text-gray-600 text-center py-10 italic">
               Cümle önerileri için kelimeler yazın...
             </div>
          )}
        </div>
      </div>

      {/* Manual Send */}
      {input && (
        <button
          onClick={() => handleSpeak(input)}
          className="mt-4 w-full bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-xl font-bold text-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <Send className="w-6 h-6" />
          Yazılanı Söyle
        </button>
      )}
    </div>
  );
};

export default SmartType;