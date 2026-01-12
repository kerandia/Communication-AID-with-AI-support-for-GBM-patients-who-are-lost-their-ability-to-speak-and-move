import React from 'react';
import { speakText } from '../services/geminiService';
import { QuickPhrase } from '../types';
import { Droplets, Thermometer, User, Heart, ThumbsUp, ThumbsDown, AlertCircle, Coffee, MessageCircle } from 'lucide-react';

// Phrases designed for an intelligent adult male
const PHRASES: QuickPhrase[] = [
  { id: '1', label: 'Evet', text: 'Evet, katılıyorum.', icon: 'ThumbsUp', category: 'social' },
  { id: '2', label: 'Hayır', text: 'Hayır, bunu tercih etmem.', icon: 'ThumbsDown', category: 'social' },
  { id: '3', label: 'Su', text: 'Biraz su rica edebilir miyim?', icon: 'Droplets', category: 'needs' },
  { id: '4', label: 'Ağrı', text: 'Ağrım var, desteğe ihtiyacım olabilir.', icon: 'AlertCircle', category: 'medical' },
  { id: '5', label: 'Üşüdüm', text: 'Biraz üşüdüm, yardımcı olur musun?', icon: 'Thermometer', category: 'needs' },
  { id: '6', label: 'Sıcak', text: 'Burası çok sıcak, hava alabilir miyiz?', icon: 'Thermometer', category: 'needs' },
  { id: '7', label: 'Lavabo', text: 'Lavaboya gitmem gerekiyor.', icon: 'User', category: 'needs' },
  { id: '8', label: 'Teşekkür', text: 'Her şey için teşekkür ederim, seni seviyorum.', icon: 'Heart', category: 'social' },
  { id: '9', label: 'Nasılsın?', text: 'Sen nasılsın? Günün nasıl geçiyor?', icon: 'MessageCircle', category: 'social' }, // Reciprocal conversation
];

const IconMap: Record<string, React.FC<any>> = {
  ThumbsUp, ThumbsDown, Droplets, AlertCircle, Thermometer, User, Heart, Coffee, MessageCircle
};

const PhraseBoard: React.FC = () => {
  const handleSpeak = (text: string) => {
    speakText(text);
  };

  return (
    <div className="h-full overflow-y-auto p-4 bg-gray-950">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 h-full content-start">
        {PHRASES.map((phrase) => {
          const Icon = IconMap[phrase.icon];
          const colorClass = 
            phrase.category === 'medical' ? 'bg-red-900/30 border-red-500/50 text-red-100 hover:bg-red-900/50' :
            phrase.category === 'needs' ? 'bg-blue-900/30 border-blue-500/50 text-blue-100 hover:bg-blue-900/50' :
            'bg-emerald-900/30 border-emerald-500/50 text-emerald-100 hover:bg-emerald-900/50';

          return (
            <button
              key={phrase.id}
              onClick={() => handleSpeak(phrase.text)}
              className={`
                ${colorClass}
                border-2 rounded-2xl p-4 flex flex-col items-center justify-center gap-3
                aspect-square shadow-lg transition-all active:scale-95 touch-manipulation
              `}
            >
              {Icon && <Icon className="w-10 h-10 sm:w-12 sm:h-12 opacity-90" />}
              <span className="text-xl sm:text-2xl font-bold text-center leading-tight">
                {phrase.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PhraseBoard;