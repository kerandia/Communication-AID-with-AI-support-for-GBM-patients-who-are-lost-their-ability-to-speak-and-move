import React, { useState } from 'react';
import { Eye, Grid, Type, Activity } from 'lucide-react';
import VisionSpeaker from './components/VisionSpeaker';
import PhraseBoard from './components/PhraseBoard';
import SmartType from './components/SmartType';
import { AppMode } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.VISION);

  const renderContent = () => {
    switch (mode) {
      case AppMode.VISION:
        return <VisionSpeaker />;
      case AppMode.BOARD:
        return <PhraseBoard />;
      case AppMode.TYPE:
        return <SmartType />;
      default:
        return <VisionSpeaker />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-black text-white font-sans max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-gray-800">
      {/* Header */}
      <header className="h-16 px-6 flex items-center justify-between bg-gray-900/80 backdrop-blur-md border-b border-gray-800 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-gray-100">VoiceBridge</h1>
        </div>
        <div className="text-xs font-medium px-2 py-1 bg-green-900/30 text-green-400 rounded border border-green-500/20">
          Çevrimiçi
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden relative">
        {renderContent()}
      </main>

      {/* Navigation - Bottom Sticky */}
      <nav className="h-20 bg-gray-900 border-t border-gray-800 flex items-center justify-around px-2 pb-2">
        <NavButton 
          active={mode === AppMode.VISION} 
          onClick={() => setMode(AppMode.VISION)} 
          icon={Eye} 
          label="Gör" 
        />
        <NavButton 
          active={mode === AppMode.BOARD} 
          onClick={() => setMode(AppMode.BOARD)} 
          icon={Grid} 
          label="Hızlı" 
        />
        <NavButton 
          active={mode === AppMode.TYPE} 
          onClick={() => setMode(AppMode.TYPE)} 
          icon={Type} 
          label="Yaz" 
        />
      </nav>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.FC<any>;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon: Icon, label }) => {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center w-full h-full gap-1 transition-all duration-200
        ${active ? 'text-indigo-400' : 'text-gray-500 hover:text-gray-300'}
      `}
    >
      <div className={`
        p-2 rounded-xl transition-all duration-200
        ${active ? 'bg-indigo-900/30 translate-y-[-2px]' : 'bg-transparent'}
      `}>
        <Icon className={`w-7 h-7 ${active ? 'stroke-2' : 'stroke-[1.5]'}`} />
      </div>
      <span className={`text-xs font-medium ${active ? 'opacity-100' : 'opacity-70'}`}>
        {label}
      </span>
    </button>
  );
};

export default App;