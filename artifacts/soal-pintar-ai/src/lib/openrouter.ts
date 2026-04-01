import { getSettings, SoalIdentitas, BagianSoal } from "./settings-store";

const OPENROUTER_BASE = "https://openrouter.ai/api/v1";

export interface StreamChunk {
  content?: string;
  done?: boolean;
  error?: string;
}

export async function* streamTextGeneration(
  prompt: string,
  systemPrompt: string,
  onChunk?: (chunk: string) => void,
  model?: string,
): AsyncGenerator<string> {
  const settings = getSettings();
  const apiKey = settings.apiKey;
  if (!apiKey) throw new Error("API Key belum dikonfigurasi. Silakan masuk ke Pengaturan.");

  const selectedModel = model || settings.textModel;

  const response = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.origin,
      "X-Title": "Soal Pintar AI",
    },
    body: JSON.stringify({
      model: selectedModel,
      max_tokens: settings.maxTokens || 8192,
      temperature: settings.temperature ?? 0.7,
      stream: true,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    let msg = `OpenRouter Error ${response.status}`;
    try {
      const parsed = JSON.parse(err);
      msg = parsed.error?.message || msg;
    } catch {}
    throw new Error(msg);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error("No response body");

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed === "data: [DONE]") continue;
      if (!trimmed.startsWith("data: ")) continue;
      try {
        const json = JSON.parse(trimmed.slice(6));
        const content = json.choices?.[0]?.delta?.content;
        if (content) {
          onChunk?.(content);
          yield content;
        }
      } catch {}
    }
  }
}

export async function generateTextComplete(
  prompt: string,
  systemPrompt: string,
  model?: string,
  onChunk?: (partial: string) => void,
): Promise<string> {
  let full = "";
  for await (const chunk of streamTextGeneration(prompt, systemPrompt, undefined, model)) {
    full += chunk;
    onChunk?.(full);
  }
  return full;
}

