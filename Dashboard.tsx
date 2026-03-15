import { Medicine, HealthRecord, Caregiver, HEALTH_TYPES } from '../types';
import { Activity, Pill, Heart, Users, CheckCircle, XCircle, Clock } from 'lucide-react';
interface DashboardProps {
  medicines: Medicine[];
  healthRecords: HealthRecord[];
  caregivers: Caregiver[];
  onMarkTaken: (medId: string, timeKey: string) => void;
}
export default function Dashboard({ medicines, healthRecords, caregivers, onMarkTaken }: DashboardProps) {
  const today = new Date().toISOString().split('T')[0];
  const now = new Date();
  const currentHour = now.getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 17 ? 'Good Afternoon' : 'Good Evening';
  const todaySchedule = medicines.flatMap((med) =>
    med.times.map((time) => ({
      medicine: med,
      time,
      timeKey: `${today}_${time}`,
      taken: med.taken[`${today}_${time}`] || false,
    }))
  ).sort((a, b) => a.time.localeCompare(b.time));
  const takenCount = todaySchedule.filter((s) => s.taken).length;
  const totalCount = todaySchedule.length;
  const adherenceRate = totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 100;
  const latestHealthByType = HEALTH_TYPES.map((ht) => {
    const records = healthRecords
      .filter((r) => r.type === ht.value)
      .sort((a, b) => b.date.localeCompare(a.date));
    return { ...ht, latest: records[0] || null };
  });
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
        <h2 className="text-2xl font-bold">{greeting}! 👋</h2>
        <p className="text-blue-100 mt-1 text-lg">Here's your health summary for today</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Pill className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Medicines</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{medicines.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-green-100 p-2 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Adherence</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{adherenceRate}%</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-red-100 p-2 rounded-lg">
              <Heart className="w-5 h-5 text-red-600" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Health Logs</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{healthRecords.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-sm text-gray-500 font-medium">Caregivers</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{caregivers.length}</p>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-gray-800">Today's Schedule</h3>
          </div>
          <p className="text-sm text-gray-500 mt-1">{takenCount} of {totalCount} doses taken</p>
        </div>
        <div className="divide-y divide-gray-50">
          {todaySchedule.length === 0 ? (
            <div className="p-6 text-center text-gray-400">
              <Pill className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p className="text-lg">No medicines scheduled</p>
              <p className="text-sm">Add medicines to see your schedule</p>
            </div>
          ) : (
            todaySchedule.map((item) => (
              <div key={item.timeKey} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.medicine.color }}
                  />
                  <div>
                    <p className="font-semibold text-gray-800 text-lg">{item.medicine.name}</p>
                    <p className="text-sm text-gray-500">{item.medicine.dosage} — {item.time}</p>
                  </div>
                </div>
                <button
                  onClick={() => onMarkTaken(item.medicine.id, item.timeKey)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    item.taken
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
                  }`}
                >
                  {item.taken ? (
                    <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Taken</span>
                  ) : (
                    'Take Now'
                  )}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-red-500" />
            <h3 className="text-lg font-bold text-gray-800">Latest Vitals</h3>
          </div>
        </div>
        <div className="divide-y divide-gray-50">
          {latestHealthByType.map((item) => (
            <div key={item.value} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="font-medium text-gray-800">{item.label}</p>
                  {item.latest ? (
                    <p className="text-sm text-gray-500">{item.latest.date}</p>
                  ) : (
                    <p className="text-sm text-gray-400">No data yet</p>
                  )}
                </div>
              </div>
              {item.latest ? (
                <p className="text-lg font-bold text-gray-800">
                  {item.latest.value} <span className="text-sm font-normal text-gray-500">{item.latest.unit}</span>
                </p>
              ) : (
                <XCircle className="w-5 h-5 text-gray-300" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}