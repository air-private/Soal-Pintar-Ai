import AppLayout from "@/components/layout/AppLayout";
import { useState } from "react";
import { ChevronDown, ArrowRight, Info } from "lucide-react";
import { useLocation } from "wouter";

interface IdentitasSoalProps {
  onLogout?: () => void;
}

const namaAsesmenOptions = [
  "Asesmen Diagnostik",
  "Asesmen Formatif",
  "Asesmen Sumatif Lingkup Materi (ASLM)",
  "Asesmen Remedial",
  "Asesmen Sumatif Tengah Semester (ASTS)",
  "Asesmen Sumatif Akhir Semester (ASAS)",
  "Asesmen Sumatif Akhir Tahun (ASAT)",
  "Asesmen Sumatif Akhir Jenjang (ASAJ)",
];

const tahunAjaranOptions = ["2025/2026", "2026/2027"];

const jenjangOptions = [
  "Pendidikan Anak Usia Dini (PAUD)",
  "Sekolah Dasar (SD)/Madrasah Ibtidaiyah (MI) dan sederajat",
  "Sekolah Menengah Pertama (SMP)/Madrasah Tsanawiyah (MTs) dan sederajat",
  "Sekolah Menengah Atas (SMA)/Madrasah Aliyah (MA) dan sederajat",
  "Sekolah Menengah Kejuruan (SMK)/Madrasah Aliyah Kejuruan (MAK) dan sederajat",
];

const faseKelas: Record<string, { fase: string; kelas: string[] }[]> = {
  "Pendidikan Anak Usia Dini (PAUD)": [
    { fase: "Fase Fondasi", kelas: ["Kelompok Bermain (KB)", "Taman Kanak-Kanak (TK)", "Raudhatul Athfal (RA)", "Busthanul Athfal (BA)"] }
  ],
  "Sekolah Dasar (SD)/Madrasah Ibtidaiyah (MI) dan sederajat": [
    { fase: "Fase A", kelas: ["Kelas 1", "Kelas 2"] },
    { fase: "Fase B", kelas: ["Kelas 3", "Kelas 4"] },
    { fase: "Fase C", kelas: ["Kelas 5", "Kelas 6"] },
  ],
  "Sekolah Menengah Pertama (SMP)/Madrasah Tsanawiyah (MTs) dan sederajat": [
    { fase: "Fase D", kelas: ["Kelas 7", "Kelas 8", "Kelas 9"] }
  ],
  "Sekolah Menengah Atas (SMA)/Madrasah Aliyah (MA) dan sederajat": [
    { fase: "Fase E", kelas: ["Kelas 10"] },
    { fase: "Fase F", kelas: ["Kelas 11", "Kelas 12"] },
  ],
  "Sekolah Menengah Kejuruan (SMK)/Madrasah Aliyah Kejuruan (MAK) dan sederajat": [
    { fase: "Fase E", kelas: ["Kelas 10"] },
    { fase: "Fase F", kelas: ["Kelas 11", "Kelas 12"] },
  ],
};

const mapelByJenjang: Record<string, string[]> = {
  "Pendidikan Anak Usia Dini (PAUD)": [
    "Nilai Agama dan Budi Pekerti", "Jati Diri", "Literasi dan STEAM",
  ],
  "Sekolah Dasar (SD)/Madrasah Ibtidaiyah (MI) dan sederajat": [
    "Pendidikan Agama dan Budi Pekerti", "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "Bahasa Inggris", "IPAS", "PJOK", "Seni Musik", "Seni Rupa", "Seni Tari", "Seni Teater", "Al-Qur'an Hadis", "Akidah Akhlak", "Fikih", "SKI", "Bahasa Arab", "Koding dan AI", "Muatan Lokal"
  ],
  "Sekolah Menengah Pertama (SMP)/Madrasah Tsanawiyah (MTs) dan sederajat": [
    "Pendidikan Agama dan Budi Pekerti", "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "IPA", "IPS", "Bahasa Inggris", "PJOK", "Informatika", "Seni Musik", "Seni Rupa", "Seni Tari", "Al-Qur'an Hadis", "Akidah Akhlak", "Fikih", "SKI", "Bahasa Arab", "Koding dan AI", "Muatan Lokal", "Prakarya"
  ],
  "Sekolah Menengah Atas (SMA)/Madrasah Aliyah (MA) dan sederajat": [
    "Pendidikan Agama dan Budi Pekerti", "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "IPA", "IPS", "Bahasa Inggris", "PJOK", "Informatika", "Fisika", "Kimia", "Biologi", "Ekonomi", "Sosiologi", "Geografi", "Sejarah", "Antropologi", "Bahasa Arab", "Bahasa Prancis", "Bahasa Jepang", "Koding dan AI", "Muatan Lokal"
  ],
  "Sekolah Menengah Kejuruan (SMK)/Madrasah Aliyah Kejuruan (MAK) dan sederajat": [
    "Pendidikan Agama dan Budi Pekerti", "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "Bahasa Inggris", "PJOK", "Sejarah", "Informatika", "Koding dan AI", "Muatan Lokal", "Projek IPAS", "PKK", "PKL", "Dasar-dasar Agribisnis", "Dasar-dasar Teknik Mesin", "Dasar-dasar Teknik Otomotif"
  ],
};

