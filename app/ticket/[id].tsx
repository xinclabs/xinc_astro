import { useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert, Platform } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import ViewShot from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import * as Haptics from 'expo-haptics';
import { Starfield } from '@/src/components/Starfield';
import { Ticket } from '@/src/components/Ticket';
import { BottomSafeAreaFill, Btn } from '@/src/components/UI';
import { Icon } from '@/src/components/Icons';
import { PoweredByLabs } from '@/src/components/Brand';
import { useStore } from '@/src/services/store';
import { F, SPACE, useTheme } from '@/src/theme';

export default function TicketDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tickets } = useStore();
  const { colors: C, theme } = useTheme();
  const ticket = tickets.find((t) => t.id === id);
  const insets = useSafeAreaInsets();
  const shotRef = useRef<ViewShot>(null);
  const [working, setWorking] = useState<'save' | 'share' | null>(null);
  const captureOptions = useMemo(
    () => ({
      format: 'png' as const,
      quality: 1,
      result: Platform.OS === 'web' ? ('data-uri' as const) : ('tmpfile' as const),
    }),
    [],
  );
  const s = useMemo(
    () =>
      StyleSheet.create({
        bar: { paddingHorizontal: SPACE.lg, paddingVertical: 14 },
        back: { fontFamily: F.bodyMed, color: C.ink2, fontSize: 15 },
        empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
        emptyText: { fontFamily: F.body, color: C.ink2, fontSize: 15 },
        confirm: { alignItems: 'center', marginBottom: 24 },
        checkCircle: {
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: C.live + '1f',
          borderColor: C.live + '66',
          borderWidth: 1,
          alignItems: 'center',
          justifyContent: 'center',
        },
        confirmTitle: { fontFamily: F.displayBold, color: C.ink0, fontSize: 24, marginTop: 16 },
        confirmSub: {
          fontFamily: F.body,
          color: C.ink2,
          fontSize: 13,
          textAlign: 'center',
          marginTop: 10,
          lineHeight: 20,
          paddingHorizontal: 20,
        },
        actions: { flexDirection: 'row', gap: 12, marginTop: 22 },
        captureCard: { alignSelf: 'stretch' },
      }),
    [C],
  );

  const capture = async () => {
    const uri = await shotRef.current?.capture?.();
    if (!uri) throw new Error('Ticket capture failed.');
    return uri;
  };

  const fileName = `xinc-astro-ticket-${ticket?.id ?? 'boarding-pass'}.png`;

  const downloadWeb = (uri: string) => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return false;
    const link = document.createElement('a');
    link.href = uri;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  };

  const nativeShareUri = (uri: string) =>
    uri.startsWith('file://') || uri.startsWith('content://') ? uri : `file://${uri}`;

  const shareUri = async (uri: string) => {
    if (Platform.OS === 'web') {
      if (!downloadWeb(uri)) {
        Alert.alert('Download unavailable', 'Your browser blocked the ticket download.');
      }
      return;
    }

    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(nativeShareUri(uri), {
        mimeType: 'image/png',
        dialogTitle: 'XINC ASTRO ticket',
      });
      return;
    }

    Alert.alert('Sharing unavailable', 'This device cannot open a share sheet for the ticket image.');
  };

  const save = async () => {
    try {
      setWorking('save');
      if (Platform.OS === 'web') {
        const uri = await capture();
        if (downloadWeb(uri)) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          await shareUri(uri);
        }
        return;
      }

      const perm = await MediaLibrary.requestPermissionsAsync();
      if (!perm.granted) {
        await shareUri(await capture());
        return;
      }
      const uri = await capture();
      await MediaLibrary.saveToLibraryAsync(uri);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Saved', 'Your ticket image is in your photo gallery.');
    } catch {
      try {
        await shareUri(await capture());
      } catch {
        Alert.alert('Could not save', 'Please try again.');
      }
    } finally {
      setWorking(null);
    }
  };

  const share = async () => {
    try {
      setWorking('share');
      const uri = await capture();
      await shareUri(uri);
    } catch {
      Alert.alert('Could not share', 'Please try again.');
    } finally {
      setWorking(null);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.bg0 }}>
      <Starfield count={80} tone={theme === 'dark' ? 'dark' : 'light'} />
      <BottomSafeAreaFill color={C.bg0} />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={s.bar}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <Text style={s.back}>‹ Back</Text>
          </Pressable>
        </View>

        {!ticket ? (
          <View style={s.empty}>
            <Text style={s.emptyText}>Ticket not found.</Text>
            <Btn label="Go home" style={{ marginTop: 16 }} onPress={() => router.replace('/')} />
          </View>
        ) : (
          <ScrollView contentContainerStyle={{ padding: SPACE.lg, paddingBottom: 50 + insets.bottom }}>
            <View style={s.confirm}>
              <View style={s.checkCircle}>
                <Icon.check size={26} color={C.live} />
              </View>
              <Text style={s.confirmTitle}>You&apos;re booked!</Text>
              <Text style={s.confirmSub}>
                Present this QR at the dome gate. Save or share your boarding pass below.
              </Text>
            </View>

            {/* Captured region */}
            <ViewShot ref={shotRef} options={captureOptions} style={s.captureCard}>
              <Ticket ticket={ticket} />
            </ViewShot>

            <View style={s.actions}>
              <Btn
                label={working === 'save' ? 'Saving…' : 'Save image'}
                size="lg"
                style={{ flex: 1 }}
                onPress={save}
                right={<Icon.qr size={15} color="#0a0a0a" />}
              />
              <Btn
                label={working === 'share' ? 'Sharing…' : 'Share'}
                variant="outline"
                size="lg"
                style={{ flex: 1 }}
                onPress={share}
              />
            </View>

            <Btn
              label="Done"
              variant="ghost"
              style={{ marginTop: 12 }}
              onPress={() => router.replace('/account')}
            />
            <View style={{ alignItems: 'center', marginTop: 30 }}>
              <PoweredByLabs width={130} />
            </View>
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
}
