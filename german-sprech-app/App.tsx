import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Barlow_500Medium } from '@expo-google-fonts/barlow/500Medium';
import { Barlow_700Bold } from '@expo-google-fonts/barlow/700Bold';
import { BarlowSemiCondensed_700Bold } from '@expo-google-fonts/barlow-semi-condensed/700Bold';
import { initVoices } from './src/components/speak';
import { RootNavigator } from './src/navigation/RootNavigator';
import { ProgressProvider } from './src/context/ProgressContext';
import { CustomVocabProvider } from './src/context/CustomVocabContext';
import { SettingsProvider, useTheme } from './src/context/SettingsContext';

const ThemedApp: React.FC = () => {
  const theme = useTheme();
  return (
    <>
      <StatusBar style={theme.scheme === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
    </>
  );
};

export default function App() {
  // Render as soon as the fonts load OR fail: a missing font must never block the app.
  const [fontsLoaded, fontError] = useFonts({ Barlow_500Medium, Barlow_700Bold, BarlowSemiCondensed_700Bold });
  useEffect(() => {
    initVoices();
  }, []);
  // On the web the text may appear in a fallback face for a moment instead of a blank page.
  if (!fontsLoaded && !fontError && Platform.OS !== 'web') return null;

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <CustomVocabProvider>
          <ProgressProvider>
            <ThemedApp />
          </ProgressProvider>
        </CustomVocabProvider>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
