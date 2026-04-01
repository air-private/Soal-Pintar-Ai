import AppLayout from "@/components/layout/AppLayout";
import { useState, useEffect, useCallback, useRef } from "react";
import { useLocation } from "wouter";
import {
  Download, Copy, RefreshCw, Star, ChevronDown, FileText,
  CheckCircle, Sparkles, Printer, Edit3, Image as ImageIcon,
  AlertCircle, RotateCcw, X, Send, Settings
} from "lucide-react";
import {
  getSoalPaket, saveSoalPaket, getSettings, SoalGenerated, SoalIdentitas, BagianSoal
} from "../lib/settings-store";
import {
  generateTextComplete,
  generateImage,
  buildSoalSystemPrompt,
  buildSoalPrompt,
  buildRegeneratePrompt,
  buildImagePrompt,
  parseSoalFromResponse,
} from "../lib/openrouter";

interface HasilSoalProps {
  onLogout?: () => void;
}

const tingkatColors: Record<string, { bg: string; text: string }> = {
  Mudah: { bg: "rgba(16,185,129,0.1)", text: "#10b981" },
  Sedang: { bg: "rgba(201,169,110,0.1)", text: "#C9A96E" },
  Sulit: { bg: "rgba(239,68,68,0.1)", text: "#ef4444" },
};
const dimensiColors: Record<string, string> = {
  C1: "#10b981", C2: "#10b981", C3: "#10b981",
  C4: "#3B82F6", C5: "#3B82F6", C6: "#8b5cf6",
};

