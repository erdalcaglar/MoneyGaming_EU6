import React, { useState } from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { exams, Part, PARTS } from '../exam/data';
import { LEVELS } from '../course';
import { CourseLevel } from '../course/types';
import { IconName } from '../components/Icon';
import { RowLink } from '../components/RowLink';
import { TabPage } from '../components/TabPage';
import { Text } from '../components/Text';
import { Segmented } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { fonts, space } from '../theme';

const ICON: Record<Part, IconName> = { lesen: 'book', hoeren: 'headphones', schreiben: 'practice', sprechen: 'mic' };

export const ExamTab: React.FC = () => {
  const t = useTheme();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { level: courseLevel, exams: done } = useProgress();
  const [level, setLevel] = useState<CourseLevel>(courseLevel);
  const set = exams.find((e) => e.level === level)!;
  const titles: Record<Part, string[]> = { lesen: set.lesen.map((x) => x.title), hoeren: set.hoeren.map((x) => x.title), schreiben: ['E-posta ve metin yazma'], sprechen: set.sprechen.map((x) => x.title) };

  return (
    <TabPage title="Sınava hazırlık">
      <Segmented options={LEVELS.map((l) => ({ value: l, label: l }))} value={level} onChange={setLevel} />
      {PARTS.map((p) => (
        <View key={p.key}>
          <Text style={{ fontSize: 17, color: t.c.textMuted }}>
            <Text style={{ fontFamily: fonts.sign, fontSize: 24, color: t.c.text }}>{p.de}</Text> {p.tr}
          </Text>
          {titles[p.key].map((title, i) => {
            const score = done[`${level}-${p.key}-${i}`];
            return (
              <RowLink
                key={title}
                icon={ICON[p.key]}
                title={title}
                note={p.key === 'lesen' ? `${set.lesen[i].questions.length} soru` : p.key === 'hoeren' ? `${set.hoeren[i].questions.length} soru, iki kez dinleme` : p.key === 'schreiben' ? `en az ${set.schreiben.minWords} kelime` : `${set.sprechen[i].seconds} saniye konuşma`}
                right={score === undefined ? undefined : `%${Math.round(score * 100)}`}
                onPress={() => nav.navigate('Exam', { level, part: p.key, index: i })}
              />
            );
          })}
        </View>
      ))}
      <Text style={{ fontSize: 15, lineHeight: 22, color: t.c.textMuted, marginTop: space(2) }}>Goethe ve telc sınavlarındaki dört bölüme göre hazırlanmış özgün alıştırmalar. Bu uygulamanın Goethe-Institut ya da telc ile bağlantısı yoktur.</Text>
    </TabPage>
  );
};
