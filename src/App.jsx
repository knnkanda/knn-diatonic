import React, { useState } from 'react';
import KeySelector from './components/KeySelector';
import ChordCircle from './components/ChordCircle';
import AudioUploader from './components/AudioUploader';
import AudioPlayer from './components/AudioPlayer';
import ChordProgressionSelector from './components/ChordProgressionSelector';
import ChordHighlighter from './components/ChordHighlighter';
import { getKeyData } from './utils/chordData';

function App() {
  const [selectedKey, setSelectedKey] = useState('C');
  const [audioData, setAudioData] = useState(null);
  const [fileName, setFileName] = useState('');
  const [selectedProgression, setSelectedProgression] = useState('');
  const [highlightedChord, setHighlightedChord] = useState('');
  const keyData = getKeyData(selectedKey);

  const handleAudioLoad = (data, name) => {
    setAudioData(data);
    setFileName(name);
  };

  const handleProgressionSelect = (progression) => {
    setSelectedProgression(progression);
    // Reset highlighted chord when progression changes
    setHighlightedChord('');
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-pink-700 mb-2">
            KNNダイアトニック
          </h1>
          <p className="text-pink-600 text-lg">
            ダイアトニックコード視覚化
          </p>
        </header>
        
        <KeySelector 
          selectedKey={selectedKey} 
          onKeyChange={setSelectedKey} 
        />
        
        <AudioUploader onAudioLoad={handleAudioLoad} />
        
        <AudioPlayer audioData={audioData} fileName={fileName} />
        
        <ChordProgressionSelector 
          keyData={keyData} 
          onProgressionSelect={handleProgressionSelect} 
        />
        
        <ChordHighlighter 
          selectedProgression={selectedProgression} 
          onChordHighlight={setHighlightedChord} 
        />
        
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-pink-700 text-center mb-6">
            {selectedKey} のダイアトニックコード
          </h2>
          <ChordCircle keyData={keyData} highlightedChord={highlightedChord} />
        </div>
        
        <footer className="mt-8 text-center text-pink-600 text-sm">
          <p>キーを選択すると、そのキーのダイアトニックコードが円形に表示されます。</p>
          <p className="mt-2">トニック（主和音）、ドミナント（属和音）、サブドミナント（下属和音）の関係性を視覚的に確認できます。</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
