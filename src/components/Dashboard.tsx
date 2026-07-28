import React from 'react';
import { Student, Rombel } from '../types';
import { Users, GraduationCap, School, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardProps {
  students: Student[];
  rombels: Rombel[];
}

export function Dashboard({ students, rombels }: DashboardProps) {
  const totalStudents = students.length;
  const noRombel = students.filter(s => !s.rombelId).length;
  const withRombel = totalStudents - noRombel;
  
  const stats = [
    { label: 'Total Peserta Didik', value: totalStudents, icon: Users, color: 'text-slate-900', bg: 'bg-white', borderClass: '' },
    { label: 'Belum Masuk Rombel', value: noRombel, icon: AlertCircle, color: 'text-orange-600', bg: 'bg-white', borderClass: 'border-l-4 border-l-orange-500' },
    { label: 'Jumlah Rombel', value: rombels.length, icon: School, color: 'text-slate-900', bg: 'bg-white', borderClass: '' },
    { label: 'Rata-rata Kapasitas', value: (totalStudents / (rombels.length || 1)).toFixed(1), icon: GraduationCap, color: 'text-slate-900', bg: 'bg-white', borderClass: '' },
  ];

  // Data for Bar Chart
  const rombelData = rombels.map(r => ({
    name: r.name,
    Siswa: students.filter(s => s.rombelId === r.id).length
  }));

  // Data for Pie Chart
  const pieData = [
    { name: 'Sudah Rombel', value: withRombel },
    { name: 'Belum Rombel', value: noRombel },
  ];
  const COLORS = ['#10b981', '#f59e0b'];

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500 flex flex-col h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
        {stats.map((stat, i) => (
          <div key={i} className={`bg-white p-5 rounded-xl shadow-sm border border-slate-200 ${stat.borderClass}`}>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">{stat.label}</p>
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <div className="mt-2 text-xs text-slate-400 font-medium">
              {i === 0 ? <span className="text-green-600">Aktif</span> : 
               i === 1 ? <span className="italic">Membutuhkan Penempatan</span> : 
               i === 2 ? <span>Tahun Ajaran 2023/2024</span> :
               <span>Siswa per Rombel</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h3 className="font-bold text-slate-700 mb-6">Distribusi Siswa per Rombel</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rombelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="Siswa" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h3 className="font-bold text-slate-700 mb-6">Status Penempatan</h3>
          <div className="h-[300px] w-full flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4 w-full">
              {pieData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-sm text-slate-600 dark:text-slate-300">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
