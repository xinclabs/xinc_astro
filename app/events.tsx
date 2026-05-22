import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useMemo } from 'react';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Starfield } from '@/src/components/Starfield';
import { BottomSafeAreaFill, Btn } from '@/src/components/UI';
import { Pill } from '@/src/components/Bits';
import { Icon } from '@/src/components/Icons';
import { EVENTS } from '@/src/data/content';
import { PLANETS } from '@/src/data/planets';
import { F, SPACE, shadow, useTheme } from '@/src/theme';

export default function Events() {
  const { colors: C, theme } = useTheme();
  const insets = useSafeAreaInsets();
  const s = useMemo(
    () =>
      StyleSheet.create({
        bar: { paddingHorizontal: SPACE.lg, paddingVertical: 12 },
        back: { fontFamily: F.bodyMed, color: C.ink2, fontSize: 15 },
        head: { paddingHorizontal: SPACE.lg, paddingTop: 8, paddingBottom: 4 },
        kicker: { fontFamily: F.mono, color: C.accent, fontSize: 10.5, letterSpacing: 3 },
        h1: { fontFamily: F.displayBold, color: C.ink0, fontSize: 32, marginTop: 12 },
        sub: { fontFamily: F.body, color: C.ink2, fontSize: 14, lineHeight: 21, marginTop: 12 },
        card: {
          marginHorizontal: SPACE.lg,
          marginTop: 18,
          borderRadius: 22,
          overflow: 'hidden',
          backgroundColor: C.surfaceSolid,
          ...shadow,
        },
        imgWrap: { height: 200, justifyContent: 'space-between' },
        imgTop: { padding: 16, alignItems: 'flex-start', gap: 8 },
        imgBottom: { padding: 18 },
        kick: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 10, letterSpacing: 2 },
        title: { fontFamily: F.displayBold, color: C.onImage, fontSize: 24, marginTop: 6 },
        body: { padding: 18 },
        blurb: { fontFamily: F.body, color: C.ink1, fontSize: 14, lineHeight: 21 },
        dateRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16 },
        dateChip: {
          borderWidth: 1,
          borderColor: C.line2,
          borderRadius: 999,
          paddingHorizontal: 10,
          paddingVertical: 6,
          backgroundColor: C.bg2,
        },
        dateChipT: { fontFamily: F.mono, color: C.ink2, fontSize: 9, letterSpacing: 1 },
        includes: { gap: 11, marginTop: 16 },
        incRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
        tick: {
          width: 21,
          height: 21,
          borderRadius: 11,
          backgroundColor: C.accentSoft,
          alignItems: 'center',
          justifyContent: 'center',
        },
        incText: { flex: 1, fontFamily: F.body, color: C.ink1, fontSize: 13 },
        metaRow: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 18,
          borderTopWidth: 1,
          borderColor: C.line2,
          paddingTop: 16,
        },
        duration: { fontFamily: F.mono, color: C.ink2, fontSize: 11 },
        price: { fontFamily: F.displayBold, color: C.ink0, fontSize: 22 },
        per: { fontFamily: F.mono, color: C.ink3, fontSize: 10 },
      }),
    [C],
  );
  return (
    <View style={{ flex: 1, backgroundColor: C.bg0 }}>
      <Starfield count={70} tone={theme === 'dark' ? 'dark' : 'light'} />
      <BottomSafeAreaFill color={C.bg0} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={s.bar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={s.back}>‹ Back</Text>
          </Pressable>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 60 + insets.bottom }}
        >
          <View style={s.head}>
            <Text style={s.kicker}>SIGNATURE EVENTS</Text>
            <Text style={s.h1}>
              More than a <Text style={{ color: C.accent }}>look</Text>
            </Text>
            <Text style={s.sub}>
              Curated nights — date nights, dome cinema, 3D galaxy flights and more. Built around the
              dome, not just pointed at the sky.
            </Text>
          </View>

          {EVENTS.map((e) => (
            <View key={e.id} style={s.card}>
              <View style={s.imgWrap}>
                <Image
                  source={PLANETS[e.planet].img}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                  transition={400}
                  cachePolicy="memory-disk"
                />
                <LinearGradient
                  colors={['transparent', 'rgba(8,11,18,0.5)', '#0a0e16']}
                  locations={[0, 0.5, 1]}
                  style={StyleSheet.absoluteFill}
                />
                <View style={s.imgTop}>
                  <Pill label={e.badge} color={C.accent} />
                  <Pill label={e.audience} color={C.neon} />
                </View>
                <View style={s.imgBottom}>
                  <Text style={s.kick}>{e.kicker}</Text>
                  <Text style={s.title}>{e.title}</Text>
                </View>
              </View>

              <View style={s.body}>
                <Text style={s.blurb}>{e.blurb}</Text>

                <View style={s.dateRow}>
                  {e.nextDates.map((d) => (
                    <View key={d} style={s.dateChip}>
                      <Text style={s.dateChipT}>{d.toUpperCase()}</Text>
                    </View>
                  ))}
                </View>

                <View style={s.includes}>
                  {e.includes.map((it) => (
                    <View key={it} style={s.incRow}>
                      <View style={s.tick}>
                        <Icon.check size={12} color={C.accent} />
                      </View>
                      <Text style={s.incText}>{it}</Text>
                    </View>
                  ))}
                </View>

                <View style={s.metaRow}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                    <Icon.clock size={14} color={C.ink2} />
                    <Text style={s.duration}>{e.duration}</Text>
                  </View>
                  <Text style={s.price}>
                    <Text style={{ color: C.accent, fontSize: 13 }}>GH₵</Text>
                    {e.price}
                    <Text style={s.per}> / guest</Text>
                  </Text>
                </View>

                <Btn
                  label={`Book ${e.title.split(' ')[0]}`}
                  size="lg"
                  style={{ marginTop: 16 }}
                  onPress={() => router.push({ pathname: '/observatories', params: { event: e.id } })}
                  right={<Icon.arrow size={16} color="#0a0a0a" />}
                />
              </View>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
