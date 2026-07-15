/**
 * Mobile push notifications — Phase 5
 *
 * Uses expo-notifications. Tokens registered with server for:
 *   - Quota refresh (T3 onboarding touchpoint)
 *   - Daily streak / quiz reminders (HPS)
 *   - Order updates (GoSellr)
 *   - DMO complaint resolution
 *   - Founder-tier alerts (for founder accounts)
 */
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import api from './api';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotifications(): Promise<string | null> {
  if (!Device.isDevice) {
    // Simulator — return demo token
    return null;
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  let finalStatus = existing;
  if (existing !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    return null;
  }

  let tokenData;
  try {
    tokenData = await Notifications.getExpoPushTokenAsync({
      projectId: 'ehb-mobile',
    });
  } catch (_e) {
    return null;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'EHB Default',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#F0B90B',
    });
    await Notifications.setNotificationChannelAsync('founder', {
      name: 'Founder Alerts',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 500, 250, 500],
      lightColor: '#A32D2D',
    });
  }

  const token = tokenData.data;
  // Register with server
  try {
    await api.notifications.register(token);
  } catch (_e) {
    // ignore — server registration optional
  }
  return token;
}

export function addNotificationReceivedListener(handler: (n: Notifications.Notification) => void) {
  return Notifications.addNotificationReceivedListener(handler);
}

export function addNotificationResponseListener(handler: (r: Notifications.NotificationResponse) => void) {
  return Notifications.addNotificationResponseReceivedListener(handler);
}

export async function scheduleLocalReminder(opts: {
  title: string;
  body: string;
  triggerInSeconds: number;
  data?: Record<string, unknown>;
}) {
  return Notifications.scheduleNotificationAsync({
    content: {
      title: opts.title,
      body: opts.body,
      data: opts.data || {},
      sound: 'default',
    },
    trigger: { seconds: opts.triggerInSeconds },
  });
}

export async function clearAllNotifications() {
  await Notifications.dismissAllNotificationsAsync();
  await Notifications.cancelAllScheduledNotificationsAsync();
}
