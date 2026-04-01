import AppLayout from "@/components/layout/AppLayout";
import { BarChart2, TrendingUp, Users, Award, Download, ChevronDown, Activity } from "lucide-react";

interface AnalisisProps {
  onLogout?: () => void;
}

const kelasData = [
  { kelas: "X-A", rata: 82, lulus: 92, siswa: 32 },
  { kelas: "X-B", rata: 75, lulus: 81, siswa: 31 },
  { kelas: "X-C", rata: 88, lulus: 97, siswa: 30 },
  { kelas: "XI-IPA", rata: 79, lulus: 85, siswa: 34 },
  { kelas: "XI-IPS", rata: 71, lulus: 76, siswa: 33 },
];

const distribusiSkor = [
  { range: "0-20", count: 2, color: '#ef4444' },
  { range: "21-40", count: 5, color: '#f97316' },
  { range: "41-60", count: 12, color: '#C9A96E' },
  { range: "61-80", count: 38, color: '#3B82F6' },
  { range: "81-100", count: 43, color: '#10b981' },
];

const soalSulit = [
  { no: 14, soal: "Pembuktian teorema Pythagoras", benar: 28, total: 100 },
  { no: 23, soal: "Integral parsial dengan substitusi", benar: 35, total: 100 },
  { no: 7, soal: "Persamaan diferensial orde 2", benar: 41, total: 100 },
  { no: 31, soal: "Limit fungsi trigonometri", benar: 44, total: 100 },
];

export default function AnalisisPage({ onLogout }: AnalisisProps) {
  const maxCount = Math.max(...distribusiSkor.map(d => d.count));

  return (
    <AppLayout title="Analisis & Laporan" subtitle="Insight Performa" onLogout={onLogout}>
      {/* Summary cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Rata-rata Nilai", value: "78.4", sub: "Dari 5 kelas", icon: TrendingUp, color: '#3B82F6', delta: "+3.2" },
          { label: "Tingkat Kelulusan", value: "86%", sub: "Min. nilai 70", icon: Award, color: '#10b981', delta: "+5%" },
          { label: "Partisipasi Siswa", value: "160", sub: "Dari 160 siswa", icon: Users, color: '#C9A96E', delta: "100%" },
          { label: "Soal Terjawab", value: "94%", sub: "Rata-rata", icon: BarChart2, color: '#8b5cf6', delta: "+2%" },
        ].map(({ label, value, sub, icon: Icon, color, delta }) => (
          <div key={label} className="p-4 rounded-2xl card-hover"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                <Icon size={16} style={{ color }} />
              </div>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                style={{ background: 'rgba(16,185,129,0.08)', color: '#10b981' }}>
                {delta}
              </span>
            </div>
            <div className="text-2xl font-bold text-white mb-0.5">{value}</div>
            <div className="text-xs font-medium text-white/70 mb-0.5">{label}</div>
            <div className="text-[10px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">
        {/* Distribusi Skor */}
        <div className="p-5 rounded-2xl"
          style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-white">Distribusi Skor</h3>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              <Activity size={11} />
              100 siswa
            </div>
          </div>
          <div className="flex items-end gap-3 h-36">
            {distribusiSkor.map(d => (
              <div key={d.range} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs font-semibold text-white">{d.count}</span>
                <div className="w-full rounded-t-md transition-all duration-500"
                  style={{ height: `${(d.count / maxCount) * 100}%`, background: d.color, opacity: 0.8 }} />
                <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{d.range}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-between text-[10px]" style={{ color: 'rgba(255,255,255,0.25)' }}>
            <span>Terendah: 18</span>
            <span>Median: 79</span>
            <span>Tertinggi: 98</span>
          </div>
        </div>

        {/* Per Kelas */}
        <div className="p-5 rounded-2xl"
          style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-white">Performa Per Kelas</h3>
            <button className="flex items-center gap-1 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              Rata-rata <ChevronDown size={11} />
            </button>
          </div>
          <div className="space-y-3">
            {kelasData.map((k) => (
              <div key={k.kelas}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">{k.kelas}</span>
                    <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.3)' }}>{k.siswa} siswa</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Lulus: {k.lulus}%</span>
                    <span className="text-sm font-bold text-white">{k.rata}</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${k.rata}%`,
                      background: k.rata >= 80 ? '#10b981' : k.rata >= 70 ? '#3B82F6' : '#C9A96E',
                    }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Soal paling sulit */}
      <div className="p-5 rounded-2xl"
        style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Soal dengan Tingkat Kesulitan Tertinggi</h3>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.4)' }}>
            <Download size={11} />
            Export
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {["No. Soal", "Deskripsi Soal", "Jawaban Benar", "Tingkat Kesulitan"].map(h => (
                  <th key={h} className="text-left pb-3 text-xs font-medium"
                    style={{ color: 'rgba(255,255,255,0.35)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {soalSulit.map((s, i) => {
                const pct = Math.round((s.benar / s.total) * 100);
                return (
                  <tr key={s.no} style={{ borderBottom: i < soalSulit.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <td className="py-3 pr-4">
                      <span className="text-sm font-semibold text-white">#{s.no}</span>
                    </td>
                    <td className="py-3 pr-4">
                      <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{s.soal}</span>
                    </td>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                          <div className="h-full rounded-full"
                            style={{ width: `${pct}%`, background: pct < 40 ? '#ef4444' : pct < 60 ? '#C9A96E' : '#10b981' }} />
                        </div>
                        <span className="text-xs text-white">{pct}%</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className="text-xs px-2 py-1 rounded-full"
                        style={{
                          background: pct < 40 ? 'rgba(239,68,68,0.1)' : 'rgba(201,169,110,0.1)',
                          color: pct < 40 ? '#ef4444' : '#C9A96E',
                        }}>
                        {pct < 40 ? 'Sangat Sulit' : 'Sulit'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
