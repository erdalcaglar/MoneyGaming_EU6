import React from 'react';
import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { RowLink } from '../components/RowLink';
import { TabPage } from '../components/TabPage';
import { Text } from '../components/Text';
import { Button } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { FLUENCY_CARDS } from './FluencyScreen';
import { fonts, radius, space } from '../theme';

export const PracticeTab: React.FC = () => {
  const t = useTheme();
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { due, cards, mistakes } = useProgress();
  const total = Object.keys(cards).length;
  const has = due.length > 0;

  return (
    <TabPage title="Pratik">
      <View style={{ backgroundColor: has ? '#1F5FD0' : t.c.surfaceAlt, borderRadius: radius.card, padding: space(5), gap: space(4) }}>
        <View style={{ gap: space(1) }}>
          <Text style={{ fontFamily: fonts.sign, fontSize: has ? 44 : 26, lineHeight: has ? 50 : 32, color: has ? '#FFFFFF' : t.c.text }}>{has ? `${due.length} cümle` : total ? 'Bugünlük tekrar bitti' : 'Tekrar desten boş'}</Text>
          <Text style={{ fontSize: 17, lineHeight: 24, color: has ? '#FFFFFF' : t.c.textMuted }}>
            {has ? 'Türkçesini gör, Almancasını sesli söyle. Tam unutmak üzereyken hatırladığın cümle kalıcı olur.' : total ? 'Yarın yenileri gelecek. İstersen aşağıdakilerle devam et.' : 'Bitirdiğin her dersin cümleleri buraya gelir ve doğru zamanda sorulur.'}
          </Text>
        </View>
        {has ? <Button label="Tekrara başla" onPress={() => nav.navigate('Review')} /> : null}
      </View>

      <View>
        <RowLink
          icon="clock"
          title="1 dakika konuş"
          note={total >= FLUENCY_CARDS ? 'Bildiğin cümleleri süreye karşı, iki tur' : `Destende ${FLUENCY_CARDS} cümle olunca açılır`}
          disabled={total < FLUENCY_CARDS}
          onPress={() => nav.navigate('Fluency')}
        />
        <RowLink icon="alert" title="Hatalarım" note={mistakes.length ? 'Derslerde takıldıkların' : 'Bekleyen hata yok'} right={mistakes.length ? String(mistakes.length) : undefined} disabled={!mistakes.length} onPress={() => nav.navigate('Lesson', { stationId: 'mistakes' })} />
        <RowLink icon="practice" title="Cümle atölyesi" note="Kelimeleri kendin seç, cümleni denetlet" onPress={() => nav.navigate('Workshop')} />
        <RowLink icon="chat" title="Günlük ifadeler" note="Şaşırma, onay, selam ve kökenleri" onPress={() => nav.navigate('Expressions')} />
        <RowLink icon="book" title="Sözlük" note="Bütün kelimeler; kendi kelimeni de ekle" onPress={() => nav.navigate('Words')} />
      </View>
    </TabPage>
  );
};
