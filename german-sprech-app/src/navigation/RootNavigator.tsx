import React from 'react';
import { DarkTheme, DefaultTheme, NavigationContainer, Theme as NavTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { MainShell } from '../screens/MainShell';
import { BuilderScreen } from '../screens/BuilderScreen';
import { AddWordScreen } from '../screens/AddWordScreen';
import { ExamScreen } from '../screens/ExamScreen';
import { ExpressionsScreen } from '../screens/ExpressionsScreen';
import { FluencyScreen } from '../screens/FluencyScreen';
import { LessonScreen } from '../screens/LessonScreen';
import { ReviewScreen } from '../screens/ReviewScreen';
import { WordsScreen } from '../screens/WordsScreen';
import { WorkshopScreen } from '../screens/WorkshopScreen';
import { useTheme } from '../context/SettingsContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const t = useTheme();
  const base = t.scheme === 'dark' ? DarkTheme : DefaultTheme;
  const navTheme: NavTheme = {
    ...base,
    colors: { ...base.colors, background: t.c.bg, card: t.c.surface, text: t.c.text, primary: t.c.accent, border: t.c.border },
  };

  return (
    <NavigationContainer theme={navTheme} documentTitle={{ formatter: () => 'Deutsch Sprechen' }}>
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: t.c.bg } }}>
        <Stack.Screen name="Main" component={MainShell} />
        <Stack.Screen name="Lesson" component={LessonScreen} options={{ gestureEnabled: false }} />
        <Stack.Screen name="Review" component={ReviewScreen} />
        <Stack.Screen name="Fluency" component={FluencyScreen} />
        <Stack.Screen name="Exam" component={ExamScreen} />
        <Stack.Screen name="Workshop" component={WorkshopScreen} />
        <Stack.Screen name="Words" component={WordsScreen} />
        <Stack.Screen name="Expressions" component={ExpressionsScreen} />
        <Stack.Screen name="Builder" component={BuilderScreen} />
        <Stack.Screen name="AddWord" component={AddWordScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
