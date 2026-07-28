import React from 'react';
import { cn } from '../utils';
import { LayoutDashboard, Users, UserPlus, ArrowRightLeft, Settings, LogOut, FileText, AlertCircle } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

export function Sidebar({ currentView, onNavigate, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tambah-siswa', label: 'Input Siswa Baru', icon: UserPlus },
    { id: 'siswa', label: 'Data Peserta Didik', icon: Users },
    { id: 'belum-rombel', label: 'Belum Masuk Rombel', icon: AlertCircle },
    { id: 'pindah-rombel', label: 'Pindah Rombel', icon: ArrowRightLeft },
    { id: 'audit-log', label: 'Audit Log', icon: FileText },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#1E293B] text-slate-300 flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-white text-xl shadow-lg">DL</div>
        <div>
          <h1 className="text-white font-bold leading-none tracking-tight">DAPODIK LITE</h1>
          <span className="text-[10px] uppercase tracking-widest opacity-60">Helper v2.4.0</span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1 mt-4 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors",
                isActive 
                  ? "bg-indigo-600 text-white font-medium cursor-default" 
                  : "hover:bg-slate-800 cursor-pointer text-slate-300"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "" : "opacity-70")} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-700 bg-slate-900/50">
        <div className="flex items-center gap-3 p-2 bg-slate-800 rounded-lg border border-slate-700 mb-3">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-mono opacity-80">Postgres Connected</span>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs">OP</div>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-xs font-semibold text-white truncate">operator@sdn02.sch.id</p>
            <p className="text-[10px] opacity-50">Administrator</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm text-red-400 hover:bg-slate-800 transition-colors"
        >
          <LogOut className="w-5 h-5 opacity-70" />
          Logout
        </button>
      </div>
    </aside>
  );
}
