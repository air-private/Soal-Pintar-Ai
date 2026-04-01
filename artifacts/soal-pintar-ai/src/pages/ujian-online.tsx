import AppLayout from "@/components/layout/AppLayout";
import { useState } from "react";
import { Play, Clock, ChevronLeft, ChevronRight, CheckCircle, AlertCircle, Monitor } from "lucide-react";

interface UjianOnlineProps {
  onLogout?: () => void;
}

const dummySoal = [
  {
    no: 1,
    soal: "Jika fungsi f(x) = 2x² - 5x + 3, maka nilai f(3) adalah...",
    opsi: ["6", "12", "18", "24", "30"],
    jawaban: null as string | null,
  },
  {
    no: 2,
    soal: "Perhatikan pernyataan berikut:\n(1) Sel prokariotik tidak memiliki membran inti\n(2) Mitokondria adalah organel penghasil energi\n(3) Ribosom hanya terdapat pada sel eukariotik\n(4) Membran sel berfungsi mengatur transportasi zat\n\nPernyataan yang benar adalah...",
    opsi: ["(1) dan (2)", "(1), (2), dan (4)", "(2) dan (3)", "(1), (3), dan (4)", "Semua pernyataan benar"],
    jawaban: null as string | null,
  },
  {
    no: 3,
    soal: "Sebuah benda bermassa 5 kg diletakkan di atas bidang datar yang licin. Gaya sebesar 20 N bekerja pada benda tersebut. Percepatan benda adalah...",
    opsi: ["2 m/s²", "4 m/s²", "5 m/s²", "10 m/s²", "100 m/s²"],
    jawaban: null as string | null,
  },
  {
    no: 4,
    soal: "Unsur intrinsik yang paling menentukan jalannya sebuah cerita adalah...",
    opsi: ["Tema", "Alur", "Tokoh", "Latar", "Sudut pandang"],
    jawaban: null as string | null,
  },
  {
    no: 5,
    soal: "Larutan yang mengandung 0,5 mol NaCl dalam 500 mL larutan memiliki molaritas...",
    opsi: ["0,25 M", "0,5 M", "1 M", "2 M", "1,5 M"],
    jawaban: null as string | null,
  },
];

