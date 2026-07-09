import React, { useState } from 'react';

const ChordProgressionSelector = ({ keyData, onProgressionSelect }) => {
  const [selectedProgression, setSelectedProgression] = useState('');
  const [customProgression, setCustomProgression] = useState('');

  const commonProgressions = {
    'I-IV-V-I': 'カデンツ（基本）',
    'I-VI-IV-V': 'ドペントペンタトニック',
    'I-V-vi-IV': 'ポップス進行',
    'vi-IV-I-V': '逆カデンツ',
    'ii-V-I': 'ツーファイブワン',
    'I-vi-ii-V': 'ターンアラウンド',
  };

  const handleProgressionChange = (e) => {
    setSelectedProgression(e.target.value);
    onProgressionSelect(e.target.value);
  };

  const handleCustomProgressionChange = (e) => {
    setCustomProgression(e.target.value);
    onProgressionSelect(e.target.value);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
      <label className="block text-lg font-semibold text-pink-700 mb-3">
        コード進行
      </label>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-pink-600 mb-2">
            プリセット進行
          </label>
          <select
            value={selectedProgression}
            onChange={handleProgressionChange}
            className="w-full p-2 border-2 border-pink-300 rounded-md focus:border-pink-500 focus:outline-none bg-white text-pink-700"
          >
            <option value="">選択してください</option>
            {Object.entries(commonProgressions).map(([chords, name]) => (
              <option key={chords} value={chords}>
                {name} ({chords})
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-pink-600 mb-2">
            カスタム進行
          </label>
          <input
            type="text"
            value={customProgression}
            onChange={handleCustomProgressionChange}
            placeholder="例: I-IV-V-I"
            className="w-full p-2 border-2 border-pink-300 rounded-md focus:border-pink-500 focus:outline-none"
          />
          <p className="text-xs text-pink-500 mt-1">
            ローマ数字で入力（例: I-IV-V-I）
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChordProgressionSelector;
