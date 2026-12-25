import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, ScrollView, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { CONTENT_MAX_WIDTH, fonts, space } from '../theme';
import { TownSign } from './TownSign';
import { Text } from './Text';
import { Tram } from './Tram';
import { Button } from './ui';

interface Props {
  color: string;
  name: string;
  accuracy: number;
  xp: number;
  newCards: number;
  nextName?: string;
  onNext?: () => void;
  onHome: () => void;
}

/** End of a lesson: the tram rolls into the station. */
export const Arrival: React.FC<Props> = ({ color, name, accuracy, xp, newCards, nextName, onNext, onHome }) => {
  const t = useTheme();
  const { streak, xpToday, goal } = useProgress();
  const { width } = useWindowDimensions();
  const x = useRef(new Animated.Value(-1)).current;
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .catch(() => false)
      .then((still) => (still ? x.setValue(0) : Animated.spring(x, { toValue: 0, friction: 9, tension: 22, useNativeDriver: true }).start()));
  }, [x]);
  const tram = Math.min(width * 0.62, 300);
  const pct = Math.round(accuracy * 100);

  const facts = [
    { n: `%${pct}`, l: 'ilk denemede doğru' },
    { n: `+${xp}`, l: `puan (bugün ${xpToday}/${goal})` },
    { n: String(streak), l: 'gün üst üste' },
  ];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.c.bg }} edges={['bottom']}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ backgroundColor: color, paddingTop: space(16), alignItems: 'center', overflow: 'hidden' }}>
          <TownSign title={name} sub="Angekommen!" />
          <View style={{ height: space(8) }} />
          <Animated.View style={{ transform: [{ translateX: Animated.multiply(x, width) }] }}>
            <Tram width={tram} mood="proud" />
          </Animated.View>
          <View style={{ height: 10, alignSelf: 'stretch', backgroundColor: '#12161C' }} />
        </View>
        <View style={{ flex: 1, width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center', padding: space(5), gap: space(6) }}>
          <View style={{ flexDirection: 'row', gap: space(4), paddingTop: space(3) }}>
            {facts.map((f) => (
              <View key={f.l} style={{ flex: 1, gap: 2 }}>
                <Text style={{ fontFamily: fonts.sign, fontSize: 38, lineHeight: 44, color: t.c.text }}>{f.n}</Text>
                <Text style={{ fontSize: 15, lineHeight: 20, color: t.c.textMuted }}>{f.l}</Text>
              </View>
            ))}
          </View>
          <Text style={{ fontSize: 18, lineHeight: 26, color: t.c.text }}>
            {newCards > 0 ? `${newCards} cümle ve kelime tekrar destene girdi. Yarın unutmaya başlamadan önce sana sorulacak.` : 'Tekrar ettikçe kalıcı oluyor. Bu dersin cümleleri zaten destende.'}
          </Text>
          <View style={{ flex: 1 }} />
          <View style={{ gap: space(3) }}>
            {onNext ? <Button label={`Sıradaki durak: ${nextName}`} onPress={onNext} /> : null}
            <Button label="Haritaya dön" variant={onNext ? 'secondary' : 'primary'} onPress={onHome} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
