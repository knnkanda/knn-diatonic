import React from 'react';

const ChordHighlighter = ({ selectedProgression, onChordHighlight }) => {
  if (!selectedProgression) {
    return null;
  }

  const chords = selectedProgression.split('-').map(c => c.trim());

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
      <label className="block text-lg font-semibold text-pink-700 mb-3">
        コード進行ハイライト
      </label>
      
      <div className="flex flex-wrap gap-2">
        {chords.map((chord, index) => (
          <button
            key={index}
            onClick={() => onChordHighlight(chord)}
            className="px-4 py-2 bg-pink-100 text-pink-700 rounded-md hover:bg-pink-200 transition-colors border-2 border-pink-300"
          >
            {chord}
          </button>
        ))}
      </div>
      
      <p className="text-xs text-pink-500 mt-2">
        コードをクリックしてハイライト
      </p>
    </div>
  );
};

export default ChordHighlighter;
