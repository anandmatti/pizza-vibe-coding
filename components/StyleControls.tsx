import React from 'react';
import { StyleSettings, BrandVoice } from '../types';
import { Sliders, Sparkles, Zap } from 'lucide-react';

interface StyleControlsProps {
  settings: StyleSettings;
  onChange: (settings: StyleSettings) => void;
}

export const StyleControls: React.FC<StyleControlsProps> = ({ settings, onChange }) => {
  
  const handleVoiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...settings, voice: e.target.value as BrandVoice });
  };

  const handleHumorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...settings, humorLevel: parseInt(e.target.value) });
  };

  const handleTrendToggle = () => {
    onChange({ ...settings, useTrends: !settings.useTrends });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-orange-100 mt-6">
      <h2 className="text-2xl font-display text-pizza-red mb-6 flex items-center gap-2">
        <Sliders className="w-6 h-6" />
        Vibe Check
      </h2>

      <div className="space-y-6">
        {/* Brand Voice */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Brand Voice</label>
          <select
            value={settings.voice}
            onChange={handleVoiceChange}
            className="w-full p-3 bg-orange-50 border border-orange-200 rounded-xl focus:ring-2 focus:ring-pizza-red outline-none appearance-none cursor-pointer font-medium text-black"
          >
            {Object.values(BrandVoice).map((voice) => (
              <option key={voice} value={voice}>{voice}</option>
            ))}
          </select>
        </div>

        {/* Humor Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-bold text-gray-700">Humor Level</label>
            <span className="text-xs font-bold bg-orange-100 text-pizza-orange px-2 py-1 rounded-full">
              {settings.humorLevel}/10
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="10"
            value={settings.humorLevel}
            onChange={handleHumorChange}
            className="w-full h-2 bg-orange-200 rounded-lg appearance-none cursor-pointer accent-pizza-red"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Serious</span>
            <span>Unhinged</span>
          </div>
        </div>

        {/* Trends Toggle */}
        <div 
          onClick={handleTrendToggle}
          className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border transition-all ${
            settings.useTrends 
              ? 'bg-orange-50 border-pizza-red ring-1 ring-pizza-red' 
              : 'bg-gray-50 border-gray-200 hover:border-orange-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full ${settings.useTrends ? 'bg-pizza-red text-white' : 'bg-gray-200 text-gray-500'}`}>
              {settings.useTrends ? <Sparkles className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
            </div>
            <div>
              <p className="font-bold text-gray-800">Use Trends & Slang</p>
              <p className="text-xs text-gray-500">Injects memes & pop culture</p>
            </div>
          </div>
          <div className={`w-12 h-6 rounded-full p-1 transition-colors ${settings.useTrends ? 'bg-pizza-red' : 'bg-gray-300'}`}>
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${settings.useTrends ? 'translate-x-6' : 'translate-x-0'}`} />
          </div>
        </div>
      </div>
    </div>
  );
};