function SelectField({ label, value, options, onChange, placeholder, tooltip }: {
  label: string; value: string; options: string[];
  onChange: (v: string) => void; placeholder?: string; tooltip?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        <label className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>{label}</label>
        {tooltip && <Info size={11} style={{ color: 'rgba(255,255,255,0.25)' }} title={tooltip} />}
      </div>
      <div className="relative">
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full appearance-none px-4 py-2.5 pr-9 rounded-xl text-sm outline-none transition-all duration-200"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: value ? 'white' : 'rgba(255,255,255,0.25)',
          }}>
          <option value="" disabled hidden>{placeholder || `Pilih ${label}`}</option>
          {options.map(o => <option key={o} value={o} style={{ background: '#0B1120', color: 'white' }}>{o}</option>)}
        </select>
        <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: 'rgba(255,255,255,0.3)' }} />
      </div>
    </div>
  );
}

function TextField({ label, value, onChange, placeholder, tooltip }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; tooltip?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        <label className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>{label}</label>
        {tooltip && <Info size={11} style={{ color: 'rgba(255,255,255,0.25)' }} title={tooltip} />}
      </div>
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder:text-white/25 outline-none transition-all duration-200"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.4)'}
        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
      />
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>{label}</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder:text-white/25 outline-none transition-all duration-200 resize-none"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        onFocus={e => e.target.style.borderColor = 'rgba(59,130,246,0.4)'}
        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
      />
    </div>
  );
}

