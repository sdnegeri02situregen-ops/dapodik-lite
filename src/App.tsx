import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SiswaList } from './components/SiswaList';
import { PindahRombel } from './components/PindahRombel';
import { InputSiswa } from './components/InputSiswa';
import { mockStudents, mockRombels, mockLogs } from './mockData';
import { Student, Rombel, AuditLog } from './types';
import { Lock, Settings, Info } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [rombels] = useState<Rombel[]>(mockRombels);
  const [logs, setLogs] = useState<AuditLog[]>(mockLogs);

  // Apply dark mode by default for that modern "Fluent" feel, but allow user OS preference
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
  };

  const handleAddStudent = async (newStudentData: Omit<Student, 'id' | 'status'>) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newStudent: Student = {
      ...newStudentData,
      id: `s-new-${Date.now()}`,
      status: 'Aktif',
      name: newStudentData.name.toUpperCase(),
      placeOfBirth: newStudentData.placeOfBirth.toUpperCase()
    };

    setStudents(prev => [newStudent, ...prev]);

    const targetRombelName = newStudentData.rombelId ? rombels.find(r => r.id === newStudentData.rombelId)?.name || 'Belum Rombel' : 'Belum Rombel';

    const log: AuditLog = {
      id: `log-${Date.now()}-${newStudent.id}`,
      timestamp: new Date().toISOString(),
      operator: 'admin@sekolah.sch.id',
      studentName: newStudent.name,
      oldRombel: null,
      newRombel: targetRombelName,
      status: 'Success'
    };
    setLogs(prevLogs => [log, ...prevLogs]);
  };

  const handleMoveStudents = async (studentIds: string[], targetRombelId: string | null) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setStudents(prev => prev.map(s => {
      if (studentIds.includes(s.id)) {
        // Create audit log
        const log: AuditLog = {
          id: `log-${Date.now()}-${s.id}`,
          timestamp: new Date().toISOString(),
          operator: 'admin@sekolah.sch.id',
          studentName: s.name,
          oldRombel: s.rombelId ? rombels.find(r => r.id === s.rombelId)?.name || null : null,
          newRombel: targetRombelId ? rombels.find(r => r.id === targetRombelId)?.name || null : null,
          status: 'Success'
        };
        setLogs(prevLogs => [log, ...prevLogs]);
        
        return { ...s, rombelId: targetRombelId };
      }
      return s;
    }));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-blue-500/5 dark:bg-blue-500/10 pointer-events-none" />
        
        <div className="w-full max-w-md bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-800/50 relative z-10">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 mb-4">
              <Lock className="text-white w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">DAPODIK LITE</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">SD Negeri 02 Situregen</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Registrasi Operator</label>
              <input 
                type="email" 
                required
                defaultValue="sdnegeri02situregen@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <input type="checkbox" defaultChecked className="rounded text-blue-500" />
                Remember Login
              </label>
              <button type="button" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                <Settings className="w-4 h-4" /> Config DB
              </button>
            </div>

            <button 
              type="submit"
              className="w-full py-3 mt-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors shadow-lg shadow-blue-600/20 active:scale-[0.98]"
            >
              Login securely
            </button>
            
            <div className="pt-4 flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <p>Ini adalah prototype web Dapodik Lite. Modifikasi data dilakukan di local state browser (SQLite simulasi) dan tidak mengubah PostgreSQL asli.</p>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-[#F3F4F6] font-sans text-slate-800 flex overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        onLogout={() => setIsAuthenticated(false)} 
      />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div>
            <h2 className="text-xl font-bold text-slate-800">SD NEGERI 02 SITUREGEN</h2>
            <p className="text-sm text-slate-500">NPSN: 20100001 • Semester 2023/2024 Ganjil</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-md border border-slate-300 text-sm font-medium transition-colors text-slate-700">
              Sinkronisasi
            </button>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium shadow-md transition-colors flex items-center gap-2">
              Backup Database
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto flex flex-col relative z-10">
        {currentView === 'dashboard' && <Dashboard students={students} rombels={rombels} />}
        {currentView === 'tambah-siswa' && <InputSiswa onAddStudent={handleAddStudent} rombels={rombels} />}
        {currentView === 'siswa' && <SiswaList students={students} rombels={rombels} />}
        {currentView === 'belum-rombel' && <SiswaList students={students} rombels={rombels} onlyNoRombel={true} />}
        {currentView === 'pindah-rombel' && <PindahRombel students={students} rombels={rombels} onMoveStudents={handleMoveStudents} />}
        {currentView === 'audit-log' && (
          <div className="p-8 h-full flex flex-col">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Audit Log</h2>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex-1 overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50">
                <h3 className="font-bold text-slate-700 text-sm">Riwayat Pemindahan Data</h3>
              </div>
              <div className="overflow-auto h-[calc(100%-53px)]">
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-white shadow-sm z-10">
                    <tr className="text-[10px] uppercase tracking-widest text-slate-400 border-b border-slate-100">
                      <th className="px-6 py-3 font-semibold">Waktu</th>
                      <th className="px-6 py-3 font-semibold">Siswa</th>
                      <th className="px-6 py-3 font-semibold">Perubahan</th>
                      <th className="px-6 py-3 font-semibold">Operator</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {logs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 text-sm text-slate-500 font-mono">
                          {new Date(log.timestamp).toLocaleString('id-ID')}
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-800 uppercase">{log.studentName}</td>
                        <td className="px-6 py-4 text-sm text-slate-700">
                          {log.oldRombel || 'Belum Rombel'} &rarr; {log.newRombel || 'Dikeluarkan'}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-500">{log.operator}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
        {currentView === 'settings' && (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Pengaturan Simulasi</h2>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-w-2xl">
              <p className="text-slate-600 text-sm mb-6">Pengaturan ini mensimulasikan SQLite local settings pada aplikasi native.</p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-slate-900 mb-3">Tampilan</h3>
                  <button 
                    onClick={() => document.documentElement.classList.toggle('dark')}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md border border-slate-300 text-sm font-medium transition-colors"
                  >
                    Toggle Dark Mode
                  </button>
                </div>
                
                <hr className="border-slate-200" />
                
                <div>
                  <h3 className="text-sm font-medium text-slate-900 mb-3">Koneksi Database Dapodik (Simulasi)</h3>
                  <div className="bg-emerald-50 text-emerald-800 px-4 py-3 rounded-lg text-sm border border-emerald-200 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Terhubung (Mock Data Mode)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>

        <footer className="h-8 bg-slate-100 border-t border-slate-200 px-4 flex items-center justify-between text-[10px] font-medium text-slate-500 shrink-0">
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500"></div> Postgres: Online</span>
            <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500"></div> SQLite Cache: Active</span>
          </div>
          <div>
            IP: 192.168.1.104 • Win 11 Pro • DAPODIK v2024.a
          </div>
        </footer>
      </main>
    </div>
  );
}
