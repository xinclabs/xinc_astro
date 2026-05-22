import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Starfield } from '@/src/components/Starfield';
import { BottomSafeAreaFill, Btn } from '@/src/components/UI';
import { Icon } from '@/src/components/Icons';
import { planetList, PLANETS, PlanetId } from '@/src/data/planets';
import { SESSIONS, EVENTS } from '@/src/data/content';
import { useStore } from '@/src/services/store';
import { F, SPACE, ThemeColors, useTheme } from '@/src/theme';

const makeNights = (C: ThemeColors) => [
  { date: '18 May 2026', dow: 'Tonight', moon: '🌖', moonName: 'Waning Gibbous', sky: 'Crystal clear', skyTone: C.live, seats: 9 },
  { date: '19 May 2026', dow: 'Tue', moon: '🌗', moonName: 'Last Quarter', sky: 'Clear', skyTone: C.live, seats: 14 },
  { date: '20 May 2026', dow: 'Wed', moon: '🌘', moonName: 'Waning Crescent', sky: 'Light haze', skyTone: C.accent, seats: 6 },
  { date: '22 May 2026', dow: 'Fri', moon: '🌑', moonName: 'New Moon · darkest', sky: 'Crystal clear', skyTone: C.live, seats: 4 },
  { date: '24 May 2026', dow: 'Sun', moon: '🌒', moonName: 'Waxing Crescent', sky: 'Partly cloudy', skyTone: C.alert, seats: 11 },
];
const TIMES = ['19:00 — 20:30', '19:30 — 21:00', '20:30 — 22:00', '21:30 — 23:00'];

