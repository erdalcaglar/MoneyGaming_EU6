import React from 'react';
import { View } from 'react-native';
import { fonts, space } from '../theme';
import { Text } from './Text';

/** The yellow plate at the entrance of every German town. */
export const TownSign: React.FC<{ title: string; sub?: string; compact?: boolean }> = ({ title, sub, compact }) => (
  <View style={{ backgroundColor: '#FFCC00', borderRadius: compact ? 8 : 12, padding: compact ? 3 : 5, maxWidth: '92%' }}>
    <View style={{ borderWidth: compact ? 2 : 3, borderColor: '#12161C', borderRadius: compact ? 6 : 8, paddingHorizontal: space(compact ? 3 : 6), paddingVertical: space(compact ? 1.500 : 3), alignItems: compact ? 'flex-start' : 'center' }}>
      <Text style={{ fontFamily: fonts.sign, fontSize: compact ? 19 : 32, lineHeight: compact ? 24 : 38, color: '#12161C', textAlign: compact ? 'left' : 'center' }}>{title}</Text>
      {sub ? <Text style={{ fontSize: compact ? 15 : 18, lineHeight: compact ? 19 : 24, color: '#12161C', textAlign: compact ? 'left' : 'center' }}>{sub}</Text> : null}
    </View>
  </View>
);
