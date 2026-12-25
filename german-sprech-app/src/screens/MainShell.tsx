import React, { useState } from 'react';
import { Pressable, PressableStateCallbackType, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, IconName } from '../components/Icon';
import { Text } from '../components/Text';
import { Tram } from '../components/Tram';
import { useIsWide } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { fonts, radius, space } from '../theme';
import { ExamTab } from './ExamTab';
import { LearnTab } from './LearnTab';
import { Onboarding } from './Onboarding';
import { PracticeTab } from './PracticeTab';
import { ProfileTab } from './ProfileTab';

type PressState = PressableStateCallbackType & { hovered?: boolean };
type TabKey = 'learn' | 'practice' | 'exam' | 'profile';

const TABS: { key: TabKey; label: string; icon: IconName }[] = [
  { key: 'learn', label: 'Öğren', icon: 'map' },
  { key: 'practice', label: 'Pratik', icon: 'repeat' },
  { key: 'exam', label: 'Sınav', icon: 'exam' },
  { key: 'profile', label: 'Profil', icon: 'user' },
];

/** Bottom tabs on phones, a side rail on wide screens. */
export const MainShell: React.FC = () => {
  const t = useTheme();
  const wide = useIsWide();
  const insets = useSafeAreaInsets();
  const { loaded, onboarded, due } = useProgress();
  const [tab, setTab] = useState<TabKey>('learn');

  if (!loaded) return <View style={{ flex: 1, backgroundColor: t.c.bg }} />;
  if (!onboarded) return <Onboarding />;

  const content = (
    <View style={{ flex: 1 }}>
      {tab === 'learn' ? <LearnTab /> : null}
      {tab === 'practice' ? <PracticeTab /> : null}
      {tab === 'exam' ? <ExamTab /> : null}
      {tab === 'profile' ? <ProfileTab /> : null}
    </View>
  );
  const badge = (key: TabKey) => (key === 'practice' && due.length > 0 ? due.length : 0);

  const item = (x: (typeof TABS)[number]) => {
    const active = x.key === tab;
    const n = badge(x.key);
    return (
      <Pressable
        key={x.key}
        onPress={() => setTab(x.key)}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        accessibilityLabel={n ? `${x.label}, ${n} tekrar bekliyor` : x.label}
        style={(p: PressState) =>
          wide
            ? { flexDirection: 'row', alignItems: 'center', gap: space(3), minHeight: 52, paddingHorizontal: space(4), borderRadius: radius.control, backgroundColor: active ? t.c.primary : p.hovered ? t.c.surfaceAlt : 'transparent' }
            : { flex: 1, minHeight: 60, alignItems: 'center', justifyContent: 'center', gap: 3 }
        }
      >
        <View style={wide ? undefined : { paddingHorizontal: space(4), paddingVertical: 3, borderRadius: 16, backgroundColor: active ? t.c.primary : 'transparent' }}>
          <Icon name={x.icon} size={23} color={active ? t.c.onPrimary : t.c.textMuted} strokeWidth={active ? 2.400 : 2} />
          {n ? (
            <View style={{ position: 'absolute', top: wide ? -7 : -4, right: wide ? -9 : 4, minWidth: 18, height: 18, borderRadius: 9, paddingHorizontal: 4, backgroundColor: '#C4302B', alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 12, lineHeight: 15, fontWeight: '700', color: '#FFFFFF' }}>{n > 99 ? '99' : n}</Text>
            </View>
          ) : null}
        </View>
        <Text style={{ fontSize: wide ? 18 : 13, fontWeight: active ? '700' : '500', color: active ? (wide ? t.c.onPrimary : t.c.text) : t.c.textMuted }}>{x.label}</Text>
      </Pressable>
    );
  };

  if (wide) {
    return (
      <View style={{ flex: 1, flexDirection: 'row', backgroundColor: t.c.bg }}>
        <View style={{ width: 236, borderRightWidth: 1, borderRightColor: t.c.border, padding: space(4), paddingTop: space(6) + insets.top, gap: space(1.500) }} accessibilityRole="tablist">
          <View style={{ paddingHorizontal: space(2), marginBottom: space(6), gap: space(2) }}>
            <Tram width={92} />
            <Text style={{ fontFamily: fonts.sign, fontSize: 24, color: t.c.text }}>Deutsch Sprechen</Text>
          </View>
          {TABS.map(item)}
        </View>
        {content}
      </View>
    );
  }
  return (
    <View style={{ flex: 1, backgroundColor: t.c.bg }}>
      {content}
      <View style={{ flexDirection: 'row', backgroundColor: t.c.bg, borderTopWidth: 1, borderTopColor: t.c.border, paddingBottom: insets.bottom }} accessibilityRole="tablist">
        {TABS.map(item)}
      </View>
    </View>
  );
};
