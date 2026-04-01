import AppLayout from "@/components/layout/AppLayout";
import { useState } from "react";
import { Download, Copy, RefreshCw, Star, ChevronDown, FileText, CheckCircle, Sparkles, Printer, Edit3 } from "lucide-react";

interface HasilSoalProps {
  onLogout?: () => void;
}

const soalGenerated = [
  {
    no: 1,
    jenis: "Pilihan Ganda",
    tingkat: "Sedang",
    dimensi: "C4",
    soal: "Perhatikan fungsi f(x) = 2x² − 5x + 3. Dalam menentukan nilai minimum fungsi tersebut, strategi yang paling efektif adalah...",
    opsi: [
      "A. Menghitung nilai f(0) kemudian membandingkan dengan f(1)",
      "B. Menggunakan rumus titik puncak x = -b/2a kemudian mensubstitusikan ke fungsi",
      "C. Memfaktorkan persamaan kuadrat menjadi bentuk (ax + b)(cx + d)",
      "D. Mencari turunan pertama f'(x) dan menyamakan dengan nol",
    ],
    kunci: "D",
    pembahasan: "Nilai minimum fungsi kuadrat dapat ditemukan dengan mencari turunan pertama f'(x) = 4x - 5, kemudian menyamakan dengan nol untuk mendapatkan titik stasioner.",
  },
  {
    no: 2,
    jenis: "Uraian",
    tingkat: "Sulit",
    dimensi: "C5",
    soal: "Evaluasilah pernyataan berikut: 'Penerapan konsep limit dalam kehidupan nyata hanya relevan untuk bidang teknik dan sains, bukan ilmu sosial.' Buktikan atau bantah pernyataan tersebut dengan memberikan minimal dua contoh konkret beserta analisis mendalam.",
    opsi: [],
    kunci: "—",
    pembahasan: "Siswa diharapkan dapat mengidentifikasi aplikasi limit dalam ekonomi (marginalisasi), sosiologi (pemodelan pertumbuhan populasi), dll.",
  },
  {
    no: 3,
    jenis: "Pilihan Ganda Kompleks",
    tingkat: "Mudah",
    dimensi: "C2",
    soal: "Manakah pernyataan berikut yang BENAR mengenai sifat-sifat fungsi kuadrat? (Pilih lebih dari satu jawaban)\n\n(1) Grafik fungsi kuadrat selalu berbentuk parabola\n(2) Jika a > 0, parabola terbuka ke atas\n(3) Titik puncak selalu berada di sumbu Y\n(4) Diskriminan menentukan banyaknya akar real",
    opsi: [
      "A. (1) dan (2)",
      "B. (1), (2), dan (4)",
      "C. (2) dan (3)",
      "D. (1), (3), dan (4)",
    ],
    kunci: "B",
    pembahasan: "Pernyataan (1), (2), dan (4) benar. Pernyataan (3) salah karena titik puncak tidak harus di sumbu Y.",
  },
];

