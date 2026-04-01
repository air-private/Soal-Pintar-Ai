import AppLayout from "@/components/layout/AppLayout";
import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "wouter";
import {
  Download, Copy, RefreshCw, Star, ChevronDown, FileText,
  CheckCircle, Sparkles, Printer, Edit3, Image as ImageIcon,
  RotateCcw, Send, CreditCard, ArrowRight
} from "lucide-react";
import { getSoalPaket, saveSoalPaket, SoalIdentitas } from "../lib/settings-store";
import {
  generateSoalDemo, regenerateSoalDemo, generateImageDemo, DemoSoal
} from "../lib/demo-ai";

interface HasilSoalProps { onLogout?: () => void; }

const tingkatColors: Record<string, { bg: string; text: string }> = {
  Mudah: { bg: "rgba(16,185,129,0.1)", text: "#10b981" },
  Sedang: { bg: "rgba(201,169,110,0.1)", text: "#C9A96E" },
  Sulit: { bg: "rgba(239,68,68,0.1)", text: "#ef4444" },
};
const dimensiColors: Record<string, string> = {
  C1: "#10b981", C2: "#10b981", C3: "#10b981",
  C4: "#3B82F6", C5: "#3B82F6", C6: "#8b5cf6",
};

function SoalCard({ soal, index, identitas, onRegenerate, onRegenerateImage }: {
  soal: DemoSoal & { isLoading?: boolean; isImageLoading?: boolean };
  index: number;
  identitas: SoalIdentitas | null;
  onRegenerate: (no: number, catatan: string) => void;
  onRegenerateImage: (no: number) => void;
}) {
  const [showPembahasan, setShowPembahasan] = useState(false);
  const [showRegenPanel, setShowRegenPanel] = useState(false);
  const [showImagePanel, setShowImagePanel] = useState(false);
  const [catatan, setCatatan] = useState("");
  const [copied, setCopied] = useState(false);

  const tc = tingkatColors[soal.tingkat] || tingkatColors.Sedang;
  const dc = dimensiColors[soal.dimensi] || "#3B82F6";

  const handleCopy = () => {
    const text = [`${soal.no}. ${soal.teks}`, ...(soal.opsi || []), soal.kunci !== "—" ? `Kunci: ${soal.kunci}` : ""].filter(Boolean).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (soal.isLoading) {
    return (
      <div className="p-5 rounded-2xl flex items-center gap-4 animate-pulse" style={{ background: "rgba(30,41,59,0.4)", border: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="w-8 h-8 rounded-xl flex-shrink-0" style={{ background: "rgba(59,130,246,0.2)" }} />
        <div className="flex-1 space-y-2">
          <div className="h-3 rounded" style={{ background: "rgba(255,255,255,0.06)", width: "80%" }} />
          <div className="h-3 rounded" style={{ background: "rgba(255,255,255,0.04)", width: "60%" }} />
        </div>
        <div className="flex gap-1">
          {[0, 1, 2].map(i => (
            <span key={i} className={`w-2 h-2 rounded-full bg-blue-400 animate-thinking-${i + 1}`} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(30,41,59,0.5)", border: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: "#3B82F6" }}>{soal.no}</div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.45)", border: "1px solid rgba(255,255,255,0.07)" }}>{soal.jenis}</span>
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: tc.bg, color: tc.text }}>{soal.tingkat}</span>
              <span className="text-xs px-2 py-0.5 rounded font-semibold" style={{ background: `${dc}15`, color: dc, border: `1px solid ${dc}25` }}>{soal.dimensi}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <button onClick={handleCopy} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors" title="Salin soal" style={{ color: copied ? "#10b981" : "rgba(255,255,255,0.3)" }}>
              <Copy size={12} />
            </button>
            {soal.butuhGambar && (
              <button onClick={() => setShowImagePanel(!showImagePanel)} className="p-1.5 rounded-lg hover:bg-amber-500/10 transition-colors" title="Regenerasi gambar" style={{ color: "rgba(201,169,110,0.6)" }}>
                <ImageIcon size={12} />
              </button>
            )}
            <button onClick={() => setShowRegenPanel(!showRegenPanel)} className="p-1.5 rounded-lg hover:bg-blue-500/10 transition-colors" title="Regenerasi soal" style={{ color: showRegenPanel ? "#3B82F6" : "rgba(255,255,255,0.3)" }}>
              <RefreshCw size={12} />
            </button>
          </div>
        </div>

        {/* Question */}
        <p className="text-sm text-white leading-relaxed whitespace-pre-line mb-4">{soal.teks}</p>

        {/* Image */}
        {soal.imageUrl && (
          <div className="mb-4 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <img src={soal.imageUrl} alt={`Ilustrasi soal ${soal.no}`} className="w-full max-h-52 object-cover bg-slate-900" />
            <div className="px-3 py-1.5 flex items-center gap-2" style={{ background: "rgba(0,0,0,0.3)" }}>
              <ImageIcon size={10} style={{ color: "#C9A96E" }} />
              <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.4)" }}>Gambar ilustrasi soal</span>
            </div>
          </div>
        )}
        {soal.isImageLoading && (
          <div className="mb-4 rounded-xl flex items-center justify-center gap-2 py-8" style={{ border: "1px dashed rgba(201,169,110,0.3)", background: "rgba(201,169,110,0.04)" }}>
            <div className="flex gap-1.5">
              {[1, 2, 3].map(i => <span key={i} className={`w-2 h-2 rounded-full bg-amber-500 animate-thinking-${i}`} />)}
            </div>
            <span className="text-xs text-amber-400">AI membuat gambar ilustrasi...</span>
          </div>
        )}

        {/* Options */}
        {soal.opsi && soal.opsi.length > 0 && (
          <div className="space-y-2 mb-4">
            {soal.opsi.map((opt, i) => {
              const label = String.fromCharCode(65 + i);
              const isKunci = label === soal.kunci;
              return (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: isKunci ? "rgba(16,185,129,0.06)" : "rgba(255,255,255,0.02)", border: isKunci ? "1px solid rgba(16,185,129,0.2)" : "1px solid rgba(255,255,255,0.04)" }}>
                  <span className="text-xs font-bold mt-0.5 flex-shrink-0" style={{ color: isKunci ? "#10b981" : "rgba(255,255,255,0.3)" }}>{label}.</span>
                  <span className="text-sm" style={{ color: isKunci ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.5)" }}>{opt.replace(/^[A-E]\.\s*/, "")}</span>
                  {isKunci && <CheckCircle size={12} className="ml-auto mt-0.5 flex-shrink-0" style={{ color: "#10b981" }} />}
                </div>
              );
            })}
          </div>
        )}

        {/* Pembahasan */}
        <button onClick={() => setShowPembahasan(p => !p)} className="flex items-center gap-2 text-xs transition-colors" style={{ color: showPembahasan ? "#3B82F6" : "rgba(255,255,255,0.3)" }}>
          <ChevronDown size={12} className={`transition-transform ${showPembahasan ? "rotate-180" : ""}`} />
          {showPembahasan ? "Sembunyikan" : "Tampilkan"} Pembahasan
        </button>
        {showPembahasan && (
          <div className="mt-3 p-3 rounded-xl" style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.12)" }}>
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles size={11} style={{ color: "#3B82F6" }} />
              <span className="text-[10px] font-semibold" style={{ color: "#3B82F6" }}>Pembahasan AI</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{soal.pembahasan}</p>
          </div>
        )}

        {/* Regen Panel */}
        {showRegenPanel && (
          <div className="mt-4 p-4 rounded-xl" style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.2)" }}>
            <p className="text-xs font-medium text-blue-300 mb-2">Buat Ulang Soal #{soal.no}</p>
            <textarea value={catatan} onChange={e => setCatatan(e.target.value)} placeholder="Catatan perubahan (opsional): misal 'Buat lebih kontekstual', 'Ganti topik ke persamaan linear', 'Tingkatkan kesulitan'..." rows={2} className="w-full bg-slate-900/60 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none" />
            <div className="flex gap-2 mt-2">
              <button onClick={() => { onRegenerate(soal.no, catatan || "Buat soal baru yang berbeda."); setShowRegenPanel(false); setCatatan(""); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 transition-colors">
                <Send size={10} /> Buat Ulang
              </button>
              <button onClick={() => setShowRegenPanel(false)} className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white transition-colors">Batal</button>
            </div>
          </div>
        )}

        {/* Image Regen Panel */}
        {showImagePanel && (
          <div className="mt-4 p-4 rounded-xl" style={{ background: "rgba(201,169,110,0.05)", border: "1px solid rgba(201,169,110,0.2)" }}>
            <p className="text-xs font-medium text-amber-300 mb-2">Regenerasi Gambar Soal #{soal.no}</p>
            <p className="text-xs text-slate-400 mb-3">AI akan membuat gambar ilustrasi baru untuk soal ini berdasarkan konteks soal.</p>
            <div className="flex gap-2">
              <button onClick={() => { onRegenerateImage(soal.no); setShowImagePanel(false); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-amber-900 bg-amber-400 hover:bg-amber-300 transition-colors">
                <ImageIcon size={10} /> Buat Ulang Gambar
              </button>
              <button onClick={() => setShowImagePanel(false)} className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white transition-colors">Batal</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function KartuSoal({ soal }: { soal: DemoSoal }) {
  const tc = tingkatColors[soal.tingkat] || tingkatColors.Sedang;
  const dc = dimensiColors[soal.dimensi] || "#3B82F6";
  return (
    <div className="p-5 rounded-2xl break-inside-avoid" style={{ background: "rgba(30,41,59,0.5)", border: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="flex items-center justify-between mb-3 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white" style={{ background: "#3B82F6" }}>{soal.no}</div>
          <div>
            <div className="text-[10px] font-semibold text-white">{soal.jenis}</div>
            <div className="text-[9px]" style={{ color: "rgba(255,255,255,0.3)" }}>Kartu Soal</div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: tc.bg, color: tc.text }}>{soal.tingkat}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded font-bold" style={{ background: `${dc}15`, color: dc }}>{soal.dimensi}</span>
        </div>
      </div>
      <p className="text-xs text-white leading-relaxed mb-3">{soal.teks}</p>
      {soal.opsi.length > 0 && (
        <div className="space-y-1.5 mb-3">
          {soal.opsi.map((o, i) => (
            <div key={i} className="flex gap-2 text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
              <span className="font-medium flex-shrink-0" style={{ color: "rgba(255,255,255,0.35)" }}>{String.fromCharCode(65 + i)}.</span>
              <span>{o.replace(/^[A-E]\.\s*/, "")}</span>
            </div>
          ))}
        </div>
      )}
      <div className="pt-2 flex items-center gap-2" style={{ borderTop: "1px dashed rgba(255,255,255,0.06)" }}>
        <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.25)" }}>Kunci:</span>
        <span className="text-xs font-bold" style={{ color: "#10b981" }}>{soal.kunci}</span>
      </div>
    </div>
  );
}

export default function HasilSoalPage({ onLogout }: HasilSoalProps) {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<"soal" | "kisi" | "kunci" | "kartu">("soal");
  const [soalList, setSoalList] = useState<(DemoSoal & { isLoading?: boolean; isImageLoading?: boolean })[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState("");
  const [generationDone, setGenerationDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const generatingRef = useRef(false);
  const paket = getSoalPaket();

  const totalSoal = paket.bagianList.reduce((s, b) => s + b.mudah + b.sedang + b.sulit, 0);

  const addOrUpdateSoal = useCallback((soal: DemoSoal) => {
    setSoalList(prev => {
      const idx = prev.findIndex(s => s.no === soal.no);
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = soal;
        return next;
      }
      return [...prev.filter(s => !s.isLoading || s.no !== soal.no), soal];
    });
  }, []);

  const generateSoal = useCallback(async () => {
    if (generatingRef.current) return;
    if (!paket.identitas || paket.bagianList.length === 0) return;

    generatingRef.current = true;
    setIsGenerating(true);
    setGenerationDone(false);
    setProgress("Mempersiapkan...");

    const placeholders = Array.from({ length: totalSoal }, (_, i) => ({
      no: i + 1, jenis: "", tingkat: "", dimensi: "", teks: "", opsi: [], kunci: "", pembahasan: "", butuhGambar: false, isLoading: true,
    }));
    setSoalList(placeholders);

    try {
      const result = await generateSoalDemo(
        paket.identitas,
        paket.bagianList,
        (msg) => setProgress(msg),
        (soal) => addOrUpdateSoal(soal),
      );
      setSoalList(result);
      saveSoalPaket({ soalGenerated: result, generatedAt: new Date().toISOString() });
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
      setGenerationDone(true);
      setProgress("");
      generatingRef.current = false;
    }
  }, [paket, totalSoal, addOrUpdateSoal]);

  useEffect(() => {
    const stored = getSoalPaket();
    if (stored.soalGenerated && stored.soalGenerated.length > 0) {
      setSoalList(stored.soalGenerated as any);
      setGenerationDone(true);
    } else if (stored.identitas && stored.bagianList.length > 0) {
      generateSoal();
    }
  }, []);

  const handleRegenerate = async (no: number, catatan: string) => {
    const existing = soalList.find(s => s.no === no);
    if (!existing) return;
    setSoalList(prev => prev.map(s => s.no === no ? { ...s, isLoading: true } : s));
    const updated = await regenerateSoalDemo(existing, catatan, paket.identitas?.mapel || "umum", (msg) => setProgress(msg));
    setSoalList(prev => {
      const next = prev.map(s => s.no === no ? { ...updated, isLoading: false } : s);
      saveSoalPaket({ soalGenerated: next });
      return next;
    });
    setProgress("");
  };

  const handleRegenerateImage = async (no: number) => {
    const soal = soalList.find(s => s.no === no);
    if (!soal) return;
    setSoalList(prev => prev.map(s => s.no === no ? { ...s, isImageLoading: true } : s));
    const url = await generateImageDemo(soal, "", (msg) => setProgress(msg));
    setSoalList(prev => {
      const next = prev.map(s => s.no === no ? { ...s, imageUrl: url, isImageLoading: false } : s);
      saveSoalPaket({ soalGenerated: next });
      return next;
    });
    setProgress("");
  };

  const handleCopyAll = () => {
    const text = soalList.map(s =>
      [`${s.no}. [${s.jenis}|${s.tingkat}|${s.dimensi}]`, s.teks, ...(s.opsi || []), s.kunci !== "—" ? `Kunci: ${s.kunci}` : "", `Pembahasan: ${s.pembahasan}`, "---"].filter(Boolean).join("\n")
    ).join("\n\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const doneSoal = soalList.filter(s => !s.isLoading);
  const identitasShort = paket.identitas ? `${paket.identitas.mapel} ${paket.identitas.kelas} — ${paket.identitas.namaAsesmen || "Asesmen"}` : "Naskah Soal";

  return (
    <AppLayout title="Hasil Soal" subtitle="Naskah Soal AI" onLogout={onLogout}>
      {/* Header */}
      <div className="mb-5 p-5 rounded-2xl relative overflow-hidden" style={{ background: isGenerating ? "linear-gradient(135deg,rgba(59,130,246,0.1),rgba(30,41,59,0.5))" : "linear-gradient(135deg,rgba(16,185,129,0.08),rgba(59,130,246,0.06))", border: isGenerating ? "1px solid rgba(59,130,246,0.25)" : "1px solid rgba(16,185,129,0.15)" }}>
        <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-5"><Sparkles size={64} className="text-green-400" /></div>

        {isGenerating ? (
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              {[1, 2, 3].map(i => <span key={i} className={`w-2.5 h-2.5 rounded-full bg-blue-400 animate-thinking-${i}`} />)}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">AI sedang membuat naskah soal...</p>
              <p className="text-xs text-slate-400 mt-0.5">{progress}</p>
            </div>
            <div className="ml-auto text-right">
              <div className="text-xs text-slate-500">{doneSoal.length}/{totalSoal} soal</div>
              <div className="w-24 h-1 rounded-full mt-1" style={{ background: "rgba(255,255,255,0.08)" }}>
                <div className="h-full rounded-full bg-blue-500 transition-all duration-300" style={{ width: `${totalSoal ? (doneSoal.length / totalSoal) * 100 : 0}%` }} />
              </div>
            </div>
          </div>
        ) : generationDone && doneSoal.length > 0 ? (
          <div className="flex items-start justify-between relative">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle size={14} style={{ color: "#10b981" }} />
                <span className="text-xs font-semibold" style={{ color: "#10b981" }}>{doneSoal.length} soal berhasil dibuat oleh AI</span>
              </div>
              <h2 className="text-lg font-bold text-white mb-1">{identitasShort}</h2>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                {paket.identitas?.natuanPendidikan || "Institusi Pendidikan"} · {paket.identitas?.fase} · {doneSoal.length} butir soal
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button onClick={() => { saveSoalPaket({ soalGenerated: [] }); generateSoal(); }} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}>
                <RefreshCw size={11} /> Buat Ulang
              </button>
              <button onClick={handleCopyAll} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: copied ? "#10b981" : "rgba(255,255,255,0.5)" }}>
                <Copy size={11} /> {copied ? "Tersalin!" : "Salin Semua"}
              </button>
              <button onClick={() => window.print()} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white" style={{ background: "linear-gradient(135deg,#3B82F6,#2563eb)", boxShadow: "0 2px 12px rgba(59,130,246,0.2)" }}>
                <Printer size={11} /> Cetak / Export
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}>
              <Sparkles size={18} style={{ color: "#3B82F6" }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Belum ada soal yang dibuat</p>
              <p className="text-xs text-slate-400 mt-0.5">Lengkapi identitas dan teknis soal terlebih dahulu</p>
            </div>
            <button onClick={() => navigate("/identitas-soal")} className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white" style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.3)" }}>
              Buat Soal Baru <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>

      {/* Progress banner if regenerating */}
      {!isGenerating && progress && (
        <div className="mb-3 px-4 py-2.5 rounded-xl flex items-center gap-2" style={{ background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.15)" }}>
          <div className="flex gap-1">{[1,2,3].map(i=><span key={i} className={`w-1.5 h-1.5 rounded-full bg-blue-400 animate-thinking-${i}`}/>)}</div>
          <span className="text-xs text-blue-300">{progress}</span>
        </div>
      )}

      {/* Tabs */}
      {doneSoal.length > 0 && (
        <div className="flex gap-1 mb-5 p-1 rounded-xl flex-wrap" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", width: "fit-content" }}>
          {[
            { key: "soal", label: "Naskah Soal", icon: FileText },
            { key: "kisi", label: "Kisi-Kisi", icon: CheckCircle },
            { key: "kunci", label: "Kunci Jawaban", icon: Star },
            { key: "kartu", label: "Kartu Soal", icon: CreditCard },
          ].map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => setActiveTab(key as any)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200" style={{ background: activeTab === key ? "rgba(59,130,246,0.15)" : "transparent", color: activeTab === key ? "#3B82F6" : "rgba(255,255,255,0.4)", border: activeTab === key ? "1px solid rgba(59,130,246,0.25)" : "1px solid transparent" }}>
              <Icon size={11} />{label}
            </button>
          ))}
        </div>
      )}

      {/* Naskah Soal */}
      {activeTab === "soal" && (
        <div className="space-y-4">
          {soalList.map((soal, i) => (
            <SoalCard key={soal.no} soal={soal} index={i} identitas={paket.identitas} onRegenerate={handleRegenerate} onRegenerateImage={handleRegenerateImage} />
          ))}
        </div>
      )}

      {/* Kisi-Kisi */}
      {activeTab === "kisi" && doneSoal.length > 0 && (
        <div className="p-5 rounded-2xl overflow-x-auto" style={{ background: "rgba(30,41,59,0.5)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Kisi-Kisi Soal</h3>
            <button onClick={() => window.print()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)" }}>
              <Download size={11} /> Export
            </button>
          </div>
          <table className="w-full text-sm min-w-[700px]">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["No", "Capaian Pembelajaran", "Materi", "Dimensi Kognitif", "Indikator Soal", "Bentuk Soal", "Tingkat", "No. Soal"].map(h => (
                  <th key={h} className="text-left pb-3 pr-4 text-xs font-medium" style={{ color: "rgba(255,255,255,0.35)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {doneSoal.map((s, i) => (
                <tr key={s.no} style={{ borderBottom: i < doneSoal.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                  <td className="py-3 pr-4 text-xs font-medium text-white">{i + 1}</td>
                  <td className="py-3 pr-4 text-xs max-w-[150px]" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {paket.identitas?.capaianPembelajaran?.slice(0, 50) || "Sesuai CP Kurikulum Merdeka"}
                    {(paket.identitas?.capaianPembelajaran?.length || 0) > 50 ? "..." : ""}
                  </td>
                  <td className="py-3 pr-4 text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{paket.identitas?.topikMateri?.slice(0, 30) || paket.identitas?.mapel || "—"}</td>
                  <td className="py-3 pr-4">
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded" style={{ background: `${dimensiColors[s.dimensi] || "#3B82F6"}15`, color: dimensiColors[s.dimensi] || "#3B82F6" }}>{s.dimensi}</span>
                  </td>
                  <td className="py-3 pr-4 text-xs max-w-[160px]" style={{ color: "rgba(255,255,255,0.45)" }}>Peserta didik dapat {s.dimensi === "C1" ? "mengingat" : s.dimensi === "C2" ? "memahami" : s.dimensi === "C3" ? "menerapkan" : s.dimensi === "C4" ? "menganalisis" : s.dimensi === "C5" ? "mengevaluasi" : "mencipta"} konsep dalam {paket.identitas?.mapel || "materi"}</td>
                  <td className="py-3 pr-4 text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{s.jenis}</td>
                  <td className="py-3 pr-4">
                    <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: (tingkatColors[s.tingkat] || tingkatColors.Sedang).bg, color: (tingkatColors[s.tingkat] || tingkatColors.Sedang).text }}>{s.tingkat}</span>
                  </td>
                  <td className="py-3 text-xs font-medium text-white">{s.no}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Kunci Jawaban */}
      {activeTab === "kunci" && doneSoal.length > 0 && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl" style={{ background: "rgba(30,41,59,0.5)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Kunci Jawaban & Pedoman Penskoran</h3>
              <button onClick={handleCopyAll} className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300">
                <Copy size={11} /> Salin semua
              </button>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-10 gap-2 mb-6">
              {doneSoal.map(s => (
                <div key={s.no} className="p-3 rounded-xl text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.3)" }}>{s.no}</div>
                  <div className="text-sm font-bold" style={{ color: s.kunci === "—" ? "rgba(255,255,255,0.4)" : "#3B82F6" }}>{s.kunci}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl" style={{ background: "rgba(30,41,59,0.5)", border: "1px solid rgba(255,255,255,0.06)" }}>
            <h3 className="text-sm font-semibold text-white mb-4">Pembahasan Lengkap</h3>
            <div className="space-y-4">
              {doneSoal.map(s => (
                <div key={s.no} className="flex gap-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", paddingBottom: "1rem" }}>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "#3B82F6", marginTop: "2px" }}>{s.no}</div>
                  <div>
                    <p className="text-xs text-white mb-1 font-medium">{s.teks.slice(0, 80)}{s.teks.length > 80 ? "..." : ""}</p>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-bold" style={{ color: "#10b981" }}>Kunci: {s.kunci}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: (tingkatColors[s.tingkat] || tingkatColors.Sedang).bg, color: (tingkatColors[s.tingkat] || tingkatColors.Sedang).text }}>{s.tingkat}</span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>{s.pembahasan}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Kartu Soal */}
      {activeTab === "kartu" && doneSoal.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Kartu Soal</h3>
              <p className="text-xs text-slate-500 mt-0.5">{doneSoal.length} kartu soal siap cetak</p>
            </div>
            <button onClick={() => window.print()} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white" style={{ background: "linear-gradient(135deg,#3B82F6,#2563eb)" }}>
              <Printer size={11} /> Cetak Kartu Soal
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {doneSoal.map(s => <KartuSoal key={s.no} soal={s} />)}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
