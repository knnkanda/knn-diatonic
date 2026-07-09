import React from 'react';
import { ALL_KEYS } from '../utils/chordData';

const KeySelector = ({ selectedKey, onKeyChange }) => {
  const majorKeys = ALL_KEYS.filter(key => !key.includes('m'));
  const minorKeys = ALL_KEYS.filter(key => key.includes('m'));
  
  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
      <label className="block text-lg font-semibold text-pink-700 mb-3">
        キーを選択
      </label>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-pink-600 mb-2">
            メジャーキー
          </label>
          <select
            value={selectedKey}
            onChange={(e) => onKeyChange(e.target.value)}
            className="w-full p-2 border-2 border-pink-300 rounded-md focus:border-pink-500 focus:outline-none bg-white text-pink-700"
          >
            {majorKeys.map(key => (
              <option key={key} value={key}>
                {key} メジャー
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-pink-600 mb-2">
            マイナーキー
          </label>
          <select
            value={selectedKey}
            onChange={(e) => onKeyChange(e.target.value)}
            className="w-full p-2 border-2 border-pink-300 rounded-md focus:border-pink-500 focus:outline-none bg-white text-pink-700"
          >
            {minorKeys.map(key => (
              <option key={key} value={key}>
                {key} マイナー
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default KeySelector;
