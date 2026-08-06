// Thin wrapper over the Notification API to schedule study reminders.
// Kept framework-agnostic so it can run inside a React island or a worker.

export type ReminderPermission = 'default' | 'granted' | 'denied' | 'unsupported';

export function permission(): ReminderPermission {
  if (typeof Notification === 'undefined') return 'unsupported';
  return Notification.permission as ReminderPermission;
}

export async function requestPermission(): Promise<ReminderPermission> {
  if (typeof Notification === 'undefined') return 'unsupported';
  const result = await Notification.requestPermission();
  return result as ReminderPermission;
}

export function scheduleReminder(message: string, at: Date): number | null {
  if (permission() !== 'granted') return null;
  const delay = at.getTime() - Date.now();
  if (delay <= 0) return null;
  return window.setTimeout(() => {
    new Notification('Sawatdi', { body: message, icon: '/icon-192.png' });
  }, delay) as unknown as number;
}

export function cancelReminder(id: number): void {
  window.clearTimeout(id);
}
