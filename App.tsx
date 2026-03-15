import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState, useEffect, useCallback } from 'react';
import './App.css';
import { Medicine, HealthRecord, Caregiver, TabType } from './types';
import {
  loadMedicines,
  saveMedicines,
  loadHealthRecords,
  saveHealthRecords,
  loadCaregivers,
  saveCaregivers,
} from './store';
import { useNotifications } from './hooks/useNotifications';
import Dashboard from './components/Dashboard';
import MedicineReminder from './components/MedicineReminder';
import HealthTracker from './components/HealthTracker';
import CaregiverAlerts from './components/CaregiverAlerts';
import { LayoutDashboard, Pill, Activity, Users } from 'lucide-react';
function App() {
  const [count, setCount] = useState(0)
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [medicines, setMedicines] = useState<Medicine[]>(() => loadMedicines());
  const [healthRecords, setHealthRecords] = useState<HealthRecord[]>(() => loadHealthRecords());
  const [caregivers, setCaregivers] = useState<Caregiver[]>(() => loadCaregivers());
  useNotifications(medicines);
  useEffect(() => {
    saveMedicines(medicines);
  }, [medicines]);
  useEffect(() => {
    saveHealthRecords(healthRecords);
  }, [healthRecords]);
  useEffect(() => {
    saveCaregivers(caregivers);
  }, [caregivers]);
  const handleAddMedicine = useCallback((med: Medicine) => {
    setMedicines((prev) => [...prev, med]);
  }, []);
  const handleDeleteMedicine = useCallback((id: string) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
  }, []);
  const handleMarkTaken = useCallback((medId: string, timeKey: string) => {
    setMedicines((prev) =>
      prev.map((m) =>
        m.id === medId
          ? { ...m, taken: { ...m.taken, [timeKey]: !m.taken[timeKey] } }
          : m
      )
    );
  }, []);
  const handleAddHealthRecord = useCallback((record: HealthRecord) => {
    setHealthRecords((prev) => [...prev, record]);
  }, []);
  const handleDeleteHealthRecord = useCallback((id: string) => {
    setHealthRecords((prev) => prev.filter((r) => r.id !== id));
  }, []);
  const handleAddCaregiver = useCallback((cg: Caregiver) => {
    setCaregivers((prev) => [...prev, cg]);
  }, []);
  const handleDeleteCaregiver = useCallback((id: string) => {
    setCaregivers((prev) => prev.filter((c) => c.id !== id));
  }, []);
  const handleToggleCaregiverNotification = useCallback(
    (id: string, field: 'notifyOnMissed' | 'notifyOnHealth') => {
      setCaregivers((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, [field]: !c[field] } : c
        )
      );
    },
    []
  );
  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Home', icon: <LayoutDashboard className="w-6 h-6" /> },
    { id: 'medicines', label: 'Meds', icon: <Pill className="w-6 h-6" /> },
    { id: 'health', label: 'Health', icon: <Activity className="w-6 h-6" /> },
    { id: 'caregivers', label: 'Care', icon: <Users className="w-6 h-6" /> },
  ];
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-100 px-4 py-3 sticky top-0 z-50">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl">
            <Pill className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">MediCare</h1>
            <p className="text-xs text-gray-500">Smart Medicine & Health Tracker</p>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto pb-24">
        <div className="max-w-lg mx-auto px-4 py-4">
          {activeTab === 'dashboard' && (
            <Dashboard
              medicines={medicines}
              healthRecords={healthRecords}
              caregivers={caregivers}
              onMarkTaken={handleMarkTaken}
            />
          )}
          {activeTab === 'medicines' && (
            <MedicineReminder
              medicines={medicines}
              onAdd={handleAddMedicine}
              onDelete={handleDeleteMedicine}
              onMarkTaken={handleMarkTaken}
            />
          )}
          {activeTab === 'health' && (
            <HealthTracker
              records={healthRecords}
              onAdd={handleAddHealthRecord}
              onDelete={handleDeleteHealthRecord}
            />
          )}
          {activeTab === 'caregivers' && (
            <CaregiverAlerts
              caregivers={caregivers}
              onAdd={handleAddCaregiver}
              onDelete={handleDeleteCaregiver}
              onToggleNotification={handleToggleCaregiverNotification}
            />
          )}
        </div>
      </main>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="max-w-lg mx-auto flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 transition-all ${
                activeTab === tab.id
                  ? 'text-blue-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.icon}
              <span className="text-xs font-semibold">{tab.label}</span>
              {activeTab === tab.id && (
                <div className="w-1 h-1 bg-blue-600 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
export default App
export default App;