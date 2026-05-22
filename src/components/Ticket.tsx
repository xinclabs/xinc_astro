// Boarding-pass ticket — adapts the reference ticket art to portrait mobile.
import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import QRCode from 'react-native-qrcode-svg';
import { Image } from 'expo-image';
import { Ticket as TicketT } from '../data/content';
import { PLANETS } from '../data/planets';
import { XincAstroTicketLogo } from './Logo';
import { Icon } from './Icons';
import { GhanaBar } from './UI';
import { C, F } from '../theme';

function Barcode({ seed, width, height = 44 }: { seed: string; width: number; height?: number }) {
  const bars = useMemo(() => {
    let s = 0;
    for (let i = 0; i < seed.length; i++) s += seed.charCodeAt(i) * (i + 7);
    const out: { x: number; w: number }[] = [];
    let x = 0;
    while (x < 100) {
      s = (s * 9301 + 49297) % 233280;
      const w = 0.8 + (s / 233280) * 2.6;
      out.push({ x, w });
      x += w + 1.1;
    }
    return out;
  }, [seed]);
  return (
    <Svg width={width} height={height} viewBox="0 0 100 20" preserveAspectRatio="none">
      {bars.map((b, i) =>
        i % 2 === 0 ? (
          <Rect key={i} x={b.x} y={0} width={b.w} height={20} fill="#0a0a0a" />
        ) : null,
      )}
    </Svg>
  );
}

const FEATURES = [
  { ic: 'telescope', label: 'PROFESSIONAL\nTELESCOPES' },
  { ic: 'planet', label: 'PLANETS\n& MORE' },
  { ic: 'book', label: 'CATALOGUE\nACCESS' },
  { ic: 'badge', label: 'EXPERT\nGUIDANCE' },
] as const;

