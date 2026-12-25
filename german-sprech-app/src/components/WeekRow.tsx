import React from 'react';
import { View } from 'react-native';
import { useProgress } from '../context/ProgressContext';
import { useTheme } from '../context/SettingsContext';
import { addDays } from '../course/srs';
import { Icon } from './Icon';
import { Text } from './Text';

const DAYS = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'];

/** The last seven days, today on the right. */
export const WeekRow: React.FC = () => {
  const t = useTheme();
  const { xpByDay, goal, today } = useProgress();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {Array.from({ length: 7 }, (_, i) => addDays(today, i - 6)).map((day) => {
        const [y, m, d] = day.split('-').map(Number);
        const xp = xpByDay[day] ?? 0;
        const full = xp >= goal;
        return (
          <View key={day} style={{ alignItems: 'center', gap: 5 }} accessibilityLabel={`${DAYS[new Date(y, m - 1, d).getDay()]}: ${xp} puan`}>
            <View style={{ width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: xp > 0 ? t.c.primary : t.c.surfaceAlt, borderWidth: day === today ? 2 : 0, borderColor: t.c.text }}>
              {full ? <Icon name="check" size={18} color={t.c.onPrimary} strokeWidth={3} /> : null}
            </View>
            <Text style={{ fontSize: 14, fontWeight: day === today ? '700' : '500', color: day === today ? t.c.text : t.c.textMuted }}>{DAYS[new Date(y, m - 1, d).getDay()]}</Text>
          </View>
        );
      })}
    </View>
  );
};
