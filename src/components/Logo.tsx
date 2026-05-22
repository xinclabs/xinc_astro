import React from 'react';
import { ImageStyle, StyleProp, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import Svg, { G, Rect } from 'react-native-svg';
import { C, F } from '../theme';

const ASTRO_LOGOS = {
  lockup: require('../../assets/brand/logo-auth.png'),
  mark: require('../../assets/brand/logo-account.png'),
  mini: require('../../assets/brand/logo-mini.png'),
  header: require('../../assets/brand/logo-header.png'),
  ticket: require('../../assets/brand/logo-ticket.png'),
} as const;

const LOGO_RATIO = {
  lockup: 720 / 580,
  mark: 1,
  mini: 720 / 180,
  header: 640 / 160,
  ticket: 520 / 130,
} as const;

type AstroLogoVariant = keyof typeof ASTRO_LOGOS;

export function XincAstroLogoImage({
  variant = 'lockup',
  width,
  height,
  style,
}: {
  variant?: AstroLogoVariant;
  width?: number;
  height?: number;
  style?: StyleProp<ImageStyle>;
}) {
  const ratio = LOGO_RATIO[variant];
  const resolvedWidth = width ?? (height ? height * ratio : 180);
  const resolvedHeight = height ?? resolvedWidth / ratio;

  return (
    <Image
      source={ASTRO_LOGOS[variant]}
      style={[{ width: resolvedWidth, height: resolvedHeight }, style]}
      contentFit="contain"
      cachePolicy="memory-disk"
      transition={0}
      accessible
      accessibilityLabel="XINC ASTRO"
    />
  );
}

export function XincAstroMark({
  size = 64,
}: {
  size?: number;
  color?: string;
}) {
  return <XincAstroLogoImage variant="mark" width={size} height={size} />;
}

export function XincAstroLockup({
  size = 96,
}: {
  size?: number;
  color?: string;
}) {
  return <XincAstroLogoImage variant="lockup" height={size} />;
}

export function XincAstroHeaderLogo({ width, height = 34 }: { height?: number; width?: number }) {
  return <XincAstroLogoImage variant="header" width={width} height={width ? undefined : height} />;
}

export function XincAstroTicketLogo({ width, height = 38 }: { height?: number; width?: number }) {
  return <XincAstroLogoImage variant="ticket" width={width} height={width ? undefined : height} />;
}

export function XincLabsMark({ size = 28, color = C.ink0 }: { size?: number; color?: string }) {
  const Arm = ({ rotate }: { rotate: number }) => (
    <G transform={`rotate(${rotate} 50 50)`}>
      <Rect x={22} y={32} width={14} height={3} fill={color} />
      <Rect x={22} y={37} width={14} height={3} fill={color} />
      <Rect x={22} y={42} width={14} height={3} fill={color} />
    </G>
  );
  return (
    <Svg viewBox="0 0 100 100" width={size} height={size}>
      <Arm rotate={0} />
      <Arm rotate={90} />
      <Arm rotate={180} />
      <Arm rotate={270} />
      <Rect x={46} y={46} width={8} height={8} fill="none" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function PoweredByXincLabs({ size = 10 }: { size?: number }) {
  const c = 'rgba(245,247,250,0.55)';
  return (
    <View style={styles.poweredRow}>
      <Text style={[styles.poweredText, { fontSize: size, color: c }]}>POWERED BY</Text>
      <XincLabsMark size={size * 1.8} color={c} />
      <Text style={[styles.poweredText, { fontSize: size, color: c, letterSpacing: size * 0.3 }]}>
        XINC LABS
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  poweredRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  poweredText: {
    fontFamily: F.mono,
    letterSpacing: 2,
  },
});
