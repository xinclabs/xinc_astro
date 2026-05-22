import { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Starfield } from '@/src/components/Starfield';
import { LogoAstro, PoweredByLabs } from '@/src/components/Brand';
import { BottomSafeAreaFill, Btn, ThemeToggle } from '@/src/components/UI';
import { Icon } from '@/src/components/Icons';
import { AudienceType, MEMBERSHIP_OPTIONS } from '@/src/data/content';
import { useStore } from '@/src/services/store';
import { F, SPACE, useTheme } from '@/src/theme';

export default function Auth() {
  const params = useLocalSearchParams<{ type?: string }>();
  const { signIn, signUp } = useStore();
  const { colors: C, theme } = useTheme();
  const insets = useSafeAreaInsets();
  const s = useMemo(
    () =>
      StyleSheet.create({
        topActions: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: SPACE.lg,
          paddingTop: SPACE.sm,
        },
        close: {
          width: 42,
          height: 42,
          borderRadius: 21,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: C.surface,
          borderWidth: 1,
          borderColor: C.line2,
        },
        closeText: { color: C.ink2, fontSize: 20, fontFamily: F.body },
        scroll: {
          paddingHorizontal: SPACE.xl,
          paddingBottom: 60 + insets.bottom,
          flexGrow: 1,
          justifyContent: 'center',
        },
        title: { fontFamily: F.displayBold, color: C.ink0, fontSize: 25, marginTop: 22 },
        sub: {
          fontFamily: F.body,
          color: C.ink2,
          fontSize: 13,
          textAlign: 'center',
          marginTop: 10,
          lineHeight: 20,
        },
        form: { marginTop: 34 },
        inLabel: {
          fontFamily: F.mono,
          color: C.ink2,
          fontSize: 9.5,
          letterSpacing: 2,
          marginBottom: 8,
        },
        input: {
          backgroundColor: C.surface,
          borderColor: C.line2,
          borderWidth: 1,
          borderRadius: 12,
          paddingHorizontal: 16,
          paddingVertical: 14,
          color: C.ink0,
          fontFamily: F.body,
          fontSize: 15,
        },
        pwWrap: {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: C.surface,
          borderColor: C.line2,
          borderWidth: 1,
          borderRadius: 12,
          paddingLeft: 16,
          paddingRight: 8,
        },
        pwBtn: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          minWidth: 82,
          height: 40,
          borderRadius: 999,
          backgroundColor: C.accentSoft,
          borderWidth: 1,
          borderColor: C.accent + '55',
        },
        showText: { fontFamily: F.mono, color: C.accent, fontSize: 11, letterSpacing: 1.5 },
        helper: { fontFamily: F.mono, color: C.ink3, fontSize: 10, marginTop: 8 },
        memberGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
        memberChip: {
          borderWidth: 1,
          borderColor: C.line2,
          borderRadius: 999,
          paddingHorizontal: 12,
          paddingVertical: 9,
          backgroundColor: C.surface,
        },
        memberChipOn: { borderColor: C.accent, backgroundColor: C.accentSoft },
        memberChipT: { fontFamily: F.mono, color: C.ink2, fontSize: 9, letterSpacing: 1 },
        switch: {
          fontFamily: F.mono,
          color: C.accent,
          fontSize: 12,
          textAlign: 'center',
          marginTop: 22,
          letterSpacing: 0.5,
        },
        footer: { alignItems: 'center', marginTop: 40 },
      }),
    [C, insets.bottom],
  );
  const [mode, setMode] = useState<'in' | 'up'>('up');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [audience, setAudience] = useState<AudienceType>(
    MEMBERSHIP_OPTIONS.some((m) => m.id === params.type) ? (params.type as AudienceType) : 'guest',
  );
  const [organization, setOrganization] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const needsOrg = mode === 'up' && ['school', 'company', 'club'].includes(audience);
  const valid =
    email.includes('@') &&
    password.length >= 4 &&
    (mode === 'in' || (name.length >= 2 && (!needsOrg || organization.trim().length >= 2)));

  const submit = async () => {
    if (!valid || busy) return;
    setBusy(true);
    if (mode === 'in') await signIn(email, password);
    else await signUp(name, email, password, audience, organization);
    setBusy(false);
    router.back();
  };

  function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
      <View style={{ marginBottom: 16 }}>
        <Text style={s.inLabel}>{label}</Text>
        {children}
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: C.bg0 }}>
      <Starfield count={110} tone={theme === 'dark' ? 'dark' : 'light'} />
      <BottomSafeAreaFill color={C.bg0} />
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={s.topActions}>
            <ThemeToggle />
            <Pressable style={s.close} onPress={() => router.back()} hitSlop={12}>
              <Text style={s.closeText}>✕</Text>
            </Pressable>
          </View>

          <ScrollView
            contentContainerStyle={s.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={{ alignItems: 'center' }}>
              <LogoAstro width={154} />
              <Text style={s.title}>{mode === 'in' ? 'Welcome back' : 'Join XINC ASTRO'}</Text>
              <Text style={s.sub}>
                {mode === 'in'
                  ? 'Sign in to access your tickets and sessions.'
                  : 'Create an account to book your first night under the stars.'}
              </Text>
            </View>

            <View style={s.form}>
              {mode === 'up' && (
                <Field label="FULL NAME">
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="Kwame Asante"
                    placeholderTextColor={C.ink3}
                    style={s.input}
                    returnKeyType="next"
                  />
                </Field>
              )}

              {mode === 'up' && (
                <Field label="JOINING AS">
                  <View style={s.memberGrid}>
                    {MEMBERSHIP_OPTIONS.map((m) => {
                      const on = audience === m.id;
                      return (
                        <Pressable
                          key={m.id}
                          onPress={() => setAudience(m.id)}
                          style={[s.memberChip, on && s.memberChipOn]}
                        >
                          <Text style={[s.memberChipT, on && { color: C.accent }]}>
                            {m.label.toUpperCase()}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </Field>
              )}

              {needsOrg && (
                <Field label="ORGANIZATION">
                  <TextInput
                    value={organization}
                    onChangeText={setOrganization}
                    placeholder={
                      audience === 'school'
                        ? 'School or university name'
                        : audience === 'company'
                          ? 'Company name'
                          : 'Club or community name'
                    }
                    placeholderTextColor={C.ink3}
                    style={s.input}
                    returnKeyType="next"
                  />
                </Field>
              )}

              <Field label="EMAIL">
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="you@email.com"
                  placeholderTextColor={C.ink3}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={s.input}
                  returnKeyType="next"
                />
              </Field>

              <Field label="PASSWORD">
                <View style={s.pwWrap}>
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="••••••••"
                    placeholderTextColor={C.ink3}
                    secureTextEntry={!show}
                    autoCapitalize="none"
                    style={[s.input, { flex: 1, borderWidth: 0, paddingHorizontal: 0 }]}
                    returnKeyType="done"
                    onSubmitEditing={submit}
                  />
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={show ? 'Hide password' : 'Show password'}
                    onPress={() => setShow((v) => !v)}
                    hitSlop={10}
                    style={s.pwBtn}
                  >
                    {show ? (
                      <Icon.eyeOff size={17} color={C.accent} />
                    ) : (
                      <Icon.eye size={17} color={C.accent} />
                    )}
                    <Text style={s.showText}>{show ? 'HIDE' : 'SHOW'}</Text>
                  </Pressable>
                </View>
                <Text style={s.helper}>
                  {password.length > 0 && password.length < 4
                    ? 'At least 4 characters'
                    : 'Tap SHOW to check what you typed'}
                </Text>
              </Field>

              <Btn
                label={busy ? 'Please wait…' : mode === 'in' ? 'Sign in' : 'Create account'}
                size="lg"
                style={{ marginTop: 10, opacity: valid || busy ? 1 : 0.55 }}
                onPress={submit}
                right={!busy ? <Icon.arrow size={16} color="#0a0a0a" /> : undefined}
              />

              <Pressable onPress={() => setMode(mode === 'in' ? 'up' : 'in')} hitSlop={8}>
                <Text style={s.switch}>
                  {mode === 'in'
                    ? "Don't have an account?  Sign up"
                    : 'Already a member?  Sign in'}
                </Text>
              </Pressable>
            </View>

            <View style={s.footer}>
              <PoweredByLabs width={120} />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
