import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Screen, Eyebrow } from '@/src/components/UI';
import { GlassCard, Pill } from '@/src/components/Bits';
import { Icon } from '@/src/components/Icons';
import { GhanaNetworkMap } from '@/src/components/GhanaNetworkMap';
import { EVENTS, LOCATIONS } from '@/src/data/content';
import { PLANETS, PlanetId } from '@/src/data/planets';
import { BOOTHS, Booth } from '@/src/data/booths';
import { F, SPACE, shadow, useTheme } from '@/src/theme';

export default function Observatories() {
  const params = useLocalSearchParams<{ planet?: string; event?: string }>();
  const [site, setSite] = useState('accra');
  const { colors: C } = useTheme();
  const KIND_COLOR: Record<Booth['kind'], string> = {
    'Immersive Dome': C.accent,
    Terrace: C.neon,
    Telescope: C.purple,
    Suite: C.ghanaY,
  };
  const s = useMemo(
    () =>
      StyleSheet.create({
        head: { paddingHorizontal: SPACE.lg, paddingTop: 16 },
        h1: { fontFamily: F.displayBold, color: C.ink0, fontSize: 32, marginTop: 10 },
        sub: { fontFamily: F.body, color: C.ink2, fontSize: 14, lineHeight: 21, marginTop: 12 },
        siteScrollWrap: { marginTop: 22 },
        siteRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: SPACE.lg },
        siteChip: {
          borderWidth: 1,
          borderColor: C.line2,
          borderRadius: 999,
          paddingHorizontal: 16,
          paddingVertical: 10,
          alignItems: 'center',
        },
        siteChipOn: { borderColor: C.accent, backgroundColor: C.accentSoft },
        siteChipT: { fontFamily: F.bodySemi, color: C.ink1, fontSize: 13 },
        flagship: { fontFamily: F.mono, color: C.accent, fontSize: 7, letterSpacing: 1.5, marginTop: 3 },
        banner: {
          flexDirection: 'row',
          marginHorizontal: SPACE.lg,
          marginTop: 20,
          padding: 20,
          ...shadow,
        },
        live: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.live },
        bannerStatus: { fontFamily: F.mono, color: C.live, fontSize: 9, letterSpacing: 2 },
        bannerName: { fontFamily: F.displayBold, color: C.ink0, fontSize: 26, marginTop: 12 },
        bannerRegion: { fontFamily: F.mono, color: C.ink2, fontSize: 11, marginTop: 5 },
        bannerStats: { gap: 16, justifyContent: 'center' },
        bStatN: { fontFamily: F.displayBold, color: C.ink0, fontSize: 20 },
        bStatL: { fontFamily: F.mono, color: C.ink3, fontSize: 8, letterSpacing: 1.5, marginTop: 3 },
        sectionHead: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          paddingHorizontal: SPACE.lg,
          marginTop: 34,
          marginBottom: 16,
        },
        sectionT: { fontFamily: F.displayBold, color: C.ink0, fontSize: 20 },
        sectionC: { fontFamily: F.mono, color: C.ink3, fontSize: 11 },
        map: {
          marginHorizontal: SPACE.lg,
          marginTop: 18,
          borderRadius: 18,
          backgroundColor: C.surface,
          padding: 18,
          ...shadow,
        },
        mapTitle: { fontFamily: F.mono, color: C.ink3, fontSize: 10, letterSpacing: 2 },
        mapSub: { fontFamily: F.body, color: C.ink1, fontSize: 13, marginTop: 8 },
        booth: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
          marginHorizontal: SPACE.lg,
          marginBottom: 12,
          padding: 16,
          backgroundColor: C.surface,
          borderRadius: 16,
          ...shadow,
        },
        boothIcon: {
          width: 48,
          height: 48,
          borderRadius: 12,
          borderWidth: 1,
          alignItems: 'center',
          justifyContent: 'center',
        },
        boothName: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 15 },
        boothMeta: { fontFamily: F.mono, color: C.ink2, fontSize: 10, marginTop: 5 },
        boothSeats: { fontFamily: F.mono, color: C.accent, fontSize: 10, marginTop: 5 },
        legend: {
          flexDirection: 'row',
          justifyContent: 'center',
          gap: 24,
          marginTop: 18,
          paddingHorizontal: SPACE.lg,
        },
        legSq: { width: 12, height: 12, borderRadius: 3 },
        legT: { fontFamily: F.mono, color: C.ink2, fontSize: 10, letterSpacing: 1 },
      }),
    [C],
  );
  const active = LOCATIONS.find((l) => l.id === site)!;
  const booths = BOOTHS[site] ?? [];
  const planet = params.planet ? PLANETS[params.planet as PlanetId] : null;
  const event = params.event ? EVENTS.find((e) => e.id === params.event) ?? null : null;

  return (
    <Screen>
      <View style={s.head}>
        <Eyebrow>The network · Across Ghana</Eyebrow>
        <Text style={s.h1}>
          Pick a dome. <Text style={{ color: C.accent }}>Pick your seat.</Text>
        </Text>
        <Text style={s.sub}>
          {planet
            ? `You are booking ${planet.name}. Choose a site and viewing room, then select seats before payment.`
            : event
              ? `You are booking ${event.title}. Choose a site and viewing room, then select seats before payment.`
              : 'Choose a site, then a viewing room. Green seats are open, red are taken — tap to build your booking.'}
        </Text>
      </View>

      {/* Site selector */}
      <View style={s.siteScrollWrap}>
        <View style={s.siteRow}>
          {LOCATIONS.map((l) => {
            const on = site === l.id;
            const disabled = !!l.comingSoon;
            return (
              <Pressable
                key={l.id}
                disabled={disabled}
                onPress={() => setSite(l.id)}
                style={[s.siteChip, on && s.siteChipOn, disabled && { opacity: 0.4 }]}
              >
                <Text style={[s.siteChipT, on && { color: C.accent }]}>{l.name}</Text>
                {l.flagship && <Text style={s.flagship}>FLAGSHIP</Text>}
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Site banner */}
      <GlassCard style={s.banner}>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={s.live} />
            <Text style={s.bannerStatus}>
              {active.comingSoon ? 'OPENING Q4 2026' : 'ONLINE TONIGHT'}
            </Text>
          </View>
          <Text style={s.bannerName}>{active.name}</Text>
          <Text style={s.bannerRegion}>{active.region}</Text>
        </View>
        <View style={s.bannerStats}>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={s.bStatN}>{active.scopes}</Text>
            <Text style={s.bStatL}>ROOMS</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={s.bStatN}>{active.bookings}</Text>
            <Text style={s.bStatL}>GUESTS</Text>
          </View>
        </View>
      </GlassCard>

      {/* Booths */}
      <View style={s.map}>
        <Text style={s.mapTitle}>STRATEGIC NETWORK MAP</Text>
        <Text style={s.mapSub}>
          Ghana coverage designed around tourism, schools, weekend families, and dark-sky expansion.
        </Text>
        <View style={{ marginTop: 16 }}>
          <GhanaNetworkMap locations={LOCATIONS} activeId={site} onSelect={setSite} />
        </View>
      </View>

      <View style={s.sectionHead}>
        <Text style={s.sectionT}>Viewing rooms</Text>
        <Text style={s.sectionC}>{booths.length} available</Text>
      </View>

      {booths.map((b) => {
        const color = KIND_COLOR[b.kind];
        const seats = b.rows * b.cols;
        return (
          <Pressable
            key={b.id}
            style={s.booth}
            onPress={() =>
              router.push({
                pathname: '/seats',
                params: {
                  site,
                  siteName: active.name,
                  booth: b.id,
                  ...(params.planet ? { planet: params.planet } : {}),
                  ...(params.event ? { event: params.event } : {}),
                },
              })
            }
          >
            <View style={[s.boothIcon, { backgroundColor: color + '1c', borderColor: color + '55' }]}>
              {b.kind === 'Telescope' ? (
                <Icon.telescope size={22} color={color} />
              ) : (
                <Icon.dome size={22} color={color} />
              )}
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={s.boothName}>{b.name}</Text>
                {b.premium && <Pill label="VIP" color={C.ghanaY} />}
                {b.scarce && <Pill label="1 ONLY" color={C.purple} />}
              </View>
              <Text style={s.boothMeta}>
                {b.kind} · {b.scope}
              </Text>
              <Text style={s.boothSeats}>{seats} seats · choose before payment</Text>
            </View>
            <Icon.chevron size={18} color={C.ink3} />
          </Pressable>
        );
      })}

      <View style={s.legend}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={[s.legSq, { backgroundColor: C.live }]} />
          <Text style={s.legT}>Open</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={[s.legSq, { backgroundColor: C.alert }]} />
          <Text style={s.legT}>Taken</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={[s.legSq, { backgroundColor: C.accent }]} />
          <Text style={s.legT}>Your pick</Text>
        </View>
      </View>
    </Screen>
  );
}
