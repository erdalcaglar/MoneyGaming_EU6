import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { shuffle } from '../course/generate';
import { speakGerman, stopSpeaking } from '../components/speak';
import { Text } from '../components/Text';
import { Button, IconButton, Page, TopBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { fonts, space } from '../theme';

export const FLUENCY_CARDS = 8;
const SECONDS = 60;

/**
 * Fluency round: the same eight known sentences twice, a minute each, ungraded.
 * Repeating familiar language under light time pressure is what makes it quick.
 */
export const FluencyScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'Fluency'>> = ({ navigation }) => {
  const t = useTheme();
  const { cards } = useProgress();
  const set = useMemo(() => {
    const all = Object.values(cards).filter((c) => c.de.includes(' '));
    const strong = all.filter((c) => c.box >= 2);
    return shuffle(strong.length >= FLUENCY_CARDS ? strong : all, Math.random).slice(0, FLUENCY_CARDS);
    // the set stays the same for both rounds
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [phase, setPhase] = useState<'ready' | 'run' | 'between' | 'end'>('ready');
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const [score, setScore] = useState<number[]>([]);

  useEffect(() => stopSpeaking, []);
  useEffect(() => {
    if (phase !== 'run') return;
    const id = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [phase]);
  useEffect(() => {
    if (phase === 'run' && (left <= 0 || at >= set.length)) {
      setScore((s) => [...s, at]);
      setPhase(round === 0 ? 'between' : 'end');
    }
  }, [phase, left, at, round, set.length]);

  const start = (r: number) => {
    setRound(r);
    setAt(0);
    setLeft(SECONDS);
    setPhase('run');
  };
  const big = { fontFamily: fonts.sign, fontSize: 34, lineHeight: 41, color: t.c.text };
  const body = { fontSize: 18, lineHeight: 26, color: t.c.textMuted };

  return (
    <Page edges={['top', 'bottom']}>
      <TopBar title="1 dakika konuş" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space(5), gap: space(5) }}>
        {phase === 'ready' ? (
          <>
            <Text style={big}>8 cümle, 60 saniye, iki tur</Text>
            <Text style={body}>Türkçesini gör, Almancasını hemen sesli söyle ve geç. Hata önemli değil, durma. Aynı cümleler ikinci turda daha hızlı akacak.</Text>
            <View style={{ flex: 1 }} />
            <Button label="Başlat" onPress={() => start(0)} />
          </>
        ) : null}
        {phase === 'run' && set[at] ? (
          <>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Text style={body}>
                {round + 1}. tur, {at + 1}/{set.length}
              </Text>
              <Text style={{ fontFamily: fonts.sign, fontSize: 44, color: left <= 10 ? t.c.error : t.c.text }}>{left}</Text>
            </View>
            <View style={{ flex: 1, justifyContent: 'center' }}>
              <Text style={big}>{set[at].tr}</Text>
            </View>
            <Button label="Söyledim, sıradaki" onPress={() => setAt((n) => n + 1)} />
          </>
        ) : null}
        {phase === 'between' || phase === 'end' ? (
          <>
            <Text style={big}>{phase === 'between' ? `1. tur: ${score[0]} cümle` : `1. tur: ${score[0]}, 2. tur: ${score[1]}`}</Text>
            <Text style={body}>{phase === 'between' ? 'Doğrularına bir göz at, sonra aynı cümlelerle bir tur daha.' : score[1] >= score[0] ? 'Aynı cümleler ikinci turda daha rahat geldi. Akıcılık böyle oluşur.' : 'İkinci tur daha zor geldi; yarın aynı cümleler yine burada olacak.'}</Text>
            <View>
              {set.map((c) => (
                <View key={c.de} style={{ flexDirection: 'row', alignItems: 'center', gap: space(2), paddingVertical: space(2), borderBottomWidth: 1, borderBottomColor: t.c.border }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: fonts.deBold, fontSize: 18, lineHeight: 24, color: t.c.text }}>{c.de}</Text>
                    <Text style={{ fontSize: 16, lineHeight: 21, color: t.c.textMuted }}>{c.tr}</Text>
                  </View>
                  <IconButton icon="volume" label={`"${c.de}" dinle`} onPress={() => speakGerman(c.de)} />
                </View>
              ))}
            </View>
            {phase === 'between' ? <Button label="2. turu başlat" onPress={() => start(1)} /> : <Button label="Bitir" onPress={() => navigation.goBack()} />}
          </>
        ) : null}
      </ScrollView>
    </Page>
  );
};