export default function Booking() {
  const params = useLocalSearchParams<{
    planet?: string;
    event?: string;
    site?: string;
    siteName?: string;
    booth?: string;
    seats?: string;
  }>();
  const { createBooking } = useStore();
  const { colors: C, theme } = useTheme();
  const insets = useSafeAreaInsets();
  const NIGHTS = useMemo(() => makeNights(C), [C]);
  const st = useMemo(() => makeStyles(C, insets.bottom), [C, insets.bottom]);

  const event = params.event ? EVENTS.find((e) => e.id === params.event) ?? null : null;
  const preSeats = params.seats ? params.seats.split(',') : null;
  const preBooth = params.booth ?? null;
  const initial = (params.planet as PlanetId) || null;
  const multiMode = !event && !initial;

  const [picked, setPicked] = useState<PlanetId[]>(initial ? [initial] : []);
  const steps = useMemo(() => {
    const out: string[] = [];
    if (!event && !initial) out.push('planet');
    out.push('night');
    if (!preSeats) out.push('guests');
    out.push('pay');
    return out;
  }, [event, initial, preSeats]);

  const [step, setStep] = useState(0);
  const [night, setNight] = useState(0);
  const [time, setTime] = useState(1);
  const [guests, setGuests] = useState(preSeats ? preSeats.length : event ? 2 : 1);
  const [pay, setPay] = useState<'momo' | 'card'>('momo');
  const [busy, setBusy] = useState(false);

  const key = steps[step];
  const unit = event ? event.price : picked.reduce((sum, id) => sum + PLANETS[id].price, 0);
  const total = unit * guests;
  const canNext =
    (key !== 'planet' || picked.length > 0) && !(key === 'planet' && multiMode && !picked.length);

  const togglePlanet = (id: PlanetId) => {
    Haptics.selectionAsync();
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const next = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStep((x) => Math.min(steps.length - 1, x + 1));
  };

  const confirm = async () => {
    if (busy) return;
    const targets = event ? [event.planet] : picked;
    if (!targets.length) return;
    setBusy(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const n = NIGHTS[night];
    const title = event
      ? event.title
      : picked.length > 1
        ? `${picked.length} targets · ${picked.map((id) => PLANETS[id].name).join(', ')}`
        : (SESSIONS.find((x) => x.target === picked[0])?.title ??
          `${PLANETS[picked[0]].name} — ${PLANETS[picked[0]].label}`);
    const t = await createBooking({
      planet: targets[0],
      sessionTitle: title,
      date: n.date,
      time: event ? event.duration : TIMES[time],
      booth: preBooth ?? (event ? `${event.badge} · Accra` : 'Immersive Dome · Accra'),
      site: params.site,
      seats: preSeats ?? undefined,
      targets,
      amount: total,
      guests,
    });
    setBusy(false);
    router.replace({ pathname: '/ticket/[id]', params: { id: t.id } });
  };

  function Step({ n, title }: { n: string; title: string }) {
    return (
      <View style={{ marginBottom: 20 }}>
        <Text style={st.stepN}>STEP {n}</Text>
        <Text style={st.stepT}>{title}</Text>
      </View>
    );
  }

  function SRow({ l, v }: { l: string; v: string }) {
    return (
      <View style={st.sRow}>
        <Text style={st.sRowL}>{l}</Text>
        <Text style={st.sRowV}>{v}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: C.bg0 }}>
      <Starfield count={70} tone={theme === 'dark' ? 'dark' : 'light'} />
      <BottomSafeAreaFill color={C.navSolid} />
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={st.bar}>
          <Pressable onPress={() => (step > 0 ? setStep(step - 1) : router.back())} hitSlop={12}>
            <Text style={st.close}>{step > 0 ? '‹' : '✕'}</Text>
          </Pressable>
          <View style={st.progress}>
            {steps.map((_, i) => (
              <View key={i} style={[st.pip, i <= step && st.pipOn]} />
            ))}
          </View>
          <View style={{ width: 20 }} />
        </View>

        <ScrollView contentContainerStyle={{ padding: SPACE.lg, paddingBottom: 40 }}>
          {event && (
            <View style={st.eventBanner}>
              <Image
                source={PLANETS[event.planet].img}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                cachePolicy="memory-disk"
              />
              <LinearGradient
                colors={['rgba(8,11,18,0.4)', 'rgba(8,11,18,0.95)']}
                style={StyleSheet.absoluteFill}
              />
              <View style={st.eventInner}>
                <Text style={st.eventKick}>{event.badge}</Text>
                <Text style={st.eventTitle}>{event.title}</Text>
                <Text style={st.eventMeta}>
                  {event.duration} · GH₵{event.price} / guest
                </Text>
              </View>
            </View>
          )}

          {key === 'planet' && (
            <>
              <Step n={`01 / ${steps.length}`} title="Choose your targets" />
              <Text style={st.hint}>Tap one or more — build a multi-target night.</Text>
              {preBooth && (
                <View style={st.ctx}>
                  <Icon.dome size={14} color={C.accent} />
                  <Text style={st.ctxT}>
                    {preBooth}
                    {preSeats ? ` · seats ${preSeats.join(', ')}` : ''}
                  </Text>
                </View>
              )}
              <View style={st.grid}>
                {planetList().map((pl) => {
                  const on = picked.includes(pl.id);
                  return (
                    <Pressable
                      key={pl.id}
                      style={[st.pCard, on && { borderColor: pl.accent }]}
                      onPress={() => togglePlanet(pl.id)}
                    >
                      <Image
                        source={pl.img}
                        style={st.pImg}
                        contentFit="cover"
                        cachePolicy="memory-disk"
                      />
                      <LinearGradient
                        colors={['transparent', 'rgba(8,11,18,0.92)']}
                        style={StyleSheet.absoluteFill}
                      />
                      {on && (
                        <View style={[st.pCheck, { backgroundColor: pl.accent }]}>
                          <Icon.check size={13} color="#0a0a0a" />
                        </View>
                      )}
                      <View style={st.pInfo}>
                        <Text style={st.pName}>{pl.name}</Text>
                        <Text style={st.pPrice}>
                          <Text style={{ color: pl.accent }}>GH₵</Text>
                          {pl.price}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
              {picked.length > 0 && (
                <View style={st.sumBar}>
                  <Text style={st.sumBarT}>
                    {picked.length} selected · {picked.map((id) => PLANETS[id].name).join(' · ')}
                  </Text>
                  <Text style={st.sumBarP}>GH₵{unit}</Text>
                </View>
              )}
            </>
          )}

          {key === 'night' && (
            <>
              <Step n={`${steps.indexOf('night') + 1} / ${steps.length}`} title="Pick your night" />
              <Text style={st.hint}>Darker moon = better deep-sky. We track the forecast.</Text>
              <View style={{ gap: 12, marginTop: 18 }}>
                {NIGHTS.map((n, i) => {
                  const on = night === i;
                  return (
                    <Pressable
                      key={n.date}
                      style={[st.night, on && st.nightOn]}
                      onPress={() => {
                        setNight(i);
                        Haptics.selectionAsync();
                      }}
                    >
                      <View style={st.nightDate}>
                        <Text style={[st.nightDow, on && { color: C.accent }]}>{n.dow}</Text>
                        <Text style={st.nightMoon}>{n.moon}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={st.nightFull}>{n.date}</Text>
                        <Text style={st.nightMoonName}>{n.moonName}</Text>
                        <View style={st.nightTags}>
                          <View style={[st.dot, { backgroundColor: n.skyTone }]} />
                          <Text style={[st.nightSky, { color: n.skyTone }]}>{n.sky}</Text>
                          <Text style={st.nightSeats}>· {n.seats} seats left</Text>
                        </View>
                      </View>
                      {on && <Icon.check size={20} color={C.accent} />}
                    </Pressable>
                  );
                })}
              </View>

              {!event && (
                <>
                  <Text style={st.subHead}>VIEWING WINDOW</Text>
                  <View style={st.timeRow}>
                    {TIMES.map((tm, i) => (
                      <Pressable
                        key={tm}
                        style={[st.timeChip, time === i && st.timeChipOn]}
                        onPress={() => {
                          setTime(i);
                          Haptics.selectionAsync();
                        }}
                      >
                        <Text style={[st.timeT, time === i && { color: C.accent }]}>{tm}</Text>
                      </Pressable>
                    ))}
                  </View>
                </>
              )}
            </>
          )}

          {key === 'guests' && (
            <>
              <Step n={`${steps.indexOf('guests') + 1} / ${steps.length}`} title="How many guests?" />
              <View style={st.guestRow}>
                <Pressable style={st.gBtn} onPress={() => setGuests((g) => Math.max(1, g - 1))}>
                  <Text style={st.gBtnT}>−</Text>
                </Pressable>
                <Text style={st.gNum}>{guests}</Text>
                <Pressable style={st.gBtn} onPress={() => setGuests((g) => Math.min(12, g + 1))}>
                  <Text style={st.gBtnT}>+</Text>
                </Pressable>
              </View>
              <Text style={st.hint}>GH₵{unit} per guest · {guests} guest{guests > 1 ? 's' : ''}</Text>
            </>
          )}

          {key === 'pay' && (
            <>
              <Step n={`${steps.length} / ${steps.length}`} title="Review & pay" />
              {(['momo', 'card'] as const).map((m) => (
                <Pressable
                  key={m}
                  style={[st.pay, pay === m && st.payOn]}
                  onPress={() => {
                    setPay(m);
                    Haptics.selectionAsync();
                  }}
                >
                  <View>
                    <Text style={st.payT}>
                      {m === 'momo' ? 'Mobile Money' : 'Debit / Credit card'}
                    </Text>
                    <Text style={st.paySub}>
                      {m === 'momo' ? 'MTN · Telecel · AirtelTigo' : 'Visa · Mastercard'}
                    </Text>
                  </View>
                  {pay === m && <Icon.check size={18} color={C.accent} />}
                </Pressable>
              ))}

              <View style={st.summary}>
                <Text style={st.sumTitle}>Order summary</Text>
                {event ? (
                  <SRow l={event.title} v={`GH₵${event.price}`} />
                ) : (
                  picked.map((id) => (
                    <SRow key={id} l={PLANETS[id].name} v={`GH₵${PLANETS[id].price}`} />
                  ))
                )}
                <SRow l="Night" v={NIGHTS[night].date} />
                <SRow l="Window" v={event ? event.duration : TIMES[time]} />
                <SRow l="Location" v={preBooth ?? 'Immersive Dome · Accra'} />
                {preSeats ? (
                  <SRow l="Seats" v={preSeats.join(', ')} />
                ) : (
                  <SRow l="Guests" v={`× ${guests}`} />
                )}
                <View style={st.divider} />
                <View style={st.totalRow}>
                  <Text style={st.totalL}>TOTAL</Text>
                  <Text style={st.totalV}>
                    <Text style={{ color: C.accent }}>GH₵</Text>
                    {total}
                  </Text>
                </View>
              </View>
            </>
          )}
        </ScrollView>

        <View style={st.foot}>
          {key !== 'pay' ? (
            <Btn
              label="Continue"
              size="lg"
              style={{ flex: 1, opacity: canNext ? 1 : 0.5 }}
              onPress={() => (canNext ? next() : null)}
              right={<Icon.arrow size={16} color="#0a0a0a" />}
            />
          ) : (
            <Btn
              label={busy ? 'Confirming…' : `Pay GH₵${total} & confirm`}
              size="lg"
              style={{ flex: 1 }}
              onPress={confirm}
              right={!busy ? <Icon.check size={16} color="#0a0a0a" /> : undefined}
            />
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const makeStyles = (C: ThemeColors, bottomInset: number) =>
  StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACE.lg,
    paddingVertical: 14,
  },
  close: { color: C.ink1, fontSize: 22, fontFamily: F.body, width: 20 },
  progress: { flexDirection: 'row', gap: 6 },
  pip: { width: 28, height: 4, borderRadius: 2, backgroundColor: C.line2 },
  pipOn: { backgroundColor: C.accent },
  eventBanner: {
    height: 150,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 22,
    justifyContent: 'flex-end',
  },
  eventInner: { padding: 18 },
  eventKick: { fontFamily: F.mono, color: C.accent, fontSize: 10, letterSpacing: 2 },
  eventTitle: { fontFamily: F.displayBold, color: C.onImage, fontSize: 22, marginTop: 8 },
  eventMeta: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 11, marginTop: 6 },
  stepN: { fontFamily: F.mono, color: C.accent, fontSize: 10, letterSpacing: 2 },
  stepT: { fontFamily: F.displayBold, color: C.ink0, fontSize: 26, marginTop: 8 },
  hint: { fontFamily: F.body, color: C.ink2, fontSize: 13, lineHeight: 19 },
  ctx: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.accentSoft,
    borderColor: C.accent + '55',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginTop: 14,
  },
  ctxT: { fontFamily: F.mono, color: C.accent, fontSize: 11 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 16,
  },
  pCard: {
    width: '47%',
    height: 150,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: C.bg2,
  },
  pImg: { ...StyleSheet.absoluteFillObject },
  pCheck: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pInfo: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 14 },
  pName: { fontFamily: F.displayBold, color: C.onImage, fontSize: 17 },
  pPrice: { fontFamily: F.displayBold, color: C.onImage, fontSize: 15, marginTop: 4 },
  sumBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: C.accentSoft,
    borderColor: C.accent + '55',
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginTop: 18,
  },
  sumBarT: { flex: 1, fontFamily: F.bodyMed, color: C.ink0, fontSize: 12, paddingRight: 10 },
  sumBarP: { fontFamily: F.displayBold, color: C.accent, fontSize: 18 },
  night: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 16,
  },
  nightOn: { borderColor: C.accent, backgroundColor: C.accentSoft },
  nightDate: { alignItems: 'center', width: 46 },
  nightDow: { fontFamily: F.mono, color: C.ink2, fontSize: 10, letterSpacing: 1 },
  nightMoon: { fontSize: 26, marginTop: 6 },
  nightFull: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 15 },
  nightMoonName: { fontFamily: F.mono, color: C.ink2, fontSize: 10, marginTop: 4 },
  nightTags: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  nightSky: { fontFamily: F.mono, fontSize: 10 },
  nightSeats: { fontFamily: F.mono, color: C.ink3, fontSize: 10 },
  subHead: {
    fontFamily: F.mono,
    color: C.ink2,
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 28,
    marginBottom: 12,
  },
  timeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeChip: {
    borderWidth: 1,
    borderColor: C.line2,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  timeChipOn: { borderColor: C.accent, backgroundColor: C.accentSoft },
  timeT: { fontFamily: F.mono, color: C.ink1, fontSize: 12 },
  guestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
    marginTop: 24,
    marginBottom: 18,
  },
  gBtn: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: C.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gBtnT: { color: C.ink0, fontSize: 26, fontFamily: F.display },
  gNum: { fontFamily: F.displayBold, color: C.ink0, fontSize: 50, minWidth: 64, textAlign: 'center' },
  pay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: C.surface,
    borderRadius: 14,
    padding: 18,
    marginBottom: 12,
  },
  payOn: { borderColor: C.accent, backgroundColor: C.accentSoft },
  payT: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 15 },
  paySub: { fontFamily: F.mono, color: C.ink2, fontSize: 10, marginTop: 5 },
  summary: {
    backgroundColor: C.surface,
    borderRadius: 16,
    padding: 20,
    marginTop: 14,
  },
  sumTitle: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 14, marginBottom: 16 },
  sRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 11 },
  sRowL: { fontFamily: F.body, color: C.ink2, fontSize: 13, flex: 1, paddingRight: 12 },
  sRowV: { fontFamily: F.bodyMed, color: C.ink1, fontSize: 13, textAlign: 'right' },
  divider: { height: 1, backgroundColor: C.line2, marginVertical: 14 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalL: { fontFamily: F.mono, color: C.ink2, fontSize: 11, letterSpacing: 2 },
  totalV: { fontFamily: F.displayBold, color: C.ink0, fontSize: 28 },
  foot: {
    flexDirection: 'row',
    padding: SPACE.lg,
    paddingBottom: Math.max(28, bottomInset + 16),
    borderTopWidth: 1,
    borderColor: C.line1,
    backgroundColor: C.navSolid,
  },
});
