import { useState } from 'react';
import { HealthRecord, HEALTH_TYPES } from '../types';
import { generateId } from '../store';
import { Plus, Trash2, Activity, X, TrendingUp } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
interface HealthTrackerProps {
  records: HealthRecord[];
  onAdd: (record: HealthRecord) => void;
  onDelete: (id: string) => void;
}
const TYPE_COLORS: Record<string, string> = {
  blood_pressure: '#EF4444',
  heart_rate: '#EC4899',
  weight: '#3B82F6',
  blood_sugar: '#F59E0B',
  temperature: '#10B981',
};
export default function HealthTracker({ records, onAdd, onDelete }: HealthTrackerProps) {
  const [showForm, setShowForm] = useState(false);
  const [selectedType, setSelectedType] = useState<HealthRecord['type']>('blood_pressure');
  const [value, setValue] = useState('');
  const [notes, setNotes] = useState('');
  const [chartType, setChartType] = useState<HealthRecord['type']>('blood_pressure');
  const selectedHealthType = HEALTH_TYPES.find((t) => t.value === selectedType)!;
  const chartHealthType = HEALTH_TYPES.find((t) => t.value === chartType)!;
  const resetForm = () => {
    setValue('');
    setNotes('');
    setShowForm(false);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    const record: HealthRecord = {
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      type: selectedType,
      value: value.trim(),
      unit: selectedHealthType.unit,
      notes: notes.trim() || undefined,
    };
    onAdd(record);
    resetForm();
  };
  const chartData = records
    .filter((r) => r.type === chartType)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-14)
    .map((r) => ({
      date: r.date.slice(5),
      value: parseFloat(r.value.split('/')[0]) || 0,
    }));
  const recentRecords = [...records].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 20);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Health Tracker</h2>
          <p className="text-gray-500">Monitor your vitals</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-red-500 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-red-600 active:scale-95 transition-all text-lg"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Log'}
        </button>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Vital Type</label>
            <div className="grid grid-cols-2 gap-2">
              {HEALTH_TYPES.map((ht) => (
                <button
                  key={ht.value}
                  type="button"
                  onClick={() => setSelectedType(ht.value)}
                  className={`p-3 rounded-xl text-left transition-all flex items-center gap-2 ${
                    selectedType === ht.value
                      ? 'bg-blue-50 border-2 border-blue-500 text-blue-700'
                      : 'bg-gray-50 border-2 border-transparent text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-xl">{ht.icon}</span>
                  <span className="font-medium text-sm">{ht.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Value ({selectedHealthType.unit}) *
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={selectedType === 'blood_pressure' ? '120/80' : 'Enter value'}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., After exercise"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={2}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-red-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-red-600 active:scale-98 transition-all"
          >
            Save Record
          </button>
        </form>
      )}
      {records.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-gray-800">Trends</h3>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
            {HEALTH_TYPES.map((ht) => (
              <button
                key={ht.value}
                onClick={() => setChartType(ht.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  chartType === ht.value
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {ht.icon} {ht.label}
              </button>
            ))}
          </div>
          {chartData.length > 1 ? (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={TYPE_COLORS[chartType]}
                  strokeWidth={3}
                  dot={{ r: 5, fill: TYPE_COLORS[chartType] }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <Activity className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p>Need at least 2 records of {chartHealthType.label} to show chart</p>
              </div>
            </div>
          )}
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-800">Recent Records</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {recentRecords.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              <Activity className="w-16 h-16 mx-auto mb-3 opacity-30" />
              <p className="text-xl font-semibold">No health records</p>
              <p className="mt-1">Tap "Log" to record your first vital</p>
            </div>
          ) : (
            recentRecords.map((record) => {
              const ht = HEALTH_TYPES.find((t) => t.value === record.type);
              return (
                <div key={record.id} className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{ht?.icon}</span>
                    <div>
                      <p className="font-semibold text-gray-800">{ht?.label}</p>
                      <p className="text-sm text-gray-500">{record.date}{record.notes ? ` · ${record.notes}` : ''}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-800">
                      {record.value} <span className="text-sm font-normal text-gray-500">{record.unit}</span>
                    </span>
                    <button
                      onClick={() => onDelete(record.id)}
                      className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

