import { useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Svg, {
  Circle,
  ClipPath,
  Defs,
  G,
  Line,
  Path,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import { Location } from '../data/content';
import { F, ThemeColors, useTheme } from '../theme';

type Props = {
  locations: Location[];
  activeId: string;
  onSelect: (id: string) => void;
};

const GHANA_PATH =
  'M132 12 L149 24 L154 42 L166 50 L158 69 L166 86 L151 105 L157 124 L145 142 L151 165 L137 184 L140 207 L122 222 L105 220 L91 238 L71 230 L62 211 L45 199 L52 179 L44 160 L52 140 L47 121 L58 101 L54 79 L67 58 L64 40 L82 29 L101 31 L115 17 Z';

const cityPoint = (location: Location) => ({
  x: 38 + location.x * 1.85,
  y: 18 + location.y * 2.32,
});

const INSIGHTS = [
  { title: 'Coastal demand', body: 'Accra, Cape Coast and Takoradi anchor tourism nights.' },
  { title: 'School corridor', body: 'Kumasi connects Ashanti schools and weekend families.' },
  { title: 'Dark-sky route', body: 'Tamale and Bolgatanga open northern low-light viewing.' },
];

const makeStyles = (C: ThemeColors) =>
  StyleSheet.create({
    wrap: { gap: 16 },
    mapFrame: {
      borderWidth: 1,
      borderColor: C.line2,
      backgroundColor: C.bg2,
      borderRadius: 18,
      overflow: 'hidden',
    },
    mapHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingTop: 16,
    },
    eyebrow: { fontFamily: F.mono, color: C.accent, fontSize: 9, letterSpacing: 2 },
    status: { fontFamily: F.mono, color: C.ink3, fontSize: 9, letterSpacing: 1.4 },
    mapBody: { height: 300 },
    insightGrid: { gap: 10 },
    insight: {
      borderWidth: 1,
      borderColor: C.line1,
      backgroundColor: C.surface,
      borderRadius: 14,
      padding: 14,
    },
    insightTitle: { fontFamily: F.bodySemi, color: C.ink0, fontSize: 13 },
    insightBody: { fontFamily: F.body, color: C.ink2, fontSize: 12.5, lineHeight: 18, marginTop: 5 },
    cityGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    cityChip: {
      borderWidth: 1,
      borderColor: C.line2,
      borderRadius: 999,
      paddingHorizontal: 12,
      paddingVertical: 8,
      backgroundColor: C.surface,
    },
    cityChipOn: { borderColor: C.accent, backgroundColor: C.accentSoft },
    cityText: { fontFamily: F.mono, color: C.ink2, fontSize: 9.5, letterSpacing: 1 },
  });

export function GhanaNetworkMap({ locations, activeId, onSelect }: Props) {
  const { colors: C } = useTheme();
  const styles = useMemo(() => makeStyles(C), [C]);
  const active = locations.find((l) => l.id === activeId) ?? locations[0];
  const activePoint = cityPoint(active);
  const accra = cityPoint(locations.find((l) => l.id === 'accra') ?? active);

  return (
    <View style={styles.wrap}>
      <View style={styles.mapFrame}>
        <View style={styles.mapHeader}>
          <Text style={styles.eyebrow}>GHANA OBSERVATORY FOOTPRINT</Text>
          <Text style={styles.status}>{active.comingSoon ? 'NEXT LAUNCH' : 'ONLINE'}</Text>
        </View>
        <View style={styles.mapBody}>
          <Svg width="100%" height="100%" viewBox="0 0 220 300">
            <Defs>
              <ClipPath id="ghana-clip">
                <Path d={GHANA_PATH} />
              </ClipPath>
            </Defs>

            <G clipPath="url(#ghana-clip)">
              <Rect x="0" y="0" width="220" height="100" fill={C.ghanaR} opacity={0.2} />
              <Rect x="0" y="100" width="220" height="100" fill={C.ghanaY} opacity={0.22} />
              <Rect x="0" y="200" width="220" height="100" fill={C.ghanaG} opacity={0.2} />
            </G>
            <Path d={GHANA_PATH} fill={C.surface} opacity={0.72} />
            <Path d={GHANA_PATH} fill="none" stroke={C.line3} strokeWidth={2} />
            <Path d="M86 160 L101 166 L116 164 L127 172" stroke={C.ghanaY} strokeWidth={1.5} opacity={0.5} />
            <Path d="M77 207 C92 217 111 219 132 207" stroke={C.neon} strokeWidth={1.4} opacity={0.45} />

            {locations
              .filter((l) => l.id !== 'accra')
              .map((location) => {
                const p = cityPoint(location);
                return (
                  <Line
                    key={`route-${location.id}`}
                    x1={accra.x}
                    y1={accra.y}
                    x2={p.x}
                    y2={p.y}
                    stroke={location.comingSoon ? C.line3 : C.accent}
                    strokeWidth={location.id === activeId ? 2.2 : 1}
                    strokeDasharray={location.comingSoon ? '4 5' : '3 6'}
                    opacity={location.id === activeId ? 0.72 : 0.34}
                  />
                );
              })}

            <Circle cx={activePoint.x} cy={activePoint.y} r={22} fill={C.accentSoft} />

            {locations.map((location) => {
              const p = cityPoint(location);
              const on = location.id === activeId;
              const color = location.comingSoon ? C.ghanaY : location.flagship ? C.live : C.accent;
              return (
                <G key={location.id} onPress={() => onSelect(location.id)}>
                  <Circle cx={p.x} cy={p.y} r={on ? 8 : 6} fill={color} />
                  <Circle cx={p.x} cy={p.y} r={on ? 14 : 10} fill="none" stroke={color} strokeWidth={1.2} opacity={0.55} />
                  <SvgText
                    x={p.x + 10}
                    y={p.y - 8}
                    fill={on ? C.ink0 : C.ink2}
                    fontSize={9}
                    fontFamily={F.mono}
                    fontWeight={on ? '700' : '400'}
                  >
                    {location.name}
                  </SvgText>
                </G>
              );
            })}

            <SvgText x="78" y="255" fill={C.ink3} fontSize={8} fontFamily={F.mono}>
              Gulf of Guinea
            </SvgText>
          </Svg>
        </View>
      </View>

      <View style={styles.cityGrid}>
        {locations.map((location) => {
          const on = location.id === activeId;
          return (
            <Pressable
              key={location.id}
              onPress={() => onSelect(location.id)}
              style={[styles.cityChip, on && styles.cityChipOn]}
            >
              <Text style={[styles.cityText, on && { color: C.accent }]}>
                {location.name.toUpperCase()}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.insightGrid}>
        {INSIGHTS.map((insight) => (
          <View key={insight.title} style={styles.insight}>
            <Text style={styles.insightTitle}>{insight.title}</Text>
            <Text style={styles.insightBody}>{insight.body}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
