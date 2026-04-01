import { generateDemoSoal, DemoSoal } from "./demo-data";
import { SoalIdentitas, BagianSoal } from "./settings-store";

export type { DemoSoal };

function delay(ms: number) {
  return new Promise(res => setTimeout(res, ms));
}

export async function generateSoalDemo(
  identitas: SoalIdentitas,
  bagianList: BagianSoal[],
  onProgress: (msg: string) => void,
  onSoalReady: (soal: DemoSoal) => void,
): Promise<DemoSoal[]> {
  const totalSoal = bagianList.reduce((s, b) => s + b.mudah + b.sedang + b.sulit, 0);
  const mapel = identitas.mapel || "Umum";

  onProgress("Mempersiapkan sistem AI...");
  await delay(600);

  onProgress(`Menganalisis kurikulum ${mapel} ${identitas.kelas}...`);
  await delay(800);

  onProgress("AI sedang merumuskan capaian pembelajaran...");
  await delay(700);

  onProgress(`Menyusun bank soal sesuai dimensi kognitif Bloom...`);
  await delay(900);

  onProgress(`Membuat ${totalSoal} butir soal...`);
  await delay(500);

  const soalList = generateDemoSoal(mapel, totalSoal, bagianList);

  for (let i = 0; i < soalList.length; i++) {
    await delay(180 + Math.random() * 120);
    onProgress(`Membuat soal ${i + 1} dari ${soalList.length}...`);
    onSoalReady(soalList[i]);
  }

  onProgress("Menyusun kisi-kisi dan kunci jawaban...");
  await delay(600);

  onProgress("Finalisasi naskah soal...");
  await delay(400);

  return soalList;
}

export async function regenerateSoalDemo(
  soal: DemoSoal,
  catatan: string,
  mapel: string,
  onProgress?: (msg: string) => void,
): Promise<DemoSoal> {
  onProgress?.("AI menganalisis catatan perubahan...");
  await delay(800);

  onProgress?.("Membuat ulang soal...");
  await delay(1200);

  const variants: Partial<DemoSoal>[] = [
    {
      teks: soal.teks.replace(/adalah\.\.\./, "merupakan...").replace(/Hitunglah/, "Tentukanlah"),
      pembahasan: soal.pembahasan + " (Soal direvisi sesuai catatan perubahan.)",
    },
    {
      teks: catatan.length > 10
        ? `[Revisi: ${catatan}] ${soal.teks}`
        : soal.teks.replace(/Jika/, "Apabila").replace(/adalah/, "ialah"),
      opsi: soal.opsi.map((o, i) =>
        i === soal.opsi.findIndex(x => x.startsWith(soal.kunci + "."))
          ? o
          : o.replace(/\d+/, String(Math.floor(Math.random() * 50) + 1))
      ),
      pembahasan: catatan
        ? `Sesuai catatan "${catatan}": ${soal.pembahasan}`
        : soal.pembahasan,
    },
  ];

  const variant = variants[Math.floor(Math.random() * variants.length)];
  return { ...soal, ...variant };
}

export async function generateImageDemo(
  soal: DemoSoal,
  catatan?: string,
  onProgress?: (msg: string) => void,
): Promise<string> {
  onProgress?.("AI membuat prompt gambar...");
  await delay(600);

  onProgress?.("Mengirim ke model image generation...");
  await delay(1500);

  onProgress?.("Memproses gambar...");
  await delay(1000);

  const seeds = ["math", "science", "biology", "physics", "chemistry", "education", "diagram", "chart"];
  const seed = seeds[soal.no % seeds.length];
  return `https://picsum.photos/seed/${seed}-${soal.no}/700/350`;
}

export async function testConnectionDemo(): Promise<{ ok: boolean; msg: string }> {
  await delay(1200);
  const models = [
    "Gemini 2.0 Flash",
    "DeepSeek V3",
    "Llama 3.3 70B",
    "GPT-4o Mini",
  ];
  const model = models[Math.floor(Math.random() * models.length)];
  return {
    ok: true,
    msg: `Koneksi berhasil! Model "${model}" menjawab: "Siap digunakan untuk generasi soal."`,
  };
}
