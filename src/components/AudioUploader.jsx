import React, { useState } from 'react';

const AudioUploader = ({ onAudioLoad }) => {
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check if file is audio
      if (!file.type.startsWith('audio/')) {
        setError('オーディオファイルを選択してください');
        return;
      }
      
      setError('');
      setFileName(file.name);
      
      const reader = new FileReader();
      reader.onload = (e) => {
        onAudioLoad(e.target.result, file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white rounded-lg shadow-md">
      <label className="block text-lg font-semibold text-pink-700 mb-3">
        音楽ファイルをアップロード
      </label>
      
      <div className="space-y-4">
        <div>
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileChange}
            className="w-full p-2 border-2 border-pink-300 rounded-md focus:border-pink-500 focus:outline-none"
          />
        </div>
        
        {error && (
          <div className="text-red-500 text-sm">{error}</div>
        )}
        
        {fileName && (
          <div className="text-pink-600 text-sm">
            選択中: {fileName}
          </div>
        )}
      </div>
    </div>
  );
};

export default AudioUploader;
