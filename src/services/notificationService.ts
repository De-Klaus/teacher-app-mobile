import { Platform } from 'react-native';

export interface SchedulableLesson {
  id: string;
  scheduledAt: string; // ISO
  topic?: string;
  studentName?: string;
}

async function ensurePermissions(): Promise<boolean> {
  try {
    const Notifications: any = await import('expo-notifications');
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync?.('default', {
        name: 'Default',
        importance: Notifications.AndroidImportance?.DEFAULT ?? 3,
      });
    }
    const { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') {
      const { status: newStatus } = await Notifications.requestPermissionsAsync();
      return newStatus === 'granted';
    }
    return true;
  } catch (e) {
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.warn('[Notifications] permissions error', e);
    }
    return false;
  }
}

export async function scheduleLessonReminders(lessons: SchedulableLesson[]) {
  try {
    const Notifications: any = await import('expo-notifications');
    const ok = await ensurePermissions();
    if (!ok) return;

    // Сначала очищаем ранее запланированные, чтобы не дублировать
    await Notifications.cancelAllScheduledNotificationsAsync?.();

    const now = Date.now();
    const THIRTY_MIN = 30 * 60 * 1000;

    for (const l of lessons) {
      if (!l?.scheduledAt) continue;
      const lessonTime = new Date(l.scheduledAt).getTime();
      if (Number.isNaN(lessonTime)) continue;

      const triggerTime = lessonTime - THIRTY_MIN;
      if (triggerTime <= now) continue; // уже поздно напоминать

      const triggerDate = new Date(triggerTime);
      const title = 'Напоминание об уроке через 30 минут';
      const student = l.studentName ? ` со студентом ${l.studentName}` : '';
      const body = `Урок${student} в ${new Date(lessonTime).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}${l.topic ? ` · ${l.topic}` : ''}`;

      await Notifications.scheduleNotificationAsync?.({
        content: {
          title,
          body,
          data: { lessonId: l.id },
        },
        trigger: triggerDate,
      });
    }
  } catch (e) {
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.warn('[Notifications] schedule error', e);
    }
  }
}


