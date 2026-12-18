import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Izin wajib diminta sekali sebelum notifikasi bisa tampil (iOS tidak menampilkan apa pun tanpa ini)
export async function ensureNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}
