import React from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BuilderMode, RootStackParamList } from '../navigation/types';
import { IconName } from '../components/Icon';
import { RowLink } from '../components/RowLink';
import { Text } from '../components/Text';
import { Page, TopBar } from '../components/ui';
import { useTheme } from '../context/SettingsContext';
import { space } from '../theme';

const MODES: { mode: BuilderMode; title: string; note: string; icon: IconName }[] = [
  { mode: 'free', title: 'Serbest', note: 'Heute sehe ich den großen Mann.', icon: 'practice' },
  { mode: 'simple', title: 'Basit cümle', note: 'Ich trinke Wasser.', icon: 'chat' },
  { mode: 'question', title: 'Soru', note: 'Wo arbeitest du?', icon: 'info' },
  { mode: 'perfekt', title: 'Geçmiş zaman', note: 'Ich bin gekommen.', icon: 'clock' },
  { mode: 'modal', title: 'Modal fiil', note: 'Ich kann tanzen.', icon: 'target' },
  { mode: 'subordinate', title: 'weil ve dass', note: '…, weil ich glücklich bin.', icon: 'repeat' },
];

export const WorkshopScreen: React.FC<NativeStackScreenProps<RootStackParamList, 'Workshop'>> = ({ navigation }) => {
  const t = useTheme();
  return (
    <Page edges={['top', 'bottom']}>
      <TopBar title="Cümle atölyesi" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: space(5), gap: space(4) }}>
        <Text style={{ fontSize: 17, lineHeight: 25, color: t.c.textMuted }}>460 kelimeden istediğini seç ve kendi cümleni kur. Uygulama grameri denetler, yanlışsa doğrusunu ve nedenini gösterir.</Text>
        <View>
          {MODES.map((m) => (
            <RowLink key={m.mode} icon={m.icon} title={m.title} note={m.note} onPress={() => navigation.navigate('Builder', { mode: m.mode })} />
          ))}
        </View>
      </ScrollView>
    </Page>
  );
};
