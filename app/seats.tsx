import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Starfield } from '@/src/components/Starfield';
import { BottomSafeAreaFill, Btn } from '@/src/components/UI';
import { Icon } from '@/src/components/Icons';
import { BOOTHS, isTaken, seatLabel } from '@/src/data/booths';
import { F, SPACE, useTheme } from '@/src/theme';

const NIGHT_KEY = '2026-05-18';

export default function Seats() {
  const { site, siteName, booth, planet, event } = useLocalSearchParams<{
    site: string;
    siteName: string;
    booth: string;
    planet?: string;
    event?: string;
  }>();
  const { colors: C, theme } = useTheme();
  const insets = useSafeAreaInsets();
  const st = useMemo(
    () =>
      StyleSheet.create({
        missing: { flex: 1, backgroundColor: C.bg0, alignItems: 'center', justifyContent: 'center', gap: 16 },
        missingT: { fontFamily: F.body, color: C.ink2, fontSize: 15 },
        bar: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: SPACE.lg,
          paddingVertical: 14,
        },
        back: { fontFamily: F.bodyMed, color: C.ink2, fontSize: 15 },
        barTitle: { fontFamily: F.mono, color: C.ink1, fontSize: 12, letterSpacing: 2 },
        boothName: { fontFamily: F.displayBold, color: C.ink0, fontSize: 24 },
        boothMeta: { fontFamily: F.mono, color: C.ink2, fontSize: 11, marginTop: 8 },
        scope: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          marginTop: 28,
        },
        scopeT: { fontFamily: F.mono, color: C.accent, fontSize: 10, letterSpacing: 3 },
        curve: {
          height: 4,
          backgroundColor: C.accent + '44',
          borderRadius: 4,
          marginTop: 12,
          marginHorizontal: 30,
        },
        row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
        rowLabel: {
          width: 16,
          fontFamily: F.mono,
          color: C.ink3,
          fontSize: 11,
          textAlign: 'center',
        },
        seat: {
          borderRadius: 8,
          borderWidth: 2,
          alignItems: 'center',
          justifyContent: 'center',
        },
        seatT: { fontFamily: F.mono, color: 'rgba(3,5,10,0.75)', fontSize: 10 },
        legend: { flexDirection: 'row', justifyContent: 'center', gap: 22, marginTop: 26 },
        legSq: { width: 12, height: 12, borderRadius: 3 },
        legT: { fontFamily: F.mono, color: C.ink2, fontSize: 10 },
        foot: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 16,
          padding: SPACE.lg,
          paddingBottom: Math.max(28, insets.bottom + 16),
          borderTopWidth: 1,
          borderColor: C.line1,
          backgroundColor: C.navSolid,
        },
        footL: { fontFamily: F.mono, color: C.accent, fontSize: 10, letterSpacing: 2 },
        footSeats: { fontFamily: F.bodyMed, color: C.ink1, fontSize: 13, marginTop: 5 },
      }),
    [C, insets.bottom],
  );
  const b = (BOOTHS[site] ?? []).find((x) => x.id === booth);
  const [picked, setPicked] = useState<string[]>([]);

  const grid = useMemo(() => {
    if (!b) return [];
    return Array.from({ length: b.rows }).map((_, r) =>
      Array.from({ length: b.cols }).map((_, c) => ({
        r,
        c,
        label: seatLabel(r, c),
        taken: isTaken(site, booth, NIGHT_KEY, r, c),
      })),
    );
  }, [b, site, booth]);

  if (!b) {
    return (
      <View style={st.missing}>
        <Text style={st.missingT}>Booth not found.</Text>
        <Btn label="Back" onPress={() => router.back()} />
      </View>
    );
  }

  const toggle = (label: string, taken: boolean) => {
    if (taken) return;
    Haptics.selectionAsync();
    setPicked((p) =>
      p.includes(label) ? p.filter((x) => x !== label) : [...p, label],
    );
  };

  const open = grid.flat().filter((s) => !s.taken).length;
  const cell = Math.min(46, (340 - (b.cols - 1) * 8) / b.cols);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg0 }}>
      <Starfield count={60} tone={theme === 'dark' ? 'dark' : 'light'} />
      <BottomSafeAreaFill color={C.navSolid} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={st.bar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={st.back}>‹ Back</Text>
          </Pressable>
          <Text style={st.barTitle}>{siteName}</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={{ padding: SPACE.lg, paddingBottom: 30 }}>
          <Text style={st.boothName}>{b.name}</Text>
          <Text style={st.boothMeta}>
            {b.kind} · {b.scope} · {open} of {b.rows * b.cols} open
          </Text>

          {/* The screen / instrument the seats face */}
          <View style={st.scope}>
            <Icon.telescope size={18} color={C.accent} />
            <Text style={st.scopeT}>
              {b.kind === 'Telescope' ? 'REAL TELESCOPE' : 'IMMERSIVE LED SCREEN'}
            </Text>
          </View>
          <View style={st.curve} />

          {/* Seat grid */}
          <View style={{ alignItems: 'center', marginTop: 22 }}>
            {grid.map((row, ri) => (
              <View key={ri} style={st.row}>
                <Text style={st.rowLabel}>{String.fromCharCode(65 + ri)}</Text>
                {row.map((seat) => {
                  const sel = picked.includes(seat.label);
                  const bg = seat.taken ? C.alert : sel ? C.accent : C.live;
                  return (
                    <Pressable
                      key={seat.label}
                      onPress={() => toggle(seat.label, seat.taken)}
                      style={[
                        st.seat,
                        {
                          width: cell,
                          height: cell,
                          backgroundColor: bg + (seat.taken ? '' : 'cc'),
                          borderColor: sel ? C.accent : 'transparent',
                          opacity: seat.taken ? 0.55 : 1,
                        },
                      ]}
                    >
                      <Text style={st.seatT}>{seat.c + 1}</Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>

          {/* Legend */}
          <View style={st.legend}>
            {[
              ['Open', C.live],
              ['Taken', C.alert],
              ['Your pick', C.accent],
            ].map(([l, c]) => (
              <View key={l} style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <View style={[st.legSq, { backgroundColor: c }]} />
                <Text style={st.legT}>{l}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={st.foot}>
          <View style={{ flex: 1 }}>
            <Text style={st.footL}>
              {picked.length ? `${picked.length} SEAT${picked.length > 1 ? 'S' : ''}` : 'NO SEATS YET'}
            </Text>
            <Text style={st.footSeats} numberOfLines={1}>
              {picked.length ? picked.join(' · ') : 'Tap green seats to select'}
            </Text>
          </View>
          <Btn
            label="Continue"
            size="lg"
            style={{ opacity: picked.length ? 1 : 0.5 }}
            onPress={() =>
              picked.length
                ? router.push({
                    pathname: '/booking',
                    params: {
                      site,
                      siteName,
                      booth: `${b.name} · ${siteName}`,
                      seats: picked.join(','),
                      ...(planet ? { planet } : {}),
                      ...(event ? { event } : {}),
                    },
                  })
                : null
            }
            right={<Icon.arrow size={16} color="#0a0a0a" />}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
