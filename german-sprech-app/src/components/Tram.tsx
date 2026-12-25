import React from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

export type Mood = 'happy' | 'proud' | 'oops';

/** The little yellow underground car that carries the learner through the course. */
export const Tram: React.FC<{ width: number; mood?: Mood }> = ({ width, mood = 'happy' }) => {
  const ink = '#12161C';
  const glass = '#CFE6F5';
  return (
    <Svg width={width} height={(width * 62) / 150} viewBox="0 0 150 62">
      {/* body with a rounded nose on the right */}
      <Path d="M8 8h108c18 0 28 14 28 32v4a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" fill="#FFCC00" stroke={ink} strokeWidth={3} />
      <Path d="M3.500 38H143" stroke={ink} strokeWidth={3} />
      <Path d="M30 8V3h40v5" stroke={ink} strokeWidth={3} fill="none" strokeLinejoin="round" />
      {/* passenger windows and door */}
      <Rect x={10} y={15} width={18} height={15} rx={3} fill={glass} stroke={ink} strokeWidth={2.5} />
      <Rect x={34} y={15} width={11} height={33} rx={2} fill={glass} stroke={ink} strokeWidth={2.5} />
      <Rect x={47} y={15} width={11} height={33} rx={2} fill={glass} stroke={ink} strokeWidth={2.5} />
      <Rect x={64} y={15} width={18} height={15} rx={3} fill={glass} stroke={ink} strokeWidth={2.5} />
      {/* front window doubles as the face */}
      <Path d="M90 15h27c10 0 16 7 18 16H90z" fill="#FFFFFF" stroke={ink} strokeWidth={2.5} strokeLinejoin="round" />
      {mood === 'proud' ? (
        <G stroke={ink} strokeWidth={2.5} strokeLinecap="round" fill="none">
          <Path d="M100 22q3-4 6 0" />
          <Path d="M115 22q3-4 6 0" />
        </G>
      ) : (
        <G fill={ink}>
          <Circle cx={103} cy={21} r={2.600} />
          <Circle cx={118} cy={21} r={2.600} />
        </G>
      )}
      <Path d={mood === 'oops' ? 'M106 28q4.500-3.500 9 0' : 'M105 25.500q5.500 4.500 11 0'} stroke={ink} strokeWidth={2.200} strokeLinecap="round" fill="none" />
      <Circle cx={134} cy={43.500} r={3} fill="#FFFFFF" stroke={ink} strokeWidth={2} />
      {/* wheels */}
      {[22, 40, 100, 118].map((x) => (
        <Circle key={x} cx={x} cy={54} r={6} fill={ink} stroke="#7B8797" strokeWidth={1.500} />
      ))}
      {[22, 40, 100, 118].map((x) => (
        <Circle key={`h${x}`} cx={x} cy={54} r={2} fill="#A3AEBE" />
      ))}
    </Svg>
  );
};
