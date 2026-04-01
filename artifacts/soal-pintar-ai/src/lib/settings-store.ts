export interface AppSettings {
  apiKey: string;
  textModel: string;
  imageModel: string;
  enableImageGeneration: boolean;
  maxTokens: number;
  temperature: number;
}

export interface SoalIdentitas {
  judulSoal: string;
  namaAsesmen: string;
  tahunAjaran: string;
  namaGuru: string;
  natuanPendidikan: string;
  jenjang: string;
  fase: string;
  kelas: string;
  mapel: string;
  capaianPembelajaran: string;
  tujuanPembelajaran: string;
  topikMateri: string;
}

export interface BagianSoal {
  id: string;
  jenis: string;
  mudah: number;
  sedang: number;
  sulit: number;
  opsiJawaban: number;
  dimensi: string[];
  gambar: boolean;
}

export interface SoalGenerated {
  no: number;
  jenis: string;
  tingkat: string;
  dimensi: string;
  teks: string;
  opsi: string[];
  kunci: string;
  pembahasan: string;
  butuhGambar: boolean;
  imagePrompt?: string;
  imageUrl?: string;
  isLoading?: boolean;
  isImageLoading?: boolean;
  error?: string;
}

export interface SoalPaket {
  identitas: SoalIdentitas | null;
  bagianList: BagianSoal[];
  soalGenerated: SoalGenerated[];
  generatedAt?: string;
}

const SETTINGS_KEY = "soal_pintar_settings";
const PAKET_KEY = "soal_pintar_paket";

export const DEFAULT_SETTINGS: AppSettings = {
  apiKey: "",
  textModel: "google/gemini-2.0-flash-exp:free",
  imageModel: "black-forest-labs/flux-schnell",
  enableImageGeneration: false,
  maxTokens: 8192,
  temperature: 0.7,
};

export const DEFAULT_PAKET: SoalPaket = {
  identitas: null,
  bagianList: [],
  soalGenerated: [],
};

export function getSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings: Partial<AppSettings>) {
  const current = getSettings();
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...current, ...settings }));
}

export function getSoalPaket(): SoalPaket {
  try {
    const raw = localStorage.getItem(PAKET_KEY);
    if (!raw) return { ...DEFAULT_PAKET };
    return JSON.parse(raw);
  } catch {
    return { ...DEFAULT_PAKET };
  }
}

export function saveSoalPaket(paket: Partial<SoalPaket>) {
  const current = getSoalPaket();
  localStorage.setItem(PAKET_KEY, JSON.stringify({ ...current, ...paket }));
}

export const POPULAR_TEXT_MODELS = [
  { id: "google/gemini-2.0-flash-exp:free", name: "Gemini 2.0 Flash (Free)", provider: "Google" },
  { id: "google/gemini-flash-1.5", name: "Gemini Flash 1.5", provider: "Google" },
  { id: "google/gemini-2.5-flash-preview", name: "Gemini 2.5 Flash Preview", provider: "Google" },
  { id: "deepseek/deepseek-chat", name: "DeepSeek V3", provider: "DeepSeek" },
  { id: "deepseek/deepseek-r1", name: "DeepSeek R1", provider: "DeepSeek" },
  { id: "meta-llama/llama-3.3-70b-instruct", name: "Llama 3.3 70B Instruct", provider: "Meta" },
  { id: "meta-llama/llama-3.1-8b-instruct:free", name: "Llama 3.1 8B (Free)", provider: "Meta" },
  { id: "qwen/qwen-2.5-72b-instruct", name: "Qwen 2.5 72B Instruct", provider: "Alibaba" },
  { id: "qwen/qwq-32b", name: "QwQ 32B", provider: "Alibaba" },
  { id: "anthropic/claude-3.5-sonnet", name: "Claude 3.5 Sonnet", provider: "Anthropic" },
  { id: "anthropic/claude-3.5-haiku", name: "Claude 3.5 Haiku", provider: "Anthropic" },
  { id: "openai/gpt-4o", name: "GPT-4o", provider: "OpenAI" },
  { id: "openai/gpt-4o-mini", name: "GPT-4o Mini", provider: "OpenAI" },
  { id: "mistralai/mistral-7b-instruct:free", name: "Mistral 7B (Free)", provider: "Mistral" },
  { id: "mistralai/mistral-small", name: "Mistral Small", provider: "Mistral" },
];

export const POPULAR_IMAGE_MODELS = [
  { id: "black-forest-labs/flux-schnell", name: "FLUX Schnell (Fast)", provider: "Black Forest Labs" },
  { id: "black-forest-labs/flux-1.1-pro", name: "FLUX 1.1 Pro", provider: "Black Forest Labs" },
  { id: "black-forest-labs/flux-pro", name: "FLUX Pro", provider: "Black Forest Labs" },
  { id: "stability-ai/stable-diffusion-3-5-large", name: "Stable Diffusion 3.5 Large", provider: "Stability AI" },
  { id: "openai/dall-e-3", name: "DALL·E 3", provider: "OpenAI" },
];
