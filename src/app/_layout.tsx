import { DarkTheme, DefaultTheme, router, ThemeProvider } from 'expo-router';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Platform, useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';

SplashScreen.preventAutoHideAsync();

// CODELAB 3: allowlist route yang benar-benar ada di src/app
const MISSION_ROUTES = ['/', '/local', '/push'] as const;
type MissionRoute = (typeof MISSION_ROUTES)[number];

function isMissionRoute(value: unknown): value is MissionRoute {
  return typeof value === 'string' && (MISSION_ROUTES as readonly string[]).includes(value);
}

// Dipanggil untuk ketukan notifikasi (background) maupun cold start
function routeToMissionScreen(data: unknown) {
  const screen = (data as { screen?: unknown } | null | undefined)?.screen;
  const target = isMissionRoute(screen) ? screen : '/';
  console.log('routeToMissionScreen:', { screen, target });
  router.navigate(target);
}

export default function TabLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    if (Platform.OS === 'web') return;

    // Cold start: app dimuat ulang karena pengguna mengetuk notifikasi
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) {
        routeToMissionScreen(response.notification.request.content.data);
        // tanpa ini, cold start berikutnya (bukan dari notifikasi) ikut ter-route
        Notifications.clearLastNotificationResponse();
      }
    });

    // Foreground: notifikasi tiba saat app terbuka (tidak berarti diketuk)
    const received = Notifications.addNotificationReceivedListener((notification) => {
      console.log('Notification received:', notification.request.content);
    });

    // Tap dari tray notifikasi
    const tapped = Notifications.addNotificationResponseReceivedListener((response) => {
      routeToMissionScreen(response.notification.request.content.data);
    });

    return () => {
      received.remove();
      tapped.remove();
    };
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
    </ThemeProvider>
  );
}
