// Immersive Dome hero — sells the flagship product: an LED-walled, surround-sound
// theatre that projects astronomy in pop-out 3D. We fake the "pop-out" effect:
// a framed LED screen with a ringed planet floating up past the top bezel and a
// soft shadow on the floor, with a gentle float + glow loop. No real anamorphic
// rendering — just bundled imagery + Reanimated, matching PlanetSphere's pattern.
import React, { useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { PlanetSphere } from './PlanetSphere';
import { Pill } from './Bits';
import { Icon } from './Icons';
import { PLANETS, PlanetId } from '../data/planets';
import { F, shadow, useTheme } from '../theme';

type Props = {
  planetId?: PlanetId; // the body that "pops out" of the screen
  backdropId?: PlanetId; // imagery filling the LED wall behind it
  onPress?: () => void;
};

export function ImmersiveDome({
  planetId = 'saturn',
  backdropId = 'andromeda',
  onPress,
}: Props) {
  const { colors: C } = useTheme();
  const float = useSharedValue(0);
  const pulse = useSharedValue(0);

  useEffect(() => {
    float.value = withRepeat(
      withTiming(1, { duration: 4200, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
    pulse.value = withRepeat(
      withTiming(1, { duration: 5200, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [float, pulse]);

  // The planet rises up out of the screen and drifts gently.
  const planetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -6 - float.value * 10 }, { scale: 1 + pulse.value * 0.03 }],
  }));
  // A soft "cast shadow" on the dome floor that breathes with the float.
  const shadowStyle = useAnimatedStyle(() => ({
    opacity: 0.32 + float.value * 0.16,
    transform: [{ scaleX: 1 + float.value * 0.08 }],
  }));
  // LED bezel glow pulse.
  const glowStyle = useAnimatedStyle(() => ({ opacity: 0.4 + pulse.value * 0.35 }));

  const s = useMemo(
    () =>
      StyleSheet.create({
        wrap: { height: 372 },
        // The framed LED wall sits below the planet so the planet can overflow it.
        screen: {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 300,
          borderRadius: 26,
          borderWidth: 1.5,
          borderColor: C.accent + '55',
          backgroundColor: C.bg2,
          overflow: 'hidden',
          ...shadow,
        },
        bezelGlow: {
          position: 'absolute',
          left: -2,
          right: -2,
          top: -2,
          height: 70,
          borderTopLeftRadius: 26,
          borderTopRightRadius: 26,
          backgroundColor: C.accent,
        },
        floorShadow: {
          position: 'absolute',
          alignSelf: 'center',
          bottom: 70,
          width: 150,
          height: 26,
          borderRadius: 13,
          backgroundColor: 'rgba(0,0,0,0.6)',
        },
        planet: { position: 'absolute', alignSelf: 'center', top: 0 },
        caption: { position: 'absolute', left: 20, right: 20, bottom: 20 },
        eyebrow: { fontFamily: F.mono, color: C.accent, fontSize: 10, letterSpacing: 3 },
        title: { fontFamily: F.displayBold, color: C.onImage, fontSize: 25, lineHeight: 29, marginTop: 10 },
        sub: { fontFamily: F.mono, color: C.onImageMuted, fontSize: 10, letterSpacing: 1, marginTop: 8 },
        ledRow: { flexDirection: 'row', gap: 8, marginTop: 14 },
        cta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 16 },
        ctaT: { fontFamily: F.mono, color: C.accent, fontSize: 11, letterSpacing: 1.5 },
      }),
    [C],
  );

  return (
    <Pressable style={s.wrap} onPress={onPress}>
      {/* LED wall */}
      <View style={s.screen}>
        <Image
          source={PLANETS[backdropId].img}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={500}
          cachePolicy="memory-disk"
        />
        {/* dim + readability scrim */}
        <LinearGradient
          colors={['rgba(8,11,18,0.35)', 'rgba(8,11,18,0.55)', 'rgba(8,11,18,0.95)']}
          locations={[0, 0.5, 1]}
          style={StyleSheet.absoluteFill}
        />
        {/* glowing LED top bezel */}
        <Animated.View style={[s.bezelGlow, glowStyle]}>
          <LinearGradient
            colors={[C.accent + '88', 'transparent']}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>
        {/* planet's cast shadow on the dome floor */}
        <Animated.View style={[s.floorShadow, shadowStyle]} />

        <View style={s.caption}>
          <Text style={s.eyebrow}>IMMERSIVE DOME · POP-OUT 3D</Text>
          <Text style={s.title}>Step inside{'\n'}the universe.</Text>
          <Text style={s.sub}>WRAPAROUND LED · SURROUND SOUND · ANY WEATHER</Text>
          <View style={s.ledRow}>
            <Pill label="No headsets" color={C.neon} />
            <Pill label="Indoor · all year" color={C.accent} />
          </View>
          <View style={s.cta}>
            <Text style={s.ctaT}>BOOK THE DOME</Text>
            <Icon.arrow size={14} color={C.accent} />
          </View>
        </View>
      </View>

      {/* The planet popping out of the top of the screen */}
      <Animated.View style={[s.planet, planetStyle]}>
        <PlanetSphere id={planetId} size={150} glow breathe={false} />
      </Animated.View>
    </Pressable>
  );
}
