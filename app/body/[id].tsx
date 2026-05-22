import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useMemo } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSafeAreaFill, Btn } from '@/src/components/UI';
import { GlassCard, Pill, Divider } from '@/src/components/Bits';
import { Icon } from '@/src/components/Icons';
import { PLANETS, PlanetId } from '@/src/data/planets';
import { F, SPACE, shadow, useTheme } from '@/src/theme';

export default function BodyDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = PLANETS[id as PlanetId];
  const { colors: C } = useTheme();
  const insets = useSafeAreaInsets();
  const DIFF_COLOR = {
    Beginner: C.live,
    Easy: C.live,
    Moderate: C.accent,
    Advanced: C.purple,
  } as const;
  const s = useMemo(
    () =>
      StyleSheet.create({
        missing: { flex: 1, backgroundColor: C.bg0, alignItems: 'center', justifyContent: 'center', gap: 16 },
        missingT: { fontFamily: F.body, color: C.ink2, fontSize: 15 },
        hero: { height: 420, justifyContent: 'space-between' },
        back: { padding: SPACE.lg },
        backT: { fontFamily: F.bodyMed, color: C.onImage, fontSize: 15 },
        heroText: { padding: SPACE.lg, gap: 8 },
        name: { fontFamily: F.displayBold, color: C.onImage, fontSize: 44, marginTop: 6 },
        label: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 13, letterSpacing: 2 },
        body: { paddingHorizontal: SPACE.lg, marginTop: 8 },
        blurb: { fontFamily: F.body, color: C.ink1, fontSize: 16, lineHeight: 25 },
        eyeCard: { padding: 18, marginTop: 22 },
        eyeHead: { flexDirection: 'row', alignItems: 'center', gap: 9 },
        eyeLabel: { fontFamily: F.mono, fontSize: 10, letterSpacing: 2.5 },
        eyeText: { fontFamily: F.bodyMed, color: C.ink0, fontSize: 15, lineHeight: 23, marginTop: 12 },
        sectionTitle: { fontFamily: F.displayBold, color: C.ink0, fontSize: 22, marginTop: 30 },
        expRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
        expNum: {
          width: 30,
          height: 30,
          borderRadius: 15,
          borderWidth: 1,
          alignItems: 'center',
          justifyContent: 'center',
        },
        expNumT: { fontFamily: F.displayBold, fontSize: 13 },
        expText: { flex: 1, fontFamily: F.body, color: C.ink1, fontSize: 14.5, lineHeight: 21 },
        statGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 18 },
        statBox: {
          width: '47%',
          backgroundColor: C.surface,
          borderRadius: 14,
          padding: 16,
          ...shadow,
        },
        statL: { fontFamily: F.mono, color: C.ink3, fontSize: 9, letterSpacing: 1.5 },
        statV: { fontFamily: F.displayBold, color: C.ink0, fontSize: 17, marginTop: 8 },
        factCard: { flexDirection: 'row', gap: 12, padding: 18, marginTop: 18 },
        factText: { flex: 1, fontFamily: F.body, color: C.ink1, fontSize: 13.5, lineHeight: 21 },
        logi: { flexDirection: 'row', gap: 12, marginTop: 18 },
        logiBox: {
          flex: 1,
          backgroundColor: C.surface,
          borderRadius: 14,
          padding: 16,
          ...shadow,
        },
        logiL: { fontFamily: F.mono, color: C.ink3, fontSize: 9, letterSpacing: 1.5 },
        logiV: { fontFamily: F.bodyMed, color: C.ink0, fontSize: 13, marginTop: 9, lineHeight: 19 },
        logiPrice: { fontFamily: F.displayBold, color: C.ink0, fontSize: 22, marginTop: 9 },
        logiPer: { fontFamily: F.mono, color: C.ink3, fontSize: 10 },
        bar: {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          flexDirection: 'row',
          alignItems: 'center',
          padding: SPACE.lg,
          paddingBottom: Math.max(30, insets.bottom + 16),
          backgroundColor: C.navSolid,
          borderTopWidth: 1,
          borderColor: C.line1,
        },
        barL: { fontFamily: F.mono, color: C.ink3, fontSize: 9, letterSpacing: 2 },
        barPrice: { fontFamily: F.displayBold, color: C.ink0, fontSize: 24, marginTop: 4 },
      }),
    [C, insets.bottom],
  );

  if (!p) {
    return (
      <View style={s.missing}>
        <Text style={s.missingT}>Unknown body.</Text>
        <Btn label="Back" onPress={() => router.back()} />
      </View>
    );
  }

  function Stat({ l, v }: { l: string; v: string }) {
    return (
      <View style={s.statBox}>
        <Text style={s.statL}>{l.toUpperCase()}</Text>
        <Text style={s.statV}>{v}</Text>
      </View>
    );
  }

  function Logi({ icon, l, v }: { icon: 'telescope' | 'clock'; l: string; v: string }) {
    const I = Icon[icon];
    return (
      <View style={s.logiBox}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
          <I size={14} color={C.accent} />
          <Text style={s.logiL}>{l.toUpperCase()}</Text>
        </View>
        <Text style={s.logiV}>{v}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: C.bg0 }}>
      <BottomSafeAreaFill color={C.navSolid} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 130 + insets.bottom }}
      >
        {/* Cinematic hero */}
        <View style={s.hero}>
          <Image
            source={p.img}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={450}
            cachePolicy="memory-disk"
          />
          <LinearGradient
            colors={['rgba(3,5,10,0.45)', 'rgba(3,5,10,0.18)', 'rgba(3,5,10,0.86)', C.bg0]}
            locations={[0, 0.45, 0.82, 1]}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView edges={['top']}>
            <Pressable style={s.back} onPress={() => router.back()} hitSlop={12}>
              <Text style={s.backT}>‹ Back</Text>
            </Pressable>
          </SafeAreaView>
          <View style={s.heroText}>
            <Pill label={p.tier} color={p.accent} />
            <Text style={s.name}>{p.name}</Text>
            <Text style={s.label}>{p.label}</Text>
          </View>
        </View>

        <View style={s.body}>
          <Text style={s.blurb}>{p.blurb}</Text>

          {/* Eyepiece highlight */}
          <GlassCard glow={p.accent} style={s.eyeCard}>
            <View style={s.eyeHead}>
              <Icon.telescope size={18} color={p.accent} />
              <Text style={[s.eyeLabel, { color: p.accent }]}>THROUGH THE EYEPIECE</Text>
            </View>
            <Text style={s.eyeText}>{p.eyepiece}</Text>
          </GlassCard>

          {/* What you'll see */}
          <Text style={s.sectionTitle}>What you&apos;ll actually see</Text>
          <View style={{ gap: 12, marginTop: 14 }}>
            {p.expect.map((e, i) => (
              <View key={i} style={s.expRow}>
                <View style={[s.expNum, { borderColor: p.accent + '66' }]}>
                  <Text style={[s.expNumT, { color: p.accent }]}>{i + 1}</Text>
                </View>
                <Text style={s.expText}>{e}</Text>
              </View>
            ))}
          </View>

          <View style={{ height: 26 }} />
          <Divider label="The numbers" />
          <View style={s.statGrid}>
            <Stat l="Distance" v={p.distance} />
            <Stat l="Diameter" v={p.diameter} />
            <Stat l="Moons" v={p.moons} />
            <Stat l="Orbit / period" v={p.period} />
          </View>

          <GlassCard style={s.factCard}>
            <Icon.star size={14} color={p.accent} />
            <Text style={s.factText}>{p.fact}</Text>
          </GlassCard>

          {/* Logistics */}
          <View style={s.logi}>
            <Logi icon="telescope" l="Instrument" v={p.scope} />
            <Logi icon="clock" l="Best time" v={p.best} />
          </View>
          <View style={[s.logi, { marginTop: 12 }]}>
            <View style={s.logiBox}>
              <Text style={s.logiL}>DIFFICULTY</Text>
              <View style={{ marginTop: 8 }}>
                <Pill label={p.difficulty} color={DIFF_COLOR[p.difficulty]} />
              </View>
            </View>
            <View style={s.logiBox}>
              <Text style={s.logiL}>PRICE</Text>
              <Text style={s.logiPrice}>
                <Text style={{ color: p.accent }}>GH₵</Text>
                {p.price}
                <Text style={s.logiPer}> / guest</Text>
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky book bar */}
      <View style={s.bar}>
        <View>
          <Text style={s.barL}>FROM</Text>
          <Text style={s.barPrice}>
            <Text style={{ color: p.accent }}>GH₵</Text>
            {p.price}
          </Text>
        </View>
        <Btn
          label="Book this view"
          size="lg"
          style={{ flex: 1, marginLeft: 16 }}
          onPress={() => router.push({ pathname: '/observatories', params: { planet: p.id } })}
          right={<Icon.arrow size={16} color="#0a0a0a" />}
        />
      </View>
    </View>
  );
}
