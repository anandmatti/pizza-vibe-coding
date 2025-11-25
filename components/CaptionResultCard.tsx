import React, { useState } from 'react';
import { CaptionResult } from '../types';
import { Copy, Heart, Check } from 'lucide-react';

interface CaptionResultCardProps {
  caption: CaptionResult;
  onSave: (caption: CaptionResult) => void;
}

export const CaptionResultCard: React.FC<CaptionResultCardProps> = ({ caption, onSave }) => {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleCopy = () => {
    const fullText = `${caption.content}\n\n${caption.hashtags.join(' ')}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    onSave(caption);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-3">
        <span className="bg-orange-100 text-pizza-orange text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wide">
          {caption.tone}
        </span>
        <div className="flex gap-2">
           <button 
            onClick={handleSave}
            className={`p-2 rounded-lg transition-colors ${saved ? 'bg-pink-100 text-pink-600' : 'hover:bg-gray-50 text-gray-400'}`}
            title="Save to favorites"
          >
            {saved ? <Check className="w-4 h-4" /> : <Heart className="w-4 h-4" />}
          </button>
          <button 
            onClick={handleCopy}
            className={`p-2 rounded-lg transition-colors ${copied ? 'bg-green-100 text-green-600' : 'hover:bg-gray-50 text-gray-400'}`}
            title="Copy to clipboard"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
      
      <p className="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap font-medium mb-3">
        {caption.content}
      </p>
      
      <div className="flex flex-wrap gap-2">
        {caption.hashtags.map((tag, idx) => (
          <span key={idx} className="text-blue-500 text-sm hover:underline cursor-pointer">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};