import React, { useState } from 'react';
import { Student, Rombel } from '../types';
import { Search, Filter, Download, FileSpreadsheet, Printer } from 'lucide-react';
import { cn } from '../utils';

interface SiswaListProps {
  students: Student[];
  rombels: Rombel[];
  onlyNoRombel?: boolean;
}

export function SiswaList({ students, rombels, onlyNoRombel = false }: SiswaListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const displayStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.nisn.includes(searchTerm) || 
                          s.nik.includes(searchTerm);
    const matchesRombel = onlyNoRombel ? !s.rombelId : true;
    return matchesSearch && matchesRombel;
  });

  const getRombelName = (id: string | null) => {
    if (!id) return '-';
    const r = rombels.find(r => r.id === id);
    return r ? r.name : '-';
  };

  const handleExport = (type: string) => {
    alert(`Export ${type} berhasil disimulasikan. File akan diunduh pada versi native.`);
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            {onlyNoRombel ? 'Siswa Belum Masuk Rombel' : 'Data Peserta Didik'}
          </h2>
          <p className="text-sm text-slate-500">
            Total {displayStudents.length} siswa ditemukan.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => handleExport('Excel')} className="flex items-center gap-2 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-md border border-slate-300 text-sm font-medium transition-colors text-slate-700">
            <FileSpreadsheet className="w-4 h-4" /> Excel
          </button>
          <button onClick={() => handleExport('PDF')} className="flex items-center gap-2 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-md border border-slate-300 text-sm font-medium transition-colors text-slate-700">
            <Download className="w-4 h-4" /> PDF
          </button>
          <button onClick={() => handleExport('Print')} className="flex items-center gap-2 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-md border border-slate-300 text-sm font-medium transition-colors text-slate-700">
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
          <h3 className="font-bold text-slate-700 hidden sm:block">Daftar Data Peserta Didik</h3>
          <div className="relative flex-1 sm:max-w-md ml-auto">
            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari Nama / NISN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-4 py-1.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white shadow-sm z-10">
              <tr className="text-[10px] uppercase tracking-widest text-slate-400 border-b border-slate-100">
                <th className="px-6 py-3 font-semibold">Nama & NISN</th>
                <th className="px-6 py-3 font-semibold">L/P</th>
                <th className="px-6 py-3 font-semibold">TTL</th>
                <th className="px-6 py-3 font-semibold">Tingkat</th>
                <th className="px-6 py-3 font-semibold">Rombel</th>
                <th className="px-6 py-3 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {displayStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                    Tidak ada data peserta didik yang cocok.
                  </td>
                </tr>
              ) : (
                displayStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-800 uppercase">{s.name}</div>
                      <div className="font-mono text-xs text-slate-500">{s.nisn} • {s.nik}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-700">{s.gender}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-slate-700">{s.placeOfBirth}</div>
                      <div className="text-xs text-slate-500">{s.dateOfBirth}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-700">{s.tingkat}</td>
                    <td className="px-6 py-4">
                      {s.rombelId ? (
                         <span className="text-sm font-medium text-slate-700">{getRombelName(s.rombelId)}</span>
                      ) : (
                         <span className="bg-orange-100 text-orange-700 text-[10px] px-2 py-0.5 rounded-full font-bold">UNASSIGNED</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="bg-blue-100 text-blue-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
                        {s.status.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
