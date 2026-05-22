import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  useWindowDimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import { useMemo, useRef, useState, useCallback } from 'react';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Starfield } from '@/src/components/Starfield';
import { BottomSafeAreaFill, Btn, ThemeToggle } from '@/src/components/UI';
import { GlassCard, Pill, PriceChip, Divider, ScrollCue, HeroImage } from '@/src/components/Bits';
import { LogoAstroMini, PoweredByLabs, PartnersFooter } from '@/src/components/Brand';
import { ImmersiveDome } from '@/src/components/ImmersiveDome';
import { XincLabsMark } from '@/src/components/Logo';
import { Icon } from '@/src/components/Icons';
import { planetList, PLANETS } from '@/src/data/planets';
import { SESSIONS, TESTIMONIALS, TIERS, LOCATIONS, EVENTS, PARTNERS } from '@/src/data/content';
import { F, SPACE, shadow, useTheme } from '@/src/theme';

const openBooking = (planet?: string) =>
  router.push({ pathname: '/observatories', params: planet ? { planet } : {} });
const openEventBooking = (event: string) =>
  router.push({ pathname: '/observatories', params: { event } });
const openBody = (id: string) => router.push({ pathname: '/body/[id]', params: { id } });

export default function Home() {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const featured = PLANETS.saturn;
  const totalBodies = planetList().length;
  const { colors: C, theme } = useTheme();
  const scrollRef = useRef<ScrollView>(null);
  const [showTop, setShowTop] = useState(false);
  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const y = e.nativeEvent.contentOffset.y;
      if (y > 900 && !showTop) setShowTop(true);
      if (y < 400 && showTop) setShowTop(false);
    },
    [showTop],
  );
  const s = useMemo(
    () =>
      StyleSheet.create({
        topBar: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: SPACE.lg,
          paddingTop: 6,
        },
        topActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
        signIn: {
          borderWidth: 1,
          borderColor: 'rgba(248,250,252,0.35)',
          borderRadius: 999,
          paddingHorizontal: 14,
          paddingVertical: 8,
          backgroundColor: 'rgba(8,11,18,0.24)',
        },
        signInT: { fontFamily: F.mono, color: C.onImage, fontSize: 10, letterSpacing: 2 },
        heroBody: { flex: 1, justifyContent: 'flex-end', paddingHorizontal: SPACE.lg, paddingBottom: 8 },
        heroTitle: { fontFamily: F.displayBold, color: C.onImage, fontSize: 46, lineHeight: 50, marginTop: 16 },
        heroSub: { fontFamily: F.body, color: C.onImageMuted, fontSize: 15, lineHeight: 23, marginTop: 14 },
        heroBtns: { flexDirection: 'row', gap: 12, marginTop: 24 },
        statsStrip: {
          flexDirection: 'row',
          alignItems: 'stretch',
          gap: 12,
          marginHorizontal: SPACE.lg,
          marginTop: 10,
        },
        statChip: {
          flex: 1,
          backgroundColor: C.surface,
          borderWidth: 1,
          borderColor: C.line1,
          borderRadius: 18,
          paddingHorizontal: 14,
          paddingVertical: 14,
          ...shadow,
        },
        statTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
        statN: { fontFamily: F.displayBold, color: C.ink0, fontSize: 22 },
        statL: { fontFamily: F.mono, color: C.ink2, fontSize: 8.5, letterSpacing: 1.8, marginTop: 10 },
        statIcon: {
          width: 28,
          height: 28,
          borderRadius: 14,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: C.accentSoft,
          borderWidth: 1,
          borderColor: C.accent + '33',
        },
        section: { paddingHorizontal: SPACE.lg, paddingTop: 50 },
        eyebrow: { fontFamily: F.mono, color: C.accent, fontSize: 10.5, letterSpacing: 3 },
        sTitle: { fontFamily: F.displayBold, color: C.ink0, fontSize: 28, marginTop: 12 },
        sSub: { fontFamily: F.body, color: C.ink2, fontSize: 14, lineHeight: 21, marginTop: 10 },
        sessCard: {
          width: 250,
          height: 300,
          borderRadius: 22,
          overflow: 'hidden',
          backgroundColor: C.bg2,
          ...shadow,
        },
        sessImg: { ...StyleSheet.absoluteFillObject, width: 250, height: 300 },
        sessInner: { flex: 1, padding: 18, justifyContent: 'space-between' },
        sessTime: { fontFamily: F.displayBold, color: C.onImage, fontSize: 24 },
        sessTitle: { fontFamily: F.bodySemi, color: C.onImage, fontSize: 16 },
        sessAud: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 9, letterSpacing: 1, marginTop: 6 },
        sessFoot: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 14,
          borderTopWidth: 1,
          borderColor: 'rgba(255,255,255,0.12)',
          paddingTop: 12,
        },
        sessCount: { fontFamily: F.mono, color: C.accent, fontSize: 13 },
        expRow: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          backgroundColor: C.surface,
          borderRadius: 16,
          padding: 12,
          ...shadow,
        },
        expThumb: { width: 64, height: 64, borderRadius: 12 },
        expName: { fontFamily: F.displayBold, color: C.ink0, fontSize: 18 },
        expLabel: { fontFamily: F.mono, color: C.ink3, fontSize: 9.5, letterSpacing: 1, marginTop: 3 },
        expEye: { fontFamily: F.body, color: C.ink2, fontSize: 12, lineHeight: 17, marginTop: 6 },
        expPrice: { fontFamily: F.displayBold, color: C.ink0, fontSize: 20 },
        obsRow: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderColor: C.line1,
        },
        obsDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.live },
        obsName: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 16 },
        obsRegion: { fontFamily: F.mono, color: C.ink2, fontSize: 10, marginTop: 4 },
        obsGuests: { fontFamily: F.mono, color: C.ink1, fontSize: 11 },
        partnerGrid: { gap: 12 },
        partnerCard: {
          flexDirection: 'row',
          gap: 14,
          alignItems: 'center',
          padding: 16,
        },
        partnerMark: {
          width: 48,
          height: 48,
          borderRadius: 14,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: C.bg2,
          borderWidth: 1,
          borderColor: C.line2,
        },
        partnerInitial: { fontFamily: F.displayBold, color: C.accent, fontSize: 14 },
        partnerName: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 14 },
        partnerRole: { fontFamily: F.mono, color: C.accent, fontSize: 9.5, letterSpacing: 1, marginTop: 4 },
        partnerInsight: { fontFamily: F.body, color: C.ink2, fontSize: 12.5, lineHeight: 18, marginTop: 7 },
        evCard: {
          width: 220,
          height: 280,
          borderRadius: 22,
          overflow: 'hidden',
          backgroundColor: C.bg2,
          ...shadow,
        },
        evInner: { flex: 1, padding: 18, justifyContent: 'space-between' },
        evTitle: { fontFamily: F.displayBold, color: C.onImage, fontSize: 19, lineHeight: 24 },
        evMeta: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 10, marginTop: 8 },
        tier: { padding: 22 },
        tierName: { fontFamily: F.mono, color: C.ink2, fontSize: 10, letterSpacing: 2, marginTop: 10 },
        tierTitle: { fontFamily: F.displayBold, color: C.ink0, fontSize: 24, marginTop: 6 },
        tierBlurb: { fontFamily: F.body, color: C.ink2, fontSize: 13.5, lineHeight: 20 },
        quote: { padding: 20 },
        quoteText: { fontFamily: F.body, color: C.ink1, fontSize: 14.5, lineHeight: 22, fontStyle: 'italic' },
        quoteWho: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 12.5, marginTop: 14 },
        ctaInner: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 26 },
        ctaTitle: { fontFamily: F.displayBold, color: C.onImage, fontSize: 26, lineHeight: 32, marginTop: 14 },
        footer: { paddingHorizontal: SPACE.lg, paddingTop: 56, alignItems: 'center' },
        copy: {
          fontFamily: F.mono,
          color: C.ink3,
          fontSize: 9.5,
          letterSpacing: 1,
          marginTop: 22,
          textAlign: 'center',
        },
        topBtn: {
          position: 'absolute',
          right: SPACE.lg,
          bottom: 110 + insets.bottom,
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: C.surface,
          alignItems: 'center',
          justifyContent: 'center',
          ...shadow,
        },
      }),
    [C, insets.bottom],
  );

  function Section({
    eyebrow,
    title,
    accent,
    sub,
    children,
  }: {
    eyebrow: string;
    title: string;
    accent?: string;
    sub?: string;
    children: React.ReactNode;
  }) {
    return (
      <View style={s.section}>
        <Text style={s.eyebrow}>{eyebrow.toUpperCase()}</Text>
        <Text style={s.sTitle}>
          {title} {accent ? <Text style={{ color: C.accent }}>{accent}</Text> : null}
        </Text>
        {sub ? <Text style={s.sSub}>{sub}</Text> : null}
        <View style={{ marginTop: 20 }}>{children}</View>
      </View>
    );
  }

  function Stat({ n, l, icon }: { n: string; l: string; icon: keyof typeof Icon }) {
    const I = Icon[icon];
    return (
      <View style={s.statChip}>
        <View style={s.statTop}>
          <Text style={s.statN}>{n}</Text>
          <View style={s.statIcon}>
            <I size={18} color={C.accent} />
          </View>
        </View>
        <Text style={s.statL}>{l.toUpperCase()}</Text>
      </View>
    );
  }

  const sessSnap = 250 + 16;
  const eventSnap = 220 + 16;

  return (
    <View style={{ flex: 1, backgroundColor: C.bg0 }}>
      <Starfield count={70} tone={theme === 'dark' ? 'dark' : 'light'} />
      <BottomSafeAreaFill color={C.bg0} />
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 130 + insets.bottom }}
        scrollEventThrottle={16}
        onScroll={onScroll}
        removeClippedSubviews
      >
        {/* ───── Cinematic hero ───── */}
        <View style={{ height: height * 0.82 }}>
          <Image
            source={featured.img}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            transition={500}
            cachePolicy="memory-disk"
          />
          <LinearGradient
            colors={['rgba(3,5,10,0.45)', 'rgba(3,5,10,0.25)', 'rgba(3,5,10,0.85)', C.bg0]}
            locations={[0, 0.4, 0.78, 1]}
            style={StyleSheet.absoluteFill}
          />
          <SafeAreaView edges={['top']} style={{ flex: 1 }}>
            <View style={s.topBar}>
              <LogoAstroMini size={36} tone="inverse" />
              <View style={s.topActions}>
                <ThemeToggle tone="inverse" label={false} />
                <Pressable style={s.signIn} onPress={() => router.push('/auth')}>
                  <Text style={s.signInT}>SIGN IN</Text>
                </Pressable>
              </View>
            </View>

            <View style={s.heroBody}>
              <Pill label="Tonight · Accra flagship dome · Live" color={C.live} />
              <Text style={s.heroTitle}>
                Step into space.{'\n'}
                <Text style={{ color: C.accent }}>In 3D.</Text>
              </Text>
              <Text style={s.heroSub}>
                Ghana&apos;s immersive space theatre — wraparound LED, surround sound, and
                pop-out 3D astronomy. Plus a real telescope on clear nights.
              </Text>
              <View style={s.heroBtns}>
                <Btn
                  label="Book the dome"
                  size="lg"
                  style={{ flex: 1 }}
                  onPress={() => openBooking()}
                  right={<Icon.arrow size={16} color="#0a0a0a" />}
                />
                <Btn
                  label="Explore"
                  variant="ghost"
                  size="lg"
                  tone="inverse"
                  onPress={() => router.push('/experiences')}
                />
              </View>
              <ScrollCue label="SCROLL TO EXPLORE" />
            </View>
          </SafeAreaView>
        </View>

        {/* ───── Stats strip ───── */}
        <View style={s.statsStrip}>
          <Stat n="3D" l="Pop-out dome" icon="dome" />
          <Stat n="4.9★" l="Guest rating" icon="star" />
          <Stat n="12k+" l="Nights booked" icon="ticket" />
        </View>

        {/* ───── Immersive Dome hero ───── */}
        <Section
          eyebrow="The flagship · Accra"
          title="The"
          accent="Immersive Dome"
          sub="Our space theatre wraps you in LED and surround sound, projecting planets and galaxies in pop-out 3D — no headsets, runs any weather."
        >
          <ImmersiveDome
            planetId="saturn"
            backdropId="andromeda"
            onPress={() => openBooking()}
          />
        </Section>

        {/* ───── Tonight ───── */}
        <Section eyebrow="Tonight · Live boarding" title="Sessions" accent="going up">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16, paddingHorizontal: SPACE.lg }}
            style={{ marginHorizontal: -SPACE.lg }}
            snapToInterval={sessSnap}
            decelerationRate="fast"
            snapToAlignment="start"
            removeClippedSubviews
          >
            {SESSIONS.map((ss) => {
              const pl = PLANETS[ss.target];
              return (
                <Pressable key={ss.id} style={s.sessCard} onPress={() => openBooking(ss.target)}>
                  <Image
                    source={pl.img}
                    style={s.sessImg}
                    contentFit="cover"
                    cachePolicy="memory-disk"
                  />
                  <LinearGradient
                    colors={['transparent', 'rgba(8,11,18,0.95)']}
                    style={StyleSheet.absoluteFill}
                  />
                  <View style={s.sessInner}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                      <Text style={s.sessTime}>{ss.time}</Text>
                      <Pill
                        label={ss.tagLabel}
                        color={
                          ss.tag === 'live'
                            ? C.live
                            : ss.tag === 'vip'
                              ? C.purple
                              : ss.tag === 'school'
                                ? C.neon
                                : C.accent
                        }
                      />
                    </View>
                    <View>
                      <Text style={s.sessTitle}>{ss.title}</Text>
                      <Text style={s.sessAud}>{ss.audience}</Text>
                      <View style={s.sessFoot}>
                        <Text style={s.sessCount}>{ss.count}</Text>
                        <Icon.arrow size={14} color={C.accent} />
                      </View>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </Section>

        {/* ───── Experiences ───── */}
        <Section
          eyebrow="Experiences · Choose your sky"
          title={String(totalBodies)}
          accent="universes"
          sub="Tap any world to see how it fills the dome in pop-out 3D."
        >
          <View style={{ gap: 14 }}>
            {planetList()
              .slice(0, 4)
              .map((p) => (
                <Pressable key={p.id} style={s.expRow} onPress={() => openBody(p.id)}>
                  <Image
                    source={p.img}
                    style={s.expThumb}
                    contentFit="cover"
                    cachePolicy="memory-disk"
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={s.expName}>{p.name}</Text>
                    <Text style={s.expLabel}>{p.label}</Text>
                    <Text style={s.expEye} numberOfLines={2}>
                      {p.eyepiece}
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: 8 }}>
                    <Text style={s.expPrice}>
                      <Text style={{ color: p.accent, fontSize: 11 }}>GH₵</Text>
                      {p.price}
                    </Text>
                    <Icon.chevron size={16} color={C.ink3} />
                  </View>
                </Pressable>
              ))}
          </View>
          <Btn
            label={`See all ${totalBodies} experiences`}
            variant="outline"
            style={{ marginTop: 18 }}
            onPress={() => router.push('/experiences')}
            right={<Icon.arrow size={15} color={C.ink0} />}
          />
        </Section>

        {/* ───── Observatories ───── */}
        <Section eyebrow="The network · Scaling" title="One dome live." accent="Ghana next.">
          {LOCATIONS.slice(0, 4).map((l) => (
            <Pressable
              key={l.id}
              style={s.obsRow}
              onPress={() => router.push('/observatories')}
            >
              <View style={s.obsDot} />
              <View style={{ flex: 1 }}>
                <Text style={s.obsName}>{l.name}</Text>
                <Text style={s.obsRegion}>
                  {l.region}
                  {l.flagship ? ' · Flagship' : ''}
                </Text>
              </View>
              {l.comingSoon ? (
                <Pill label="Q4 2026" color={C.accent} />
              ) : (
                <Text style={s.obsGuests}>{l.bookings} tonight</Text>
              )}
            </Pressable>
          ))}
          <Btn
            label="Pick a dome & seats"
            style={{ marginTop: 16 }}
            onPress={() => router.push('/observatories')}
            right={<Icon.arrow size={15} color="#0a0a0a" />}
          />
        </Section>

        {/* ───── Partner ecosystem ───── */}
        <Section
          eyebrow="Partners · Ghana operating stack"
          title="Built with"
          accent="serious operators"
          sub="The project works because product, AI, audience research, and field operations are connected from day one."
        >
          <View style={s.partnerGrid}>
            {PARTNERS.map((partner) => (
              <GlassCard key={partner.name} style={s.partnerCard}>
                <View style={s.partnerMark}>
                  {partner.name === 'XINC LABS' ? (
                    <XincLabsMark size={26} color={C.ink0} />
                  ) : (
                    <Text style={s.partnerInitial}>
                      {partner.name
                        .split(' ')
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')}
                    </Text>
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.partnerName}>{partner.name}</Text>
                  <Text style={s.partnerRole}>{partner.role.toUpperCase()}</Text>
                  <Text style={s.partnerInsight}>{partner.insight}</Text>
                </View>
              </GlassCard>
            ))}
          </View>
        </Section>

        {/* ───── Signature events ───── */}
        <Section
          eyebrow="Signature events"
          title="Date night."
          accent="Cinema. 3D."
          sub="Curated nights built around the dome."
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16, paddingHorizontal: SPACE.lg }}
            style={{ marginHorizontal: -SPACE.lg }}
            snapToInterval={eventSnap}
            decelerationRate="fast"
            snapToAlignment="start"
            removeClippedSubviews
          >
            {EVENTS.map((e) => (
              <Pressable
                key={e.id}
                style={s.evCard}
                onPress={() => openEventBooking(e.id)}
              >
                <Image
                  source={PLANETS[e.planet].img}
                  style={StyleSheet.absoluteFill}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                />
                <LinearGradient
                  colors={['rgba(8,11,18,0.25)', 'rgba(8,11,18,0.95)']}
                  style={StyleSheet.absoluteFill}
                />
                <View style={s.evInner}>
                  <Pill label={e.badge} color={C.accent} />
                  <View>
                    <Text style={s.evTitle}>{e.title}</Text>
                    <Text style={s.evMeta}>
                      {e.duration} · GH₵{e.price}
                    </Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </ScrollView>
          <Btn
            label="See all signature events"
            variant="outline"
            style={{ marginTop: 18 }}
            onPress={() => router.push('/events')}
            right={<Icon.arrow size={15} color={C.ink0} />}
          />
        </Section>

        {/* ───── Pricing ───── */}
        <Section eyebrow="Packages · Per guest" title="Three nights." accent="One universe.">
          <View style={{ gap: 14 }}>
            {TIERS.map((t) => (
              <GlassCard
                key={t.id}
                glow={t.featured ? C.accent : undefined}
                style={s.tier}
              >
                {t.featured && <Pill label="Most booked" color={C.accent} filled />}
                <Text style={s.tierName}>{t.name}</Text>
                <Text style={s.tierTitle}>{t.title}</Text>
                <View style={{ marginVertical: 10 }}>
                  <PriceChip amount={t.price} />
                </View>
                <Text style={s.tierBlurb}>{t.blurb}</Text>
                <Btn
                  label={`Book ${t.name}`}
                  variant={t.featured ? 'primary' : 'outline'}
                  style={{ marginTop: 16 }}
                  onPress={() => openBooking()}
                />
              </GlassCard>
            ))}
          </View>
        </Section>

        {/* ───── Testimonials ───── */}
        <Section eyebrow="Reviews · 4.9 average" title="What guests" accent="say">
          <View style={{ gap: 12 }}>
            {TESTIMONIALS.map((t) => (
              <GlassCard key={t.who} style={s.quote}>
                <View style={{ flexDirection: 'row', gap: 2, marginBottom: 10 }}>
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Icon.star key={i} size={13} color={C.accent} />
                  ))}
                </View>
                <Text style={s.quoteText}>“{t.text}”</Text>
                <Text style={s.quoteWho}>
                  {t.who} · <Text style={{ color: C.ink2 }}>{t.role}</Text>
                </Text>
              </GlassCard>
            ))}
          </View>
        </Section>

        {/* ───── Final CTA ───── */}
        <View style={{ paddingHorizontal: SPACE.lg, paddingTop: 44 }}>
          <HeroImage uri={PLANETS.andromeda.img} height={320}>
            <View style={s.ctaInner}>
              <Pill label="Tonight · 19:30 · 12 seats left" color={C.live} />
              <Text style={s.ctaTitle}>The dome opens in 14 minutes.</Text>
              <Btn
                label="Book a seat now"
                size="lg"
                style={{ marginTop: 16 }}
                onPress={() => openBooking()}
                right={<Icon.arrow size={16} color="#0a0a0a" />}
              />
            </View>
          </HeroImage>
        </View>

        {/* ───── Footer ───── */}
        <View style={s.footer}>
          <Divider label="Proudly made in Ghana" />
          <View style={{ height: 26 }} />
          <PartnersFooter />
          <View style={{ height: 22 }} />
          <PoweredByLabs width={140} />
          <Text style={s.copy}>© 2026 XINC ASTRO · Accra · Ghana · xincastro.com</Text>
        </View>
      </ScrollView>

      {showTop && (
        <Pressable
          onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
          style={s.topBtn}
        >
          <View style={{ transform: [{ rotate: '-90deg' }] }}>
            <Icon.arrow size={16} color={C.ink0} />
          </View>
        </Pressable>
      )}
    </View>
  );
}
