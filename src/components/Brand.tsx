import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { F, ThemeColors, useTheme } from '../theme';
import { XincAstroHeaderLogo, XincAstroLogoImage, XincLabsMark } from './Logo';

type Tone = 'normal' | 'inverse';

const toneInk = (C: ThemeColors, tone: Tone) => (tone === 'inverse' ? C.onImage : C.ink0);
const toneMuted = (C: ThemeColors, tone: Tone) => (tone === 'inverse' ? C.onImageMuted : C.ink2);

export function LogoAstro({ width = 220 }: { width?: number; tone?: Tone }) {
  return <XincAstroLogoImage variant="lockup" width={width} />;
}

export function LogoAstroMini({ size = 40 }: { size?: number; tone?: Tone }) {
  return <XincAstroHeaderLogo height={size} />;
}

export function LogoLabs({ width = 150, tone = 'normal' }: { width?: number; tone?: Tone }) {
  const { colors: C } = useTheme();
  const mark = width * 0.26;
  return (
    <View style={styles.labsRow}>
      <XincLabsMark size={mark} color={toneInk(C, tone)} />
      <Text style={[styles.labsName, { color: toneInk(C, tone), fontSize: Math.max(13, width * 0.13) }]}>
        Xinc Labs
      </Text>
    </View>
  );
}

export function PartnersFooter({ tone = 'normal' }: { tone?: Tone }) {
  const { colors: C } = useTheme();
  const names = ['XINC LABS', 'XINC AI', 'GH POLLS', 'AKANAYO COMPANY LTD'];
  const ink = toneMuted(C, tone);
  const chipBorder = tone === 'inverse' ? 'rgba(248,250,252,0.18)' : C.line2;
  const chipBg = tone === 'inverse' ? 'rgba(8,11,18,0.18)' : C.bg2;
  const chipText = tone === 'inverse' ? C.onImageMuted : C.ink2;
  return (
    <View style={styles.partners}>
      <Text style={[styles.partnersLabel, { color: ink }]}>PARTNERS</Text>
      <View style={styles.partnersWrap}>
        {names.map((n) => (
          <View key={n} style={[styles.partnerChip, { borderColor: chipBorder, backgroundColor: chipBg }]}>
            <Text style={[styles.partnerText, { color: chipText }]}>{n}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function PoweredByLabs({ width = 120, tone = 'normal' }: { width?: number; tone?: Tone }) {
  const { colors: C } = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      <Text style={[styles.powered, { color: toneMuted(C, tone) }]}>POWERED BY</Text>
      <LogoLabs width={width} tone={tone} />
    </View>
  );
}

const styles = StyleSheet.create({
  labsRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  labsName: { fontFamily: F.logo, letterSpacing: 4 },
  powered: { fontFamily: F.mono, fontSize: 9, letterSpacing: 4 },
  partners: { alignItems: 'center', gap: 12 },
  partnersLabel: { fontFamily: F.mono, fontSize: 9, letterSpacing: 4 },
  partnersWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  partnerChip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  partnerText: { fontFamily: F.mono, fontSize: 9, letterSpacing: 1.4 },
});
