import React from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/SettingsContext';
import { CONTENT_MAX_WIDTH, fonts, space } from '../theme';
import { Text } from './Text';

export const TabPage: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ width: '100%', maxWidth: CONTENT_MAX_WIDTH, alignSelf: 'center', padding: space(5), paddingTop: insets.top + space(6), paddingBottom: space(12), gap: space(6) }}>
      <Text style={{ fontFamily: fonts.sign, fontSize: 36, lineHeight: 42, color: t.c.text }} accessibilityRole="header">
        {title}
      </Text>
      {children}
    </ScrollView>
  );
};
