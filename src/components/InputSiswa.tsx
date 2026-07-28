import React, { useState } from 'react';
import { Student, Rombel } from '../types';
import { Save, Loader2, AlertCircle, Check } from 'lucide-react';
import { cn } from '../utils';

interface InputSiswaProps {
  onAddStudent: (student: Omit<Student, 'id' | 'status'>) => Promise<void>;
  rombels: Rombel[];
}

export function InputSiswa({ onAddStudent, rombels }: InputSiswaProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success'|'error'} | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    nisn: '',
    nik: '',
    gender: 'L' as 'L' | 'P',
    placeOfBirth: '',
    dateOfBirth: '',
    motherName: '',
    religion: 'Islam',
    citizenship: 'Indonesia',
    address: '',
    village: '',
    province: '',
    city: '',
    district: '',
    tingkat: '1',
    rombelId: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    try {
      await onAddStudent({
        ...formData,
        rombelId: formData.rombelId || null
      });
      setToast({ message: 'Siswa berhasil ditambahkan dan disinkronkan ke Dapodik.', type: 'success' });
      setFormData({
        name: '',
        nisn: '',
        nik: '',
        gender: 'L',
        placeOfBirth: '',
        dateOfBirth: '',
        motherName: '',
        religion: 'Islam',
        citizenship: 'Indonesia',
        address: '',
        village: '',
        province: '',
        city: '',
        district: '',
        tingkat: '1',
        rombelId: ''
      });
    } catch (error) {
      setToast({ message: 'Gagal menambahkan siswa.', type: 'error' });
    } finally {
      setIsProcessing(false);
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in duration-500 h-full flex flex-col relative">
      {toast && (
        <div className={cn(
          "absolute top-8 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg shadow-lg text-sm font-medium flex items-center gap-2 z-50 animate-in slide-in-from-top-4",
          toast.type === 'success' ? "bg-emerald-100 text-emerald-800 border border-emerald-200" : "bg-red-100 text-red-800 border border-red-200"
        )}>
          {toast.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {toast.message}
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-slate-800">Input Siswa Baru</h2>
        <p className="text-sm text-slate-500 mt-1">
          Tambahkan data peserta didik baru yang akan otomatis tersinkronisasi ke PostgreSQL Dapodik.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex-1 overflow-auto p-6 max-w-4xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Data Pribadi</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2 lg:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Lengkap</label>
                <input required name="name" value={formData.name} onChange={handleChange} placeholder="NAMA LENGKAP" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none uppercase" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Jenis Kelamin</label>
                <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none">
                  <option value="L">Laki-laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NISN</label>
                <input name="nisn" value={formData.nisn} onChange={handleChange} placeholder="0012345678" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NIK</label>
                <input required name="nik" value={formData.nik} onChange={handleChange} placeholder="3201234567890001" pattern="[0-9]{16}" title="NIK harus 16 digit angka" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tempat Lahir</label>
                <input required name="placeOfBirth" value={formData.placeOfBirth} onChange={handleChange} placeholder="TEMPAT LAHIR" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none uppercase" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tanggal Lahir</label>
                <input required type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nama Ibu Kandung</label>
                <input required name="motherName" value={formData.motherName} onChange={handleChange} placeholder="NAMA IBU KANDUNG" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none uppercase" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Agama</label>
                <select name="religion" value={formData.religion} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none">
                  <option value="Islam">Islam</option>
                  <option value="Kristen">Kristen</option>
                  <option value="Katolik">Katolik</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Buddha">Buddha</option>
                  <option value="Konghucu">Konghucu</option>
                  <option value="Kepercayaan">Kepercayaan kpd Tuhan YME</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kewarganegaraan</label>
                <input required name="citizenship" value={formData.citizenship} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Alamat Tempat Tinggal</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-2 lg:col-span-3">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Alamat Jalan</label>
                <input name="address" value={formData.address} onChange={handleChange} placeholder="JALAN / DUSUN / RT RW" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none uppercase" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Desa/Kelurahan</label>
                <input name="village" value={formData.village} onChange={handleChange} placeholder="DESA / KELURAHAN" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none uppercase" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kecamatan</label>
                <input name="district" value={formData.district} onChange={handleChange} placeholder="KECAMATAN" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none uppercase" />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Kabupaten/Kota</label>
                <input name="city" value={formData.city} onChange={handleChange} placeholder="KABUPATEN / KOTA" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none uppercase" />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Propinsi</label>
                <input name="province" value={formData.province} onChange={handleChange} placeholder="PROPINSI" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none uppercase" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2">Penempatan Siswa</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tingkat Pendidikan</label>
                <select name="tingkat" value={formData.tingkat} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none">
                  <option value="1">Kelas 1</option>
                  <option value="2">Kelas 2</option>
                  <option value="3">Kelas 3</option>
                  <option value="4">Kelas 4</option>
                  <option value="5">Kelas 5</option>
                  <option value="6">Kelas 6</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Rombongan Belajar</label>
                <select name="rombelId" value={formData.rombelId} onChange={handleChange} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none">
                  <option value="">-- Belum Masuk Rombel --</option>
                  {rombels.map(r => (
                    <option key={r.id} value={r.id}>{r.name} (Tingkat {r.tingkat})</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-4">
            <p className="text-[10px] text-slate-400 max-w-xs text-right">
              Dengan menyimpan data ini, data akan di-insert langsung ke database PostgreSQL Dapodik lokal.
            </p>
            <button type="submit" disabled={isProcessing} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-md shadow-indigo-500/20 transition-all disabled:opacity-50">
              {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              Simpan & Sinkron
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
