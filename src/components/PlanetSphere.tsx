// Realistic celestial body — NASA/Wikimedia photo with atmospheric glow.
// Ringed bodies (Saturn) render uncropped so the rings stay intact;
// others are clipped to a sphere with a terminator shadow.
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { PLANETS, PlanetId } from '../data/planets';

type Props = {
  id: PlanetId;
  size?: number;
  glow?: boolean;
  breathe?: boolean;
};

export function PlanetSphere({ id, size = 260, glow = true, breathe = true }: Props) {
  const p = PLANETS[id];
  const pulse = useSharedValue(0);

  useEffect(() => {
    if (!breathe) return;
    pulse.value = withRepeat(
      withTiming(1, { duration: 5200, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [breathe, pulse]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.55 + pulse.value * 0.35,
    transform: [{ scale: 1 + pulse.value * 0.05 }],
  }));

  // Saturn-style: keep the rings — show the full frame, no circular clip
  if (p.hasRing) {
    return (
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        {glow && (
          <Animated.View
            style={[
              {
                position: 'absolute',
                width: size,
                height: size,
                borderRadius: size,
                backgroundColor: p.glow,
              },
              glowStyle,
            ]}
          />
        )}
        <Image
          source={p.img}
          style={{ width: size, height: size }}
          contentFit="contain"
          transition={400}
          cachePolicy="memory-disk"
        />
      </View>
    );
  }

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {glow && (
        <Animated.View
          style={[
            {
              position: 'absolute',
              width: size * 1.18,
              height: size * 1.18,
              borderRadius: size,
              backgroundColor: p.glow,
            },
            glowStyle,
          ]}
        />
      )}
      <View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          overflow: 'hidden',
        }}
      >
        <Image
          source={p.img}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={400}
          cachePolicy="memory-disk"
        />
        {/* terminator: dark limb shading for a 3D sphere read */}
        <LinearGradient
          colors={['rgba(255,255,255,0.12)', 'transparent', 'rgba(0,0,0,0.55)']}
          locations={[0, 0.45, 1]}
          start={{ x: 0.25, y: 0.2 }}
          end={{ x: 0.85, y: 0.95 }}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: size / 2 }}
        />
      </View>
    </View>
  );
}
