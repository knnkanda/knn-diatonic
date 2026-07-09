import React from 'react';

const ChordCircle = ({ keyData, highlightedChord }) => {
  const { key: tonic, chords } = keyData;
  const size = 500;
  const center = size / 2;
  const radius = 180;
  
  // Calculate positions for chords around the circle
  const getChordPosition = (index, total) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2; // Start from top (12 o'clock)
    const x = center + radius * Math.cos(angle);
    const y = center + radius * Math.sin(angle);
    return { x, y, angle };
  };
  
  const chordPositions = chords.map((chord, index) => ({
    ...chord,
    ...getChordPosition(index, chords.length)
  }));
  
  const tonicPosition = chordPositions[0];
  
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="max-w-full">
        {/* Background circle */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#ec4899"
          strokeWidth="3"
          opacity="0.3"
        />
        
        {/* Connection lines from tonic */}
        {chordPositions.map((chord, index) => {
          if (index === 0) return null;
          
          const isStrongConnection = chord.isDominant || chord.isSubdominant;
          const lineColor = isStrongConnection ? '#ec4899' : '#ec4899';
          const lineWidth = isStrongConnection ? 2 : 1;
          const lineOpacity = isStrongConnection ? 0.8 : 0.3;
          const lineDash = isStrongConnection ? '' : '5,5';
          
          return (
            <line
              key={`line-${index}`}
              x1={tonicPosition.x}
              y1={tonicPosition.y}
              x2={chord.x}
              y2={chord.y}
              stroke={lineColor}
              strokeWidth={lineWidth}
              strokeOpacity={lineOpacity}
              strokeDasharray={lineDash}
            />
          );
        })}
        
        {/* Chord labels */}
        {chordPositions.map((chord, index) => {
          const isTonic = index === 0;
          const isHighlighted = highlightedChord === chord.roman;
          const labelX = chord.x;
          const labelY = chord.y;
          
          // Calculate text rotation
          const angle = chord.angle || 0;
          const rotation = (angle * 180 / Math.PI + 90) % 360;
          
          return (
            <g key={`chord-${index}`}>
              {/* Chord circle background */}
              <circle
                cx={labelX}
                cy={labelY}
                r={isTonic ? 45 : 35}
                fill={isHighlighted ? '#fbbf24' : (isTonic ? '#ec4899' : '#fce7f3')}
                stroke={isHighlighted ? '#f59e0b' : '#ec4899'}
                strokeWidth={isHighlighted ? 4 : (isTonic ? 3 : 2)}
              />
              
              {/* Chord name */}
              <text
                x={labelX}
                y={labelY + (isTonic ? 8 : 5)}
                textAnchor="middle"
                dominantBaseline="middle"
                className={`font-bold ${isTonic ? 'text-white' : 'text-pink-700'}`}
                fontSize={isTonic ? 24 : 18}
                fontWeight="bold"
              >
                {chord.chord || ''}
              </text>
              
              {/* Degree label outside the circle */}
              {!isTonic && (
                <text
                  x={labelX}
                  y={labelY - 50}
                  textAnchor="middle"
                  className="text-pink-600 font-semibold"
                  fontSize={14}
                >
                  {chord.degree || ''}
                </text>
              )}
              
              {/* Roman numeral label */}
              {!isTonic && (
                <text
                  x={labelX}
                  y={labelY + 55}
                  textAnchor="middle"
                  className="text-pink-500"
                  fontSize={12}
                >
                  {chord.roman || ''}
                </text>
              )}
              
              {/* Function label for important chords */}
              {(chord.isDominant || chord.isSubdominant) && (
                <text
                  x={labelX}
                  y={labelY + 70}
                  textAnchor="middle"
                  className="text-pink-400 text-xs"
                  fontSize={11}
                >
                  {chord.isDominant ? 'ドミナント' : 'サブドミナント'}
                </text>
              )}
            </g>
          );
        })}
        
      </svg>
      
      {/* Legend */}
      <div className="mt-6 flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
          <span className="text-pink-700">トニック (主和音)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-pink-500 border-dashed rounded-full"></div>
          <span className="text-pink-700">ドミナント (属和音)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-pink-500 rounded-full"></div>
          <span className="text-pink-700">サブドミナント (下属和音)</span>
        </div>
      </div>
    </div>
  );
};

export default ChordCircle;
