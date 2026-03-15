export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  times: string[];
  startDate: string;
  endDate?: string;
  notes?: string;
  color: string;
  taken: Record<string, boolean>;
}
export interface HealthRecord {
  id: string;
  date: string;
  type: 'blood_pressure' | 'heart_rate' | 'weight' | 'blood_sugar' | 'temperature';
  value: string;
  unit: string;
  notes?: string;
}
export interface Caregiver {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email: string;
  notifyOnMissed: boolean;
  notifyOnHealth: boolean;
}
export type TabType = 'dashboard' | 'medicines' | 'health' | 'caregivers';
export const MEDICINE_COLORS = [
  '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
  '#EC4899', '#06B6D4', '#F97316',
];
export const HEALTH_TYPES: { value: HealthRecord['type']; label: string; unit: string; icon: string }[] = [
  { value: 'blood_pressure', label: 'Blood Pressure', unit: 'mmHg', icon: '❤️' },
  { value: 'heart_rate', label: 'Heart Rate', unit: 'bpm', icon: '💓' },
  { value: 'weight', label: 'Weight', unit: 'kg', icon: '⚖️' },
  { value: 'blood_sugar', label: 'Blood Sugar', unit: 'mg/dL', icon: '🩸' },
  { value: 'temperature', label: 'Temperature', unit: '°F', icon: '🌡️' },
];