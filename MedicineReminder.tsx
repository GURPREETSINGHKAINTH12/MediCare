import { useState } from 'react';
import { Medicine, MEDICINE_COLORS } from '../types';
import { generateId } from '../store';
import { Plus, Trash2, Pill, Clock, X } from 'lucide-react';
interface MedicineReminderProps {
  medicines: Medicine[];
  onAdd: (medicine: Medicine) => void;
  onDelete: (id: string) => void;
  onMarkTaken: (medId: string, timeKey: string) => void;
}
const FREQUENCY_OPTIONS = ['Once daily', 'Twice daily', 'Three times daily', 'Every 8 hours', 'As needed'];
export default function MedicineReminder({ medicines, onAdd, onDelete, onMarkTaken }: MedicineReminderProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState(FREQUENCY_OPTIONS[0]);
  const [times, setTimes] = useState<string[]>(['08:00']);
  const [notes, setNotes] = useState('');
  const [selectedColor, setSelectedColor] = useState(MEDICINE_COLORS[0]);
  const today = new Date().toISOString().split('T')[0];
  const resetForm = () => {
    setName('');
    setDosage('');
    setFrequency(FREQUENCY_OPTIONS[0]);
    setTimes(['08:00']);
    setNotes('');
    setSelectedColor(MEDICINE_COLORS[0]);
    setShowForm(false);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim()) return;
    const medicine: Medicine = {
      id: generateId(),
      name: name.trim(),
      dosage: dosage.trim(),
      frequency,
      times,
      startDate: today,
      notes: notes.trim() || undefined,
      color: selectedColor,
      taken: {},
    };
    onAdd(medicine);
    resetForm();
  };
  const addTimeSlot = () => {
    setTimes([...times, '12:00']);
  };
  const updateTime = (index: number, value: string) => {
    const updated = [...times];
    updated[index] = value;
    setTimes(updated);
  };
  const removeTime = (index: number) => {
    if (times.length > 1) {
      setTimes(times.filter((_, i) => i !== index));
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Medicines</h2>
          <p className="text-gray-500">Manage your medications</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-blue-700 active:scale-95 transition-all text-lg"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add'}
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Medicine Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Aspirin"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Dosage *</label>
            <input
              type="text"
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              placeholder="e.g., 100mg, 1 tablet"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Frequency</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              {FREQUENCY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Reminder Times</label>
            {times.map((time, index) => (
              <div key={index} className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-gray-400" />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => updateTime(index, e.target.value)}
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {times.length > 1 && (
                  <button type="button" onClick={() => removeTime(index)} className="p-2 text-red-400 hover:text-red-600">
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addTimeSlot}
              className="text-blue-600 font-medium text-sm flex items-center gap-1 mt-1"
            >
              <Plus className="w-4 h-4" /> Add another time
            </button>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Color Label</label>
            <div className="flex gap-2 flex-wrap">
              {MEDICINE_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full transition-all ${selectedColor === color ? 'ring-4 ring-offset-2 ring-blue-400 scale-110' : ''}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Take with food"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={2}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 active:scale-98 transition-all"
          >
            Add Medicine
          </button>
        </form>
      )}
      <div className="space-y-3">
        {medicines.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <Pill className="w-16 h-16 mx-auto mb-3 text-gray-300" />
            <p className="text-xl font-semibold text-gray-400">No medicines added</p>
            <p className="text-gray-400 mt-1">Tap "Add" to add your first medicine</p>
          </div>
        ) : (
          medicines.map((med) => {
            const todayDoses = med.times.map((time) => ({
              time,
              timeKey: `${today}_${time}`,
              taken: med.taken[`${today}_${time}`] || false,
            }));
            return (
              <div key={med.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="flex items-center gap-3 p-4">
                  <div className="w-4 h-12 rounded-full" style={{ backgroundColor: med.color }} />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800">{med.name}</h3>
                    <p className="text-gray-500">{med.dosage} · {med.frequency}</p>
                    {med.notes && <p className="text-sm text-gray-400 mt-1">📝 {med.notes}</p>}
                  </div>
                  <button
                    onClick={() => {
                      if (confirm(`Delete ${med.name}?`)) onDelete(med.id);
                    }}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <div className="border-t border-gray-50 px-4 py-3 bg-gray-50 flex flex-wrap gap-2">
                  {todayDoses.map((dose) => (
                    <button
                      key={dose.timeKey}
                      onClick={() => onMarkTaken(med.id, dose.timeKey)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        dose.taken
                          ? 'bg-green-100 text-green-700'
                          : 'bg-white border border-gray-200 text-gray-600 hover:bg-blue-50 hover:border-blue-300'
                      }`}
                    >
                      {dose.time} {dose.taken ? '✓' : ''}
                    </button>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}