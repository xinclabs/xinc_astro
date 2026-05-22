import { Tabs, usePathname } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, IconName } from '@/src/components/Icons';
import { BottomSafeAreaFill } from '@/src/components/UI';
import { DARK, F, useTheme } from '@/src/theme';

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Home', icon: 'home' },
  { name: 'experiences', title: 'Explore', icon: 'planet' },
  { name: 'observatories', title: 'Sites', icon: 'dome' },
  { name: 'pricing', title: 'Pricing', icon: 'tag' },
  { name: 'shop', title: 'Shop', icon: 'bag' },
  { name: 'account', title: 'Account', icon: 'user' },
];

export default function TabsLayout() {
  const { colors: C } = useTheme();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const navC = pathname === '/account' || pathname.endsWith('/account') ? DARK : C;
  const bottomPad = Math.max(insets.bottom + 8, 18);
  const s = StyleSheet.create({
    tabBar: {
      backgroundColor: navC.navSolid,
      borderTopWidth: 1,
      borderTopColor: navC.line1,
      height: 64 + bottomPad,
      paddingTop: 10,
      paddingBottom: bottomPad,
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
    },
    label: { fontFamily: F.mono, fontSize: 9, letterSpacing: 1.3 },
    iconStack: { width: 44, alignItems: 'center', justifyContent: 'center', gap: 6 },
    dot: { width: 14, height: 2, borderRadius: 2, backgroundColor: C.accent },
    dotOff: { width: 14, height: 2, borderRadius: 2, backgroundColor: 'transparent' },
  });

  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
        tabBarActiveTintColor: navC.accent,
        tabBarInactiveTintColor: navC.ink3,
        tabBarStyle: s.tabBar,
        tabBarLabelStyle: s.label,
        }}
        screenListeners={{
          tabPress: () => Haptics.selectionAsync(),
        }}
      >
        {TABS.map((t) => {
          const I = Icon[t.icon];
          return (
            <Tabs.Screen
              key={t.name}
              name={t.name}
              options={{
                title: t.title,
                tabBarIcon: ({ color, focused }) => (
                  <View style={s.iconStack}>
                    <I size={20} color={focused ? navC.accent : color} />
                    <View style={focused ? s.dot : s.dotOff} />
                  </View>
                ),
              }}
            />
          );
        })}
      </Tabs>
      <BottomSafeAreaFill color={navC.navSolid} />
    </>
  );
}
