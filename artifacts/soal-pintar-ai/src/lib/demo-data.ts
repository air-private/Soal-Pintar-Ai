export interface DemoSoal {
  no: number;
  jenis: string;
  tingkat: string;
  dimensi: string;
  teks: string;
  opsi: string[];
  kunci: string;
  pembahasan: string;
  butuhGambar: boolean;
  imageUrl?: string;
}

const SOAL_MATEMATIKA: DemoSoal[] = [
  { no: 1, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C1", teks: "Nilai dari 2³ × 4² adalah...", opsi: ["A. 64", "B. 128", "C. 256", "D. 512"], kunci: "B", pembahasan: "2³ × 4² = 8 × 16 = 128. Ingat bahwa 2³ = 8 dan 4² = 16, sehingga hasil perkaliannya adalah 128.", butuhGambar: false },
  { no: 2, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C2", teks: "Diketahui f(x) = 3x − 7. Nilai f(5) adalah...", opsi: ["A. 8", "B. 15", "C. 22", "D. −7"], kunci: "A", pembahasan: "f(5) = 3(5) − 7 = 15 − 7 = 8. Substitusi x = 5 ke fungsi f(x) = 3x − 7.", butuhGambar: false },
  { no: 3, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C3", teks: "Himpunan penyelesaian pertidaksamaan 2x + 5 > 13 adalah...", opsi: ["A. x > 4", "B. x > 9", "C. x < 4", "D. x ≥ 4"], kunci: "A", pembahasan: "2x + 5 > 13 → 2x > 8 → x > 4. Kurangi kedua ruas dengan 5, lalu bagi dengan 2.", butuhGambar: false },
  { no: 4, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C3", teks: "Titik potong garis 3x + 2y = 12 dengan sumbu Y adalah...", opsi: ["A. (0, 4)", "B. (0, 6)", "C. (4, 0)", "D. (6, 0)"], kunci: "B", pembahasan: "Substitusi x = 0: 3(0) + 2y = 12 → 2y = 12 → y = 6. Jadi titik potong dengan sumbu Y adalah (0, 6).", butuhGambar: false },
  { no: 5, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C4", teks: "Grafik fungsi f(x) = x² − 6x + 8 memotong sumbu X di titik...", opsi: ["A. (2, 0) dan (4, 0)", "B. (−2, 0) dan (−4, 0)", "C. (1, 0) dan (8, 0)", "D. (2, 0) dan (−4, 0)"], kunci: "A", pembahasan: "Faktorkan: x² − 6x + 8 = (x − 2)(x − 4) = 0, sehingga x = 2 atau x = 4. Titik potong sumbu X: (2, 0) dan (4, 0).", butuhGambar: false },
  { no: 6, jenis: "Pilihan Ganda", tingkat: "Sulit", dimensi: "C4", teks: "Nilai minimum fungsi f(x) = 2x² − 8x + 11 adalah...", opsi: ["A. 2", "B. 3", "C. 4", "D. 5"], kunci: "B", pembahasan: "Nilai minimum: f(x_min) = f(−b/2a) = f(2) = 2(4) − 8(2) + 11 = 8 − 16 + 11 = 3. Titik puncak di x = b/(2a) = 8/4 = 2.", butuhGambar: false },
  { no: 7, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C1", teks: "Bentuk sederhana dari ⁴√(16x⁸) adalah...", opsi: ["A. 2x²", "B. 4x²", "C. 2x⁴", "D. 4x⁴"], kunci: "A", pembahasan: "⁴√(16x⁸) = ⁴√16 × ⁴√(x⁸) = 2 × x² = 2x². Gunakan sifat ⁴√(aⁿ) = a^(n/4).", butuhGambar: false },
  { no: 8, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C3", teks: "Jika log₂ 8 = p, maka log₂ 64 = ...", opsi: ["A. 2p", "B. 3p", "C. p²", "D. p + 3"], kunci: "A", pembahasan: "log₂ 8 = 3 = p, dan log₂ 64 = log₂ (8²) = 2 · log₂ 8 = 2p. Menggunakan sifat logaritma log aⁿ = n · log a.", butuhGambar: false },
  { no: 9, jenis: "Pilihan Ganda Kompleks", tingkat: "Sedang", dimensi: "C4", teks: "Pernyataan berikut yang BENAR tentang fungsi kuadrat f(x) = ax² + bx + c adalah... (Pilih lebih dari satu)\n(1) Jika a > 0, parabola terbuka ke atas\n(2) Diskriminan = b² − 4ac\n(3) Jika D > 0, fungsi tidak memiliki akar real\n(4) Titik puncak berada di x = −b/2a", opsi: ["A. (1), (2), dan (4)", "B. (1) dan (3)", "C. (2), (3), dan (4)", "D. Semua benar"], kunci: "A", pembahasan: "Pernyataan (1) benar: a > 0 → parabola terbuka ke atas. (2) benar: diskriminan D = b² − 4ac. (4) benar: titik puncak di x = −b/(2a). Pernyataan (3) SALAH: jika D > 0, fungsi memiliki DUA akar real berbeda.", butuhGambar: false },
  { no: 10, jenis: "Uraian", tingkat: "Sulit", dimensi: "C5", teks: "Sebuah perusahaan memperkirakan keuntungan (dalam jutaan rupiah) mengikuti fungsi K(x) = −2x² + 20x − 32, di mana x adalah jumlah produk (dalam ribuan unit) yang diproduksi.\na) Tentukan jumlah produksi agar keuntungan maksimum!\nb) Berapa keuntungan maksimum yang dapat dicapai?\nc) Evaluasi: apakah produksi 10.000 unit menguntungkan?", opsi: [], kunci: "—", pembahasan: "a) Keuntungan maks di x = −20/(2×−2) = 5 (ribu unit).\nb) K(5) = −2(25) + 100 − 32 = −50 + 100 − 32 = 18 (juta rupiah).\nc) K(10) = −200 + 200 − 32 = −32 < 0, berarti produksi 10.000 unit MERUGI sebesar 32 juta rupiah.", butuhGambar: false },
];

const SOAL_BIOLOGI: DemoSoal[] = [
  { no: 1, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C1", teks: "Organel sel yang berfungsi sebagai pusat pengendali seluruh aktivitas sel adalah...", opsi: ["A. Mitokondria", "B. Inti sel (nukleus)", "C. Ribosom", "D. Vakuola"], kunci: "B", pembahasan: "Inti sel (nukleus) mengandung DNA dan RNA yang berfungsi sebagai pusat pengendali seluruh aktivitas sel, termasuk sintesis protein dan pembelahan sel.", butuhGambar: false },
  { no: 2, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C3", teks: "Pada proses fotosintesis, CO₂ dan H₂O diubah menjadi glukosa dengan bantuan cahaya matahari. Reaksi ini terjadi di...", opsi: ["A. Mitokondria", "B. Sitoplasma", "C. Kloroplas", "D. Nukleus"], kunci: "C", pembahasan: "Fotosintesis terjadi di kloroplas, tepatnya di tilakoid (reaksi terang) dan stroma (siklus Calvin/reaksi gelap). Rumus: 6CO₂ + 6H₂O + energi cahaya → C₆H₁₂O₆ + 6O₂.", butuhGambar: false },
  { no: 3, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C4", teks: "Perbedaan utama antara sel prokariotik dan eukariotik adalah...", opsi: ["A. Ukuran sel", "B. Ada tidaknya membran inti sel", "C. Jenis DNA yang dimiliki", "D. Kemampuan membelah diri"], kunci: "B", pembahasan: "Perbedaan fundamental antara sel prokariotik (bakteri) dan eukariotik (hewan, tumbuhan, jamur) adalah ada/tidaknya membran inti. Sel prokariotik tidak memiliki membran inti (materi genetik menyebar di sitoplasma).", butuhGambar: false },
  { no: 4, jenis: "Uraian", tingkat: "Sulit", dimensi: "C5", teks: "Bandingkan proses respirasi aerob dan anaerob! Jelaskan:\na) Tempat berlangsungnya proses\nb) Hasil akhir reaksi\nc) Jumlah ATP yang dihasilkan\nd) Sebutkan contoh organisme atau kondisi yang menggunakan masing-masing proses!", opsi: [], kunci: "—", pembahasan: "Respirasi aerob: terjadi di mitokondria, menghasilkan CO₂ + H₂O + 36-38 ATP. Respirasi anaerob: terjadi di sitoplasma, menghasilkan asam laktat (otot manusia) atau etanol + CO₂ (ragi), hanya 2 ATP. Aerob jauh lebih efisien energinya.", butuhGambar: false },
  { no: 5, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C2", teks: "Proses pembelahan sel yang menghasilkan dua sel anak identik dengan sel induk disebut...", opsi: ["A. Meiosis", "B. Mitosis", "C. Oogenesis", "D. Spermatogenesis"], kunci: "B", pembahasan: "Mitosis menghasilkan 2 sel anak yang identik dengan sel induk (jumlah kromosom sama = 2n/diploid). Meiosis menghasilkan 4 sel anak dengan setengah jumlah kromosom (n/haploid) untuk reproduksi seksual.", butuhGambar: false },
  { no: 6, jenis: "Pilihan Ganda Kompleks", tingkat: "Sedang", dimensi: "C4", teks: "Pernyataan berikut yang benar tentang DNA adalah... (pilih semua yang benar)\n(1) DNA terdapat di dalam inti sel\n(2) DNA berbentuk double helix\n(3) DNA mengandung basa urasil\n(4) DNA berfungsi menyimpan informasi genetik", opsi: ["A. (1), (2), dan (4)", "B. (1), (3), dan (4)", "C. (2), (3), dan (4)", "D. Semua benar"], kunci: "A", pembahasan: "Pernyataan (1), (2), dan (4) benar. Pernyataan (3) SALAH: DNA mengandung basa timin (T), bukan urasil. Urasil terdapat pada RNA.", butuhGambar: false },
  { no: 7, jenis: "Pilihan Ganda", tingkat: "Sulit", dimensi: "C5", teks: "Seorang ilmuwan menemukan organisme bersel tunggal tanpa membran inti. Organisme ini kemungkinan besar termasuk dalam kingdom...", opsi: ["A. Fungi", "B. Plantae", "C. Monera (Prokaryota)", "D. Protista"], kunci: "C", pembahasan: "Organisme tanpa membran inti (prokariotik) termasuk kingdom Monera (Prokaryota), yang meliputi bakteri dan arkea. Kingdom lainnya (Fungi, Plantae, Protista) semuanya bersifat eukariotik (memiliki membran inti).", butuhGambar: false },
  { no: 8, jenis: "Uraian", tingkat: "Sedang", dimensi: "C4", teks: "Jelaskan mekanisme transport aktif pada membran sel! Mengapa transport aktif memerlukan energi ATP? Berikan contoh transport aktif yang penting dalam tubuh manusia!", opsi: [], kunci: "—", pembahasan: "Transport aktif adalah perpindahan zat melawan gradien konsentrasi (dari rendah ke tinggi), sehingga memerlukan energi ATP. Contoh: pompa Na⁺/K⁺ (menjaga potensial membran saraf), pompa proton di mitokondria, penyerapan glukosa di usus.", butuhGambar: false },
  { no: 9, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C1", teks: "Klorofil adalah pigmen fotosintesis yang terdapat pada...", opsi: ["A. Mitokondria", "B. Kloroplas", "C. Vakuola", "D. Sitoplasma"], kunci: "B", pembahasan: "Klorofil berada di kloroplas, tepatnya pada membran tilakoid. Klorofil menyerap cahaya (terutama merah dan biru) dan memantulkan cahaya hijau, itulah mengapa tumbuhan tampak hijau.", butuhGambar: false },
  { no: 10, jenis: "Pilihan Ganda", tingkat: "Sulit", dimensi: "C6", teks: "Jika Anda seorang peneliti ingin meningkatkan efisiensi fotosintesis suatu tanaman pangan, strategi manakah yang paling tepat?", opsi: ["A. Memperkecil ukuran daun", "B. Meningkatkan konsentrasi CO₂ dan cahaya secara terkontrol", "C. Mengurangi kadar klorofil", "D. Menurunkan suhu lingkungan secara drastis"], kunci: "B", pembahasan: "Fotosintesis dipengaruhi oleh intensitas cahaya, konsentrasi CO₂, suhu, dan kadar klorofil. Meningkatkan CO₂ dan cahaya secara terkontrol (dalam greenhouse) adalah strategi paling efektif dan terbukti ilmiah untuk meningkatkan hasil panen.", butuhGambar: false },
];

const SOAL_FISIKA: DemoSoal[] = [
  { no: 1, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C1", teks: "Sebuah benda bermassa 2 kg bergerak dengan kecepatan 10 m/s. Energi kinetik benda tersebut adalah...", opsi: ["A. 10 J", "B. 20 J", "C. 100 J", "D. 200 J"], kunci: "C", pembahasan: "Ek = ½mv² = ½ × 2 × (10)² = ½ × 2 × 100 = 100 J. Rumus energi kinetik adalah Ek = ½mv², dengan m = massa (kg) dan v = kecepatan (m/s).", butuhGambar: false },
  { no: 2, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C3", teks: "Sebuah benda dijatuhkan bebas dari ketinggian 20 m (g = 10 m/s²). Waktu yang diperlukan benda hingga menyentuh tanah adalah...", opsi: ["A. 1 s", "B. 2 s", "C. √2 s", "D. 4 s"], kunci: "B", pembahasan: "h = ½gt² → 20 = ½ × 10 × t² → t² = 4 → t = 2 s. Menggunakan rumus gerak jatuh bebas tanpa kecepatan awal.", butuhGambar: false },
  { no: 3, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C4", teks: "Dua benda A (3 kg) dan B (5 kg) bergerak berlawanan arah. A bergerak ke kanan 4 m/s, B ke kiri 2 m/s. Momentum total sistem adalah...", opsi: ["A. 2 kg·m/s ke kanan", "B. 2 kg·m/s ke kiri", "C. 22 kg·m/s ke kanan", "D. 0 kg·m/s"], kunci: "A", pembahasan: "p_A = 3 × 4 = 12 kg·m/s (kanan, +). p_B = 5 × (−2) = −10 kg·m/s (kiri, −). p_total = 12 + (−10) = +2 kg·m/s (ke kanan).", butuhGambar: false },
  { no: 4, jenis: "Uraian", tingkat: "Sulit", dimensi: "C5", teks: "Sebuah pegas dengan konstanta pegas k = 200 N/m ditekan sejauh 0,1 m dari posisi setimbang.\na) Hitung energi potensial elastik yang tersimpan!\nb) Jika pegas melemparkan benda bermassa 0,5 kg, berapa kecepatan maksimum benda?\nc) Faktor apa yang mempengaruhi kecepatan maksimum benda?", opsi: [], kunci: "—", pembahasan: "a) Ep = ½kx² = ½ × 200 × (0,1)² = 1 J\nb) Ep = Ek_max → 1 = ½mv² → v² = 4 → v = 2 m/s\nc) Faktor: konstanta pegas (k), simpangan (x), dan massa benda (m). Semakin besar k dan x, semakin besar kecepatan; semakin besar m, semakin kecil kecepatan.", butuhGambar: false },
  { no: 5, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C2", teks: "Hukum Newton II menyatakan bahwa percepatan benda sebanding dengan...", opsi: ["A. Massa benda", "B. Resultan gaya yang bekerja", "C. Kecepatan benda", "D. Energi kinetik benda"], kunci: "B", pembahasan: "Hukum Newton II: F = ma, artinya percepatan (a) berbanding lurus dengan resultan gaya (ΣF) dan berbanding terbalik dengan massa (m). Rumus: a = ΣF/m.", butuhGambar: false },
];

const SOAL_BAHASA_INDONESIA: DemoSoal[] = [
  { no: 1, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C1", teks: "Teks yang berisi pendapat dan argumen penulis tentang suatu isu dengan tujuan meyakinkan pembaca disebut...", opsi: ["A. Teks narasi", "B. Teks deskripsi", "C. Teks argumentasi/persuasi", "D. Teks prosedur"], kunci: "C", pembahasan: "Teks argumentasi/persuasi bertujuan meyakinkan pembaca dengan menyajikan bukti, data, dan argumen logis. Berbeda dengan narasi (bercerita), deskripsi (menggambarkan), atau prosedur (langkah-langkah).", butuhGambar: false },
  { no: 2, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C4", teks: "Bacalah kutipan berikut!\n'Matahari belum tampak, namun semburat merah keemasan telah melukis cakrawala timur.'\nMajas yang digunakan dalam kalimat tersebut adalah...", opsi: ["A. Personifikasi", "B. Metafora", "C. Hiperbola", "D. Simile"], kunci: "A", pembahasan: "Personifikasi adalah majas yang menggambarkan benda mati seolah-olah memiliki sifat manusia. 'Melukis cakrawala' = matahari/semburat keemasan digambarkan seperti pelukis (perbuatan manusia).", butuhGambar: false },
  { no: 3, jenis: "Uraian", tingkat: "Sulit", dimensi: "C6", teks: "Tuliskan sebuah paragraf argumentasi (5-7 kalimat) tentang pentingnya literasi digital di era modern! Pastikan paragraf Anda memiliki:\na) Kalimat topik yang jelas\nb) Minimal 2 argumen pendukung dengan bukti/data\nc) Kalimat penutup yang menegaskan pendapat", opsi: [], kunci: "—", pembahasan: "Paragraf argumentasi yang baik harus memiliki: (1) Kalimat topik/gagasan utama yang spesifik, (2) Argumen pendukung disertai fakta/data konkret (misal: 78% hoaks menyebar via media sosial), (3) Koherensi antar kalimat dengan konjungsi yang tepat, (4) Kalimat penutup yang menegaskan kembali pendapat.", butuhGambar: false },
  { no: 4, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C3", teks: "Pola pengembangan paragraf yang memaparkan serangkaian peristiwa secara berurutan dari awal hingga akhir disebut...", opsi: ["A. Kronologis", "B. Spasial", "C. Deduktif", "D. Generalisasi"], kunci: "A", pembahasan: "Kronologis = pola berdasarkan urutan waktu (dari pertama hingga terakhir). Spasial = berdasarkan ruang/tempat. Deduktif = dari umum ke khusus. Generalisasi = dari khusus ke umum (induktif).", butuhGambar: false },
  { no: 5, jenis: "Pilihan Ganda", tingkat: "Sulit", dimensi: "C5", teks: "Perhatikan dua teks berikut!\nTeks A: 'Pelajar harus membatasi penggunaan gadget karena menyebabkan kecanduan.'\nTeks B: 'Gadget adalah alat belajar efektif jika digunakan dengan bijak dan terarah.'\nPernyataan yang paling tepat untuk mengevaluasi kedua teks tersebut adalah...", opsi: ["A. Teks A lebih objektif karena menyajikan dampak negatif", "B. Teks B lebih komprehensif karena mengakui potensi positif gadget dengan syarat", "C. Kedua teks sama-sama tidak valid karena tidak menyertakan data", "D. Teks A lebih benar karena gadget memang berbahaya"], kunci: "B", pembahasan: "Teks B lebih komprehensif karena tidak bersifat menghakimi (tergantung penggunaan). Teks A bersifat generalisasi berlebihan. Evaluasi yang baik harus mempertimbangkan nuansa dan konteks, bukan sekedar pro-kontra.", butuhGambar: false },
];

const SOAL_DEFAULT: DemoSoal[] = [
  { no: 1, jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C1", teks: "Manakah yang merupakan definisi paling tepat dari konsep utama dalam materi ini?", opsi: ["A. Pengertian dasar yang mencakup seluruh aspek konsep", "B. Definisi parsial yang hanya mencakup sebagian aspek", "C. Pengertian yang bertentangan dengan teori yang ada", "D. Definisi yang tidak relevan dengan konteks pembelajaran"], kunci: "A", pembahasan: "Pemahaman dasar suatu konsep mencakup seluruh aspek yang relevan. Memahami definisi yang komprehensif adalah fondasi utama dalam mempelajari suatu bidang ilmu.", butuhGambar: false },
  { no: 2, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C3", teks: "Berdasarkan konsep yang telah dipelajari, bagaimana cara menerapkan prinsip ini dalam situasi nyata?", opsi: ["A. Dengan mengidentifikasi masalah, menganalisis, lalu menerapkan solusi yang sesuai", "B. Langsung menerapkan solusi tanpa analisis terlebih dahulu", "C. Mengabaikan konteks dan langsung menggunakan rumus baku", "D. Menunggu arahan tanpa berinisiatif"], kunci: "A", pembahasan: "Penerapan konsep dalam situasi nyata memerlukan tahapan: identifikasi masalah → analisis → penentuan solusi → evaluasi. Ini adalah siklus pemecahan masalah yang efektif.", butuhGambar: false },
  { no: 3, jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C4", teks: "Analisis hubungan antara dua variabel berikut: jika variabel A meningkat, maka variabel B...", opsi: ["A. Selalu meningkat secara proporsional", "B. Selalu menurun secara terbalik", "C. Bergantung pada faktor-faktor lain yang mempengaruhi", "D. Tidak memiliki hubungan sama sekali"], kunci: "C", pembahasan: "Hubungan antar variabel dalam ilmu pengetahuan umumnya tidak bersifat absolut dan dipengaruhi oleh banyak faktor. Kemampuan menganalisis konteks dan faktor pendukung adalah kompetensi HOTS yang penting.", butuhGambar: false },
  { no: 4, jenis: "Uraian", tingkat: "Sulit", dimensi: "C5", teks: "Evaluasilah pernyataan berikut dan berikan pendapat Anda yang didukung dengan minimal 3 argumen logis:\n'Penguasaan teori tanpa praktik tidak akan menghasilkan kompetensi yang sesungguhnya.'\nApakah Anda setuju atau tidak setuju? Jelaskan!", opsi: [], kunci: "—", pembahasan: "Jawaban yang baik mencakup: (1) Posisi yang jelas (setuju/tidak setuju), (2) Minimal 3 argumen yang logis dan berurutan, (3) Contoh konkret dari kehidupan nyata, (4) Kesimpulan yang konsisten dengan posisi awal. Penilaian berdasarkan kualitas argumen, bukan posisi yang dipilih.", butuhGambar: false },
  { no: 5, jenis: "Pilihan Ganda Kompleks", tingkat: "Sedang", dimensi: "C4", teks: "Pernyataan berikut yang BENAR tentang proses pembelajaran yang efektif adalah... (pilih semua yang benar)\n(1) Melibatkan pemahaman konsep, bukan hanya hafalan\n(2) Hanya dapat dilakukan secara formal di sekolah\n(3) Memerlukan umpan balik (feedback) yang konstruktif\n(4) Berkaitan dengan penerapan dalam kehidupan nyata", opsi: ["A. (1), (3), dan (4)", "B. (1) dan (2)", "C. (2), (3), dan (4)", "D. Semua benar"], kunci: "A", pembahasan: "Pernyataan (1), (3), dan (4) benar. Pernyataan (2) SALAH karena pembelajaran efektif dapat terjadi di mana saja (informal, non-formal, formal). Umpan balik dan relevansi praktis adalah kunci pembelajaran efektif.", butuhGambar: false },
];

export function generateDemoSoal(mapel: string, jumlah: number, bagianList: any[]): DemoSoal[] {
  let basePool: DemoSoal[] = [];

  const mapelLower = mapel.toLowerCase();
  if (mapelLower.includes("matematika")) basePool = SOAL_MATEMATIKA;
  else if (mapelLower.includes("biologi")) basePool = SOAL_BIOLOGI;
  else if (mapelLower.includes("fisika")) basePool = SOAL_FISIKA;
  else if (mapelLower.includes("bahasa indonesia")) basePool = SOAL_BAHASA_INDONESIA;
  else basePool = SOAL_DEFAULT;

  const result: DemoSoal[] = [];
  let no = 1;

  for (const bagian of bagianList) {
    const jenis = bagian.jenis || "Pilihan Ganda";
    const dimensiList: string[] = bagian.dimensi || ["C2"];
    const totalBagian = (bagian.mudah || 0) + (bagian.sedang || 0) + (bagian.sulit || 0);

    for (let i = 0; i < totalBagian; i++) {
      const tingkat = i < bagian.mudah ? "Mudah" : i < bagian.mudah + bagian.sedang ? "Sedang" : "Sulit";
      const dimensi = dimensiList[i % dimensiList.length] || "C2";
      const base = basePool[(no - 1) % basePool.length];

      const soal: DemoSoal = {
        ...base,
        no,
        jenis,
        tingkat,
        dimensi: dimensi.toUpperCase(),
        butuhGambar: bagian.gambar && i % 3 === 0,
      };

      if (soal.butuhGambar) {
        soal.imageUrl = `https://picsum.photos/seed/${mapel}-${no}/600/300`;
      }

      result.push(soal);
      no++;
    }
  }

  return result.slice(0, jumlah);
}

export const DEMO_BANK_SOAL = [
  { id: 1, judul: "Analisis Fungsi Kuadrat dan Aplikasi dalam Kehidupan", mapel: "Matematika", jenjang: "SMA", kelas: "Kelas 10", jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C4", tags: ["fungsi", "kuadrat", "aljabar"], starred: true, tanggal: "2026-03-28", soalCount: 10 },
  { id: 2, judul: "Perbedaan Sel Prokariotik dan Eukariotik", mapel: "Biologi", jenjang: "SMA", kelas: "Kelas 11", jenis: "Uraian", tingkat: "Sulit", dimensi: "C5", tags: ["sel", "biologi", "HOTS"], starred: false, tanggal: "2026-03-26", soalCount: 5 },
  { id: 3, judul: "Hukum Newton dan Dinamika Benda", mapel: "Fisika", jenjang: "SMA", kelas: "Kelas 10", jenis: "Pilihan Ganda Kompleks", tingkat: "Mudah", dimensi: "C3", tags: ["fisika", "hukum newton", "gaya"], starred: true, tanggal: "2026-03-25", soalCount: 8 },
  { id: 4, judul: "Unsur Intrinsik Prosa dan Novel", mapel: "Bahasa Indonesia", jenjang: "SMP", kelas: "Kelas 9", jenis: "Uraian", tingkat: "Sedang", dimensi: "C2", tags: ["sastra", "novel", "prosa"], starred: false, tanggal: "2026-03-24", soalCount: 6 },
  { id: 5, judul: "Molaritas dan Konsentrasi Larutan", mapel: "Kimia", jenjang: "SMA", kelas: "Kelas 11", jenis: "Isian Singkat", tingkat: "Sulit", dimensi: "C3", tags: ["kimia", "larutan", "molaritas"], starred: false, tanggal: "2026-03-22", soalCount: 12 },
  { id: 6, judul: "Pancasila sebagai Dasar Negara — Studi Kasus", mapel: "Pendidikan Pancasila", jenjang: "SMP", kelas: "Kelas 8", jenis: "Studi Kasus", tingkat: "Sedang", dimensi: "C4", tags: ["pancasila", "pkn", "negara"], starred: true, tanggal: "2026-03-20", soalCount: 7 },
  { id: 7, judul: "Sistem Persamaan Linear Dua Variabel", mapel: "Matematika", jenjang: "SMP", kelas: "Kelas 8", jenis: "Pilihan Ganda", tingkat: "Sedang", dimensi: "C3", tags: ["SPLDV", "linear", "aljabar"], starred: false, tanggal: "2026-03-18", soalCount: 15 },
  { id: 8, judul: "Fotosintesis dan Respirasi Tumbuhan", mapel: "Biologi", jenjang: "SMP", kelas: "Kelas 7", jenis: "Pilihan Ganda", tingkat: "Mudah", dimensi: "C1", tags: ["fotosintesis", "respirasi", "tumbuhan"], starred: true, tanggal: "2026-03-15", soalCount: 20 },
  { id: 9, judul: "Tekanan Hidrostatis dan Hukum Archimedes", mapel: "Fisika", jenjang: "SMA", kelas: "Kelas 11", jenis: "Uraian", tingkat: "Sulit", dimensi: "C5", tags: ["fluida", "archimedes", "tekanan"], starred: false, tanggal: "2026-03-12", soalCount: 8 },
  { id: 10, jenis: "Pilihan Ganda", id: 10, judul: "Perubahan Sosial dan Globalisasi", mapel: "Sosiologi", jenjang: "SMA", kelas: "Kelas 12", tingkat: "Sedang", dimensi: "C4", tags: ["sosiologi", "globalisasi", "perubahan sosial"], starred: false, tanggal: "2026-03-10", soalCount: 10 },
  { id: 11, judul: "Ikatan Kimia dan Struktur Lewis", mapel: "Kimia", jenjang: "SMA", kelas: "Kelas 10", jenis: "Pilihan Ganda Kompleks", tingkat: "Sedang", dimensi: "C4", tags: ["kimia", "ikatan kimia", "lewis"], starred: true, tanggal: "2026-03-08", soalCount: 12 },
  { id: 12, judul: "Geografi Indonesia — Kondisi Fisik Wilayah", mapel: "Geografi", jenjang: "SMA", kelas: "Kelas 10", jenis: "Uraian", tingkat: "Mudah", dimensi: "C2", tags: ["geografi", "wilayah", "fisik"], starred: false, tanggal: "2026-03-05", soalCount: 9 },
] as any[];
