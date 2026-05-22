import { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSafeAreaFill, Screen, Btn, Eyebrow } from '@/src/components/UI';
import { GlassCard, Pill, HeroImage } from '@/src/components/Bits';
import { LogoAstro, PoweredByLabs } from '@/src/components/Brand';
import { Ticket } from '@/src/components/Ticket';
import { Icon } from '@/src/components/Icons';
import { MEMBERSHIP_OPTIONS } from '@/src/data/content';
import { PLANETS } from '@/src/data/planets';
import { useStore } from '@/src/services/store';
import { DARK, F, SPACE, ThemeProvider, useTheme } from '@/src/theme';

export default function Account() {
  const { colors: globalC } = useTheme();

  useFocusEffect(
    useCallback(() => {
      SystemUI.setBackgroundColorAsync(DARK.bg0).catch(() => undefined);

      return () => {
        SystemUI.setBackgroundColorAsync(globalC.bg0).catch(() => undefined);
      };
    }, [globalC.bg0]),
  );

  return (
    <ThemeProvider forcedTheme="dark">
      <StatusBar style="light" backgroundColor={DARK.bg0} />
      <AccountContent />
    </ThemeProvider>
  );
}

function AccountContent() {
  const { user, tickets, signOut } = useStore();
  const [tab, setTab] = useState<'overview' | 'tickets' | 'profile'>('overview');
  const { colors: C } = useTheme();
  const insets = useSafeAreaInsets();
  const s = useMemo(
    () =>
      StyleSheet.create({
        gate: {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: SPACE.xl,
          paddingBottom: 60 + insets.bottom,
          alignItems: 'center',
        },
        gateTitle: {
          fontFamily: F.displayBold,
          color: C.onImage,
          fontSize: 30,
          textAlign: 'center',
          marginTop: 26,
          lineHeight: 36,
        },
        gateSub: {
          fontFamily: F.body,
          color: C.onImageMuted,
          fontSize: 14,
          textAlign: 'center',
          marginTop: 14,
          lineHeight: 21,
        },
        gateLink: {
          fontFamily: F.mono,
          color: C.accent,
          fontSize: 12,
          marginTop: 22,
          letterSpacing: 1,
        },
        head: { paddingHorizontal: SPACE.lg, paddingTop: 12 },
        profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
        avatar: {
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: C.accentSoft,
          borderColor: C.accent,
          borderWidth: 1,
          alignItems: 'center',
          justifyContent: 'center',
        },
        avatarText: { fontFamily: F.displayBold, color: C.accent, fontSize: 16 },
        name: { fontFamily: F.displayBold, color: C.ink0, fontSize: 18 },
        email: { fontFamily: F.mono, color: C.ink2, fontSize: 11, marginTop: 4 },
        tabs: {
          flexDirection: 'row',
          gap: 8,
          marginTop: 22,
          backgroundColor: C.bg2,
          borderRadius: 12,
          padding: 5,
        },
        tab: { flex: 1, paddingVertical: 11, borderRadius: 9, alignItems: 'center' },
        tabOn: { backgroundColor: C.accentSoft },
        tabText: { fontFamily: F.mono, color: C.ink3, fontSize: 10, letterSpacing: 1.5 },
        body: { paddingHorizontal: SPACE.lg, paddingTop: 24 },
        statRow: { flexDirection: 'row', gap: 12, marginBottom: 26 },
        statBox: { flex: 1, padding: 16, alignItems: 'center' },
        statN: { fontFamily: F.displayBold, color: C.ink0, fontSize: 20 },
        statL: { fontFamily: F.mono, color: C.ink2, fontSize: 8, letterSpacing: 1.5, marginTop: 6 },
        nextCard: { flexDirection: 'row', gap: 16, alignItems: 'center', padding: 16, marginTop: 14 },
        nextImg: { width: 76, height: 76, borderRadius: 14 },
        nextExp: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 15 },
        nextMeta: { fontFamily: F.mono, color: C.ink2, fontSize: 10.5, marginTop: 5 },
        empty: { fontFamily: F.body, color: C.ink3, fontSize: 13, marginTop: 16 },
        pastRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
        pastImg: { width: 46, height: 46, borderRadius: 10 },
        pastExp: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 13 },
        pastMeta: { fontFamily: F.mono, color: C.ink2, fontSize: 10, marginTop: 4 },
        pastPrice: { fontFamily: F.displayBold, color: C.ink0, fontSize: 16 },
        field: { padding: 16 },
        fieldL: { fontFamily: F.mono, color: C.ink3, fontSize: 9, letterSpacing: 1.5 },
        fieldV: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 14, marginTop: 7 },
      }),
    [C, insets.bottom],
  );

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: C.bg0 }}>
        <BottomSafeAreaFill color={C.bg0} />
        <HeroImage uri={PLANETS.andromeda.img} height={680}>
          <View style={s.gate}>
            <LogoAstro width={142} tone="inverse" />
            <Text style={s.gateTitle}>Your universe,{'\n'}in your pocket.</Text>
            <Text style={s.gateSub}>
              Sign in to see upcoming sessions, your saved tickets, and member rewards.
            </Text>
            <Btn
              label="Sign in / Create account"
              size="lg"
              style={{ alignSelf: 'stretch', marginTop: 26 }}
              onPress={() => router.push('/auth')}
              right={<Icon.arrow size={16} color="#0a0a0a" />}
            />
            <Pressable onPress={() => router.push('/observatories')}>
              <Text style={s.gateLink}>Or book as a guest →</Text>
            </Pressable>
          </View>
        </HeroImage>
      </View>
    );
  }

  const upcoming = tickets.filter((t) => t.status === 'upcoming');
  const past = tickets.filter((t) => t.status === 'past');
  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const membership = MEMBERSHIP_OPTIONS.find((m) => m.id === user.audience);

  function Stat({ n, l }: { n: string; l: string }) {
    return (
      <GlassCard style={s.statBox}>
        <Text style={s.statN}>{n}</Text>
        <Text style={s.statL}>{l.toUpperCase()}</Text>
      </GlassCard>
    );
  }

  function Field({ l, v }: { l: string; v: string }) {
    return (
      <GlassCard style={s.field}>
        <Text style={s.fieldL}>{l.toUpperCase()}</Text>
        <Text style={s.fieldV}>{v}</Text>
      </GlassCard>
    );
  }

  return (
    <Screen>
      <View style={s.head}>
        <View style={s.profileRow}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.name}>{user.name}</Text>
            <Text style={s.email}>{user.email}</Text>
          </View>
          <Pill label={membership?.label ?? 'Explorer'} color={C.accent} />
        </View>

        <View style={s.tabs}>
          {(['overview', 'tickets', 'profile'] as const).map((t) => (
            <Pressable key={t} onPress={() => setTab(t)} style={[s.tab, tab === t && s.tabOn]}>
              <Text style={[s.tabText, tab === t && { color: C.accent }]}>{t.toUpperCase()}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {tab === 'overview' && (
        <View style={s.body}>
          <View style={s.statRow}>
            <Stat n={String(tickets.length)} l="Bookings" />
            <Stat n={String(past.length)} l="Nights seen" />
            <Stat n="4.9★" l="Your rating" />
          </View>

          {upcoming[0] && (
            <>
              <Eyebrow>Next session</Eyebrow>
              <GlassCard glow={PLANETS[upcoming[0].planet].accent} style={s.nextCard}>
                <Image
                  source={PLANETS[upcoming[0].planet].img}
                  style={s.nextImg}
                  contentFit="cover"
                  cachePolicy="memory-disk"
                />
                <View style={{ flex: 1 }}>
                  <Text style={s.nextExp}>{upcoming[0].experience}</Text>
                  <Text style={s.nextMeta}>
                    {upcoming[0].date} · {upcoming[0].time}
                  </Text>
                  <Text style={s.nextMeta}>{upcoming[0].booth}</Text>
                  <Btn
                    label="Show ticket"
                    size="sm"
                    style={{ marginTop: 12, alignSelf: 'flex-start' }}
                    onPress={() =>
                      router.push({ pathname: '/ticket/[id]', params: { id: upcoming[0].id } })
                    }
                    right={<Icon.qr size={14} color="#0a0a0a" />}
                  />
                </View>
              </GlassCard>
            </>
          )}

          <Btn
            label="Book another night"
            variant="outline"
            style={{ marginTop: 22 }}
            onPress={() => router.push('/observatories')}
            right={<Icon.arrow size={15} color={C.ink0} />}
          />
          <View style={{ alignItems: 'center', marginTop: 40 }}>
            <PoweredByLabs width={130} />
          </View>
        </View>
      )}

      {tab === 'tickets' && (
        <View style={s.body}>
          <Eyebrow>Upcoming · QR access at the gate</Eyebrow>
          {upcoming.length === 0 && <Text style={s.empty}>No upcoming sessions yet.</Text>}
          {upcoming.map((t) => (
            <Pressable
              key={t.id}
              style={{ marginTop: 16 }}
              onPress={() => router.push({ pathname: '/ticket/[id]', params: { id: t.id } })}
            >
              <Ticket ticket={t} />
            </Pressable>
          ))}

          {past.length > 0 && (
            <>
              <View style={{ height: 30 }} />
              <Eyebrow>Past sessions</Eyebrow>
              <View style={{ gap: 12, marginTop: 14 }}>
                {past.map((t) => (
                  <GlassCard key={t.id} style={s.pastRow}>
                    <Image
                      source={PLANETS[t.planet].img}
                      style={s.pastImg}
                      contentFit="cover"
                      cachePolicy="memory-disk"
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={s.pastExp}>{t.experience}</Text>
                      <Text style={s.pastMeta}>
                        {t.date} · {t.booth}
                      </Text>
                    </View>
                    <Text style={s.pastPrice}>
                      <Text style={{ color: C.accent, fontSize: 11 }}>GH₵</Text>
                      {t.price}
                    </Text>
                  </GlassCard>
                ))}
              </View>
            </>
          )}
        </View>
      )}

      {tab === 'profile' && (
        <View style={s.body}>
          <Eyebrow>Account details</Eyebrow>
          <View style={{ gap: 10, marginTop: 16 }}>
            <Field l="Full name" v={user.name} />
            <Field l="Email" v={user.email} />
            <Field l="Member type" v={membership?.title ?? 'Explorer'} />
            {user.organization ? <Field l="Organization" v={user.organization} /> : null}
            <Field l="Home observatory" v="Accra · Flagship" />
            <Field l="Payment" v="Mobile Money · MTN" />
          </View>
          <Btn
            label="Sign out"
            variant="outline"
            style={{ marginTop: 24 }}
            onPress={async () => {
              await signOut();
              setTab('overview');
            }}
          />
        </View>
      )}
    </Screen>
  );
}