function SoalCard({
  soal,
  identitas,
  onRegenerate,
  onRegenerateImage,
  onCopy,
}: {
  soal: SoalGenerated;
  identitas: SoalIdentitas | null;
  onRegenerate: (no: number, catatan: string) => void;
  onRegenerateImage: (no: number, catatan: string) => void;
  onCopy: (soal: SoalGenerated) => void;
}) {
  const [showPembahasan, setShowPembahasan] = useState(false);
  const [showRegenPanel, setShowRegenPanel] = useState(false);
  const [showImagePanel, setShowImagePanel] = useState(false);
  const [regenCatatan, setRegenCatatan] = useState("");
  const [imageCatatan, setImageCatatan] = useState("");
  const settings = getSettings();

  const tingkat = tingkatColors[soal.tingkat] || tingkatColors["Sedang"];
  const dimColor = dimensiColors[soal.dimensi] || "#3B82F6";

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: soal.error
          ? "rgba(239,68,68,0.04)"
          : "rgba(30,41,59,0.5)",
        border: soal.error
          ? "1px solid rgba(239,68,68,0.2)"
          : "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Loading overlay */}
      {soal.isLoading && (
        <div className="p-6 flex flex-col items-center justify-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-thinking-1" />
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-thinking-2" />
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-thinking-3" />
          </div>
          <p className="text-xs text-slate-400">AI sedang membuat soal...</p>
        </div>
      )}

      {/* Error state */}
      {soal.error && !soal.isLoading && (
        <div className="p-5">
          <div className="flex items-start gap-3">
            <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-red-300 font-medium">Gagal membuat soal #{soal.no}</p>
              <p className="text-xs text-red-400/70 mt-1">{soal.error}</p>
              <button
                onClick={() => onRegenerate(soal.no, "Buat ulang soal yang sama.")}
                className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-300 border border-red-500/30 hover:bg-red-500/10 transition-colors"
              >
                <RotateCcw size={11} /> Coba lagi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Normal soal */}
      {!soal.isLoading && !soal.error && soal.teks && (
        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                style={{ background: "#3B82F6" }}
              >
                {soal.no}
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    color: "rgba(255,255,255,0.45)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {soal.jenis}
                </span>
                <span
                  className="text-xs px-2 py-0.5 rounded"
                  style={{ background: tingkat.bg, color: tingkat.text }}
                >
                  {soal.tingkat}
                </span>
                <span
                  className="text-xs px-2 py-0.5 rounded font-semibold"
                  style={{
                    background: `${dimColor}15`,
                    color: dimColor,
                    border: `1px solid ${dimColor}25`,
                  }}
                >
                  {soal.dimensi}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={() => onCopy(soal)}
                className="p-1.5 rounded-lg hover:bg-white/8 transition-colors"
                title="Salin soal"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                <Copy size={12} />
              </button>
              {soal.butuhGambar && settings.enableImageGeneration && (
                <button
                  onClick={() => setShowImagePanel(!showImagePanel)}
                  className="p-1.5 rounded-lg hover:bg-amber-500/10 transition-colors"
                  title="Regenerasi gambar"
                  style={{ color: "rgba(201,169,110,0.6)" }}
                >
                  <ImageIcon size={12} />
                </button>
              )}
              <button
                onClick={() => setShowRegenPanel(!showRegenPanel)}
                className="p-1.5 rounded-lg hover:bg-blue-500/10 transition-colors"
                title="Regenerasi soal"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                <RefreshCw size={12} />
              </button>
            </div>
          </div>

          {/* Question text */}
          <p className="text-sm text-white leading-relaxed whitespace-pre-line mb-4">
            {soal.teks}
          </p>

          {/* Image */}
          {soal.imageUrl && (
            <div className="mb-4 rounded-xl overflow-hidden border border-slate-700/50">
              <img
                src={soal.imageUrl}
                alt={`Gambar soal ${soal.no}`}
                className="w-full max-h-64 object-contain bg-slate-900"
              />
            </div>
          )}
          {soal.isImageLoading && (
            <div
              className="mb-4 rounded-xl flex items-center justify-center gap-2 py-8"
              style={{
                border: "1px dashed rgba(201,169,110,0.3)",
                background: "rgba(201,169,110,0.04)",
              }}
            >
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-thinking-1" />
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-thinking-2" />
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-thinking-3" />
              </div>
              <span className="text-xs text-amber-400">Membuat gambar...</span>
            </div>
          )}

          {/* Options */}
          {soal.opsi && soal.opsi.length > 0 && (
            <div className="space-y-2 mb-4">
              {soal.opsi.map((opt, i) => {
                const label = String.fromCharCode(65 + i);
                const isKunci = label === soal.kunci;
                return (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-lg"
                    style={{
                      background: isKunci
                        ? "rgba(16,185,129,0.06)"
                        : "rgba(255,255,255,0.02)",
                      border: isKunci
                        ? "1px solid rgba(16,185,129,0.2)"
                        : "1px solid rgba(255,255,255,0.04)",
                    }}
                  >
                    <span
                      className="text-xs font-bold mt-0.5 flex-shrink-0"
                      style={{ color: isKunci ? "#10b981" : "rgba(255,255,255,0.3)" }}
                    >
                      {label}.
                    </span>
                    <span
                      className="text-sm"
                      style={{
                        color: isKunci
                          ? "rgba(255,255,255,0.8)"
                          : "rgba(255,255,255,0.5)",
                      }}
                    >
                      {opt.replace(/^[A-E]\.\s*/, "")}
                    </span>
                    {isKunci && (
                      <CheckCircle
                        size={12}
                        className="ml-auto mt-0.5 flex-shrink-0"
                        style={{ color: "#10b981" }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Pembahasan */}
          <button
            onClick={() => setShowPembahasan((p) => !p)}
            className="flex items-center gap-2 text-xs transition-colors"
            style={{ color: showPembahasan ? "#3B82F6" : "rgba(255,255,255,0.3)" }}
          >
            <ChevronDown
              size={12}
              className={`transition-transform ${showPembahasan ? "rotate-180" : ""}`}
            />
            {showPembahasan ? "Sembunyikan" : "Tampilkan"} Pembahasan
          </button>

          {showPembahasan && (
            <div
              className="mt-3 p-3 rounded-xl"
              style={{
                background: "rgba(59,130,246,0.06)",
                border: "1px solid rgba(59,130,246,0.12)",
              }}
            >
              <div className="flex items-center gap-1.5 mb-2">
                <Sparkles size={11} style={{ color: "#3B82F6" }} />
                <span
                  className="text-[10px] font-semibold"
                  style={{ color: "#3B82F6" }}
                >
                  Pembahasan AI
                </span>
              </div>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {soal.pembahasan}
              </p>
            </div>
          )}

          {/* Regenerate soal panel */}
          {showRegenPanel && (
            <div
              className="mt-4 p-4 rounded-xl"
              style={{
                background: "rgba(59,130,246,0.06)",
                border: "1px solid rgba(59,130,246,0.2)",
              }}
            >
              <p className="text-xs font-medium text-blue-300 mb-2">
                Regenerasi Soal #{soal.no}
              </p>
              <textarea
                value={regenCatatan}
                onChange={(e) => setRegenCatatan(e.target.value)}
                placeholder="Catatan perubahan (opsional): misal 'Buat lebih kontekstual dengan kehidupan sehari-hari', 'Ganti topik ke fungsi linear', 'Tingkatkan kesulitan'..."
                rows={3}
                className="w-full bg-slate-900/60 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    onRegenerate(soal.no, regenCatatan || "Buat soal baru yang berbeda namun dengan jenis, tingkat, dan dimensi yang sama.");
                    setShowRegenPanel(false);
                    setRegenCatatan("");
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 transition-colors"
                >
                  <Send size={10} /> Buat Ulang
                </button>
                <button
                  onClick={() => setShowRegenPanel(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white transition-colors"
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          {/* Regenerate image panel */}
          {showImagePanel && settings.enableImageGeneration && (
            <div
              className="mt-4 p-4 rounded-xl"
              style={{
                background: "rgba(201,169,110,0.05)",
                border: "1px solid rgba(201,169,110,0.2)",
              }}
            >
              <p className="text-xs font-medium text-amber-300 mb-2">
                Regenerasi Gambar Soal #{soal.no}
              </p>
              <textarea
                value={imageCatatan}
                onChange={(e) => setImageCatatan(e.target.value)}
                placeholder="Catatan perubahan gambar (opsional): misal 'Gunakan warna cerah', 'Lebih sederhana dan minimalis', 'Tambahkan label angka'..."
                rows={2}
                className="w-full bg-slate-900/60 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 resize-none"
              />
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    onRegenerateImage(soal.no, imageCatatan);
                    setShowImagePanel(false);
                    setImageCatatan("");
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-amber-900 bg-amber-400 hover:bg-amber-300 transition-colors"
                >
                  <ImageIcon size={10} /> Buat Ulang Gambar
                </button>
                <button
                  onClick={() => setShowImagePanel(false)}
                  className="px-3 py-1.5 rounded-lg text-xs text-slate-400 hover:text-white transition-colors"
                >
                  Batal
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function HasilSoalPage({ onLogout }: HasilSoalProps) {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<"soal" | "kisi" | "kunci">("soal");
  const [soalList, setSoalList] = useState<SoalGenerated[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const paket = getSoalPaket();
  const settings = getSettings();
  const generatingRef = useRef(false);

  const totalSoal = paket.bagianList.reduce(
    (acc, b) => acc + b.mudah + b.sedang + b.sulit,
    0
  );

  const updateSoal = useCallback((updates: Partial<SoalGenerated> & { no: number }) => {
    setSoalList((prev) =>
      prev.map((s) => (s.no === updates.no ? { ...s, ...updates } : s))
    );
  }, []);

  const runImageGeneration = useCallback(
    async (s: SoalGenerated, catatanTambahan?: string) => {
      if (!s.butuhGambar || !settings.enableImageGeneration) return;
      updateSoal({ no: s.no, isImageLoading: true });
      try {
        const prompt = buildImagePrompt(
          s.teks,
          catatanTambahan
            ? `${s.imagePrompt || s.teks} (${catatanTambahan})`
            : s.imagePrompt || s.teks,
          paket.identitas?.mapel || "umum",
          paket.identitas?.jenjang || "SMA"
        );
        const url = await generateImage(prompt);
        updateSoal({ no: s.no, imageUrl: url, isImageLoading: false });
      } catch (e: any) {
        updateSoal({ no: s.no, isImageLoading: false });
      }
    },
    [settings.enableImageGeneration, paket.identitas, updateSoal]
  );

  const generateSoal = useCallback(async () => {
    if (generatingRef.current) return;
    if (!paket.identitas || paket.bagianList.length === 0) {
      setError("Data identitas atau teknis soal tidak lengkap. Silakan kembali ke halaman Identitas Soal.");
      return;
    }
    if (!settings.apiKey) {
      setError("API Key belum dikonfigurasi.");
      return;
    }

    generatingRef.current = true;
    setIsGenerating(true);
    setError(null);
    setProgress("Mempersiapkan prompt...");

    const placeholders: SoalGenerated[] = Array.from({ length: totalSoal }, (_, i) => ({
      no: i + 1,
      jenis: "",
      tingkat: "",
      dimensi: "",
      teks: "",
      opsi: [],
      kunci: "",
      pembahasan: "",
      butuhGambar: false,
      isLoading: true,
    }));
    setSoalList(placeholders);

    try {
      const systemPrompt = buildSoalSystemPrompt();
      const userPrompt = buildSoalPrompt(paket.identitas, paket.bagianList);

      setProgress("AI sedang menganalisis kurikulum dan membuat soal...");

      let fullText = "";
      await generateTextComplete(
        userPrompt,
        systemPrompt,
        settings.textModel,
        (partial) => {
          fullText = partial;
          const countMatches = (partial.match(/"no"\s*:/g) || []).length;
          if (countMatches > 0) {
            setProgress(`AI sedang membuat soal... (${countMatches}/${totalSoal} soal terbentuk)`);
          }
        }
      );

      setProgress("Memproses hasil generasi...");
      const parsed = parseSoalFromResponse(fullText);

      if (!parsed || parsed.length === 0) {
        throw new Error("AI tidak menghasilkan soal dalam format yang diharapkan. Coba lagi.");
      }

      const newSoalList: SoalGenerated[] = parsed.map((s: any, i: number) => ({
        no: s.no || i + 1,
        jenis: s.jenis || "",
        tingkat: s.tingkat || "Sedang",
        dimensi: s.dimensi || "C2",
        teks: s.teks || "",
        opsi: s.opsi || [],
        kunci: s.kunci || "—",
        pembahasan: s.pembahasan || "",
        butuhGambar: s.butuhGambar || false,
        imagePrompt: s.imagePrompt || undefined,
        isLoading: false,
      }));

      setSoalList(newSoalList);
      saveSoalPaket({ soalGenerated: newSoalList, generatedAt: new Date().toISOString() });
      setIsGenerating(false);
      setProgress("");

      if (settings.enableImageGeneration) {
        const withImage = newSoalList.filter((s) => s.butuhGambar && s.imagePrompt);
        if (withImage.length > 0) {
          setProgress(`Membuat ${withImage.length} gambar ilustrasi...`);
          for (const s of withImage) {
            await runImageGeneration(s);
          }
          setProgress("");
        }
      }
    } catch (e: any) {
      setError(e.message || "Terjadi kesalahan saat membuat soal.");
      setSoalList([]);
      setIsGenerating(false);
      setProgress("");
    } finally {
      generatingRef.current = false;
    }
  }, [paket, settings, totalSoal, runImageGeneration]);

  useEffect(() => {
    const stored = getSoalPaket();
    if (stored.soalGenerated && stored.soalGenerated.length > 0) {
      setSoalList(stored.soalGenerated);
    } else if (stored.identitas && stored.bagianList.length > 0) {
      generateSoal();
    }
  }, []);

  const handleRegenerate = useCallback(
    async (no: number, catatan: string) => {
      if (!paket.identitas) return;
      const existing = soalList.find((s) => s.no === no);
      if (!existing) return;

      updateSoal({ no, isLoading: true, error: undefined });

      try {
        const systemPrompt = buildSoalSystemPrompt();
        const userPrompt = buildRegeneratePrompt(
          {
            no: existing.no,
            jenis: existing.jenis,
            tingkat: existing.tingkat,
            dimensi: existing.dimensi,
            teks: existing.teks,
            opsi: existing.opsi,
            kunci: existing.kunci,
            pembahasan: existing.pembahasan,
          },
          catatan,
          paket.identitas
        );

        const fullText = await generateTextComplete(userPrompt, systemPrompt, settings.textModel);
        const parsed = parseSoalFromResponse(fullText);

        if (!parsed || parsed.length === 0) throw new Error("Respons tidak valid.");

        const s = parsed[0];
        const updated: SoalGenerated = {
          no,
          jenis: s.jenis || existing.jenis,
          tingkat: s.tingkat || existing.tingkat,
          dimensi: s.dimensi || existing.dimensi,
          teks: s.teks || "",
          opsi: s.opsi || [],
          kunci: s.kunci || "—",
          pembahasan: s.pembahasan || "",
          butuhGambar: s.butuhGambar || false,
          imagePrompt: s.imagePrompt || undefined,
          isLoading: false,
        };
        updateSoal(updated);

        const newList = soalList.map((x) => (x.no === no ? updated : x));
        saveSoalPaket({ soalGenerated: newList });

        if (updated.butuhGambar && settings.enableImageGeneration) {
          await runImageGeneration(updated);
        }
      } catch (e: any) {
        updateSoal({ no, isLoading: false, error: e.message || "Gagal meregenerasi." });
      }
    },
    [soalList, paket.identitas, settings, updateSoal, runImageGeneration]
  );

  const handleRegenerateImage = useCallback(
    async (no: number, catatan: string) => {
      const soal = soalList.find((s) => s.no === no);
      if (!soal) return;
      await runImageGeneration(
        { ...soal, imagePrompt: catatan ? `${soal.imagePrompt || soal.teks}. ${catatan}` : soal.imagePrompt },
        catatan
      );
    },
    [soalList, runImageGeneration]
  );

  const handleCopy = useCallback((soal: SoalGenerated) => {
    const text = [
      `${soal.no}. ${soal.teks}`,
      ...(soal.opsi || []).map((o) => `   ${o}`),
      soal.kunci !== "—" ? `Kunci: ${soal.kunci}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const handleCopyAll = useCallback(() => {
    const text = soalList
      .map((soal) => {
        const lines = [
          `${soal.no}. (${soal.jenis} | ${soal.tingkat} | ${soal.dimensi})`,
          soal.teks,
          ...(soal.opsi || []),
          soal.kunci !== "—" ? `\nKunci: ${soal.kunci}` : "",
          `Pembahasan: ${soal.pembahasan}`,
          "---",
        ];
        return lines.filter(Boolean).join("\n");
      })
      .join("\n\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [soalList]);

  const identitasShort = paket.identitas
    ? `${paket.identitas.mapel} ${paket.identitas.kelas} — ${paket.identitas.namaAsesmen || "Asesmen"} ${paket.identitas.tahunAjaran}`
    : "Soal AI";

  return (
    <AppLayout title="Hasil Soal" subtitle="Naskah Soal AI" onLogout={onLogout}>
      {/* Header banner */}
      <div
        className="mb-5 p-5 rounded-2xl relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(59,130,246,0.06) 100%)",
          border: isGenerating
            ? "1px solid rgba(59,130,246,0.25)"
            : soalList.length > 0
            ? "1px solid rgba(16,185,129,0.15)"
            : "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-5">
          <Sparkles size={64} className="text-green-400" />
        </div>

        {error ? (
          <div className="flex items-start gap-4">
            <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-red-300 mb-1">Gagal membuat soal</p>
              <p className="text-xs text-red-400/70 mb-3">{error}</p>
              <div className="flex gap-2">
                <button
                  onClick={generateSoal}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-red-500/70 hover:bg-red-500 transition-colors"
                >
                  <RotateCcw size={11} /> Coba Lagi
                </button>
                <button
                  onClick={() => navigate("/pengaturan")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 border border-slate-600 hover:border-slate-400 transition-colors"
                >
                  <Settings size={11} /> Pengaturan AI
                </button>
              </div>
            </div>
          </div>
        ) : isGenerating ? (
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-thinking-1" />
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-thinking-2" />
              <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-thinking-3" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Sedang membuat soal dengan AI...</p>
              <p className="text-xs text-slate-400 mt-0.5">{progress}</p>
            </div>
          </div>
        ) : soalList.length > 0 ? (
          <div className="flex items-start justify-between relative">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle size={14} style={{ color: "#10b981" }} />
                <span className="text-xs font-semibold" style={{ color: "#10b981" }}>
                  {soalList.length} soal berhasil dibuat oleh AI
                </span>
              </div>
              <h2 className="text-lg font-bold text-white mb-1">{identitasShort}</h2>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                {paket.identitas?.natuanPendidikan || "Institusi Pendidikan"} ·{" "}
                {paket.identitas?.fase} · {soalList.length} butir soal
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => { saveSoalPaket({ soalGenerated: [] }); generateSoal(); }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.5)",
                }}
              >
                <RefreshCw size={11} /> Buat Ulang Semua
              </button>
              <button
                onClick={handleCopyAll}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: copied ? "#10b981" : "rgba(255,255,255,0.5)",
                }}
              >
                <Copy size={11} /> {copied ? "Tersalin!" : "Salin Semua"}
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white transition-all"
                style={{
                  background: "linear-gradient(135deg, #3B82F6, #2563eb)",
                  boxShadow: "0 2px 12px rgba(59,130,246,0.2)",
                }}
              >
                <Printer size={11} /> Cetak / Export
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)" }}
            >
              <Sparkles size={18} style={{ color: "#3B82F6" }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Siap membuat soal</p>
              <p className="text-xs text-slate-400 mt-0.5">
                {paket.identitas
                  ? `${totalSoal} butir soal akan dibuat untuk ${paket.identitas.mapel} ${paket.identitas.kelas}`
                  : "Lengkapi identitas dan teknis soal terlebih dahulu"}
              </p>
            </div>
            {!paket.identitas || paket.bagianList.length === 0 ? (
              <button
                onClick={() => navigate("/identitas-soal")}
                className="ml-auto px-4 py-2 rounded-xl text-sm font-medium text-white"
                style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(59,130,246,0.3)" }}
              >
                Buat Soal Baru
              </button>
            ) : (
              <button
                onClick={generateSoal}
                className="ml-auto px-4 py-2 rounded-xl text-sm font-medium text-white"
                style={{ background: "linear-gradient(135deg, #3B82F6, #2563eb)" }}
              >
                Generate Sekarang
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tabs */}
      {soalList.length > 0 && (
        <div
          className="flex gap-1 mb-5 p-1 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            width: "fit-content",
          }}
        >
          {[
            { key: "soal", label: "Naskah Soal", icon: FileText },
            { key: "kisi", label: "Kisi-Kisi", icon: CheckCircle },
            { key: "kunci", label: "Kunci Jawaban", icon: Star },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200"
              style={{
                background: activeTab === key ? "rgba(59,130,246,0.15)" : "transparent",
                color: activeTab === key ? "#3B82F6" : "rgba(255,255,255,0.4)",
                border:
                  activeTab === key
                    ? "1px solid rgba(59,130,246,0.25)"
                    : "1px solid transparent",
              }}
            >
              <Icon size={11} />
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Naskah Soal tab */}
      {activeTab === "soal" && (
        <div className="space-y-4">
          {soalList.length === 0 && !isGenerating && !error && (
            <div
              className="flex flex-col items-center justify-center py-20 rounded-2xl"
              style={{ border: "1px dashed rgba(255,255,255,0.08)" }}
            >
              <Sparkles size={32} className="text-slate-600 mb-3" />
              <p className="text-sm text-slate-400 mb-1">Belum ada soal</p>
              <p className="text-xs text-slate-600">
                Klik "Generate Sekarang" untuk memulai
              </p>
            </div>
          )}

          {soalList.map((soal) => (
            <SoalCard
              key={soal.no}
              soal={soal}
              identitas={paket.identitas}
              onRegenerate={handleRegenerate}
              onRegenerateImage={handleRegenerateImage}
              onCopy={handleCopy}
            />
          ))}
        </div>
      )}

      {/* Kisi-Kisi tab */}
      {activeTab === "kisi" && soalList.length > 0 && (
        <div
          className="p-5 rounded-2xl overflow-x-auto"
          style={{
            background: "rgba(30,41,59,0.5)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <h3 className="text-sm font-semibold text-white mb-4">Kisi-Kisi Soal</h3>
          <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["No", "Materi / Topik", "Dimensi Kognitif", "Bentuk Soal", "Tingkat Kesulitan", "No. Soal"].map(
                  (h) => (
                    <th
                      key={h}
                      className="text-left pb-3 text-xs font-medium pr-4"
                      style={{ color: "rgba(255,255,255,0.35)" }}
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {soalList.map((s, i) => (
                <tr
                  key={s.no}
                  style={{
                    borderBottom:
                      i < soalList.length - 1
                        ? "1px solid rgba(255,255,255,0.04)"
                        : "none",
                  }}
                >
                  <td className="py-3 pr-4 text-xs font-medium text-white">{i + 1}</td>
                  <td
                    className="py-3 pr-4 text-xs max-w-xs truncate"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                    title={paket.identitas?.topikMateri}
                  >
                    {paket.identitas?.topikMateri || "—"}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className="text-xs font-semibold px-1.5 py-0.5 rounded"
                      style={{
                        background: `${dimensiColors[s.dimensi] || "#3B82F6"}15`,
                        color: dimensiColors[s.dimensi] || "#3B82F6",
                      }}
                    >
                      {s.dimensi}
                    </span>
                  </td>
                  <td
                    className="py-3 pr-4 text-xs"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {s.jenis}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded"
                      style={{
                        background: (tingkatColors[s.tingkat] || tingkatColors["Sedang"]).bg,
                        color: (tingkatColors[s.tingkat] || tingkatColors["Sedang"]).text,
                      }}
                    >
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

      {/* Kunci Jawaban tab */}
      {activeTab === "kunci" && soalList.length > 0 && (
        <div
          className="p-5 rounded-2xl"
          style={{
            background: "rgba(30,41,59,0.5)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Kunci Jawaban</h3>
            <button
              onClick={handleCopyAll}
              className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300"
            >
              <Copy size={11} /> Salin kunci
            </button>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-10 gap-2">
            {soalList.map((s) => (
              <div
                key={s.no}
                className="p-3 rounded-xl text-center"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  className="text-xs mb-1"
                  style={{ color: "rgba(255,255,255,0.3)" }}
                >
                  {s.no}
                </div>
                <div
                  className="text-sm font-bold"
                  style={{
                    color: s.isLoading ? "rgba(255,255,255,0.2)" : "#3B82F6",
                  }}
                >
                  {s.isLoading ? "..." : s.kunci}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
