import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../components/Icon';
import { Text } from '../components/Text';
import { TownSign } from '../components/TownSign';
import { Tram } from '../components/Tram';
import { Button } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { CourseLevel } from '../course/types';
import { CONTENT_MAX_WIDTH, fonts, radius, space } from '../theme';

export const GOALS = [
  { xp: 15, label: 'Rahat', note: 'günde bir ders' },
  { xp: 30, label: 'Düzenli', note: 'günde iki ders' },
  { xp: 45, label: 'Hızlı', note: 'günde üç ders' },
];
export const LEVEL_NOTES: Record<CourseLevel, string> = {
  A1: 'Yeni başlıyorum ya da birkaç kelime biliyorum',
  A2: 'Basit cümleler kurabiliyorum',
  B1: 'Günlük konuları anlatabiliyorum',
  B2: 'Tartışabiliyor, görüşümü savunabiliyorum',
  C1: 'Akıcıyım, ince farkları öğrenmek istiyorum',
};

const Choice: React.FC<{ title: string; note: string; on: boolean; onPress: () => void }> = ({ title, note, on, onPress }) => {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: on }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: space(3), minHeight: 68, paddingHorizontal: space(4), borderRadius: radius.control, borderWidth: 2, borderColor: on ? t.c.text : t.c.border, backgroundColor: on ? t.c.primary : t.c.surface }}
    >
      <Text style={{ width: 78, fontFamily: fonts.sign, fontSize: 23, color: on ? t.c.onPrimary : t.c.text }}>{title}</Text>
      <Text style={{ flex: 1, fontSize: 17, lineHeight: 22, color: on ? t.c.onPrimary : t.c.textMuted }}>{note}</Text>
      {on ? <Icon name="check" color={t.c.onPrimary} strokeWidth={3} /> : null}
    </Pressable>
  );
};

/** Two questions before the first lesson. */
export const Onboarding: React.FC = () => {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { finishOnboarding } = useProgress();
  const [step, setStep] = useState<0 | 1>(0);
  const [level, setLevel] = useState<CourseLevel>('A1');
  const [goal, setGoal] = useState(30);

  return (
    <View style={{ flex: 1, backgroundColor: t.c.bg }}>
    <ScrollView style={{ flex: 1 }}>
      <View style={{ backgroundColor: '#1F5FD0', paddingTop: insets.top + space(6), alignItems: 'center' }}>
        <TownSign title="Deutsch Sprechen" sub="Almanca konuşmaya giden hat" />
        <View style={{ height: space(4) }} />
        <Tram width={150} />
        <View style={{ height: 10, alignSelf: 'stretch', backgroundColor: '#12161C' }} />
      </View>
      <View style={{ width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center', padding: space(5), gap: space(4) }}>
        <Text style={{ fontFamily: fonts.sign, fontSize: 30, lineHeight: 36, color: t.c.text }}>{step === 0 ? 'Almancan ne durumda?' : 'Ne kadar hızlı gidelim?'}</Text>
        <View style={{ gap: space(3) }} accessibilityRole="radiogroup">
          {step === 0
            ? (Object.keys(LEVEL_NOTES) as CourseLevel[]).map((l) => <Choice key={l} title={l} note={LEVEL_NOTES[l]} on={level === l} onPress={() => setLevel(l)} />)
            : GOALS.map((g) => <Choice key={g.xp} title={g.label} note={g.note} on={goal === g.xp} onPress={() => setGoal(g.xp)} />)}
        </View>
        <Text style={{ fontSize: 16, lineHeight: 23, color: t.c.textMuted }}>{step === 0 ? 'Diğer seviyeler de açık kalır, istediğin zaman geçebilirsin.' : 'Bir ders yaklaşık on dakika sürer. Hedefini sonra değiştirebilirsin.'}</Text>
      </View>
    </ScrollView>
      {/* always in reach, however many levels there are */}
      <View style={{ width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center', paddingHorizontal: space(5), paddingTop: space(3), paddingBottom: insets.bottom + space(5) }}>
        <Button label={step === 0 ? 'Devam' : 'Yola çık'} onPress={() => (step === 0 ? setStep(1) : finishOnboarding(level, goal))} />
      </View>
    </View>
  );
};
