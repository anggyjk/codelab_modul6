// 1.1 IMPORT SECTION
import * as Notifications from 'expo-notifications';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
    Alert,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ensureNotificationPermission } from '@/lib/notifications';

// Satu sumber jam alarm, dipakai trigger, alert, dan label tombol
const DAILY_HOUR = 10;
const DAILY_MINUTE = 20;
const DAILY_TIME_LABEL = `${DAILY_HOUR}:${String(DAILY_MINUTE).padStart(2, '0')}`;

// 1.2 FOREGROUND NOTIFICATION HANDLER (MANDATORY)
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export default function LocalNotificationScreen() {
  const [scheduledId, setScheduledId] = useState<string | null>(null);

  // 2.1 TRIGGER INSTANT LOCAL NOTIFICATION
  const triggerInstantNotification = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }
    if (!(await ensureNotificationPermission())) {
      Alert.alert('Notifications Off', 'Izinkan notifikasi di pengaturan untuk melanjutkan.');
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: '[Instant] Tactical HQ Alert',
        body: 'Dari tombol Trigger Instant Notification. Perimeter check completed. All sectors secure.',
        data: { sector: 'Sector-7', priority: 'High', screen: '/local' },
      },
      trigger: null, // null = fires immediately!
    });
  };

  // 2.2 TRIGGER DAILY ALARM (CODELAB 1)
  const scheduleFiveSecondNotification = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Local notifications require physical mobile device.');
      return;
    }
    if (!(await ensureNotificationPermission())) {
      Alert.alert('Notifications Off', 'Izinkan notifikasi di pengaturan untuk melanjutkan.');
      return;
    }

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: `[Daily ${DAILY_TIME_LABEL}] Delayed Extraction`,
        body: `Dari tombol Schedule Daily Alert. Helicopter arriving at Extraction Point Alpha every day at ${DAILY_TIME_LABEL}.`,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: DAILY_HOUR,
        minute: DAILY_MINUTE,
      },
    });
    setScheduledId(id);
    Alert.alert('Scheduled', `Daily extraction alert set for ${DAILY_TIME_LABEL} every day.`);
  };

  // 2.3 CANCEL SCHEDULED NOTIFICATION
  const cancelScheduledAlert = async () => {
    if (!scheduledId) {
      Alert.alert('Notice', 'No active scheduled notification to cancel.');
      return;
    }
    await Notifications.cancelScheduledNotificationAsync(scheduledId);
    setScheduledId(null);
    Alert.alert('Canceled', 'Scheduled extraction alert has been aborted.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Text style={styles.headerTitle}>Local Notifications</Text>
        <Text style={styles.subtitle}>
          Test instant offline alerts and delayed system tray timers.
        </Text>

        <View style={styles.card}>
          <Text style={styles.infoLabel}>SCHEDULED NOTIFICATION ID</Text>
          <Text style={styles.infoValue} selectable>
            {scheduledId ?? 'Belum ada notifikasi terjadwal'}
          </Text>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={triggerInstantNotification}
            activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>Trigger Instant Notification</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={scheduleFiveSecondNotification}
            activeOpacity={0.85}>
            <Text style={styles.secondaryBtnText}>
              Schedule Daily Alert ({DAILY_TIME_LABEL})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dangerBtn}
            onPress={cancelScheduledAlert}
            activeOpacity={0.85}>
            <Text style={styles.dangerBtnText}>Cancel Scheduled Alert</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#09090b',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    justifyContent: 'center',
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  headerTitle: {
    color: '#fafafa',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    color: '#71717a',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#121215',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#27272a',
  },
  infoLabel: {
    color: '#71717a',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  infoValue: {
    color: '#fafafa',
    fontSize: 11,
    fontFamily: 'monospace',
    marginBottom: 12,
  },
  primaryBtn: {
    backgroundColor: '#fafafa',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  primaryBtnText: {
    color: '#09090b',
    fontWeight: '700',
    fontSize: 13,
  },
  secondaryBtn: {
    backgroundColor: '#18181b',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#27272a',
    marginBottom: 8,
  },
  secondaryBtnText: {
    color: '#fafafa',
    fontWeight: '700',
    fontSize: 13,
  },
  dangerBtn: {
    backgroundColor: '#18181b',
    height: 42,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#44403c',
  },
  dangerBtnText: {
    color: '#d4d4d8',
    fontWeight: '700',
    fontSize: 13,
  },
});
