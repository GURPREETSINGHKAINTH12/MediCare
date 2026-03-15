import { Medicine, HealthRecord, Caregiver } from './types';
const MEDICINES_KEY = 'smr_medicines';
const HEALTH_KEY = 'smr_health_records';
const CAREGIVERS_KEY = 'smr_caregivers';
function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore parse errors
  }
  return defaultValue;
}
function saveToStorage<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}
export function loadMedicines(): Medicine[] {
  return loadFromStorage<Medicine[]>(MEDICINES_KEY, []);
}
export function saveMedicines(medicines: Medicine[]): void {
  saveToStorage(MEDICINES_KEY, medicines);
}
export function loadHealthRecords(): HealthRecord[] {
  return loadFromStorage<HealthRecord[]>(HEALTH_KEY, []);
}
export function saveHealthRecords(records: HealthRecord[]): void {
  saveToStorage(HEALTH_KEY, records);
}
export function loadCaregivers(): Caregiver[] {
  return loadFromStorage<Caregiver[]>(CAREGIVERS_KEY, []);
}
export function saveCaregivers(caregivers: Caregiver[]): void {
  saveToStorage(CAREGIVERS_KEY, caregivers);
}
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}