export async function generateImage(prompt: string, imageModel?: string): Promise<string> {
  const settings = getSettings();
  const apiKey = settings.apiKey;
  if (!apiKey) throw new Error("API Key belum dikonfigurasi.");

  const model = imageModel || settings.imageModel;

  const response = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.origin,
      "X-Title": "Soal Pintar AI",
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    let msg = `Image generation error ${response.status}`;
    try {
      const parsed = JSON.parse(err);
      msg = parsed.error?.message || msg;
    } catch {}
    throw new Error(msg);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("Tidak ada gambar yang dihasilkan.");

  const urlMatch = content.match(/https?:\/\/[^\s)"']+/);
  if (urlMatch) return urlMatch[0];

  const base64Match = content.match(/data:image\/[^;]+;base64,[A-Za-z0-9+/=]+/);
  if (base64Match) return base64Match[0];

  throw new Error("Format gambar tidak dikenal dari respons model.");
}

export function buildSoalSystemPrompt(): string {
  return `Anda adalah AI ahli pendidikan Indonesia yang bertugas membuat soal ujian berkualitas tinggi sesuai dengan Kurikulum Merdeka.

ATURAN PENTING:
1. Hasilkan soal dalam format JSON yang valid dan terstruktur.
2. Gunakan Bahasa Indonesia yang baik, baku, dan akademis.
3. Setiap soal harus sesuai dengan jenjang pendidikan dan dimensi kognitif yang diminta.
4. Untuk soal HOTS (C4-C6), buat soal yang benar-benar mengukur kemampuan analisis, evaluasi, atau kreasi.
5. Pembahasan harus komprehensif dan mendidik.
6. Pastikan kunci jawaban dan opsi konsisten.
7. Format output HARUS berupa JSON valid, jangan tambahkan teks di luar JSON.

FORMAT OUTPUT JSON:
{
  "soal": [
    {
      "no": <nomor>,
      "jenis": "<jenis soal>",
      "tingkat": "<Mudah|Sedang|Sulit>",
      "dimensi": "<C1|C2|C3|C4|C5|C6>",
      "teks": "<teks soal lengkap>",
      "opsi": ["A. ...", "B. ...", "C. ...", "D. ..."],
      "kunci": "<A|B|C|D atau — untuk uraian>",
      "pembahasan": "<pembahasan lengkap dan mendidik>",
      "butuhGambar": <true|false>,
      "imagePrompt": "<prompt bahasa Inggris untuk generate gambar, null jika tidak perlu>"
    }
  ]
}

Untuk soal uraian: opsi = [], kunci = "—", imagePrompt = null.
Untuk soal benar-salah: opsi = ["A. Benar", "B. Salah"].
imagePrompt hanya diisi jika butuhGambar = true, berupa deskripsi visual yang jelas dalam Bahasa Inggris.`;
}

export function buildSoalPrompt(
  identitas: SoalIdentitas,
  bagianList: BagianSoal[],
  catatanTambahan?: string
): string {
  const strukturSoal = bagianList.map((b, i) => {
    const total = b.mudah + b.sedang + b.sulit;
    const dimensiLabels = b.dimensi.join(", ");
    return `Bagian ${i + 1} - ${b.jenis}:
  - Mudah: ${b.mudah} soal
  - Sedang: ${b.sedang} soal
  - Sulit: ${b.sulit} soal
  - Total: ${total} soal
  - Dimensi Kognitif: ${dimensiLabels}
  - Jumlah opsi jawaban (jika pilihan): ${b.opsiJawaban}
  - Butuh gambar ilustrasi: ${b.gambar ? "Ya" : "Tidak"}`;
  }).join("\n\n");

  const totalSoal = bagianList.reduce((sum, b) => sum + b.mudah + b.sedang + b.sulit, 0);

  return `Buat soal ujian dengan spesifikasi berikut:

=== IDENTITAS SOAL ===
Judul: ${identitas.judulSoal || "Asesmen"}
Jenis Asesmen: ${identitas.namaAsesmen}
Tahun Ajaran: ${identitas.tahunAjaran}
Satuan Pendidikan: ${identitas.natuanPendidikan}
Jenjang: ${identitas.jenjang}
Fase: ${identitas.fase}
Kelas: ${identitas.kelas}
Mata Pelajaran: ${identitas.mapel}

=== CAPAIAN & MATERI ===
Capaian Pembelajaran: ${identitas.capaianPembelajaran || "(tidak diisi)"}
Tujuan Pembelajaran: ${identitas.tujuanPembelajaran || "(tidak diisi)"}
Topik/Materi: ${identitas.topikMateri || "(tidak diisi)"}

=== STRUKTUR SOAL ===
${strukturSoal}

=== TOTAL ===
Total soal yang harus dibuat: ${totalSoal} butir soal
Nomor soal dimulai dari 1 dan urut sampai ${totalSoal}.

${catatanTambahan ? `=== CATATAN TAMBAHAN ===\n${catatanTambahan}` : ""}

Hasilkan SEMUA ${totalSoal} soal sesuai spesifikasi di atas dalam format JSON yang telah ditentukan.`;
}

export function buildRegeneratePrompt(
  soal: { no: number; jenis: string; tingkat: string; dimensi: string; teks: string; opsi: string[]; kunci: string; pembahasan: string },
  catatan: string,
  identitas: SoalIdentitas,
): string {
  return `Buat ulang soal berikut dengan perubahan yang diminta.

=== KONTEKS ===
Mata Pelajaran: ${identitas.mapel}
Jenjang: ${identitas.jenjang} - ${identitas.kelas}
Topik: ${identitas.topikMateri}

=== SOAL LAMA ===
No: ${soal.no}
Jenis: ${soal.jenis}
Tingkat: ${soal.tingkat}
Dimensi: ${soal.dimensi}
Soal: ${soal.teks}
Kunci: ${soal.kunci}

=== CATATAN PERUBAHAN ===
${catatan}

Hasilkan SATU soal baru dengan nomor ${soal.no} yang mempertahankan jenis (${soal.jenis}), tingkat (${soal.tingkat}), dan dimensi (${soal.dimensi}), namun dengan perubahan sesuai catatan.

Format output JSON (array dengan 1 elemen):
{ "soal": [{ "no": ${soal.no}, "jenis": "...", "tingkat": "...", "dimensi": "...", "teks": "...", "opsi": [...], "kunci": "...", "pembahasan": "...", "butuhGambar": false, "imagePrompt": null }] }`;
}

export function buildImagePrompt(soalTeks: string, imagePrompt: string, mapel: string, jenjang: string): string {
  return `Educational diagram for a ${jenjang} ${mapel} exam question. ${imagePrompt}. Clean, clear, educational style, white background, high quality, detailed illustration suitable for printed exam paper.`;
}

export function parseSoalFromResponse(text: string): any[] {
  let jsonStr = text;
  const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    jsonStr = jsonMatch[1];
  } else {
    const startIdx = text.indexOf("{");
    const lastIdx = text.lastIndexOf("}");
    if (startIdx !== -1 && lastIdx !== -1) {
      jsonStr = text.slice(startIdx, lastIdx + 1);
    }
  }

  const parsed = JSON.parse(jsonStr.trim());
  return parsed.soal || [];
}
