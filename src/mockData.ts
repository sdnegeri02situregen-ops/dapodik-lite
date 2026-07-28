import { Rombel, Student, AuditLog } from './types';

export const mockRombels: Rombel[] = [
  { id: 'r1', name: 'Kelas 1A', tingkat: '1', waliKelas: 'Budi Santoso', capacity: 32 },
  { id: 'r2', name: 'Kelas 1B', tingkat: '1', waliKelas: 'Siti Aminah', capacity: 32 },
  { id: 'r3', name: 'Kelas 2A', tingkat: '2', waliKelas: 'Ahmad Dahlan', capacity: 32 },
  { id: 'r4', name: 'Kelas 3A', tingkat: '3', waliKelas: 'Ratna Sari', capacity: 32 },
  { id: 'r5', name: 'Kelas 4A', tingkat: '4', waliKelas: 'Slamet Riyadi', capacity: 32 },
  { id: 'r6', name: 'Kelas 5A', tingkat: '5', waliKelas: 'Yuni Shara', capacity: 32 },
  { id: 'r7', name: 'Kelas 6A', tingkat: '6', waliKelas: 'Iwan Fals', capacity: 32 },
];

export const mockStudents: Student[] = [
  { id: 's1', nisn: '0123456789', nik: '3201010101010001', name: 'Agus Pratama', gender: 'L', placeOfBirth: 'Jakarta', dateOfBirth: '2015-05-12', tingkat: '1', rombelId: 'r1', status: 'Aktif' },
  { id: 's2', nisn: '0123456790', nik: '3201010101010002', name: 'Bunga Citra', gender: 'P', placeOfBirth: 'Bandung', dateOfBirth: '2015-08-21', tingkat: '1', rombelId: 'r1', status: 'Aktif' },
  { id: 's3', nisn: '0123456791', nik: '3201010101010003', name: 'Candra Wijaya', gender: 'L', placeOfBirth: 'Surabaya', dateOfBirth: '2014-11-03', tingkat: '2', rombelId: 'r3', status: 'Aktif' },
  { id: 's4', nisn: '0123456792', nik: '3201010101010004', name: 'Dian Sastro', gender: 'P', placeOfBirth: 'Yogyakarta', dateOfBirth: '2015-01-15', tingkat: '1', rombelId: null, status: 'Aktif' },
  { id: 's5', nisn: '0123456793', nik: '3201010101010005', name: 'Eko Patrio', gender: 'L', placeOfBirth: 'Semarang', dateOfBirth: '2014-07-07', tingkat: '2', rombelId: null, status: 'Aktif' },
  { id: 's6', nisn: '0123456794', nik: '3201010101010006', name: 'Fani Lestari', gender: 'P', placeOfBirth: 'Malang', dateOfBirth: '2013-09-30', tingkat: '3', rombelId: 'r4', status: 'Aktif' },
];

export const mockLogs: AuditLog[] = [
  { id: 'l1', timestamp: '2026-07-28T07:15:00', operator: 'admin@sekolah.sch.id', studentName: 'Agus Pratama', oldRombel: null, newRombel: 'Kelas 1A', status: 'Success' },
  { id: 'l2', timestamp: '2026-07-28T07:16:00', operator: 'admin@sekolah.sch.id', studentName: 'Bunga Citra', oldRombel: null, newRombel: 'Kelas 1A', status: 'Success' },
];
