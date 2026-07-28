export interface Student {
  id: string;
  nisn: string;
  nik: string;
  name: string;
  gender: 'L' | 'P';
  placeOfBirth: string;
  dateOfBirth: string;
  tingkat: string;
  rombelId: string | null;
  status: 'Aktif' | 'Mutasi' | 'Lulus';
  motherName?: string;
  religion?: string;
  citizenship?: string;
  address?: string;
  village?: string;
  province?: string;
  city?: string;
  district?: string;
}

export interface Rombel {
  id: string;
  name: string;
  tingkat: string;
  waliKelas: string;
  capacity: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  operator: string;
  studentName: string;
  oldRombel: string | null;
  newRombel: string | null;
  status: 'Success' | 'Failed';
}

export interface AppSettings {
  theme: 'light' | 'dark';
  language: 'id' | 'en';
  autoBackup: boolean;
}
