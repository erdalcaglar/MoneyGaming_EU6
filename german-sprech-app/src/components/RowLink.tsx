import React from 'react';
import { Pressable, PressableStateCallbackType, View } from 'react-native';
import { useTheme } from '../context/SettingsContext';
import { fonts, space } from '../theme';
import { Icon, IconName } from './Icon';
import { Text } from './Text';

type PressState = PressableStateCallbackType & { hovered?: boolean };

/** One tappable row: icon, title, a line of explanation. */
export const RowLink: React.FC<{ icon: IconName; title: string; note: string; onPress: () => void; right?: string; disabled?: boolean }> = ({ icon, title, note, onPress, right, disabled }) => {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={(p: PressState) => ({ flexDirection: 'row', alignItems: 'center', gap: space(4), minHeight: 80, paddingVertical: space(3), borderBottomWidth: 1, borderBottomColor: t.c.border, backgroundColor: p.pressed || p.hovered ? t.c.surfaceAlt : 'transparent', opacity: disabled ? 0.5 : 1 })}
    >
      <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: t.c.primary, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={24} color={t.c.onPrimary} />
      </View>
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={{ fontFamily: fonts.sign, fontSize: 21, lineHeight: 26, color: t.c.text }}>{title}</Text>
        <Text style={{ fontSize: 16, lineHeight: 22, color: t.c.textMuted }}>{note}</Text>
      </View>
      {right ? <Text style={{ fontSize: 17, fontWeight: '700', color: t.c.text }}>{right}</Text> : null}
      <Icon name="chevronRight" size={20} color={t.c.textMuted} />
    </Pressable>
  );
};