export default function UjianOnlinePage({ onLogout }: UjianOnlineProps) {
  const [started, setStarted] = useState(false);
  const [currentNo, setCurrentNo] = useState(0);
  const [jawabans, setJawabans] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(90 * 60); // 90 minutes

  const current = dummySoal[currentNo];
  const totalSoal = dummySoal.length;
  const answered = Object.keys(jawabans).length;

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  if (!started) {
    return (
      <AppLayout title="Mode Ujian / CBT" onLogout={onLogout}>
        <div className="max-w-2xl mx-auto">
          <div className="p-8 rounded-2xl text-center"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
              <Monitor size={28} style={{ color: '#3B82F6' }} />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Matematika Kelas X — ASTS</h2>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Asesmen Sumatif Tengah Semester · Tahun Ajaran 2025/2026
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: "Total Soal", value: `${totalSoal} butir` },
                { label: "Durasi", value: "90 menit" },
                { label: "Dibuat oleh", value: "AI + Guru" },
              ].map(({ label, value }) => (
                <div key={label} className="p-3 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="text-sm font-semibold text-white">{value}</div>
                  <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</div>
                </div>
              ))}
            </div>

            <div className="text-left p-4 rounded-xl mb-6"
              style={{ background: 'rgba(201,169,110,0.05)', border: '1px solid rgba(201,169,110,0.12)' }}>
              <h4 className="text-xs font-semibold mb-2" style={{ color: '#C9A96E' }}>Petunjuk Ujian</h4>
              <ul className="space-y-1">
                {[
                  "Baca setiap soal dengan cermat sebelum menjawab",
                  "Pilih jawaban yang paling tepat dari pilihan yang tersedia",
                  "Anda dapat melewati soal dan kembali lagi",
                  "Pastikan semua soal terjawab sebelum waktu habis",
                ].map(p => (
                  <li key={p} className="flex items-start gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    <span className="mt-0.5" style={{ color: '#C9A96E' }}>•</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setStarted(true)}
              className="flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold text-white mx-auto transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #2563eb)',
                boxShadow: '0 4px 20px rgba(59,130,246,0.25)',
              }}>
              <Play size={15} fill="white" />
              Mulai Ujian
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (submitted) {
    const score = Math.round((answered / totalSoal) * 100 * 0.8 + 20);
    return (
      <AppLayout title="Hasil Ujian" onLogout={onLogout}>
        <div className="max-w-lg mx-auto">
          <div className="p-8 rounded-2xl text-center"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
              style={{ background: 'rgba(16,185,129,0.1)', border: '2px solid rgba(16,185,129,0.3)' }}>
              <span className="text-2xl font-bold" style={{ color: '#10b981' }}>{score}</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-1">Ujian Selesai!</h2>
            <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Jawaban berhasil dikirim
            </p>
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-lg font-bold" style={{ color: '#10b981' }}>{answered}</div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Dijawab</div>
              </div>
              <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-lg font-bold text-white">{totalSoal - answered}</div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Dilewati</div>
              </div>
              <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="text-lg font-bold" style={{ color: '#3B82F6' }}>{score}</div>
                <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Skor</div>
              </div>
            </div>
            <button
              onClick={() => { setStarted(false); setSubmitted(false); setJawabans({}); setCurrentNo(0); }}
              className="px-6 py-2.5 rounded-xl text-sm font-medium text-white transition-all"
              style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)', color: '#3B82F6' }}>
              Kembali ke Mode Ujian
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: '#020617' }}>
      {/* CBT Topbar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-12 flex items-center px-6 gap-4"
        style={{ background: 'rgba(2,6,23,0.95)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-3 flex-1">
          <span className="text-sm font-semibold text-white">Matematika Kelas X — ASTS</span>
          <span className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(59,130,246,0.1)', color: '#3B82F6', border: '1px solid rgba(59,130,246,0.2)' }}>
            CBT Mode
          </span>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <Clock size={12} style={{ color: timeLeft < 600 ? '#ef4444' : 'rgba(255,255,255,0.4)' }} />
          <span className="text-sm font-mono font-semibold" style={{ color: timeLeft < 600 ? '#ef4444' : 'white' }}>
            {formatTime(timeLeft)}
          </span>
        </div>

        <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
          {answered}/{totalSoal} terjawab
        </span>
      </div>

      <div className="pt-12 flex h-screen">
        {/* Sidebar navigasi soal */}
        <div className="w-52 flex-shrink-0 flex flex-col"
          style={{ background: 'rgba(5,13,26,0.9)', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="p-4">
            <p className="text-xs font-semibold mb-3" style={{ color: 'rgba(255,255,255,0.35)' }}>NAVIGASI SOAL</p>
            <div className="grid grid-cols-5 gap-1.5">
              {dummySoal.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentNo(i)}
                  className="w-8 h-8 rounded-lg text-xs font-semibold transition-all duration-150"
                  style={{
                    background: i === currentNo
                      ? '#3B82F6'
                      : jawabans[i] !== undefined
                        ? 'rgba(16,185,129,0.2)'
                        : 'rgba(255,255,255,0.05)',
                    color: i === currentNo ? 'white' : jawabans[i] !== undefined ? '#10b981' : 'rgba(255,255,255,0.4)',
                    border: i === currentNo ? '1px solid #3B82F6' : jawabans[i] !== undefined ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(255,255,255,0.07)',
                  }}>
                  {i + 1}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-1.5">
              {[
                { color: '#3B82F6', label: 'Sedang dikerjakan' },
                { color: '#10b981', label: 'Sudah dijawab' },
                { color: 'rgba(255,255,255,0.2)', label: 'Belum dijawab' },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ background: color }} />
                  <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main soal area */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-2xl mx-auto p-8">
            {/* Question number */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
                style={{ background: '#3B82F6' }}>
                {current.no}
              </div>
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                Soal {current.no} dari {totalSoal}
              </span>
            </div>

            {/* Question text */}
            <div className="mb-8">
              <p className="text-base text-white leading-relaxed whitespace-pre-line">{current.soal}</p>
            </div>

            {/* Options */}
            <div className="space-y-3">
              {current.opsi.map((opt, i) => {
                const label = String.fromCharCode(65 + i);
                const selected = jawabans[currentNo] === label;
                return (
                  <button
                    key={i}
                    onClick={() => setJawabans(p => ({ ...p, [currentNo]: label }))}
                    className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200"
                    style={{
                      background: selected ? 'rgba(59,130,246,0.1)' : 'rgba(30,41,59,0.5)',
                      border: selected ? '1px solid rgba(59,130,246,0.4)' : '1px solid rgba(255,255,255,0.06)',
                    }}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{
                        background: selected ? '#3B82F6' : 'rgba(255,255,255,0.06)',
                        color: selected ? 'white' : 'rgba(255,255,255,0.4)',
                      }}>
                      {label}
                    </div>
                    <span className="text-sm" style={{ color: selected ? 'white' : 'rgba(255,255,255,0.7)' }}>
                      {opt}
                    </span>
                    {selected && <CheckCircle size={14} className="ml-auto" style={{ color: '#3B82F6' }} />}
                  </button>
                );
              })}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={() => setCurrentNo(p => Math.max(0, p - 1))}
                disabled={currentNo === 0}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  color: currentNo === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.5)',
                  cursor: currentNo === 0 ? 'not-allowed' : 'pointer',
                }}>
                <ChevronLeft size={14} />
                Sebelumnya
              </button>

              <button
                onClick={() => {
                  if (jawabans[currentNo] === undefined) {
                    setJawabans(p => ({ ...p }));
                  }
                }}
                className="px-4 py-2.5 rounded-xl text-xs transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  color: 'rgba(255,255,255,0.3)',
                }}>
                Lewati
              </button>

              {currentNo < totalSoal - 1 ? (
                <button
                  onClick={() => setCurrentNo(p => p + 1)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm text-white transition-all duration-200"
                  style={{ background: '#3B82F6' }}>
                  Selanjutnya
                  <ChevronRight size={14} />
                </button>
              ) : (
                <button
                  onClick={() => setSubmitted(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200"
                  style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                  <CheckCircle size={14} />
                  Kumpulkan Jawaban
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
