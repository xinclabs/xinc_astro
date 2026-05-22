// Shared UI primitives: Screen, Btn, Eyebrow, SectionHead, Tag, GhanaBar, Stat
import React, { useMemo } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  ViewStyle,
  StyleProp,
  Platform,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Starfield } from './Starfield';
import { Icon } from './Icons';
import { F, RADIUS, SPACE, useTheme } from '../theme';

export function Screen({
  children,
  scroll = true,
  edges = ['top'],
}: {
  children: React.ReactNode;
  scroll?: boolean;
  edges?: ('top' | 'bottom')[];
}) {
  const { colors: C, theme } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg0 }}>
      <Starfield tone={theme === 'dark' ? 'dark' : 'light'} />
      <BottomSafeAreaFill color={C.bg0} />
      <SafeAreaView style={{ flex: 1 }} edges={edges}>
        {scroll ? (
          <ScrollView
            contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          children
        )}
      </SafeAreaView>
    </View>
  );
}

export function BottomSafeAreaFill({
  color,
  minHeight = 0,
}: {
  color?: string;
  minHeight?: number;
}) {
  const { colors: C } = useTheme();
  const { bottom } = useSafeAreaInsets();
  const height = Math.max(bottom, minHeight);

  if (height <= 0) return null;

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height,
        backgroundColor: color ?? C.bg0,
      }}
    />
  );
}

export function Btn({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  style,
  right,
  tone = 'normal',
}: {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  style?: StyleProp<ViewStyle>;
  right?: React.ReactNode;
  tone?: 'normal' | 'inverse';
}) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        btn: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          borderRadius: RADIUS.md,
          borderWidth: 1,
        },
        btnGlow:
          Platform.OS === 'web'
            ? { boxShadow: `0 0 14px ${C.accentGlow}` }
            : {
                shadowColor: C.accent,
                shadowOpacity: 0.5,
                shadowRadius: 14,
                shadowOffset: { width: 0, height: 0 },
                elevation: 6,
              },
        btnLabel: { fontFamily: F.bodySemi, letterSpacing: 0.4 },
        eyebrow: {
          fontFamily: F.mono,
          color: C.accent,
          fontSize: 10.5,
          letterSpacing: 3,
          marginBottom: 10,
        },
        h2: {
          fontFamily: F.displayBold,
          color: C.ink0,
          fontSize: 26,
          lineHeight: 32,
        },
        sub: {
          fontFamily: F.body,
          color: C.ink2,
          fontSize: 14,
          lineHeight: 21,
          marginTop: 10,
        },
        tag: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          paddingHorizontal: 9,
          paddingVertical: 4,
          borderRadius: 999,
          borderWidth: 1,
          alignSelf: 'flex-start',
        },
        tagText: { fontFamily: F.mono, fontSize: 9, letterSpacing: 1.5 },
        dot: { width: 6, height: 6, borderRadius: 3 },
        statValue: { fontFamily: F.displayBold, color: C.ink0, fontSize: 22 },
        statLabel: {
          fontFamily: F.mono,
          color: C.ink2,
          fontSize: 9,
          letterSpacing: 2,
          marginTop: 3,
        },
      }),
    [C.accent, C.accentGlow, C.ink0, C.ink2],
  );
  const pad =
    size === 'sm'
      ? { paddingVertical: 9, paddingHorizontal: 16 }
      : size === 'lg'
        ? { paddingVertical: 16, paddingHorizontal: 26 }
        : { paddingVertical: 13, paddingHorizontal: 20 };
  const fs = size === 'sm' ? 12 : size === 'lg' ? 15 : 13.5;
  const bg =
    variant === 'primary' ? C.accent : variant === 'outline' ? 'transparent' : 'transparent';
  const fg = variant === 'primary' ? '#0a0a0a' : tone === 'inverse' ? C.onImage : C.ink0;
  const border =
    variant === 'outline'
      ? tone === 'inverse'
        ? 'rgba(248,250,252,0.35)'
        : C.line3
      : variant === 'ghost'
        ? tone === 'inverse'
          ? 'rgba(248,250,252,0.22)'
          : C.line2
        : 'transparent';

  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.();
      }}
      style={({ pressed }) => [
        styles.btn,
        pad,
        { backgroundColor: bg, borderColor: border, opacity: pressed ? 0.82 : 1 },
        variant === 'primary' && styles.btnGlow,
        style,
      ]}
    >
      <Text style={[styles.btnLabel, { color: fg, fontSize: fs }]}>{label}</Text>
      {right}
    </Pressable>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        eyebrow: {
          fontFamily: F.mono,
          color: C.accent,
          fontSize: 10.5,
          letterSpacing: 3,
          marginBottom: 10,
        },
      }),
    [C.accent],
  );
  return <Text style={styles.eyebrow}>{String(children).toUpperCase()}</Text>;
}