export default function IdentitasSoalPage({ onLogout }: IdentitasSoalProps) {
  const [, navigate] = useLocation();
  const [form, setForm] = useState({
    judulSoal: "",
    namaAsesmen: "",
    tahunAjaran: "",
    namaGuru: "",
    natuanPendidikan: "",
    jenjang: "",
    fase: "",
    kelas: "",
    mapel: "",
    capaianPembelajaran: "",
    tujuanPembelajaran: "",
    topikMateri: "",
  });

  const set = (key: string) => (v: string) => {
    setForm(p => {
      const next = { ...p, [key]: v };
      if (key === "jenjang") { next.fase = ""; next.kelas = ""; next.mapel = ""; }
      if (key === "fase") { next.kelas = ""; }
      return next;
    });
  };

  const getFaseOptions = () => {
    if (!form.jenjang) return [];
    return (faseKelas[form.jenjang] || []).map(f => f.fase);
  };

  const getKelasOptions = () => {
    if (!form.jenjang || !form.fase) return [];
    const faseData = (faseKelas[form.jenjang] || []).find(f => f.fase === form.fase);
    return faseData?.kelas || [];
  };

  const getMapelOptions = () => {
    if (!form.jenjang) return [];
    return mapelByJenjang[form.jenjang] || [];
  };

  const handleNext = () => {
    import("../lib/settings-store").then(({ saveSoalPaket }) => {
      saveSoalPaket({ identitas: form as any });
    });
    navigate("/teknis-soal");
  };

  const completionPct = Math.round(
    (Object.values(form).filter(v => v.trim().length > 0).length / Object.keys(form).length) * 100
  );

  return (
    <AppLayout title="Identitas Soal" subtitle="Data Identitas" onLogout={onLogout}>
      <div className="max-w-4xl mx-auto">
        {/* Progress */}
        <div className="mb-6 p-4 rounded-xl flex items-center gap-4"
          style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
          {[
            { step: 1, label: "Identitas Soal", active: true },
            { step: 2, label: "Teknis Soal", active: false },
            { step: 3, label: "Buat Naskah", active: false },
          ].map(({ step, label, active }, i) => (
            <div key={step} className="flex items-center gap-2">
              {i > 0 && <div className="h-px w-8" style={{ background: 'rgba(255,255,255,0.08)' }} />}
              <div className={`flex items-center gap-2`}>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: active ? '#3B82F6' : 'rgba(255,255,255,0.05)',
                    color: active ? 'white' : 'rgba(255,255,255,0.25)',
                  }}>
                  {step}
                </div>
                <span className="text-xs font-medium"
                  style={{ color: active ? 'white' : 'rgba(255,255,255,0.3)' }}>
                  {label}
                </span>
              </div>
            </div>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>Kelengkapan</div>
            <div className="w-20 h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${completionPct}%`, background: '#3B82F6' }} />
            </div>
            <div className="text-xs font-semibold" style={{ color: '#3B82F6' }}>{completionPct}%</div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Section 1: Judul Soal */}
          <div className="p-5 rounded-2xl"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold"
                style={{ background: 'rgba(59,130,246,0.15)', color: '#3B82F6' }}>1</span>
              Judul & Nama Asesmen
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField label="Judul Soal" value={form.judulSoal} onChange={set("judulSoal")} placeholder="Contoh: Ujian Tengah Semester Matematika Kelas X" />
              <SelectField label="Nama Asesmen" value={form.namaAsesmen} options={namaAsesmenOptions} onChange={set("namaAsesmen")} />
              <SelectField label="Tahun Ajaran" value={form.tahunAjaran} options={tahunAjaranOptions} onChange={set("tahunAjaran")} />
            </div>
          </div>

          {/* Section 2: Identitas Guru */}
          <div className="p-5 rounded-2xl"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold"
                style={{ background: 'rgba(59,130,246,0.15)', color: '#3B82F6' }}>2</span>
              Formulir Identitas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TextField label="Nama Guru Penyusun" value={form.namaGuru} onChange={set("namaGuru")} placeholder="Contoh: Dr. Budi Santoso, M.Pd." />
              <TextField label="Nama Satuan Pendidikan" value={form.natuanPendidikan} onChange={set("natuanPendidikan")} placeholder="Contoh: SMA Negeri 1 Jakarta" />
              <div className="md:col-span-2">
                <SelectField label="Jenjang Pendidikan" value={form.jenjang} options={jenjangOptions} onChange={set("jenjang")} />
              </div>
            </div>
          </div>

          {/* Section 3: Fase & Kelas */}
          <div className="p-5 rounded-2xl"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold"
                style={{ background: 'rgba(59,130,246,0.15)', color: '#3B82F6' }}>3</span>
              Fase & Mata Pelajaran
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <SelectField
                label="Fase Pembelajaran"
                value={form.fase}
                options={getFaseOptions()}
                onChange={set("fase")}
                placeholder={form.jenjang ? "Pilih Fase" : "Pilih jenjang dulu"}
              />
              <SelectField
                label="Kelas"
                value={form.kelas}
                options={getKelasOptions()}
                onChange={set("kelas")}
                placeholder={form.fase ? "Pilih Kelas" : "Pilih fase dulu"}
              />
              <SelectField
                label="Mata Pelajaran"
                value={form.mapel}
                options={getMapelOptions()}
                onChange={set("mapel")}
                placeholder={form.jenjang ? "Pilih Mata Pelajaran" : "Pilih jenjang dulu"}
              />
            </div>
          </div>

          {/* Section 4: Capaian & Tujuan */}
          <div className="p-5 rounded-2xl"
            style={{ background: 'rgba(30,41,59,0.5)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold"
                style={{ background: 'rgba(59,130,246,0.15)', color: '#3B82F6' }}>4</span>
              Capaian & Materi
            </h3>
            <div className="space-y-4">
              <TextAreaField
                label="Capaian Pembelajaran"
                value={form.capaianPembelajaran}
                onChange={set("capaianPembelajaran")}
                placeholder="Deskripsikan capaian pembelajaran yang ingin diukur..."
              />
              <TextAreaField
                label="Tujuan Pembelajaran"
                value={form.tujuanPembelajaran}
                onChange={set("tujuanPembelajaran")}
                placeholder="Tuliskan tujuan pembelajaran secara spesifik dan terukur..."
              />
              <TextAreaField
                label="Topik / Materi / Lingkup Materi"
                value={form.topikMateri}
                onChange={set("topikMateri")}
                placeholder="Deskripsikan cakupan materi secara spesifik..."
              />
            </div>
          </div>

          {/* Next button */}
          <div className="flex justify-end">
            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #2563eb)',
                boxShadow: '0 4px 20px rgba(59,130,246,0.2)',
              }}>
              Selanjutnya
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
