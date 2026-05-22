// Ambient deep-space backdrop: layered gradient + deterministic star dots
import React, { useMemo } from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme';

// Deterministic PRNG so stars don't jump on every render
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function Starfield({ count = 90, tone }: { count?: number; tone?: 'light' | 'dark' }) {
  const { colors: C, theme } = useTheme();
  const mode = tone ?? (theme === 'dark' ? 'dark' : 'light');
  const { width, height } = useWindowDimensions();
  const stars = useMemo(() => {
    const r = rng(42);
    return Array.from({ length: count }).map(() => ({
      left: r() * width,
      top: r() * height,
      size: r() * 1.8 + 0.4,
      opacity: r() * 0.6 + 0.15,
    }));
  }, [count, width, height]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LinearGradient
        colors={mode === 'dark' ? ['#03050a', '#05070e', '#03050a'] : [C.bg0, '#e8eef7', C.bg0]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={
          mode === 'dark'
            ? ['transparent', 'rgba(120,140,200,0.06)', 'transparent']
            : ['transparent', 'rgba(61,169,252,0.08)', 'transparent']
        }
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {stars.map((s, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            borderRadius: s.size,
            backgroundColor: mode === 'dark' ? '#fff' : '#637083',
            opacity: mode === 'dark' ? s.opacity : s.opacity * 0.45,
          }}
        />
      ))}
    </View>
  );
}
