import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { canHearGerman } from '../components/speak';
import { TabPage } from '../components/TabPage';
import { Text } from '../components/Text';
import { Button, Segmented, Sheet } from '../components/ui';
import { WeekRow } from '../components/WeekRow';
import { useProgress } from '../context/ProgressContext';
import { ThemeMode, useSettings, useTheme } from '../context/SettingsContext';
import { fonts, space } from '../theme';
import { GOALS } from './Onboarding';

const Toggle: React.FC<{ value: boolean; onChange: (v: boolean) => void; label: string }> = ({ value, onChange, label }) => {
  const t = useTheme();
  return (
    <Pressable
      onPress={() => onChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={label}
      style={{ width: 56, height: 34, borderRadius: 17, backgroundColor: value ? t.c.primary : t.c.surfaceAlt, borderWidth: 2, borderColor: value ? t.c.text : t.c.border, padding: 3, alignItems: value ? 'flex-end' : 'flex-start' }}
    >
      <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: value ? t.c.onPrimary : t.c.textMuted }} />
    </Pressable>
  );
};

export const ProfileTab: React.FC = () => {
  const t = useTheme();
  const { themeMode, setThemeMode, showTranslations, setShowTranslations } = useSettings();
  const { streak, stations, cards, learnedCount, goal, setGoal, resetProgress } = useProgress();
  const [confirm, setConfirm] = useState(false);
  const heading = { fontSize: 20, fontWeight: '700' as const, color: t.c.text };
  const muted = { fontSize: 16, lineHeight: 23, color: t.c.textMuted };
  const facts = [
    { n: streak, l: 'gün üst üste' },
    { n: Object.keys(stations).length, l: 'durak geçildi' },
    { n: Object.keys(cards).length, l: 'kart destende' },
    { n: learnedCount, l: 'kart kalıcı oldu' },
  ];

  return (
    <TabPage title="Profil">
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: space(4) }}>
        {facts.map((f) => (
          <View key={f.l} style={{ width: '50%' }}>
            <Text style={{ fontFamily: fonts.sign, fontSize: 42, lineHeight: 48, color: t.c.text }}>{f.n}</Text>
            <Text style={{ fontSize: 16, color: t.c.textMuted }}>{f.l}</Text>
          </View>
        ))}
      </View>
      <WeekRow />

      <View style={{ gap: space(3) }}>
        <Text style={heading}>Günlük hedef</Text>
        <Segmented options={GOALS.map((g) => ({ value: String(g.xp), label: `${g.label} (${g.xp})` }))} value={String(goal)} onChange={(v) => setGoal(Number(v))} />
      </View>
      <View style={{ gap: space(3) }}>
        <Text style={heading}>Görünüm</Text>
        <Segmented<ThemeMode>
          value={themeMode}
          onChange={setThemeMode}
          options={[
            { value: 'system', label: 'Sistem', icon: 'monitor' },
            { value: 'light', label: 'Gündüz', icon: 'sun' },
            { value: 'dark', label: 'Gece', icon: 'moon' },
          ]}
        />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space(4) }}>
        <View style={{ flex: 1 }}>
          <Text style={heading}>Atölyede Türkçe anlamlar</Text>
          <Text style={muted}>Kendini denemek için kapat.</Text>
        </View>
        <Toggle value={showTranslations} onChange={setShowTranslations} label="Atölyede Türkçe anlamları göster" />
      </View>
      {!canHearGerman() ? (
        <View style={{ gap: space(1) }}>
          <Text style={heading}>Almanca ses yok</Text>
          <Text style={muted}>Bu cihazda Almanca konuşma sesi bulunamadı. Telefonunun ya da bilgisayarının ayarlarında "metin okuma" ya da "konuşma" bölümünden Almanca sesi indirirsen dinleme alıştırmaları açılır.</Text>
        </View>
      ) : null}
      <View style={{ gap: space(3) }}>
        <Text style={muted}>İlerlemen yalnızca bu cihazda saklanır.</Text>
        <Button label="İlerlemeyi sıfırla" variant="secondary" onPress={() => setConfirm(true)} />
      </View>

      <Sheet visible={confirm} onClose={() => setConfirm(false)}>
        <View style={{ gap: space(4) }}>
          <Text style={{ fontSize: 22, fontWeight: '700', color: t.c.text }}>İlerleme sıfırlansın mı?</Text>
          <Text style={{ fontSize: 17, lineHeight: 24, color: t.c.textMuted }}>Geçtiğin duraklar, tekrar desten, puanların ve sınav sonuçların silinir. Eklediğin kelimeler ve favorilerin kalır. Bu işlem geri alınamaz.</Text>
          <Button
            label="Sıfırla"
            variant="danger"
            onPress={() => {
              resetProgress();
              setConfirm(false);
            }}
          />
          <Button label="Vazgeç" variant="secondary" onPress={() => setConfirm(false)} />
        </View>
      </Sheet>
    </TabPage>
  );
};
