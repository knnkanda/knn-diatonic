// Diatonic chord data for all 12 major keys
const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_NOTES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

// Diatonic chord quality for major scale: major, minor, minor, major, major, minor, diminished
const CHORD_QUALITIES = ['', 'm', 'm', '', '', 'm', 'dim'];
const ROMAN_NUMERALS = ['I', 'IIm', 'IIIm', 'IV', 'V', 'VIm', 'VIIb5'];
const DEGREE_NAMES = ['トニック', 'サブドミナント', 'サブドミナント', 'サブドミナント', 'ドミナント', 'トニック', 'リーディング'];
const DEGREE_NUMBERS = ['1度', '2度', '3度', '4度', '5度', '6度', '7度'];

function getNoteIndex(note) {
  // Strip 'm' suffix for minor keys
  const noteName = note.replace('m', '');
  const index = NOTES.indexOf(noteName);
  if (index !== -1) return index;
  const flatIndex = FLAT_NOTES.indexOf(noteName);
  if (flatIndex !== -1) return flatIndex;
  return 0; // Default to C if note not found
}

function getNoteFromIndex(index, useFlats = false) {
  const notes = useFlats ? FLAT_NOTES : NOTES;
  return notes[index % 12];
}

function getDiatonicChords(key, useFlats = false) {
  const rootIndex = getNoteIndex(key);
  const isMinor = key.includes('m');
  const chords = [];
  
  // Intervals for major and minor scales
  const majorIntervals = [0, 2, 4, 5, 7, 9, 11];
  const minorIntervals = [0, 2, 3, 5, 7, 8, 10]; // Natural minor
  
  // Chord qualities for major scale
  const majorQualities = ['', 'm', 'm', '', '', 'm', 'dim'];
  // Chord qualities for natural minor scale
  const minorQualities = ['m', 'dim', '', 'm', 'm', '', ''];
  
  // Roman numerals for major
  const majorRoman = ['I', 'IIm', 'IIIm', 'IV', 'V', 'VIm', 'VIIb5'];
  // Roman numerals for minor
  const minorRoman = ['i', 'iio', 'III', 'iv', 'v', 'VI', 'VII'];
  
  // Degree names for major
  const majorDegreeNames = ['トニック', 'サブドミナント', 'サブドミナント', 'サブドミナント', 'ドミナント', 'トニック', 'リーディング'];
  // Degree names for minor
  const minorDegreeNames = ['トニック', 'サブトニック', 'メディアント', 'サブドミナント', 'ドミナント', 'サブメディアント', 'サブトニック'];
  
  const intervals = isMinor ? minorIntervals : majorIntervals;
  const qualities = isMinor ? minorQualities : majorQualities;
  const romanNumerals = isMinor ? minorRoman : majorRoman;
  const degreeNames = isMinor ? minorDegreeNames : majorDegreeNames;
  
  for (let i = 0; i < 7; i++) {
    const noteIndex = (rootIndex + intervals[i]) % 12;
    const note = getNoteFromIndex(noteIndex, useFlats);
    const quality = qualities[i];
    const chord = note + quality;
    chords.push({
      chord: chord,
      roman: romanNumerals[i],
      degree: DEGREE_NUMBERS[i],
      degreeName: degreeNames[i],
      isTonic: i === 0,
      isDominant: i === 4,
      isSubdominant: i === 3,
      index: i
    });
  }
  
  return chords;
}

// Keys that typically use flats
const FLAT_KEYS = ['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb', 'Gm', 'Cm', 'Fm', 'Bbm', 'Ebm'];

export function getKeyData(key) {
  const useFlats = FLAT_KEYS.includes(key);
  return {
    key: key,
    chords: getDiatonicChords(key, useFlats)
  };
}

export const ALL_KEYS = [
  'C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B',
  'Cm', 'C#m', 'Dm', 'D#m', 'Em', 'Fm', 'F#m', 'Gm', 'G#m', 'Am', 'A#m', 'Bm'
];
