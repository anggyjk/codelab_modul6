import * as Clipboard from 'expo-clipboard';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { registerForPushNotificationsAsync } from '@/lib/notificationService';

export default function PushNotificationScreen() {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('Token belum diambil.');
  const [loading, setLoading] = useState(false);

  const requestToken = async () => {
    if (Platform.OS === 'web') {
      Alert.alert('Web Mode', 'Push notifications require a physical mobile device.');
      return;
    }

    setLoading(true);
    setStatusMessage('Meminta izin dan mengambil token...');
    try {
      const token = await registerForPushNotificationsAsync();
      if (!token) {
        setStatusMessage('Token push tidak tersedia.');
        return;
      }
      setExpoPushToken(token);
      setStatusMessage('Perangkat terdaftar. Token siap disalin.');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Gagal mengambil token push.';
      setStatusMessage(message);
      Alert.alert('Push Notification Error', message);
    } finally {
      setLoading(false);
    }
  };

  const copyToken = async () => {
    if (!expoPushToken) {
      Alert.alert('Notice', 'Belum ada token untuk disalin.');
      return;
    }
    await Clipboard.setStringAsync(expoPushToken);
    Alert.alert('Copied', 'Expo push token disalin ke clipboard.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <Text style={styles.headerTitle}>Push Notifications</Text>
        <Text style={styles.subtitle}>
          Daftarkan perangkat dan salin Expo push token untuk uji kirim dari cloud.
        </Text>

        <View style={styles.card}>
          <Text style={styles.infoLabel}>EXPO PUSH TOKEN</Text>
          <Text style={styles.infoValue} selectable>
            {expoPushToken ?? 'Belum ada token'}
          </Text>
          <Text style={styles.statusText}>{statusMessage}</Text>

          <TouchableOpacity
            style={[styles.primaryBtn, loading && styles.disabledBtn]}
            onPress={requestToken}
            activeOpacity={0.85}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#09090b" />
            ) : (
              <Text style={styles.primaryBtnText}>
                {expoPushToken ? 'Refresh Push Token' : 'Register & Get Token'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryBtn, !expoPushToken && styles.disabledBtn]}
            onPress={copyToken}
            activeOpacity={0.85}
            disabled={!expoPushToken}>
            <Text style={styles.secondaryBtnText}>Copy Token</Text>
          </TouchableOpacity>

          <Text style={styles.hintText}>
            Uji dari expo.dev/notifications dengan data {'{"screen":"/push"}'} untuk membuka
            layar ini saat notifikasi diketuk.
          </Text>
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
    marginBottom: 8,
  },
  statusText: {
    color: '#a1a1aa',
    fontSize: 11,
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
  disabledBtn: {
    opacity: 0.45,
  },
  hintText: {
    color: '#71717a',
    fontSize: 10,
    lineHeight: 14,
    marginTop: 2,
  },
});
