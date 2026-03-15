import { useState } from 'react';
import { Caregiver } from '../types';
import { generateId } from '../store';
import { Trash2, Users, Phone, Mail, Bell, BellOff, X, Heart, Pill, UserPlus } from 'lucide-react';
interface CaregiverAlertsProps {
  caregivers: Caregiver[];
  onAdd: (caregiver: Caregiver) => void;
  onDelete: (id: string) => void;
  onToggleNotification: (id: string, field: 'notifyOnMissed' | 'notifyOnHealth') => void;
}
export default function CaregiverAlerts({ caregivers, onAdd, onDelete, onToggleNotification }: CaregiverAlertsProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notifyOnMissed, setNotifyOnMissed] = useState(true);
  const [notifyOnHealth, setNotifyOnHealth] = useState(true);
  const RELATIONSHIPS = ['Spouse', 'Son', 'Daughter', 'Sibling', 'Doctor', 'Nurse', 'Friend', 'Other'];
  const resetForm = () => {
    setName('');
    setRelationship('');
    setPhone('');
    setEmail('');
    setNotifyOnMissed(true);
    setNotifyOnHealth(true);
    setShowForm(false);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const caregiver: Caregiver = {
      id: generateId(),
      name: name.trim(),
      relationship: relationship || 'Other',
      phone: phone.trim(),
      email: email.trim(),
      notifyOnMissed,
      notifyOnHealth,
    };
    onAdd(caregiver);
    resetForm();
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Caregivers</h2>
          <p className="text-gray-500">Manage your care team</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 text-white px-5 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-purple-700 active:scale-95 transition-all text-lg"
        >
          {showForm ? <X className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
          {showForm ? 'Cancel' : 'Add'}
        </button>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-800">How Caregiver Alerts Work</p>
            <p className="text-sm text-blue-600 mt-1">
              When enabled, caregivers will receive notifications via their preferred contact method when you miss a medicine dose or when health readings are outside normal range.
            </p>
          </div>
        </div>
      </div>
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Caregiver's name"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Relationship</label>
            <div className="grid grid-cols-4 gap-2">
              {RELATIONSHIPS.map((rel) => (
                <button
                  key={rel}
                  type="button"
                  onClick={() => setRelationship(rel)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    relationship === rel
                      ? 'bg-purple-100 border-2 border-purple-500 text-purple-700'
                      : 'bg-gray-50 border-2 border-transparent text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {rel}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="caregiver@email.com"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="space-y-3">
            <label className="block text-sm font-semibold text-gray-700">Notification Preferences</label>
            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
              <div className="flex items-center gap-3">
                <Pill className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-800">Missed Medicine Alerts</p>
                  <p className="text-sm text-gray-500">Notify when a dose is missed</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifyOnMissed}
                onChange={(e) => setNotifyOnMissed(e.target.checked)}
                className="w-5 h-5 text-purple-600 rounded"
              />
            </label>
            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-red-500" />
                <div>
                  <p className="font-medium text-gray-800">Health Alert</p>
                  <p className="text-sm text-gray-500">Notify on abnormal readings</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifyOnHealth}
                onChange={(e) => setNotifyOnHealth(e.target.checked)}
                className="w-5 h-5 text-purple-600 rounded"
              />
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-700 active:scale-98 transition-all"
          >
            Add Caregiver
          </button>
        </form>
      )}
      <div className="space-y-3">
        {caregivers.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <Users className="w-16 h-16 mx-auto mb-3 text-gray-300" />
            <p className="text-xl font-semibold text-gray-400">No caregivers added</p>
            <p className="text-gray-400 mt-1">Add caregivers to receive alerts about your health</p>
          </div>
        ) : (
          caregivers.map((cg) => (
            <div key={cg.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{cg.name}</h3>
                    <p className="text-sm text-gray-500">{cg.relationship}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (confirm(`Remove ${cg.name}?`)) onDelete(cg.id);
                  }}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>{cg.phone}</span>
                </div>
                {cg.email && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    <span>{cg.email}</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onToggleNotification(cg.id, 'notifyOnMissed')}
                  className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    cg.notifyOnMissed
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-gray-100 text-gray-400 border border-gray-200'
                  }`}
                >
                  {cg.notifyOnMissed ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                  Missed Meds
                </button>
                <button
                  onClick={() => onToggleNotification(cg.id, 'notifyOnHealth')}
                  className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    cg.notifyOnHealth
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : 'bg-gray-100 text-gray-400 border border-gray-200'
                  }`}
                >
                  {cg.notifyOnHealth ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                  Health Alerts
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}