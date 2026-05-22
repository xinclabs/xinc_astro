import { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen, Btn, Eyebrow } from '@/src/components/UI';
import { Pill, PriceChip } from '@/src/components/Bits';
import { Icon } from '@/src/components/Icons';
import { planetList, CATEGORIES, PlanetCategory } from '@/src/data/planets';
import { F, SPACE, shadow, useTheme } from '@/src/theme';

export default function Experiences() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'All' | PlanetCategory>('All');
  const { colors: C } = useTheme();
  const s = useMemo(
    () =>
      StyleSheet.create({
        head: { paddingHorizontal: SPACE.lg, paddingTop: 16, paddingBottom: 4 },
        h1: { fontFamily: F.displayBold, color: C.ink0, fontSize: 34, marginTop: 10 },
        search: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          backgroundColor: C.surface,
          borderColor: C.line2,
          borderWidth: 1,
          borderRadius: 14,
          paddingHorizontal: 16,
          paddingVertical: 13,
          marginTop: 18,
        },
        searchInput: { flex: 1, fontFamily: F.body, color: C.ink0, fontSize: 14, padding: 0 },
        clear: { color: C.ink3, fontSize: 15 },
        catChip: {
          borderWidth: 1,
          borderColor: C.line2,
          borderRadius: 999,
          paddingHorizontal: 14,
          paddingVertical: 9,
        },
        catChipOn: { borderColor: C.accent, backgroundColor: C.accentSoft },
        catT: { fontFamily: F.mono, color: C.ink2, fontSize: 10, letterSpacing: 1.5 },
        multi: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          backgroundColor: C.accentSoft,
          borderColor: C.accent + '55',
          borderWidth: 1,
          borderRadius: 16,
          padding: 16,
          marginTop: 18,
        },
        multiIcon: {
          width: 42,
          height: 42,
          borderRadius: 11,
          backgroundColor: 'rgba(247,181,0,0.16)',
          alignItems: 'center',
          justifyContent: 'center',
        },
        multiT: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 14 },
        multiS: { fontFamily: F.mono, color: C.ink2, fontSize: 10, marginTop: 4 },
        count: { fontFamily: F.mono, color: C.ink3, fontSize: 11, letterSpacing: 1, marginTop: 20 },
        empty: { alignItems: 'center', paddingVertical: 50 },
        emptyT: { fontFamily: F.displayBold, color: C.ink1, fontSize: 18 },
        emptyS: { fontFamily: F.body, color: C.ink3, fontSize: 13, marginTop: 8 },
        card: {
          marginHorizontal: SPACE.lg,
          marginTop: 16,
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: C.surfaceSolid,
          ...shadow,
        },
        imgWrap: { height: 220, justifyContent: 'space-between' },
        imgTop: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          padding: 16,
        },
        diff: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 4 },
        diffT: { fontFamily: F.mono, fontSize: 8.5, letterSpacing: 1.5 },
        imgBottom: { padding: 18 },
        name: { fontFamily: F.displayBold, color: C.onImage, fontSize: 30 },
        label: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 11, letterSpacing: 2, marginTop: 5 },
        cardBody: { padding: 18 },
        eyeRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
        eyeText: { flex: 1, fontFamily: F.body, color: C.ink1, fontSize: 13.5, lineHeight: 20 },
        insightRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
        insightBox: {
          flex: 1,
          borderWidth: 1,
          borderColor: C.line1,
          backgroundColor: C.bg2,
          borderRadius: 12,
          padding: 12,
          minHeight: 78,
        },
        insightLabel: { fontFamily: F.mono, color: C.ink3, fontSize: 8.5, letterSpacing: 1.4 },
        insightValue: { fontFamily: F.bodyMed, color: C.ink1, fontSize: 12, lineHeight: 17, marginTop: 7 },
        divider: { height: 1, backgroundColor: C.line2, marginVertical: 16 },
        priceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
        detailsBtn: { flexDirection: 'row', alignItems: 'center', gap: 5 },
        detailsT: { fontFamily: F.mono, fontSize: 10, letterSpacing: 1.5 },
      }),
    [C],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return planetList().filter((p) => {
      const inCat = cat === 'All' || p.category === cat;
      const inQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.label.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.eyepiece.toLowerCase().includes(q) ||
        p.best.toLowerCase().includes(q) ||
        p.scope.toLowerCase().includes(q);
      return inCat && inQ;
    });
  }, [query, cat]);

  return (
    <Screen>
      <View style={s.head}>
        <Eyebrow>All experiences · Priced per guest</Eyebrow>
        <Text style={s.h1}>
          Choose your <Text style={{ color: C.accent }}>sky</Text>
        </Text>

        {/* Search */}
        <View style={s.search}>
          <Icon.star size={15} color={C.ink3} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search planets, moons, galaxies…"
            placeholderTextColor={C.ink3}
            style={s.searchInput}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={10}>
              <Text style={s.clear}>✕</Text>
            </Pressable>
          )}
        </View>

        {/* Category chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingVertical: 4 }}
          style={{ marginTop: 14 }}
        >
          {CATEGORIES.map((c) => {
            const on = cat === c;
            return (
              <Pressable
                key={c}
                onPress={() => setCat(c)}
                style={[s.catChip, on && s.catChipOn]}
              >
                <Text style={[s.catT, on && { color: C.accent }]}>{c.toUpperCase()}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Multi-book CTA */}
        <Pressable style={s.multi} onPress={() => router.push('/observatories')}>
          <View style={s.multiIcon}>
            <Icon.telescope size={18} color={C.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.multiT}>Build a multi-target night</Text>
            <Text style={s.multiS}>Pick several bodies in one booking</Text>
          </View>
          <Icon.arrow size={16} color={C.accent} />
        </Pressable>

        <Text style={s.count}>
          {results.length} {results.length === 1 ? 'experience' : 'experiences'}
          {cat !== 'All' ? ` · ${cat}` : ''}
        </Text>
      </View>

      {results.length === 0 && (
        <View style={s.empty}>
          <Text style={s.emptyT}>No matches.</Text>
          <Text style={s.emptyS}>Try a different name or category.</Text>
        </View>
      )}

      {results.map((p) => (
        <Pressable
          key={p.id}
          style={s.card}
          onPress={() => router.push({ pathname: '/body/[id]', params: { id: p.id } })}
        >
          <View style={s.imgWrap}>
            <Image
              source={p.img}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              transition={400}
              cachePolicy="memory-disk"
            />
            <LinearGradient
              colors={['transparent', 'rgba(8,11,18,0.4)', '#0a0e16']}
              locations={[0, 0.55, 1]}
              style={StyleSheet.absoluteFill}
            />
            <View style={s.imgTop}>
              <Pill label={p.category} color={p.accent} />
              <View style={[s.diff, { borderColor: p.accent + '55' }]}>
                <Text style={[s.diffT, { color: p.accent }]}>{p.difficulty.toUpperCase()}</Text>
              </View>
            </View>
            <View style={s.imgBottom}>
              <Text style={s.name}>{p.name}</Text>
              <Text style={s.label}>{p.label}</Text>
            </View>
          </View>

          <View style={s.cardBody}>
            <View style={s.eyeRow}>
              <Icon.telescope size={15} color={p.accent} />
              <Text style={s.eyeText}>{p.eyepiece}</Text>
            </View>
            <View style={s.insightRow}>
              <View style={s.insightBox}>
                <Text style={s.insightLabel}>BEST WINDOW</Text>
                <Text style={s.insightValue} numberOfLines={2}>{p.best}</Text>
              </View>
              <View style={s.insightBox}>
                <Text style={s.insightLabel}>INSTRUMENT</Text>
                <Text style={s.insightValue} numberOfLines={2}>{p.scope}</Text>
              </View>
            </View>
            <View style={s.divider} />
            <View style={s.priceRow}>
              <PriceChip amount={p.price} accent={p.accent} />
              <View style={s.detailsBtn}>
                <Text style={[s.detailsT, { color: p.accent }]}>WHAT YOU&apos;LL SEE</Text>
                <Icon.chevron size={14} color={p.accent} />
              </View>
            </View>
            <Btn
              label={`Book ${p.name} — GH₵${p.price}`}
              size="lg"
              style={{ marginTop: 16 }}
              onPress={() => router.push({ pathname: '/observatories', params: { planet: p.id } })}
              right={<Icon.arrow size={16} color="#0a0a0a" />}
            />
          </View>
        </Pressable>
      ))}
    </Screen>
  );
}
