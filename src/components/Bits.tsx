// Reusable visual building blocks for the redesigned UI
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ViewStyle, StyleProp, ImageSourcePropType, Platform } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { F, RADIUS, shadow, useTheme } from '../theme';

export function GlassCard({
  children,
  style,
  glow,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  glow?: string;
}) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        glass: {
          backgroundColor: C.surface,
          borderRadius: RADIUS.lg,
        },
      }),
    [C.surface],
  );
  return (
    <View
      style={[
        styles.glass,
        shadow,
        glow
          ? Platform.OS === 'web'
            ? { borderColor: glow + '55', boxShadow: `0 10px 18px ${glow}33` }
            : { borderColor: glow + '55', shadowColor: glow, shadowOpacity: 0.35 }
          : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function Divider({ label }: { label?: string }) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        line: { height: 1, backgroundColor: C.line2, marginVertical: 4 },
        lineFlex: { flex: 1, height: 1, backgroundColor: C.line2 },
        dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
        dividerLabel: { fontFamily: F.mono, color: C.ink3, fontSize: 10, letterSpacing: 3 },
      }),
    [C.ink3, C.line2],
  );
  if (!label) return <View style={styles.line} />;
  return (
    <View style={styles.dividerRow}>
      <View style={styles.lineFlex} />
      <Text style={styles.dividerLabel}>{label.toUpperCase()}</Text>
      <View style={styles.lineFlex} />
    </View>
  );
}

export function PriceChip({ amount, accent }: { amount: number; accent?: string }) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        chip: {
          flexDirection: 'row',
          alignItems: 'flex-end',
          gap: 3,
          borderWidth: 1,
          borderRadius: 999,
          paddingHorizontal: 12,
          paddingVertical: 7,
        },
        chipCcy: { fontFamily: F.displayBold, fontSize: 12, marginBottom: 1 },
        chipAmt: { fontFamily: F.displayBold, fontSize: 18 },
        chipPer: { fontFamily: F.mono, color: C.ink3, fontSize: 9, marginBottom: 2, marginLeft: 2 },
      }),
    [C.ink3],
  );
  const col = accent ?? C.accent;
  return (
    <View style={[styles.chip, { borderColor: col + '66', backgroundColor: col + '1c' }]}>
      <Text style={[styles.chipCcy, { color: col }]}>GH₵</Text>
      <Text style={[styles.chipAmt, { color: C.ink0 }]}>{amount}</Text>
      <Text style={styles.chipPer}>/ guest</Text>
    </View>
  );
}

export function Pill({
  label,
  color,
  filled,
}: {
  label: string;
  color?: string;
  filled?: boolean;
}) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        pill: {
          borderWidth: 1,
          borderRadius: 999,
          paddingHorizontal: 10,
          paddingVertical: 5,
          alignSelf: 'flex-start',
        },
        pillText: { fontFamily: F.mono, fontSize: 9, letterSpacing: 1.5 },
      }),
    [],
  );
  const col = color ?? C.accent;
  return (
    <View
      style={[
        styles.pill,
        {
          borderColor: col + (filled ? 'ff' : '66'),
          backgroundColor: filled ? col : col + '1c',
        },
      ]}
    >
      <Text style={[styles.pillText, { color: filled ? '#0a0a0a' : col }]}>
        {label.toUpperCase()}
      </Text>
    </View>
  );
}

// Full-bleed image with a bottom-up scrim so text stays readable
export function HeroImage({
  uri,
  height,
  children,
  tint = 'rgba(3,5,10,0.55)',
}: {
  uri: ImageSourcePropType;
  height: number;
  children?: React.ReactNode;
  tint?: string;
}) {
  return (
    <View style={{ height, width: '100%' }}>
      <Image
        source={uri}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={400}
        cachePolicy="memory-disk"
      />
      <LinearGradient
        colors={['transparent', tint, 'rgba(3,5,10,0.88)']}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

export function ScrollCue({ label = 'SCROLL' }: { label?: string }) {
  const { colors: C } = useTheme();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        cue: { alignItems: 'center', gap: 8, marginTop: 22 },
        cueText: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 9, letterSpacing: 4 },
        cueMouse: {
          width: 20,
          height: 32,
          borderRadius: 12,
          borderWidth: 1.5,
          borderColor: C.onImageMuted,
          alignItems: 'center',
          paddingTop: 6,
        },
        cueDot: { width: 3, height: 6, borderRadius: 2, backgroundColor: C.accent },
      }),
    [C],
  );
  return (
    <View style={styles.cue}>
      <Text style={styles.cueText}>{label}</Text>
      <View style={styles.cueMouse}>
        <View style={styles.cueDot} />
      </View>
    </View>
  );
}
