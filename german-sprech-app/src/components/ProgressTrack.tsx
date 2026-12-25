import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { useTheme } from '../context/SettingsContext';
import { Mood, Tram } from './Tram';

/** Lesson progress as a stretch of track with the tram driving along it. */
export const ProgressTrack: React.FC<{ value: number; color: string; mood?: Mood }> = ({ value, color, mood }) => {
  const t = useTheme();
  const x = useRef(new Animated.Value(value)).current;
  useEffect(() => {
    Animated.timing(x, { toValue: value, duration: 450, useNativeDriver: false }).start();
  }, [value, x]);
  const pct = x.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'], extrapolate: 'clamp' });
  return (
    <View style={{ flex: 1, height: 36, justifyContent: 'flex-end' }} accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}>
      <View style={{ height: 8, borderRadius: 4, backgroundColor: t.c.surfaceAlt, overflow: 'hidden' }}>
        <Animated.View style={{ width: pct, height: 8, borderRadius: 4, backgroundColor: color }} />
      </View>
      <View style={{ position: 'absolute', left: 0, right: 56, bottom: 6 }}>
        <Animated.View style={{ marginLeft: pct, width: 56 }}>
          <Tram width={56} mood={mood} />
        </Animated.View>
      </View>
    </View>
  );
};
