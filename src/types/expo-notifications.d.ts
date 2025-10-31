declare module 'expo-notifications' {
  export type NotificationRequestInput = {
    content: { title?: string; body?: string; data?: any };
    trigger: Date | number | { seconds?: number } | null;
  };

  export enum AndroidImportance {
    DEFAULT = 3,
  }

  export function getPermissionsAsync(): Promise<{ status: 'granted' | 'denied' | 'undetermined' }>;
  export function requestPermissionsAsync(): Promise<{ status: 'granted' | 'denied' | 'undetermined' }>;
  export function scheduleNotificationAsync(input: NotificationRequestInput): Promise<string>;
  export function cancelAllScheduledNotificationsAsync(): Promise<void>;
  export function setNotificationChannelAsync(name: string, channel: { name: string; importance: number }): Promise<void>;
}


