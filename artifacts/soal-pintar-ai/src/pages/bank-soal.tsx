import AppLayout from "@/components/layout/AppLayout";
import { Search, Filter, BookOpen, FileText, Clock, Star, ChevronRight, Download, Copy, Trash2, Tag, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

interface BankSoalProps {
  onLogout?: () => void;
}

const soalData = [
  { id: 1, judul: "Analisis Fungsi Kuadrat dan Aplikasinya", mapel: "Matematika", jenjang: "SMA", kelas: "Kelas 10", jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C4", tags: ["fungsi", "kuadrat", "aljabar"], starred: true, tanggal: "2025-03-28" },
  { id: 2, judul: "Perbedaan Organisasi Sel Prokariotik dan Eukariotik", mapel: "Biologi", jenjang: "SMA", kelas: "Kelas 11", jenis: "Uraian", tingkat: "Sulit", dimensi: "C5", tags: ["sel", "biologi", "HOTS"], starred: false, tanggal: "2025-03-26" },
  { id: 3, judul: "Penerapan Hukum Newton dalam Kehidupan Sehari-hari", mapel: "Fisika", jenjang: "SMA", kelas: "Kelas 10", jenis: "Pilihan Ganda Kompleks", tingkat: "Mudah", dimensi: "C3", tags: ["fisika", "hukum newton"], starred: true, tanggal: "2025-03-25" },
  { id: 4, judul: "Identifikasi Unsur Intrinsik dalam Novel Laskar Pelangi", mapel: "Bahasa Indonesia", jenjang: "SMP", kelas: "Kelas 9", jenis: "Uraian", tingkat: "Sedang", dimensi: "C2", tags: ["sastra", "novel"], starred: false, tanggal: "2025-03-24" },
  { id: 5, judul: "Perhitungan Molaritas Larutan dalam Kimia", mapel: "Kimia", jenjang: "SMA", kelas: "Kelas 11", jenis: "Isian Singkat", tingkat: "Sulit", dimensi: "C3", tags: ["kimia", "larutan", "molaritas"], starred: false, tanggal: "2025-03-22" },
  { id: 6, judul: "Analisis Peta Konsep Pancasila sebagai Dasar Negara", mapel: "PPKn", jenjang: "SMP", kelas: "Kelas 8", jenis: "Studi Kasus", tingkat: "Sedang", dimensi: "C4", tags: ["pancasila", "pkn"], starred: true, tanggal: "2025-03-20" },
];

const tingkatColors: Record<string, { bg: string; text: string }> = {
  Mudah: { bg: 'rgba(16,185,129,0.1)', text: '#10b981' },
  Sedang: { bg: 'rgba(201,169,110,0.1)', text: '#C9A96E' },
  Sulit: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444' },
};

const dimensiColors: Record<string, string> = {
  C1: '#10b981', C2: '#10b981', C3: '#10b981',
  C4: '#3B82F6', C5: '#3B82F6', C6: '#8b5cf6',
};

export default function BankSoalPage({ onLogout }: BankSoalProps) {
  const [search, setSearch] = useState("");
  const [filterJenjang, setFilterJenjang] = useState("Semua");
  const [filterMapel, setFilterMapel] = useState("Semua");
  const [filterTingkat, setFilterTingkat] = useState("Semua");
  const [starred, setStarred] = useState<Record<number, boolean>>(
    Object.fromEntries(soalData.map(s => [s.id, s.starred]))
  );

  const filtered = soalData.filter(s => {
    if (search && !s.judul.toLowerCase().includes(search.toLowerCase()) && !s.tags.some(t => t.includes(search.toLowerCase()))) return false;
    if (filterJenjang !== "Semua" && s.jenjang !== filterJenjang) return false;
    if (filterMapel !== "Semua" && s.mapel !== filterMapel) return false;
    if (filterTingkat !== "Semua" && s.tingkat !== filterTingkat) return false;
    return true;
  });

  return (
    <AppLayout title="Bank Soal" subtitle="Kelola Koleksi" onLogout={onLogout}>
      {/* Stats row */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-5">
        {[
          { label: "Total Soal", value: "248" },
          { label: "Pilihan Ganda", value: "124" },
          { label: "Uraian", value: "68" },
          { label: "HOTS", value: "42" },
          { label: "Ditandai", value: "18" },
          { label: "Bulan Ini", value: "34" },
        ].map(({ label, value }) => (
          <div key={label} className="p-3 rounded-xl text-center"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="text-lg font-bold text-white">{value}</div>
            <div className="text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl flex-1 min-w-48"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <Search size={13} style={{ color: 'rgba(255,255,255,0.3)' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari judul soal, tag..."
            className="bg-transparent text-sm text-white placeholder:text-white/25 outline-none flex-1"
          />
        </div>

        {/* Filter dropdowns */}
        {[
          { label: "Jenjang", value: filterJenjang, opts: ["Semua", "SD", "SMP", "SMA", "SMK"], set: setFilterJenjang },
          { label: "Mapel", value: filterMapel, opts: ["Semua", "Matematika", "Biologi", "Fisika", "Kimia", "Bahasa Indonesia", "PPKn"], set: setFilterMapel },
          { label: "Tingkat", value: filterTingkat, opts: ["Semua", "Mudah", "Sedang", "Sulit"], set: setFilterTingkat },
        ].map(({ label, value, opts, set }) => (
          <div key={label} className="relative">
            <select
              value={value}
              onChange={e => set(e.target.value)}
              className="appearance-none px-3 py-2 pr-7 rounded-xl text-xs text-white outline-none transition-all"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              {opts.map(o => <option key={o} value={o} style={{ background: '#0B1120' }}>{label}: {o}</option>)}
            </select>
            <Filter size={10} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'rgba(255,255,255,0.3)' }} />
          </div>
        ))}

        <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all hover:bg-white/10"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.5)' }}>
          <SlidersHorizontal size={12} />
          Filter Lanjutan
        </button>
      </div>

      {/* Results count */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Menampilkan <span className="text-white font-medium">{filtered.length}</span> dari {soalData.length} soal
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Urutkan:</span>
          <button className="text-xs" style={{ color: '#3B82F6' }}>Terbaru</button>
        </div>
      </div>

      {/* Soal list */}
      <div className="space-y-2">
        {filtered.map((soal) => (
          <div key={soal.id}
            className="group flex items-start gap-4 p-4 rounded-xl transition-all duration-200 cursor-pointer card-hover"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <FileText size={15} style={{ color: 'rgba(255,255,255,0.35)' }} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start gap-2 mb-2">
                <h4 className="text-sm font-medium text-white flex-1 leading-snug">{soal.judul}</h4>
                <button
                  onClick={(e) => { e.stopPropagation(); setStarred(p => ({ ...p, [soal.id]: !p[soal.id] })); }}
                  className="flex-shrink-0 mt-0.5">
                  <Star size={13}
                    style={{ color: starred[soal.id] ? '#C9A96E' : 'rgba(255,255,255,0.2)', fill: starred[soal.id] ? '#C9A96E' : 'transparent' }} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs px-2 py-0.5 rounded"
                  style={{ background: 'rgba(59,130,246,0.08)', color: '#3B82F6', border: '1px solid rgba(59,130,246,0.15)' }}>
                  {soal.mapel}
                </span>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{soal.jenjang} · {soal.kelas}</span>
                <span className="text-xs px-2 py-0.5 rounded"
                  style={{ background: tingkatColors[soal.tingkat].bg, color: tingkatColors[soal.tingkat].text }}>
                  {soal.tingkat}
                </span>
                <span className="text-xs px-2 py-0.5 rounded font-medium"
                  style={{ background: `${dimensiColors[soal.dimensi]}18`, color: dimensiColors[soal.dimensi], border: `1px solid ${dimensiColors[soal.dimensi]}30` }}>
                  {soal.dimensi}
                </span>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>{soal.jenis}</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {soal.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded"
                    style={{ background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.3)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <Tag size={8} />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                style={{ color: 'rgba(255,255,255,0.35)' }} title="Salin">
                <Copy size={12} />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                style={{ color: 'rgba(255,255,255,0.35)' }} title="Unduh">
                <Download size={12} />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
                style={{ color: 'rgba(255,255,255,0.2)' }} title="Hapus">
                <Trash2 size={12} />
              </button>
              <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                style={{ color: 'rgba(255,255,255,0.35)' }}>
                <ChevronRight size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {[1, 2, 3, '...', 8].map((p, i) => (
          <button key={i}
            className="w-8 h-8 rounded-lg text-xs font-medium transition-all duration-150"
            style={{
              background: p === 1 ? '#3B82F6' : 'rgba(255,255,255,0.04)',
              color: p === 1 ? 'white' : 'rgba(255,255,255,0.4)',
              border: p === 1 ? '1px solid #3B82F6' : '1px solid rgba(255,255,255,0.07)',
            }}>
            {p}
          </button>
        ))}
      </div>
    </AppLayout>
  );
}
