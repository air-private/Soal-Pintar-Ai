import AppLayout from "@/components/layout/AppLayout";
import { useState } from "react";
import { Plus, Trash2, ArrowRight, ChevronDown, Sparkles, Zap, Image as ImageIcon, CheckSquare } from "lucide-react";
import { useLocation } from "wouter";

interface TeknisSoalProps {
  onLogout?: () => void;
}

type JenisSoal = {
  id: string;
  kategori: string;
  nama: string;
};

const jenisSoalList: JenisSoal[] = [
  { id: "pg", kategori: "Soal Objektif", nama: "Pilihan Ganda" },
  { id: "pgk", kategori: "Soal Objektif", nama: "Pilihan Ganda Kompleks" },
  { id: "bs", kategori: "Soal Objektif", nama: "Benar – Salah" },
  { id: "mj", kategori: "Soal Objektif", nama: "Menjodohkan" },
  { id: "is", kategori: "Soal Objektif", nama: "Isian Singkat" },
  { id: "js", kategori: "Soal Objektif", nama: "Jawaban Singkat" },
  { id: "uraian", kategori: "Soal Subjektif", nama: "Uraian (Essay)" },
  { id: "stimulus", kategori: "HOTS & Konteks", nama: "Soal Berbasis Stimulus" },
  { id: "kasus", kategori: "HOTS & Konteks", nama: "Studi Kasus" },
  { id: "hots", kategori: "HOTS & Konteks", nama: "Soal Analisis/Evaluasi/Kreasi (HOTS)" },
  { id: "pgb", kategori: "Alternatif/Inovatif", nama: "Pilihan Ganda Beralasan" },
  { id: "tabel", kategori: "Alternatif/Inovatif", nama: "Isian Berbasis Tabel/Diagram" },
  { id: "rtt", kategori: "Alternatif/Inovatif", nama: "Respon Terbuka Terbatas" },
];

const dimensiKognitif = [
  { id: "c1", level: "LOTS", label: "C1 – Mengingat", color: '#10b981' },
  { id: "c2", level: "LOTS", label: "C2 – Memahami", color: '#10b981' },
  { id: "c3", level: "LOTS", label: "C3 – Menerapkan", color: '#10b981' },
  { id: "c4", level: "HOTS", label: "C4 – Menganalisis", color: '#3B82F6' },
  { id: "c5", level: "HOTS", label: "C5 – Mengevaluasi", color: '#3B82F6' },
  { id: "c6", level: "HOTS", label: "C6 – Mencipta", color: '#8b5cf6' },
];

type BagianSoal = {
  id: string;
  jenis: string;
  mudah: number;
  sedang: number;
  sulit: number;
  opsiJawaban: number;
  dimensi: string[];
  gambar: boolean;
};

