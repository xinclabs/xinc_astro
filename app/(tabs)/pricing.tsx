import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useMemo } from 'react';
import { router } from 'expo-router';
import { Screen, Btn, Eyebrow } from '@/src/components/UI';
import { GlassCard, Pill, PriceChip, HeroImage, Divider } from '@/src/components/Bits';
import { Icon } from '@/src/components/Icons';
import { FAQS, MEMBERSHIP_OPTIONS, TIERS } from '@/src/data/content';
import { PLANETS } from '@/src/data/planets';
import { F, SPACE, useTheme } from '@/src/theme';

export default function Pricing() {
  const { colors: C } = useTheme();
  const s = useMemo(
    () =>
      StyleSheet.create({
        head: { paddingHorizontal: SPACE.lg, paddingTop: 16, paddingBottom: 8 },
        h1: { fontFamily: F.displayBold, color: C.ink0, fontSize: 34, marginTop: 10 },
        sub: { fontFamily: F.body, color: C.ink2, fontSize: 14, lineHeight: 21, marginTop: 12 },
        tier: { width: 280, padding: 22 },
        tierTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
        tname: { fontFamily: F.mono, color: C.ink2, fontSize: 10, letterSpacing: 2 },
        title: { fontFamily: F.displayBold, color: C.ink0, fontSize: 24, marginTop: 6 },
        blurb: { fontFamily: F.body, color: C.ink2, fontSize: 13.5, lineHeight: 20 },
        divider: { height: 1, backgroundColor: C.line2, marginVertical: 18 },
        features: { gap: 12 },
        fRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
        fTick: {
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: C.accentSoft,
          alignItems: 'center',
          justifyContent: 'center',
        },
        fText: { flex: 1, fontFamily: F.body, color: C.ink1, fontSize: 13.5 },
        schoolInner: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 24 },
        sTitle: { fontFamily: F.displayBold, color: C.onImage, fontSize: 26, marginTop: 14 },
        sBody: { fontFamily: F.body, color: C.onImageMuted, fontSize: 13.5, lineHeight: 20, marginTop: 10 },
        sStats: { flexDirection: 'row', gap: 28, marginTop: 18 },
        miniN: { fontFamily: F.displayBold, color: C.onImage, fontSize: 18 },
        miniL: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 8.5, letterSpacing: 1.5, marginTop: 4 },
        member: { padding: 18 },
        heroCard: { marginHorizontal: SPACE.lg, marginTop: 18, padding: 18 },
        heroRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
        heroStat: { alignItems: 'center' },
        heroStatN: { fontFamily: F.displayBold, color: C.ink0, fontSize: 18 },
        heroStatL: { fontFamily: F.mono, color: C.ink3, fontSize: 9, letterSpacing: 1.5, marginTop: 4 },
        rail: { marginTop: 18 },
        sectionTitle: { fontFamily: F.displayBold, color: C.ink0, fontSize: 22, marginTop: 30 },
        memberTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
        memberLabel: { fontFamily: F.mono, color: C.accent, fontSize: 9, letterSpacing: 2 },
        memberTitle: { fontFamily: F.displayBold, color: C.ink0, fontSize: 18, marginTop: 6 },
        memberBody: { fontFamily: F.body, color: C.ink2, fontSize: 13.5, lineHeight: 20, marginTop: 12 },
        memberBenefits: { gap: 7, marginTop: 12 },
        memberBenefit: { fontFamily: F.bodyMed, color: C.ink1, fontSize: 12.5 },
        faq: { padding: 18 },
        q: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 14.5 },
        a: { fontFamily: F.body, color: C.ink2, fontSize: 13, lineHeight: 20, marginTop: 9 },
      }),
    [C],
  );

  function Mini({ n, l }: { n: string; l: string }) {
    return (
      <View>
        <Text style={s.miniN}>{n}</Text>
        <Text style={s.miniL}>{l.toUpperCase()}</Text>
      </View>
    );
  }
  return (
    <Screen>
      <View style={s.head}>
        <Eyebrow>Pricing · Ghana cedis</Eyebrow>
        <Text style={s.h1}>
          Pick your <Text style={{ color: C.accent }}>night</Text>
        </Text>
        <Text style={s.sub}>
          Pay once. No subscriptions. Mobile Money &amp; card accepted at every site.
        </Text>
      </View>

      <GlassCard style={s.heroCard}>
        <Text style={s.title}>Transparent pricing</Text>
        <Text style={s.sub}>Every ticket includes expert guidance, the immersive dome, and pop-out 3D astronomy.</Text>
        <View style={s.heroRow}>
          <View style={s.heroStat}>
            <Text style={s.heroStatN}>GH₵80+</Text>
            <Text style={s.heroStatL}>ENTRY</Text>
          </View>
          <View style={s.heroStat}>
            <Text style={s.heroStatN}>0%</Text>
            <Text style={s.heroStatL}>HIDDEN FEES</Text>
          </View>
          <View style={s.heroStat}>
            <Text style={s.heroStatN}>24/7</Text>
            <Text style={s.heroStatL}>SUPPORT</Text>
          </View>
        </View>
      </GlassCard>

      <Text style={[s.sectionTitle, { paddingHorizontal: SPACE.lg }]}>Pick your package</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 16, paddingHorizontal: SPACE.lg }}
        style={s.rail}
        snapToInterval={280 + 16}
        decelerationRate="fast"
        snapToAlignment="start"
      >
        {TIERS.map((t) => (
          <GlassCard
            key={t.id}
            glow={t.featured ? C.accent : undefined}
            style={s.tier}
          >
            <View style={s.tierTop}>
              <View>
                <Text style={s.tname}>{t.name}</Text>
                <Text style={s.title}>{t.title}</Text>
              </View>
              {t.featured && <Pill label="Most booked" color={C.accent} filled />}
            </View>
            <View style={{ marginVertical: 14 }}>
              <PriceChip amount={t.price} />
            </View>
            <Text style={s.blurb}>{t.blurb}</Text>
            <View style={s.divider} />
            <View style={s.features}>
              {t.features.slice(0, 3).map((f) => (
                <View key={f} style={s.fRow}>
                  <View style={s.fTick}>
                    <Icon.check size={13} color={C.accent} />
                  </View>
                  <Text style={s.fText}>{f}</Text>
                </View>
              ))}
            </View>
            <Btn
              label={`Book ${t.name}`}
              variant={t.featured ? 'primary' : 'outline'}
              size="lg"
              style={{ marginTop: 18 }}
              onPress={() => router.push('/observatories')}
              right={<Icon.arrow size={15} color={t.featured ? '#0a0a0a' : C.ink0} />}
            />
          </GlassCard>
        ))}
      </ScrollView>

      {/* Schools */}
      <View style={{ paddingHorizontal: SPACE.lg, marginTop: 28 }}>
        <HeroImage uri={PLANETS.earth.img} height={360}>
          <View style={s.schoolInner}>
            <Pill label="School & university programs" color={C.neon} />
            <Text style={s.sTitle}>
              For the next <Text style={{ color: C.accent }}>generation</Text>
            </Text>
            <Text style={s.sBody}>
              Bulk class booking, free GES-aligned curriculum guides, 40% off for groups of 20+,
              and free transport in greater Accra.
            </Text>
            <View style={s.sStats}>
              <Mini n="GH₵40" l="Per student" />
              <Mini n="20+" l="Min group" />
              <Mini n="Free" l="Guides" />
            </View>
            <Btn
              label="Request a school quote"
              size="lg"
              style={{ marginTop: 20 }}
              onPress={() => router.push({ pathname: '/auth', params: { type: 'school' } })}
            />
          </View>
        </HeroImage>
      </View>

      <View style={{ paddingHorizontal: SPACE.lg, marginTop: 36 }}>
        <Divider label="Membership paths" />
        <GlassCard style={[s.member, { marginTop: 18 }]}>
          {MEMBERSHIP_OPTIONS.slice(0, 2).map((m) => (
            <View key={m.id} style={{ marginBottom: 14 }}>
              <View style={s.memberTop}>
                <View style={{ flex: 1 }}>
                  <Text style={s.memberLabel}>{m.label.toUpperCase()}</Text>
                  <Text style={s.memberTitle}>{m.title}</Text>
                </View>
                <Pill label="Register" color={m.id === 'school' ? C.neon : C.accent} />
              </View>
              <Text style={s.memberBody}>{m.blurb}</Text>
            </View>
          ))}
          <Btn
            label="See all membership paths"
            variant="outline"
            style={{ marginTop: 6 }}
            onPress={() => router.push({ pathname: '/auth', params: { type: 'guest' } })}
          />
        </GlassCard>
      </View>

      {/* FAQ */}
      <View style={{ paddingHorizontal: SPACE.lg, marginTop: 36 }}>
        <Divider label="Good to know" />
        <View style={{ gap: 12, marginTop: 18 }}>
          {FAQS.slice(0, 3).map((f) => (
            <GlassCard key={f.q} style={s.faq}>
              <Text style={s.q}>{f.q}</Text>
              <Text style={s.a}>{f.a}</Text>
            </GlassCard>
          ))}
        </View>
      </View>
    </Screen>
  );
}
