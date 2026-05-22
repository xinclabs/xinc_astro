// Cinematic ~3s intro on the real XINC ASTRO artwork.
import React, { useEffect, useMemo } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Starfield } from './Starfield';
import { LogoAstro, PoweredByLabs } from './Brand';
import { BottomSafeAreaFill } from './UI';
import { F, useTheme } from '../theme';

export function SplashOverlay({ onDone }: { onDone: () => void }) {
  const { width } = useWindowDimensions();
  const { colors: C } = useTheme();
  const fade = useSharedValue(1);
  const logoIn = useSharedValue(0);
  const ring = useSharedValue(0);
  const hint = useSharedValue(0.25);

  useEffect(() => {
    logoIn.value = withTiming(1, { duration: 1300, easing: Easing.out(Easing.cubic) });
    ring.value = withRepeat(withTiming(1, { duration: 3000, easing: Easing.linear }), -1, false);
    hint.value = withDelay(
      1100,
      withRepeat(withTiming(1, { duration: 1300, easing: Easing.inOut(Easing.ease) }), -1, true),
    );
    const t = setTimeout(dismiss, 3000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dismiss = () => {
    fade.value = withTiming(0, { duration: 650 }, (fin) => {
      if (fin) runOnJS(onDone)();
    });
  };

  const wrap = useAnimatedStyle(() => ({ opacity: fade.value }));
  const logo = useAnimatedStyle(() => ({
    opacity: logoIn.value,
    transform: [{ scale: 0.9 + logoIn.value * 0.1 }],
  }));
  const ringStyle = useAnimatedStyle(() => ({
    opacity: 0.5 - ring.value * 0.5,
    transform: [{ scale: 0.7 + ring.value * 1.1 }],
  }));
  const hintStyle = useAnimatedStyle(() => ({ opacity: hint.value }));

  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: { backgroundColor: '#03050a', zIndex: 100 },
        center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
        logoStack: { alignItems: 'center', justifyContent: 'center' },
        ring: {
          position: 'absolute',
          borderWidth: 1,
          borderColor: 'rgba(247,181,0,0.4)',
        },
        footer: { position: 'absolute', bottom: 56, left: 0, right: 0, alignItems: 'center', gap: 16 },
        hint: { fontFamily: F.mono, color: C.ink2, fontSize: 10, letterSpacing: 4 },
      }),
    [C],
  );

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.root, wrap]}>
      <BottomSafeAreaFill color="#03050a" />
      <Starfield count={150} tone="dark" />
      <LinearGradient
        colors={['rgba(247,181,0,0.06)', 'transparent', 'rgba(150,120,255,0.05)']}
        style={StyleSheet.absoluteFill}
      />
      <Pressable style={styles.center} onPress={dismiss}>
        <View style={styles.logoStack}>
          <Animated.View
            style={[
              styles.ring,
              { width: width * 0.78, height: width * 0.78, borderRadius: width },
              ringStyle,
            ]}
          />
          <Animated.View style={logo}>
            <LogoAstro width={width * 0.74} tone="inverse" />
          </Animated.View>
        </View>
      </Pressable>
      <View style={styles.footer}>
        <PoweredByLabs width={130} tone="inverse" />
        <Animated.Text style={[styles.hint, hintStyle]}>TAP TO ENTER</Animated.Text>
      </View>
    </Animated.View>
  );
}
