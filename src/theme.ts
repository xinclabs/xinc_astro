import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LIGHT = {
  bg0: '#f4f7fb',
  bg1: '#ffffff',
  bg2: '#f7fafc',
  bg3: '#eef3f8',
  bg4: '#dde7f0',

  ink0: '#101828',
  ink1: '#344054',
  ink2: '#667085',
  ink3: '#98a2b3',
  ink4: '#d0d5dd',

  line1: 'rgba(16,24,40,0.08)',
  line2: 'rgba(16,24,40,0.13)',
  line3: 'rgba(16,24,40,0.22)',

  surface: 'rgba(255,255,255,0.82)',
  surfaceSolid: '#ffffff',
  surfaceRaised: '#f8fbff',
  nav: 'rgba(255,255,255,0.96)',
  navSolid: '#ffffff',
  onImage: '#f8fafc',
  onImageMuted: 'rgba(248,250,252,0.78)',
  darkScrim: 'rgba(8,11,18,0.92)',

  accent: '#F7B500', // solar gold
  accent2: '#FFD15C',
  accentSoft: 'rgba(247,181,0,0.14)',
  accentGlow: 'rgba(247,181,0,0.45)',
  accentInk: '#FFCE51',

  live: '#21d07a',
  warn: '#F7B500',
  alert: '#ff5b4d',
  mars: '#D96A1B',
  neon: '#3DA9FC',
  purple: '#6E44FF',

  ghanaR: '#CF0921',
  ghanaY: '#FCD116',
  ghanaG: '#0B8F47',
} as const;

export const DARK = {
  bg0: '#0b1018',
  bg1: '#0f1622',
  bg2: '#121a28',
  bg3: '#182232',
  bg4: '#1f2b3f',

  ink0: '#f8fafc',
  ink1: '#e2e8f0',
  ink2: '#b0b8c5',
  ink3: '#8a94a6',
  ink4: '#515b6b',

  line1: 'rgba(248,250,252,0.08)',
  line2: 'rgba(248,250,252,0.14)',
  line3: 'rgba(248,250,252,0.22)',

  surface: 'rgba(18,26,40,0.86)',
  surfaceSolid: '#121a28',
  surfaceRaised: '#162033',
  nav: 'rgba(12,17,26,0.95)',
  navSolid: '#0c111a',
  onImage: '#f8fafc',
  onImageMuted: 'rgba(248,250,252,0.76)',
  darkScrim: 'rgba(2,4,8,0.88)',

  accent: '#F7B500',
  accent2: '#FFD15C',
  accentSoft: 'rgba(247,181,0,0.18)',
  accentGlow: 'rgba(247,181,0,0.5)',
  accentInk: '#FFCE51',

  live: '#21d07a',
  warn: '#F7B500',
  alert: '#ff5b4d',
  mars: '#D96A1B',
  neon: '#3DA9FC',
  purple: '#6E44FF',

  ghanaR: '#CF0921',
  ghanaY: '#FCD116',
  ghanaG: '#0B8F47',
} as const;

export type ThemeName = 'light' | 'dark';
export type ThemeColors = typeof LIGHT | typeof DARK;
export const C = LIGHT;

export const F = {
  logo: 'Michroma_400Regular',
  display: 'Orbitron_600SemiBold',
  displayBold: 'Orbitron_700Bold',
  body: 'Inter_400Regular',
  bodyMed: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  mono: 'JetBrainsMono_400Regular',
} as const;

export const RADIUS = { sm: 8, md: 14, lg: 20, xl: 28, xxl: 36 };
export const SPACE = { xs: 6, sm: 10, md: 16, lg: 22, xl: 34, xxl: 52 };

export const card = {
  backgroundColor: C.surface,
  borderColor: C.line1,
  borderWidth: 1,
  borderRadius: RADIUS.lg,
};

export const shadow =
  Platform.OS === 'web'
    ? { boxShadow: '0 10px 18px rgba(16, 24, 40, 0.08)' }
    : {
        shadowColor: '#101828',
        shadowOpacity: 0.08,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 10 },
        // elevation: , // this creates an inner offset of btn;
      };

// Cinematic public-domain space backdrops (Wikimedia / NASA), using stable URLs.
export const SPACE_BG = {
  hero:
    'https://assets.science.nasa.gov/dynamicimage/assets/science/missions/webb/science/2022/07/STScI-01G8GYD8B1H306SSPR4MY6NGN0.png?crop=faces%2Cfocalpoint&fit=clip&h=1200&w=2400',
  milky: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Milky_Way_Arch.jpg',
};

const K_THEME = 'xinc.theme';

type ThemeContextValue = {
  theme: ThemeName;
  colors: ThemeColors;
  setTheme: (next: ThemeName) => void;
  toggleTheme: () => void;
};

const ThemeCtx = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({
  children,
  forcedTheme,
}: {
  children: React.ReactNode;
  forcedTheme?: ThemeName;
}) {
  const system = (Appearance.getColorScheme() ?? 'light') as ThemeName;
  const [theme, setThemeState] = useState<ThemeName>(system);

  useEffect(() => {
    if (forcedTheme) {
      setThemeState(forcedTheme);
      return;
    }

    (async () => {
      try {
        const stored = await AsyncStorage.getItem(K_THEME);
        if (stored === 'light' || stored === 'dark') setThemeState(stored);
      } catch {
        setThemeState(system);
      }
    })();
  }, [system, forcedTheme]);

  const activeTheme = forcedTheme ?? theme;

  const setTheme = useCallback(
    async (next: ThemeName) => {
      if (forcedTheme) {
        setThemeState(forcedTheme);
        return;
      }

      setThemeState(next);
      await AsyncStorage.setItem(K_THEME, next);
    },
    [forcedTheme],
  );

  const toggleTheme = useCallback(() => {
    if (forcedTheme) return;
    setTheme(activeTheme === 'dark' ? 'light' : 'dark');
  }, [activeTheme, forcedTheme, setTheme]);

  const colors: ThemeColors = activeTheme === 'dark' ? DARK : LIGHT;
  const value = useMemo(
    () => ({ theme: activeTheme, colors, setTheme, toggleTheme }),
    [activeTheme, colors, setTheme, toggleTheme],
  );

  return React.createElement(ThemeCtx.Provider, { value }, children);
}

export function useTheme() {
  const v = useContext(ThemeCtx);
  if (!v) throw new Error('useTheme must be used within ThemeProvider');
  return v;
}
