import React from 'react';
import { SavedCaption } from '../types';
import { X, Trash2, Copy } from 'lucide-react';

interface SavedCaptionsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedCaptions: SavedCaption[];
  onRemove: (id: string) => void;
}

export const SavedCaptionsDrawer: React.FC<SavedCaptionsDrawerProps> = ({ 
  isOpen, 
  onClose, 
  savedCaptions, 
  onRemove 
}) => {
  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slideInRight">
        <div className="p-6 border-b flex justify-between items-center bg-orange-50">
          <h2 className="text-xl font-display text-pizza-red">Saved Slices ({savedCaptions.length})</h2>
          <button onClick={onClose} className="p-2 hover:bg-orange-100 rounded-full text-gray-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {savedCaptions.length === 0 ? (
            <div className="text-center text-gray-400 mt-10">
              <p>No saved captions yet.</p>
              <p className="text-sm">Star some generated captions to see them here!</p>
            </div>
          ) : (
            savedCaptions.map((cap) => (
              <div key={cap.id} className="bg-white border rounded-xl p-4 shadow-sm">
                <p className="text-gray-800 mb-2">{cap.content}</p>
                <p className="text-blue-500 text-sm mb-3">{cap.hashtags.join(' ')}</p>
                <div className="flex justify-end gap-2 border-t pt-2">
                   <button 
                    onClick={() => copyToClipboard(`${cap.content} ${cap.hashtags.join(' ')}`)}
                    className="flex items-center gap-1 text-xs font-bold text-gray-500 hover:text-pizza-red px-2 py-1"
                  >
                    <Copy className="w-3 h-3" /> Copy
                  </button>
                  <button 
                    onClick={() => onRemove(cap.id)}
                    className="flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-600 px-2 py-1"
                  >
                    <Trash2 className="w-3 h-3" /> Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};