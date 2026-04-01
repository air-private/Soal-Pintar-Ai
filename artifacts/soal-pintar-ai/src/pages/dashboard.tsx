import AppLayout from "@/components/layout/AppLayout";
import { FileText, BookOpen, Users, TrendingUp, Plus, ArrowRight, Sparkles, Clock, CheckCircle, ChevronRight, BarChart2, Zap, Star } from "lucide-react";
import { useLocation } from "wouter";

interface DashboardPageProps {
  onLogout?: () => void;
}

const statCards = [
  { label: "Total Soal Dibuat", value: "248", change: "+12 minggu ini", icon: FileText, color: '#3B82F6', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.2)' },
  { label: "Paket Ujian Aktif", value: "14", change: "+3 bulan ini", icon: BookOpen, color: '#C9A96E', bg: 'rgba(201,169,110,0.1)', border: 'rgba(201,169,110,0.2)' },
  { label: "Siswa Terlibat", value: "1.2K", change: "+89 minggu ini", icon: Users, color: '#10b981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.2)' },
  { label: "Rata-rata Skor", value: "78.5", change: "+2.3 poin", icon: TrendingUp, color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.2)' },
];

const recentActivity = [
  { title: "Soal Matematika Kelas 10 - ASTS", type: "Asesmen Sumatif", status: "Selesai", time: "2 jam lalu", count: 40 },
  { title: "IPA Fisika - Asesmen Diagnostik", type: "Asesmen Diagnostik", status: "Draft", time: "Kemarin", count: 25 },
  { title: "Bahasa Indonesia - Ujian Akhir", type: "ASAS", status: "Aktif", time: "3 hari lalu", count: 50 },
  { title: "PKn Pancasila Kelas 9", type: "Asesmen Formatif", status: "Selesai", time: "1 minggu lalu", count: 30 },
];

const quickActions = [
  { label: "Buat Soal Baru", icon: Plus, desc: "Mulai dari identitas soal", href: "/identitas-soal", primary: true },
  { label: "Bank Soal", icon: BookOpen, desc: "Kelola koleksi soal", href: "/bank-soal" },
  { label: "Mode Ujian", icon: Zap, desc: "Jalankan CBT online", href: "/ujian-online" },
  { label: "Lihat Analisis", icon: BarChart2, desc: "Laporan & statistik", href: "/analisis" },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  Selesai: { bg: 'rgba(16,185,129,0.1)', text: '#10b981' },
  Draft: { bg: 'rgba(255,255,255,0.06)', text: 'rgba(255,255,255,0.4)' },
  Aktif: { bg: 'rgba(59,130,246,0.1)', text: '#3B82F6' },
};

export default function DashboardPage({ onLogout }: DashboardPageProps) {
  const [, navigate] = useLocation();

  return (
    <AppLayout title="Dashboard" onLogout={onLogout}>
      {/* Welcome banner */}
      <div className="mb-6 p-5 rounded-2xl relative overflow-hidden"
        style={{ 
          background: 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(30,41,59,0.6) 100%)',
          border: '1px solid rgba(59,130,246,0.15)'
        }}>
        <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-5">
          <Sparkles size={80} className="text-blue-400" />
        </div>
        <div className="relative">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(59,130,246,0.15)', color: '#3B82F6', border: '1px solid rgba(59,130,246,0.2)' }}>
              Selamat Datang
            </span>
          </div>
          <h2 className="text-xl font-bold text-white mb-1">Halo, Guru Pintar!</h2>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Anda memiliki <span className="text-white font-medium">3 soal draft</span> yang menunggu untuk dilanjutkan.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="p-4 rounded-2xl card-hover"
              style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: stat.bg, border: `1px solid ${stat.border}` }}>
                  <Icon size={16} style={{ color: stat.color }} />
                </div>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded"
                  style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.35)' }}>
                  {stat.change}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Quick Actions */}
        <div className="xl:col-span-1">
          <h3 className="text-sm font-semibold text-white mb-3">Aksi Cepat</h3>
          <div className="space-y-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => navigate(action.href)}
                  className="w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all duration-200 group"
                  style={{
                    background: action.primary ? 'rgba(59,130,246,0.1)' : 'rgba(30,41,59,0.5)',
                    border: action.primary ? '1px solid rgba(59,130,246,0.25)' : '1px solid rgba(255,255,255,0.06)',
                  }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ 
                      background: action.primary ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${action.primary ? 'rgba(59,130,246,0.3)' : 'rgba(255,255,255,0.07)'}` 
                    }}>
                    <Icon size={14} style={{ color: action.primary ? '#3B82F6' : 'rgba(255,255,255,0.4)' }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white">{action.label}</div>
                    <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{action.desc}</div>
                  </div>
                  <ChevronRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'rgba(255,255,255,0.4)' }} />
                </button>
              );
            })}
          </div>

          {/* AI Tip */}
          <div className="mt-4 p-4 rounded-xl"
            style={{ background: 'rgba(201,169,110,0.06)', border: '1px solid rgba(201,169,110,0.15)' }}>
            <div className="flex items-center gap-2 mb-2">
              <Star size={12} style={{ color: '#C9A96E' }} />
              <span className="text-xs font-semibold" style={{ color: '#C9A96E' }}>Tips AI</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Tambahkan Capaian Pembelajaran yang spesifik untuk menghasilkan soal HOTS yang lebih relevan dan berkualitas.
            </p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="xl:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white">Aktivitas Terbaru</h3>
            <button className="text-xs transition-colors hover:text-white flex items-center gap-1"
              style={{ color: '#3B82F6' }}>
              Lihat semua <ArrowRight size={10} />
            </button>
          </div>
          <div className="rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
            {recentActivity.map((item, i) => (
              <div key={item.title}
                className="flex items-center gap-4 p-4 transition-all duration-200 hover:bg-white/2 cursor-pointer"
                style={{ borderBottom: i < recentActivity.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', background: 'rgba(30,41,59,0.4)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <FileText size={14} style={{ color: 'rgba(255,255,255,0.35)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{item.title}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.type}</span>
                    <span style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.count} soal</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{ 
                      background: statusColors[item.status].bg,
                      color: statusColors[item.status].text
                    }}>
                    {item.status}
                  </span>
                  <div className="flex items-center gap-1" style={{ color: 'rgba(255,255,255,0.25)' }}>
                    <Clock size={9} />
                    <span className="text-[10px]">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mini chart placeholder */}
          <div className="mt-4 p-4 rounded-xl"
            style={{ background: 'rgba(30,41,59,0.4)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-white">Tren Pembuatan Soal</span>
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>7 hari terakhir</span>
            </div>
            <div className="flex items-end gap-1 h-16">
              {[35, 52, 41, 68, 44, 75, 60].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm transition-all duration-300"
                  style={{ 
                    height: `${h}%`,
                    background: i === 5 ? 'linear-gradient(180deg, #3B82F6, rgba(59,130,246,0.4))' : 'rgba(59,130,246,0.15)',
                  }} />
              ))}
            </div>
            <div className="flex justify-between mt-2">
              {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(d => (
                <span key={d} className="text-[9px]" style={{ color: 'rgba(255,255,255,0.2)' }}>{d}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
