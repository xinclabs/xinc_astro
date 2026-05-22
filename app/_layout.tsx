import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import { Platform, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import 'react-native-reanimated';

import {
  useFonts,
  Orbitron_600SemiBold,
  Orbitron_700Bold,
} from '@expo-google-fonts/orbitron';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import { JetBrainsMono_400Regular } from '@expo-google-fonts/jetbrains-mono';
import { Michroma_400Regular } from '@expo-google-fonts/michroma';

import { StoreProvider, useStore } from '@/src/services/store';
import { SplashOverlay } from '@/src/components/SplashOverlay';
import { BottomSafeAreaFill } from '@/src/components/UI';
import { ThemeProvider, useTheme } from '@/src/theme';
import { preloadImages } from '@/src/services/preload';

export const unstable_settings = { anchor: '(tabs)' };

SplashScreen.preventAutoHideAsync();

function Gate() {
  const { ready } = useStore();
  const [introDone, setIntroDone] = useState(false);
  const { colors: C, theme } = useTheme();

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: C.bg0 },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="booking"
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="auth"
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen name="events" options={{ presentation: 'card' }} />
        <Stack.Screen name="seats" options={{ presentation: 'card' }} />
        <Stack.Screen name="body/[id]" options={{ presentation: 'card' }} />
        <Stack.Screen name="ticket/[id]" options={{ presentation: 'card' }} />
      </Stack>
      {(!ready || !introDone) && <SplashOverlay onDone={() => setIntroDone(true)} />}
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} backgroundColor={C.bg0} />
    </>
  );
}

function AppRoot() {
  const { colors: C } = useTheme();
  const [loaded] = useFonts({
    Orbitron_600SemiBold,
    Orbitron_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    JetBrainsMono_400Regular,
    Michroma_400Regular,
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
      preloadImages();
    }
  }, [loaded]);

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(C.bg0).catch(() => undefined);

    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.style.backgroundColor = C.bg0;
      document.body.style.backgroundColor = C.bg0;
    }
  }, [C.bg0]);

  if (!loaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: C.bg0 }}>
      <SafeAreaProvider>
        <View style={{ flex: 1, backgroundColor: C.bg0 }}>
          <BottomSafeAreaFill color={C.bg0} />
          <BottomSheetModalProvider>
            <StoreProvider>
              <Gate />
            </StoreProvider>
          </BottomSheetModalProvider>
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppRoot />
    </ThemeProvider>
  );
}