function BagianCard({ bagian, onRemove, onChange }: {
  bagian: BagianSoal;
  onRemove: () => void;
  onChange: (b: BagianSoal) => void;
}) {
  const jenis = jenisSoalList.find(j => j.id === bagian.jenis);
  const hasPilihan = ['pg', 'pgk', 'pgb', 'bs'].includes(bagian.jenis);

  const toggleDimensi = (id: string) => {
    const next = bagian.dimensi.includes(id)
      ? bagian.dimensi.filter(d => d !== id)
      : [...bagian.dimensi, id];
    onChange({ ...bagian, dimensi: next });
  };

  return (
    <div className="p-4 rounded-xl animate-fade-in"
      style={{ background: 'rgba(30,41,59,0.6)', border: '1px solid rgba(59,130,246,0.15)' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-medium px-2 py-0.5 rounded"
            style={{ background: 'rgba(59,130,246,0.1)', color: '#3B82F6', border: '1px solid rgba(59,130,246,0.2)' }}>
            {jenis?.kategori}
          </span>
          <h4 className="text-sm font-semibold text-white mt-1">{jenis?.nama}</h4>
        </div>
        <button onClick={onRemove} className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
          style={{ color: 'rgba(255,255,255,0.25)' }}>
          <Trash2 size={13} />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { key: "mudah", label: "Mudah", color: '#10b981' },
          { key: "sedang", label: "Sedang", color: '#C9A96E' },
          { key: "sulit", label: "Sulit", color: '#ef4444' },
        ].map(({ key, label, color }) => (
          <div key={key}>
            <label className="block text-[10px] font-medium mb-1.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
              {label}
            </label>
            <div className="flex items-center">
              <button onClick={() => onChange({ ...bagian, [key]: Math.max(0, (bagian as any)[key] - 1) })}
                className="w-7 h-7 rounded-l-lg flex items-center justify-center text-sm font-bold transition-colors hover:bg-white/10"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color }}>
                −
              </button>
              <div className="w-10 h-7 flex items-center justify-center text-xs font-semibold"
                style={{ background: 'rgba(255,255,255,0.06)', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'white' }}>
                {(bagian as any)[key]}
              </div>
              <button onClick={() => onChange({ ...bagian, [key]: (bagian as any)[key] + 1 })}
                className="w-7 h-7 rounded-r-lg flex items-center justify-center text-sm font-bold transition-colors hover:bg-white/10"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color }}>
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Opsi jawaban */}
      {hasPilihan && (
        <div className="mb-4">
          <label className="block text-[10px] font-medium mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Jumlah Opsi Jawaban
          </label>
          <div className="flex gap-2">
            {[3, 4, 5].map(n => (
              <button key={n} onClick={() => onChange({ ...bagian, opsiJawaban: n })}
                className="w-9 h-7 rounded-lg text-xs font-semibold transition-all duration-200"
                style={{
                  background: bagian.opsiJawaban === n ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.04)',
                  border: bagian.opsiJawaban === n ? '1px solid rgba(59,130,246,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  color: bagian.opsiJawaban === n ? '#3B82F6' : 'rgba(255,255,255,0.35)',
                }}>
                {n}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dimensi kognitif */}
      <div className="mb-3">
        <label className="block text-[10px] font-medium mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Dimensi Kognitif
        </label>
        <div className="flex flex-wrap gap-1.5">
          {dimensiKognitif.map(d => (
            <button key={d.id} onClick={() => toggleDimensi(d.id)}
              className="px-2 py-1 rounded text-[10px] font-medium transition-all duration-150"
              style={{
                background: bagian.dimensi.includes(d.id) ? `${d.color}18` : 'rgba(255,255,255,0.03)',
                border: bagian.dimensi.includes(d.id) ? `1px solid ${d.color}50` : '1px solid rgba(255,255,255,0.07)',
                color: bagian.dimensi.includes(d.id) ? d.color : 'rgba(255,255,255,0.3)',
              }}>
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gambar */}
      <button onClick={() => onChange({ ...bagian, gambar: !bagian.gambar })}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-all duration-150"
        style={{
          background: bagian.gambar ? 'rgba(201,169,110,0.1)' : 'rgba(255,255,255,0.03)',
          border: bagian.gambar ? '1px solid rgba(201,169,110,0.3)' : '1px solid rgba(255,255,255,0.07)',
          color: bagian.gambar ? '#C9A96E' : 'rgba(255,255,255,0.3)',
        }}>
        <ImageIcon size={11} />
        Tambah Gambar di Naskah Soal
        {bagian.gambar && <CheckSquare size={11} />}
      </button>
    </div>
  );
}

export default function TeknisSoalPage({ onLogout }: TeknisSoalProps) {
  const [, navigate] = useLocation();
  const [selectedJenis, setSelectedJenis] = useState("");
  const [bagianList, setBagianList] = useState<BagianSoal[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const addBagian = () => {
    if (!selectedJenis) return;
    const newBagian: BagianSoal = {
      id: Date.now().toString(),
      jenis: selectedJenis,
      mudah: 5, sedang: 10, sulit: 5,
      opsiJawaban: 4,
      dimensi: ["c1"],
      gambar: false,
    };
    setBagianList(p => [...p, newBagian]);
    setSelectedJenis("");
  };

  const removeBagian = (id: string) => setBagianList(p => p.filter(b => b.id !== id));
  const updateBagian = (id: string, b: BagianSoal) => setBagianList(p => p.map(x => x.id === id ? b : x));

  const totalSoal = bagianList.reduce((acc, b) => acc + b.mudah + b.sedang + b.sulit, 0);

  const handleGenerate = () => {
    import("../lib/settings-store").then(({ saveSoalPaket, getSettings }) => {
      const settings = getSettings();
      if (!settings.apiKey) {
        alert("API Key belum dikonfigurasi. Silakan masuk ke Pengaturan terlebih dahulu.");
        navigate("/pengaturan");
        return;
      }
      const bagianForStore = bagianList.map(b => ({
        ...b,
        dimensi: b.dimensi.map(d => d.toUpperCase().replace("c", "C")),
      }));
      saveSoalPaket({ bagianList: bagianForStore, soalGenerated: [] });
      navigate("/hasil-soal");
    });
  };

  const kategoris = Array.from(new Set(jenisSoalList.map(j => j.kategori)));

  return (
    <AppLayout title="Teknis Soal" subtitle="Spesifikasi Butir Soal" onLogout={onLogout}>
      <div className="max-w-4xl mx-auto">
        {/* Progress steps */}
        <div className="mb-6 p-4 rounded-xl flex items-center gap-4"
          style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          {[
            { step: 1, label: "Identitas Soal", done: true },
            { step: 2, label: "Teknis Soal", active: true },
            { step: 3, label: "Buat Naskah", active: false },
          ].map(({ step, label, done, active }, i) => (
            <div key={step} className="flex items-center gap-2">
              {i > 0 && <div className="h-px w-8" style={{ background: 'rgba(255,255,255,0.08)' }} />}
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: done ? '#10b981' : active ? '#3B82F6' : 'rgba(255,255,255,0.05)',
                    color: (done || active) ? 'white' : 'rgba(255,255,255,0.25)',
                  }}>
                  {done ? '✓' : step}
                </div>
                <span className="text-xs font-medium"
                  style={{ color: (done || active) ? 'white' : 'rgba(255,255,255,0.3)' }}>
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          {/* Left: Add bagian */}
          <div className="xl:col-span-1 space-y-4">
            <div className="p-5 rounded-2xl"
              style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 className="text-sm font-semibold text-white mb-4">Tambah Bagian Soal</h3>
              
              <div className="mb-3">
                <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  Jenis Soal
                </label>
                <div className="relative">
                  <select
                    value={selectedJenis}
                    onChange={e => setSelectedJenis(e.target.value)}
                    className="w-full appearance-none px-3 py-2.5 pr-8 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: selectedJenis ? 'white' : 'rgba(255,255,255,0.25)',
                    }}>
                    <option value="" disabled hidden>Pilih jenis soal...</option>
                    {kategoris.map(k => (
                      <optgroup key={k} label={k} style={{ color: 'rgba(255,255,255,0.5)' }}>
                        {jenisSoalList.filter(j => j.kategori === k).map(j => (
                          <option key={j.id} value={j.id} style={{ background: '#0B1120', color: 'white' }}>
                            {j.nama}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: 'rgba(255,255,255,0.3)' }} />
                </div>
              </div>

              <button
                onClick={addBagian}
                disabled={!selectedJenis}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: selectedJenis ? 'rgba(59,130,246,0.12)' : 'rgba(255,255,255,0.03)',
                  border: selectedJenis ? '1px solid rgba(59,130,246,0.3)' : '1px solid rgba(255,255,255,0.06)',
                  color: selectedJenis ? '#3B82F6' : 'rgba(255,255,255,0.2)',
                  cursor: selectedJenis ? 'pointer' : 'not-allowed',
                }}>
                <Plus size={14} />
                Tambah ke Struktur
              </button>
            </div>

            {/* Summary */}
            {bagianList.length > 0 && (
              <div className="p-4 rounded-xl"
                style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h4 className="text-xs font-semibold text-white mb-3">Struktur Paket Soal</h4>
                <div className="space-y-2 mb-4">
                  {bagianList.map((b, i) => {
                    const jenis = jenisSoalList.find(j => j.id === b.jenis);
                    const total = b.mudah + b.sedang + b.sulit;
                    return (
                      <div key={b.id} className="flex items-center justify-between">
                        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
                          {i + 1}. {jenis?.nama}
                        </span>
                        <span className="text-xs font-semibold text-white">{total} soal</span>
                      </div>
                    );
                  })}
                </div>
                <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span className="text-xs font-semibold text-white">Total</span>
                  <span className="text-sm font-bold" style={{ color: '#3B82F6' }}>{totalSoal} soal</span>
                </div>
              </div>
            )}
          </div>

          {/* Right: Bagian cards */}
          <div className="xl:col-span-2 space-y-3">
            {bagianList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 rounded-2xl"
                style={{ border: '1px dashed rgba(255,255,255,0.08)', background: 'rgba(30,41,59,0.2)' }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                  style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.12)' }}>
                  <Zap size={20} style={{ color: '#3B82F6' }} />
                </div>
                <p className="text-sm font-medium text-white mb-1">Belum ada bagian soal</p>
                <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Pilih jenis soal dan klik tambah untuk memulai</p>
              </div>
            ) : (
              <>
                {bagianList.map((b) => (
                  <BagianCard
                    key={b.id}
                    bagian={b}
                    onRemove={() => removeBagian(b.id)}
                    onChange={(updated) => updateBagian(b.id, updated)}
                  />
                ))}
              </>
            )}

            {/* Generate button */}
            {bagianList.length > 0 && (
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl text-sm font-semibold text-white transition-all duration-200 mt-2"
                style={{
                  background: isGenerating 
                    ? 'rgba(59,130,246,0.4)' 
                    : 'linear-gradient(135deg, #3B82F6, #2563eb)',
                  boxShadow: isGenerating ? 'none' : '0 4px 24px rgba(59,130,246,0.25)',
                }}>
                {isGenerating ? (
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-white/60 animate-thinking-1" />
                      <span className="w-2 h-2 rounded-full bg-white/60 animate-thinking-2" />
                      <span className="w-2 h-2 rounded-full bg-white/60 animate-thinking-3" />
                    </div>
                    <span>AI sedang membuat soal...</span>
                  </div>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Buat Naskah Soal dengan AI</span>
                    <span className="text-xs font-normal opacity-70">({totalSoal} soal)</span>
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