export default function HasilSoalPage({ onLogout }: HasilSoalProps) {
  const [showPembahasan, setShowPembahasan] = useState<Record<number, boolean>>({});
  const [editMode, setEditMode] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<'soal' | 'kisi' | 'kunci'>('soal');

  const tingkatColors: Record<string, { bg: string; text: string }> = {
    Mudah: { bg: 'rgba(16,185,129,0.1)', text: '#10b981' },
    Sedang: { bg: 'rgba(201,169,110,0.1)', text: '#C9A96E' },
    Sulit: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444' },
  };

  const dimensiColors: Record<string, string> = {
    C1: '#10b981', C2: '#10b981', C3: '#10b981',
    C4: '#3B82F6', C5: '#3B82F6', C6: '#8b5cf6',
  };

  return (
    <AppLayout title="Hasil Soal" subtitle="Naskah Soal AI" onLogout={onLogout}>
      {/* Header banner */}
      <div className="mb-5 p-5 rounded-2xl relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(59,130,246,0.06) 100%)',
          border: '1px solid rgba(16,185,129,0.15)'
        }}>
        <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-5">
          <Sparkles size={64} className="text-green-400" />
        </div>
        <div className="flex items-start justify-between relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle size={14} style={{ color: '#10b981' }} />
              <span className="text-xs font-semibold" style={{ color: '#10b981' }}>Soal berhasil dibuat oleh AI</span>
            </div>
            <h2 className="text-lg font-bold text-white mb-1">Matematika Kelas X — ASTS 2025/2026</h2>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
              SMA Negeri 1 Jakarta · Fase E · 40 butir soal
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)' }}>
              <RefreshCw size={11} />
              Regenerasi
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)' }}>
              <Printer size={11} />
              Cetak
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #2563eb)', boxShadow: '0 2px 12px rgba(59,130,246,0.2)' }}>
              <Download size={11} />
              Unduh Word/PDF
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 p-1 rounded-xl"
        style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', width: 'fit-content' }}>
        {[
          { key: 'soal', label: 'Naskah Soal', icon: FileText },
          { key: 'kisi', label: 'Kisi-Kisi', icon: CheckCircle },
          { key: 'kunci', label: 'Kunci Jawaban', icon: Star },
        ].map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setActiveTab(key as any)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200"
            style={{
              background: activeTab === key ? 'rgba(59,130,246,0.15)' : 'transparent',
              color: activeTab === key ? '#3B82F6' : 'rgba(255,255,255,0.4)',
              border: activeTab === key ? '1px solid rgba(59,130,246,0.25)' : '1px solid transparent',
            }}>
            <Icon size={11} />
            {label}
          </button>
        ))}
      </div>

      {/* Soal list */}
      {activeTab === 'soal' && (
        <div className="space-y-4">
          {soalGenerated.map((soal) => (
            <div key={soal.no} className="p-5 rounded-2xl"
              style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: '#3B82F6' }}>
                    {soal.no}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded"
                      style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      {soal.jenis}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded"
                      style={{ background: tingkatColors[soal.tingkat].bg, color: tingkatColors[soal.tingkat].text }}>
                      {soal.tingkat}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded font-semibold"
                      style={{ background: `${dimensiColors[soal.dimensi]}15`, color: dimensiColors[soal.dimensi], border: `1px solid ${dimensiColors[soal.dimensi]}25` }}>
                      {soal.dimensi}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => setEditMode(p => ({ ...p, [soal.no]: !p[soal.no] }))}
                    className="p-1.5 rounded-lg hover:bg-white/8 transition-colors"
                    style={{ color: 'rgba(255,255,255,0.3)' }}>
                    <Edit3 size={12} />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-white/8 transition-colors"
                    style={{ color: 'rgba(255,255,255,0.3)' }}>
                    <Copy size={12} />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-white/8 transition-colors"
                    style={{ color: 'rgba(255,255,255,0.3)' }}>
                    <RefreshCw size={12} />
                  </button>
                </div>
              </div>

              {/* Question */}
              <div className="mb-4">
                <p className="text-sm text-white leading-relaxed whitespace-pre-line">{soal.soal}</p>
              </div>

              {/* Options */}
              {soal.opsi.length > 0 && (
                <div className="space-y-2 mb-4">
                  {soal.opsi.map((opt, i) => {
                    const label = String.fromCharCode(65 + i);
                    const isKunci = label === soal.kunci;
                    return (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg"
                        style={{
                          background: isKunci ? 'rgba(16,185,129,0.06)' : 'rgba(255,255,255,0.02)',
                          border: isKunci ? '1px solid rgba(16,185,129,0.2)' : '1px solid rgba(255,255,255,0.04)',
                        }}>
                        <span className="text-xs font-bold mt-0.5 flex-shrink-0"
                          style={{ color: isKunci ? '#10b981' : 'rgba(255,255,255,0.3)' }}>
                          {label}.
                        </span>
                        <span className="text-sm" style={{ color: isKunci ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.5)' }}>
                          {opt.replace(/^[A-D]\. /, '')}
                        </span>
                        {isKunci && <CheckCircle size={12} className="ml-auto mt-0.5 flex-shrink-0" style={{ color: '#10b981' }} />}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Pembahasan toggle */}
              <button
                onClick={() => setShowPembahasan(p => ({ ...p, [soal.no]: !p[soal.no] }))}
                className="flex items-center gap-2 text-xs transition-colors"
                style={{ color: showPembahasan[soal.no] ? '#3B82F6' : 'rgba(255,255,255,0.3)' }}>
                <ChevronDown size={12} className={`transition-transform ${showPembahasan[soal.no] ? 'rotate-180' : ''}`} />
                {showPembahasan[soal.no] ? 'Sembunyikan' : 'Tampilkan'} Pembahasan
              </button>

              {showPembahasan[soal.no] && (
                <div className="mt-3 p-3 rounded-xl animate-fade-in"
                  style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.12)' }}>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Sparkles size={11} style={{ color: '#3B82F6' }} />
                    <span className="text-[10px] font-semibold" style={{ color: '#3B82F6' }}>Pembahasan AI</span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>{soal.pembahasan}</p>
                </div>
              )}
            </div>
          ))}

          <div className="flex items-center justify-center p-8 rounded-2xl"
            style={{ border: '1px dashed rgba(255,255,255,0.08)' }}>
            <div className="text-center">
              <p className="text-sm text-white mb-1">37 soal lainnya telah dibuat</p>
              <p className="text-xs mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
                Unduh file lengkap untuk melihat semua soal
              </p>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white mx-auto"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #2563eb)' }}>
                <Download size={14} />
                Unduh Semua Soal
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'kisi' && (
        <div className="p-5 rounded-2xl"
          style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-semibold text-white mb-4">Kisi-Kisi Soal</h3>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {["No", "Kompetensi Dasar", "Materi", "Dimensi", "Bentuk", "Tingkat", "No. Soal"].map(h => (
                  <th key={h} className="text-left pb-3 text-xs font-medium pr-4"
                    style={{ color: 'rgba(255,255,255,0.35)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {soalGenerated.map((s, i) => (
                <tr key={s.no} style={{ borderBottom: i < soalGenerated.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                  <td className="py-3 pr-4 text-xs font-medium text-white">{i + 1}</td>
                  <td className="py-3 pr-4 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Menganalisis fungsi kuadrat</td>
                  <td className="py-3 pr-4 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>Fungsi & Persamaan Kuadrat</td>
                  <td className="py-3 pr-4">
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded"
                      style={{ background: `${dimensiColors[s.dimensi]}15`, color: dimensiColors[s.dimensi] }}>
                      {s.dimensi}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>{s.jenis}</td>
                  <td className="py-3 pr-4">
                    <span className="text-xs px-1.5 py-0.5 rounded"
                      style={{ background: tingkatColors[s.tingkat].bg, color: tingkatColors[s.tingkat].text }}>
                      {s.tingkat}
                    </span>
                  </td>
                  <td className="py-3 text-xs font-medium text-white">{s.no}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'kunci' && (
        <div className="p-5 rounded-2xl"
          style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-sm font-semibold text-white mb-4">Kunci Jawaban</h3>
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 40 }, (_, i) => i + 1).map(n => {
              const found = soalGenerated.find(s => s.no === n);
              return (
                <div key={n} className="p-3 rounded-xl text-center"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="text-xs mb-1" style={{ color: 'rgba(255,255,255,0.3)' }}>{n}</div>
                  <div className="text-sm font-bold" style={{ color: found ? '#3B82F6' : 'rgba(255,255,255,0.6)' }}>
                    {found ? found.kunci : ['A','B','C','D'][(n * 7 + 3) % 4]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AppLayout>
  );
}

const tingkatColors: Record<string, { bg: string; text: string }> = {
  Mudah: { bg: 'rgba(16,185,129,0.1)', text: '#10b981' },
  Sedang: { bg: 'rgba(201,169,110,0.1)', text: '#C9A96E' },
  Sulit: { bg: 'rgba(239,68,68,0.1)', text: '#ef4444' },
};
const dimensiColors: Record<string, string> = {
  C1: '#10b981', C2: '#10b981', C3: '#10b981',
  C4: '#3B82F6', C5: '#3B82F6', C6: '#8b5cf6',
};