export function ThemeToggle({
  tone = 'normal',
  label = true,
  style,
}: {
  tone?: 'normal' | 'inverse';
  label?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors: C, theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const I = isDark ? Icon.moon : Icon.sun;
  const fg = tone === 'inverse' ? C.onImage : C.ink0;
  const border = tone === 'inverse' ? 'rgba(248,250,252,0.32)' : C.line2;
  const bg = tone === 'inverse' ? 'rgba(8,11,18,0.32)' : C.surface;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        btn: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          minWidth: label ? 96 : 42,
          minHeight: 42,
          borderRadius: 999,
          borderWidth: 1,
          paddingHorizontal: label ? 13 : 0,
        },
        text: { fontFamily: F.mono, fontSize: 10, letterSpacing: 1.4 },
      }),
    [label],
  );

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: isDark }}
      accessibilityLabel={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      onPress={toggleTheme}
      hitSlop={8}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, borderColor: border, opacity: pressed ? 0.76 : 1 },
        style,
      ]}
    >
      <I size={16} color={isDark ? C.accent : fg} />
      {label && <Text style={[styles.text, { color: fg }]}>{isDark ? 'DARK' : 'LIGHT'}</Text>}
    </Pressable>
  );
}

export function SectionHead({
  eyebrow,
  title,
  accent,
  sub,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  sub?: string;
}) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        h2: {
          fontFamily: F.displayBold,
          color: C.ink0,
          fontSize: 26,
          lineHeight: 32,
        },
        sub: {
          fontFamily: F.body,
          color: C.ink2,
          fontSize: 14,
          lineHeight: 21,
          marginTop: 10,
        },
      }),
    [C.ink0, C.ink2],
  );
  return (
    <View style={{ marginBottom: SPACE.lg }}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Text style={styles.h2}>
        {title} {accent ? <Text style={{ color: C.accent }}>{accent}</Text> : null}
      </Text>
      {sub ? <Text style={styles.sub}>{sub}</Text> : null}
    </View>
  );
}

export function Tag({
  label,
  tone = 'soon',
}: {
  label: string;
  tone?: 'live' | 'soon' | 'school' | 'vip';
}) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        tag: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          paddingHorizontal: 9,
          paddingVertical: 4,
          borderRadius: 999,
          borderWidth: 1,
          alignSelf: 'flex-start',
        },
        tagText: { fontFamily: F.mono, fontSize: 9, letterSpacing: 1.5 },
        dot: { width: 6, height: 6, borderRadius: 3 },
      }),
    [],
  );
  const map = {
    live: C.live,
    soon: C.accent,
    school: C.neon,
    vip: C.purple,
  } as const;
  const col = map[tone];
  return (
    <View style={[styles.tag, { borderColor: col + '66', backgroundColor: col + '1f' }]}>
      {tone === 'live' && <View style={[styles.dot, { backgroundColor: col }]} />}
      <Text style={[styles.tagText, { color: col }]}>{label.toUpperCase()}</Text>
    </View>
  );
}

export function GhanaBar({ width = 54, height = 6 }: { width?: number; height?: number }) {
  const { colors: C } = useTheme();
  return (
    <View style={{ flexDirection: 'row', width, height, borderRadius: 2, overflow: 'hidden' }}>
      <View style={{ flex: 1, backgroundColor: C.ghanaR }} />
      <View style={{ flex: 1, backgroundColor: C.ghanaY }} />
      <View style={{ flex: 1, backgroundColor: C.ghanaG }} />
    </View>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        statValue: { fontFamily: F.displayBold, color: C.ink0, fontSize: 22 },
        statLabel: {
          fontFamily: F.mono,
          color: C.ink2,
          fontSize: 9,
          letterSpacing: 2,
          marginTop: 3,
        },
      }),
    [C.ink0, C.ink2],
  );
  return (
    <View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label.toUpperCase()}</Text>
    </View>
  );
}

export function Cedi({ amount, size = 26 }: { amount: number; size?: number }) {
  const { colors: C } = useTheme();
  return (
    <Text style={{ fontFamily: F.displayBold, color: C.ink0, fontSize: size }}>
      <Text style={{ color: C.accent, fontSize: size * 0.62 }}>GH₵ </Text>
      {amount}
    </Text>
  );
}
