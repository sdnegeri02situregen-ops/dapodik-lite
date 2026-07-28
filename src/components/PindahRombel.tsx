import React, { useState } from 'react';
import { Student, Rombel, AuditLog } from '../types';
import { ArrowRight, Check, AlertTriangle, Save, Loader2, Users, School } from 'lucide-react';
import { cn } from '../utils';

interface PindahRombelProps {
  students: Student[];
  rombels: Rombel[];
  onMoveStudents: (studentIds: string[], targetRombelId: string | null) => Promise<void>;
}

export function PindahRombel({ students, rombels, onMoveStudents }: PindahRombelProps) {
  const [sourceRombelId, setSourceRombelId] = useState<string>('unassigned');
  const [targetRombelId, setTargetRombelId] = useState<string>('');
  const [selectedStudentIds, setSelectedStudentIds] = useState<Set<string>>(new Set());
  const [isProcessing, setIsProcessing] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success'|'error'} | null>(null);

  const getSourceStudents = () => {
    if (sourceRombelId === 'unassigned') {
      return students.filter(s => !s.rombelId);
    }
    return students.filter(s => s.rombelId === sourceRombelId);
  };

  const getTargetCapacity = () => {
    if (!targetRombelId) return null;
    const target = rombels.find(r => r.id === targetRombelId);
    if (!target) return null;
    const currentCount = students.filter(s => s.rombelId === targetRombelId).length;
    return { current: currentCount, max: target.capacity };
  };

  const sourceStudents = getSourceStudents();
  const capacity = getTargetCapacity();

  const handleToggleSelectAll = () => {
    if (selectedStudentIds.size === sourceStudents.length) {
      setSelectedStudentIds(new Set());
    } else {
      setSelectedStudentIds(new Set(sourceStudents.map(s => s.id)));
    }
  };

  const handleToggleStudent = (id: string) => {
    const newSet = new Set(selectedStudentIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedStudentIds(newSet);
  };

  const handleExecuteMove = async () => {
    if (selectedStudentIds.size === 0) return;
    if (sourceRombelId !== 'unassigned' && !targetRombelId) return;
    if (sourceRombelId === targetRombelId) return;
    
    // Validasi Kapasitas
    if (capacity && targetRombelId !== 'unassigned') {
      if (capacity.current + selectedStudentIds.size > capacity.max) {
        setToast({ message: 'Gagal: Kapasitas rombel tujuan tidak mencukupi.', type: 'error' });
        setTimeout(() => setToast(null), 3000);
        return;
      }
    }

    setIsProcessing(true);
    try {
      await onMoveStudents(Array.from(selectedStudentIds), targetRombelId === 'unassigned' ? null : targetRombelId);
      setToast({ message: 'Berhasil memindahkan siswa. Database lokal (mock) diperbarui.', type: 'success' });
      setSelectedStudentIds(new Set());
    } catch (e) {
      setToast({ message: 'Terjadi kesalahan sistem.', type: 'error' });
    } finally {
      setIsProcessing(false);
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col animate-in fade-in duration-500 relative">
      {toast && (
        <div className={cn(
          "absolute top-8 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg shadow-lg text-sm font-medium flex items-center gap-2 z-50 animate-in slide-in-from-top-4",
          toast.type === 'success' ? "bg-emerald-100 text-emerald-800 border border-emerald-200" : "bg-red-100 text-red-800 border border-red-200"
        )}>
          {toast.type === 'success' ? <Check className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          {toast.message}
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-slate-800">Pindah Rombel</h2>
        <p className="text-sm text-slate-500 mt-1">Pindahkan siswa antar rombongan belajar secara massal dengan aman.</p>
      </div>

      <div className="mt-8 flex-1 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 min-h-0">
        
        {/* Source Panel */}
        <div className="bg-white rounded-xl flex flex-col overflow-hidden shadow-sm border border-slate-200">
          <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Pilih Sumber</label>
              <select 
                value={sourceRombelId}
                onChange={(e) => {
                  setSourceRombelId(e.target.value);
                  setSelectedStudentIds(new Set());
                }}
                className="w-64 px-3 py-1.5 bg-white border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
              <option value="unassigned">-- Belum Masuk Rombel --</option>
              {rombels.map(r => (
                <option key={r.id} value={r.id}>{r.name} (Tingkat {r.tingkat})</option>
              ))}
            </select>
            </div>
          </div>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="sticky top-0 bg-white shadow-sm">
                <tr className="text-[10px] uppercase tracking-widest text-slate-400 border-b border-slate-100">
                  <th className="px-6 py-3 font-semibold w-12">
                    <input 
                      type="checkbox" 
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                      checked={selectedStudentIds.size === sourceStudents.length && sourceStudents.length > 0}
                      onChange={handleToggleSelectAll}
                    />
                  </th>
                  <th className="px-6 py-3 font-semibold">Nama Siswa</th>
                  <th className="px-6 py-3 font-semibold">NISN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {sourceStudents.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="px-6 py-12 text-center text-slate-400">
                      <Users className="w-12 h-12 mx-auto mb-2 opacity-20" />
                      <p>Tidak ada siswa di sumber ini.</p>
                    </td>
                  </tr>
                ) : (
                  sourceStudents.map(s => {
                    const isSelected = selectedStudentIds.has(s.id);
                    return (
                      <tr 
                        key={s.id}
                        onClick={() => handleToggleStudent(s.id)}
                        className={cn(
                          "hover:bg-slate-50 transition-colors cursor-pointer group",
                          isSelected ? "bg-slate-50/80" : ""
                        )}
                      >
                        <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                          <input 
                            type="checkbox" 
                            className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                            checked={isSelected}
                            onChange={() => handleToggleStudent(s.id)}
                          />
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-800 uppercase">{s.name}</td>
                        <td className="px-6 py-4 font-mono text-xs text-slate-500">{s.nisn}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Controls */}
        <div className="hidden lg:flex flex-col items-center justify-center gap-4 py-4 lg:py-0">
          {/* Layout placeholder */}
        </div>

        {/* Target Panel */}
        <div className="bg-white rounded-xl flex flex-col overflow-hidden shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-100 bg-white">
            <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
              <School className="w-5 h-5 text-indigo-500" />
              Action Panel
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase">Pilih Rombel Tujuan</label>
                <select 
                  value={targetRombelId}
                  onChange={(e) => setTargetRombelId(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                >
              <option value="" disabled>-- Pilih Rombel Tujuan --</option>
              <option value="unassigned">-- Keluarkan dari Rombel --</option>
              {rombels.map(r => (
                <option key={r.id} value={r.id} disabled={r.id === sourceRombelId}>
                  {r.name} (Tingkat {r.tingkat})
                </option>
              ))}
              </select>
              </div>
              <button 
                onClick={handleExecuteMove}
                disabled={selectedStudentIds.size === 0 || !targetRombelId || sourceRombelId === targetRombelId || isProcessing}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-lg shadow-indigo-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : `Pindahkan Siswa (${selectedStudentIds.size})`}
              </button>
              <p className="text-[10px] text-center text-slate-400">Validasi sistem akan dijalankan otomatis sebelum pemindahan data dilakukan.</p>
            </div>
          </div>
          
          <div className="bg-slate-800 p-6 shadow-inner text-white flex-1 flex flex-col">
            <h3 className="font-bold mb-4 text-slate-300 flex items-center gap-2 text-sm">
              <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Status & Validasi
            </h3>
            
            {targetRombelId && capacity && targetRombelId !== 'unassigned' && (
              <div className="space-y-4">
                <div className="border-l-2 border-indigo-500 pl-3 py-1">
                  <p className="text-xs font-semibold">Kapasitas Tujuan</p>
                  <p className="text-[10px] text-slate-400">{capacity.current} / {capacity.max} Terisi</p>
                </div>
                
                <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className={cn(
                      "h-full transition-all duration-300",
                      capacity.current + selectedStudentIds.size > capacity.max ? "bg-red-500" : "bg-indigo-500"
                    )}
                    style={{ width: `${Math.min(100, ((capacity.current + selectedStudentIds.size) / capacity.max) * 100)}%` }}
                  />
                </div>
                
                {capacity.current + selectedStudentIds.size > capacity.max ? (
                   <div className="border-l-2 border-red-500 pl-3 py-1">
                    <p className="text-xs font-semibold text-red-400">Peringatan Validasi</p>
                    <p className="text-[10px] text-slate-400">Kapasitas rombel akan melebihi batas.</p>
                  </div>
                ) : (
                  <div className="border-l-2 border-green-500 pl-3 py-1">
                    <p className="text-xs font-semibold text-green-400">Validasi OK</p>
                    <p className="text-[10px] text-slate-400">Kapasitas rombel mencukupi.</p>
                  </div>
                )}
              </div>
            )}
            {!targetRombelId && (
              <div className="text-slate-500 text-sm italic mt-4 text-center">
                Pilih rombel tujuan untuk melihat status validasi.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
