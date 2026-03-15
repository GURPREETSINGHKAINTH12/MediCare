import { useEffect, useRef, useCallback } from 'react';
import { Medicine } from '../types';
export function useNotifications(medicines: Medicine[]) {
  const intervalRef = useRef<number | null>(null);
  const notifiedRef = useRef<Set<string>>(new Set());
  const requestPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission();
    }
  }, []);
  const checkReminders = useCallback(() => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const today = now.toISOString().split('T')[0];
    medicines.forEach((med) => {
      med.times.forEach((time) => {
        const key = `${med.id}_${today}_${time}`;
        if (time === currentTime && !notifiedRef.current.has(key) && !med.taken[`${today}_${time}`]) {
          notifiedRef.current.add(key);
          new Notification(`💊 Time to take ${med.name}`, {
            body: `Dosage: ${med.dosage}\n${med.notes || ''}`,
            icon: '💊',
            tag: key,
          });
        }
      });
    });
  }, [medicines]);
  useEffect(() => {
    requestPermission();
    intervalRef.current = window.setInterval(checkReminders, 30000);
    checkReminders();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [checkReminders, requestPermission]);
  return { requestPermission };
}