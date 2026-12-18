import * as Notifications from 'expo-notifications';
import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ensureNotificationPermission } from '@/lib/notifications';

// CODELAB 2: CANCEL SPECIFIC SCHEDULED NOTIFICATION
let activeReminderId: string | null = null;

// 1.2 FUNCTION: START MISSION & SCHEDULE TIMER
export async function startMissionWithReminder() {
  if (!(await ensureNotificationPermission())) {
    Alert.alert('Notifications Off', 'Izinkan notifikasi di pengaturan untuk melanjutkan.');
    return;
  }

  activeReminderId = await Notifications.scheduleNotificationAsync({
    content: {
      title: '[Mission] 1-Minute Reminder',
      body: 'Dari tombol Start Mission. Operative! Only 1 minute remaining to secure your sector!',
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 60, // 1 Minute
      repeats: false,
    },
  });

  console.log('Reminder scheduled with ID:', activeReminderId);
  Alert.alert('Mission Started', `Reminder dijadwalkan 1 menit.\nID: ${activeReminderId}`);
}

// 1.3 FUNCTION: COMPLETE MISSION & CANCEL ALARM EARLY
export async function completeMissionAndCancelAlert(notificationId: string) {
  await Notifications.cancelScheduledNotificationAsync(notificationId);

  activeReminderId = null;
  console.log('Mission accomplished! Scheduled alarm successfully canceled.');
  Alert.alert('Mission Accomplished', 'Reminder berhasil dibatalkan.');
}

export default function HomeScreen() {
  const cancelMission = () => {
    if (!activeReminderId) {
      Alert.alert('No Active Mission', 'Belum ada reminder yang terjadwal.');
      return;
    }
    completeMissionAndCancelAlert(activeReminderId);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Text style={styles.headerTitle}>Mission Control</Text>
        <Text style={styles.subtitle}>Schedule a 1-minute alert and abort it early.</Text>

        <View style={styles.card}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={startMissionWithReminder}
            activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>Start Mission (1 Minute)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dangerBtn}
            onPress={cancelMission}
            activeOpacity={0.85}>
            <Text style={styles.dangerBtnText}>Complete Mission & Cancel</Text>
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