export function Ticket({ ticket }: { ticket: TicketT }) {
  const p = PLANETS[ticket.planet];
  return (
    <View style={styles.card}>
      {/* ── Main ── */}
      <View style={styles.main}>
        <Image
          source={p.img}
          style={styles.hero}
          contentFit="cover"
          cachePolicy="memory-disk"
          transition={300}
        />
        <View style={styles.heroFade} />

        <View style={styles.brandRow}>
          <XincAstroTicketLogo height={34} />
        </View>

        <Text style={styles.headline}>EXPLORE{'\n'}THE UNIVERSE</Text>
        <View style={styles.accentRule} />
        <Text style={styles.see}>SEE.  DISCOVER.  BEYOND.</Text>

        <Text style={styles.experience}>{ticket.experience}</Text>
        {ticket.targets && ticket.targets.length > 1 ? (
          <View style={styles.targets}>
            {ticket.targets.map((tid) => (
              <View key={tid} style={styles.targetChip}>
                <Text style={styles.targetChipT}>{PLANETS[tid].name.toUpperCase()}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.blurb} numberOfLines={2}>
            {p.blurb}
          </Text>
        )}

        <View style={styles.featureRow}>
          {FEATURES.map((f) => {
            const I = Icon[f.ic];
            return (
              <View key={f.ic} style={styles.feature}>
                <I size={20} color={C.accent} />
                <Text style={styles.featureLabel}>{f.label}</Text>
              </View>
            );
          })}
        </View>

        <View style={styles.locRow}>
          <Icon.pin size={13} color={C.accent} />
          <Text style={styles.locText}>{ticket.booth.toUpperCase()}</Text>
          <View style={styles.locDivider} />
          <Icon.globe size={13} color={C.accent} />
          <Text style={styles.locText}>WWW.XINCASTRO.COM</Text>
        </View>
      </View>

      {/* ── Perforation ── */}
      <View style={styles.perf}>
        <View style={[styles.notch, { left: -11 }]} />
        <View style={styles.dashRow}>
          {Array.from({ length: 34 }).map((_, i) => (
            <View key={i} style={styles.dash} />
          ))}
        </View>
        <View style={[styles.notch, { right: -11 }]} />
      </View>

      {/* ── Stub ── */}
      <View style={styles.stub}>
        <View style={styles.admitRow}>
          <Icon.star size={12} color={C.accent} />
          <Text style={styles.admit}>ADMIT {ticket.guests > 1 ? ticket.guests : 'ONE'}</Text>
          <Icon.star size={12} color={C.accent} />
        </View>
        <Text style={styles.spaceExp}>SPACE EXPERIENCE</Text>
        <Text style={styles.journey}>YOUR JOURNEY AWAITS</Text>

        <View style={styles.stubInfo}>
          <Row icon="calendar" label={ticket.date} />
          <Row icon="clock" label={ticket.time} />
          <Row
            icon="users"
            label={
              ticket.seats && ticket.seats.length
                ? `SEATS ${ticket.seats.join(' · ')}`
                : 'ALL AGES WELCOME'
            }
          />
        </View>

        <View style={styles.priceBlock}>
          <View>
            <Text style={styles.priceLabel}>PRICE</Text>
            <Text style={styles.priceValue}>
              <Text style={{ color: C.accent }}>GH₵</Text>
              {ticket.price}
            </Text>
            <Text style={styles.priceLabel}>{ticket.guests} GUEST{ticket.guests > 1 ? 'S' : ''}</Text>
          </View>
          <View style={styles.qrWrap}>
            <QRCode
              value={`XINCASTRO:${ticket.id}`}
              size={64}
              color="#0a0a0a"
              backgroundColor="#fff"
            />
          </View>
        </View>

        <View style={styles.stubFooter}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <GhanaBar width={26} height={16} />
            <Text style={styles.madeIn}>MADE IN{'\n'}GHANA</Text>
          </View>
          <View style={styles.barcodeWrap}>
            <Barcode seed={ticket.id} width={120} />
            <Text style={styles.barcodeId}>XA · {ticket.id}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function Row({ icon, label }: { icon: 'calendar' | 'clock' | 'users'; label: string }) {
  const I = Icon[icon];
  return (
    <View style={styles.infoRow}>
      <I size={15} color={C.accent} />
      <Text style={styles.infoText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0b0f17',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(248,250,252,0.16)',
    overflow: 'hidden',
  },
  main: { padding: 20, paddingBottom: 18 },
  hero: {
    position: 'absolute',
    right: -40,
    top: -20,
    width: 260,
    height: 260,
    borderRadius: 130,
    opacity: 0.5,
  },
  heroFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(11,15,23,0.45)',
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', minHeight: 38 },
  headline: {
    fontFamily: F.displayBold,
    color: C.onImage,
    fontSize: 30,
    lineHeight: 34,
    marginTop: 18,
  },
  accentRule: { width: 46, height: 3, backgroundColor: C.accent, marginTop: 12, borderRadius: 2 },
  see: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 11, letterSpacing: 3, marginTop: 12 },
  experience: { fontFamily: F.bodySemi, color: C.onImage, fontSize: 15, marginTop: 16 },
  targets: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  targetChip: {
    borderWidth: 1,
    borderColor: C.accent + '66',
    backgroundColor: C.accent + '1c',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  targetChipT: { fontFamily: F.mono, color: C.accent, fontSize: 8, letterSpacing: 1 },
  blurb: { fontFamily: F.body, color: C.onImageMuted, fontSize: 12, lineHeight: 18, marginTop: 6 },
  featureRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 },
  feature: { alignItems: 'center', gap: 6, flex: 1 },
  featureLabel: {
    fontFamily: F.mono,
    color: C.onImageMuted,
    fontSize: 7.5,
    letterSpacing: 1,
    textAlign: 'center',
    lineHeight: 11,
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 18,
    borderWidth: 1,
    borderColor: 'rgba(248,250,252,0.16)',
    borderRadius: 999,
    paddingVertical: 9,
    paddingHorizontal: 14,
  },
  locText: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 9, letterSpacing: 1 },
  locDivider: { width: 1, height: 14, backgroundColor: 'rgba(248,250,252,0.16)', marginHorizontal: 4 },
  perf: { height: 22, justifyContent: 'center' },
  notch: {
    position: 'absolute',
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: C.bg0,
    top: 0,
  },
  dashRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 18 },
  dash: { width: 6, height: 1.5, backgroundColor: 'rgba(248,250,252,0.24)', borderRadius: 1 },
  stub: { padding: 20, paddingTop: 14 },
  admitRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  admit: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 11, letterSpacing: 4 },
  spaceExp: {
    fontFamily: F.displayBold,
    color: C.onImage,
    fontSize: 24,
    letterSpacing: 1,
    textAlign: 'center',
    marginTop: 8,
  },
  journey: {
    fontFamily: F.mono,
    color: C.onImageMuted,
    fontSize: 9,
    letterSpacing: 3,
    textAlign: 'center',
    marginTop: 8,
  },
  stubInfo: { gap: 12, marginTop: 20 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  infoText: { fontFamily: F.bodyMed, color: C.onImageMuted, fontSize: 13, letterSpacing: 1 },
  priceBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    borderTopWidth: 1,
    borderColor: 'rgba(248,250,252,0.16)',
    paddingTop: 18,
  },
  priceLabel: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 9, letterSpacing: 2 },
  priceValue: { fontFamily: F.displayBold, color: C.onImage, fontSize: 34, marginVertical: 2 },
  qrWrap: { backgroundColor: '#fff', padding: 6, borderRadius: 8 },
  stubFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  madeIn: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 8, letterSpacing: 1.5, lineHeight: 11 },
  barcodeWrap: { alignItems: 'center', backgroundColor: '#fff', padding: 6, borderRadius: 6 },
  barcodeId: { fontFamily: F.mono, color: '#0a0a0a', fontSize: 7, letterSpacing: 1, marginTop: 3 },
});
