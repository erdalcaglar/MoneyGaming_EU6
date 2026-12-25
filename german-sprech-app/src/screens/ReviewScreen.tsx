import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { SayPanel } from '../components/exercises/SayPanel';
import { Task } from '../components/exercises/parts';
import { ProgressTrack } from '../components/ProgressTrack';
import { stopSpeaking } from '../components/speak';
import { Text } from '../components/Text';
import { Tram } from '../components/Tram';
import { Button, IconButton, Page } from '../components/ui';
import { Card, SESSION_CARDS } from '../course/srs';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { fonts, space } from '../theme';

/** Spaced review: see the Turkish, say the German. Forgotten cards come back in the same session. */
export const ReviewScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'Review'>> = ({ navigation }) => {
  const t = useTheme();
  const { due, rateCard, cards } = useProgress();
  const [queue, setQueue] = useState<Card[]>(() => due.slice(0, SESSION_CARDS));
  const [at, setAt] = useState(0);
  const [known, setKnown] = useState(0);
  const [first] = useState(queue.length);
  useEffect(() => stopSpeaking, []);
  const card = queue[at];

  function answer(ok: boolean) {
    const again = queue.slice(0, at).some((c) => c.de === card.de);
    rateCard(card.de, ok ? (again ? 'hard' : 'good') : 'again');
    if (ok && !again) setKnown((n) => n + 1);
    if (!ok && queue.filter((c) => c.de === card.de).length < 3) setQueue((q) => [...q, card]);
    stopSpeaking();
    setAt(at + 1);
  }

  if (!card) {
    const left = due.length;
    return (
      <Page edges={['top', 'bottom']}>
        <View style={{ flex: 1, justifyContent: 'center', padding: space(5), gap: space(5) }}>
          <Tram width={180} mood="proud" />
          <Text style={{ fontFamily: fonts.sign, fontSize: 34, lineHeight: 40, color: t.c.text }}>{first ? `${first} kartın ${known} tanesi aklında` : 'Bugün tekrar yok'}</Text>
          <Text style={{ fontSize: 18, lineHeight: 26, color: t.c.textMuted }}>{first ? 'Bildiklerin daha uzun aralıklarla, takıldıkların yarın tekrar gelecek.' : 'Yeni bir ders bitir, cümleleri yarın burada olsun.'}</Text>
          {left > 0 ? <Button label={`Kalan ${left} kartla devam et`} onPress={() => navigation.replace('Review')} /> : null}
          <Button label="Bitir" variant={left > 0 ? 'secondary' : 'primary'} onPress={() => navigation.goBack()} />
        </View>
      </Page>
    );
  }
  const next = cards[card.de];
  return (
    <Page edges={['top', 'bottom']}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(3), paddingHorizontal: space(3), height: 60 }}>
        <IconButton icon="close" label="Tekrardan çık" color={t.c.text} onPress={() => navigation.goBack()} />
        <ProgressTrack value={at / queue.length} color="#1F5FD0" />
        <Text style={{ fontSize: 16, color: t.c.textMuted, minWidth: 40, textAlign: 'right' }}>{queue.length - at}</Text>
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space(5), paddingTop: space(6), gap: space(5) }}>
        <Task>Sesli olarak Almanca söyle</Task>
        <SayPanel key={`${at}:${next?.de}`} tr={card.tr} accepted={[card.de, ...(card.alt ?? [])]} onDone={answer} labels={{ bad: 'Hatırlamadım', good: 'Biliyordum' }} />
      </ScrollView>
    </Page>
  );
};
