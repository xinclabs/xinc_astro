import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Image } from 'expo-image';
import { Screen, Btn, Eyebrow } from '@/src/components/UI';
import { GlassCard, Pill } from '@/src/components/Bits';
import { Icon } from '@/src/components/Icons';
import { PLANETS } from '@/src/data/planets';
import { F, SPACE, shadow, useTheme } from '@/src/theme';

const ITEMS = [
  { id: 'astro-lamp', name: 'Luna 3D Lamp', price: 240, tag: 'Best seller', img: PLANETS.moon.img },
  { id: 'mars-print', name: 'Mars Terrain Print', price: 180, tag: 'New', img: PLANETS.mars.img },
  { id: 'ringed-light', name: 'Saturn Ring Light', price: 320, tag: 'Limited', img: PLANETS.saturn.img },
  { id: 'jupiter-sculpt', name: 'Jupiter Desk Orb', price: 260, tag: 'Studio', img: PLANETS.jupiter.img },
];

export default function Shop() {
  const { colors: C } = useTheme();
  const s = useMemo(
    () =>
      StyleSheet.create({
        head: { paddingHorizontal: SPACE.lg, paddingTop: 16, paddingBottom: 10 },
        h1: { fontFamily: F.displayBold, color: C.ink0, fontSize: 34, marginTop: 10 },
        sub: { fontFamily: F.body, color: C.ink2, fontSize: 14, lineHeight: 21, marginTop: 10 },
        rail: { marginTop: 12 },
        card: {
          width: 260,
          borderRadius: 22,
          overflow: 'hidden',
          backgroundColor: C.surface,
          ...shadow,
        },
        img: { width: '100%', height: 220 },
        body: { padding: 16, gap: 8 },
        name: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 16 },
        price: { fontFamily: F.displayBold, color: C.ink0, fontSize: 20 },
        metaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
        cta: { marginTop: 16, paddingHorizontal: SPACE.lg },
        ctaCard: { padding: 18 },
        ctaTitle: { fontFamily: F.displayBold, color: C.ink0, fontSize: 20 },
        ctaSub: { fontFamily: F.body, color: C.ink2, fontSize: 13.5, lineHeight: 20, marginTop: 8 },
      }),
    [C],
  );

  return (
    <Screen>
      <View style={s.head}>
        <Eyebrow>Shop · Studio objects</Eyebrow>
        <Text style={s.h1}>
          Astronomical <Text style={{ color: C.accent }}>objects</Text>
        </Text>
        <Text style={s.sub}>
          3D illuminated pieces, terrain prints, and desk-scale planets for your workspace.
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 16, paddingHorizontal: SPACE.lg }}
        style={s.rail}
        snapToInterval={260 + 16}
        decelerationRate="fast"
        snapToAlignment="start"
      >
        {ITEMS.map((it) => (
          <Pressable key={it.id} style={s.card}>
            <Image source={it.img} style={s.img} contentFit="cover" cachePolicy="memory-disk" />
            <View style={s.body}>
              <View style={s.metaRow}>
                <Text style={s.name}>{it.name}</Text>
                <Pill label={it.tag} color={C.accent} />
              </View>
              <Text style={s.price}>GH₵{it.price}</Text>
              <Btn label="Add to cart" size="sm" right={<Icon.arrow size={13} color="#0a0a0a" />} />
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <View style={s.cta}>
        <GlassCard style={s.ctaCard}>
          <Text style={s.ctaTitle}>Design your own constellation</Text>
          <Text style={s.ctaSub}>
            Custom neon signage, engraved acrylic star maps, and wall-size sky charts. Built on
            request for homes, studios, and observatories.
          </Text>
          <Btn label="Request a quote" variant="outline" style={{ marginTop: 14 }} />
        </GlassCard>
      </View>
    </Screen>
  );
}
