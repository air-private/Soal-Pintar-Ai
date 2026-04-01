import { useState, useEffect } from "react";
import AppLayout from "../components/layout/AppLayout";
import {
  getSettings,
  saveSettings,
  AppSettings,
  POPULAR_TEXT_MODELS,
  POPULAR_IMAGE_MODELS,
} from "../lib/settings-store";

interface PengaturanPageProps {
  onLogout?: () => void;
}

export default function PengaturanPage({ onLogout }: PengaturanPageProps) {
  const [settings, setSettings] = useState<AppSettings>(getSettings());
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; msg: string } | null>(null);
  const [showKey, setShowKey] = useState(false);
  const [customTextModel, setCustomTextModel] = useState("");
  const [customImageModel, setCustomImageModel] = useState("");

  useEffect(() => {
    const s = getSettings();
    setSettings(s);
    const isCustomText = !POPULAR_TEXT_MODELS.find((m) => m.id === s.textModel);
    if (isCustomText && s.textModel) setCustomTextModel(s.textModel);
    const isCustomImage = !POPULAR_IMAGE_MODELS.find((m) => m.id === s.imageModel);
    if (isCustomImage && s.imageModel) setCustomImageModel(s.imageModel);
  }, []);

  function handleSave() {
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  async function handleTestConnection() {
    if (!settings.apiKey) {
      setTestResult({ ok: false, msg: "Masukkan API Key terlebih dahulu." });
      return;
    }
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${settings.apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": window.location.origin,
          "X-Title": "Soal Pintar AI",
        },
        body: JSON.stringify({
          model: settings.textModel,
          max_tokens: 50,
          messages: [{ role: "user", content: "Balas dengan: OK" }],
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error?.message || `Error ${res.status}`);
      }
      const data = await res.json();
      const reply = data.choices?.[0]?.message?.content || "Respons diterima";
      setTestResult({ ok: true, msg: `Koneksi berhasil! Model menjawab: "${reply.slice(0, 80)}"` });
    } catch (e: any) {
      setTestResult({ ok: false, msg: e.message || "Koneksi gagal." });
    } finally {
      setTesting(false);
    }
  }

  const isCustomText = customTextModel !== "";
  const isCustomImage = customImageModel !== "";

  return (
    <AppLayout onLogout={onLogout}>
      <div className="p-6 md:p-8 max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Pengaturan AI</h1>
          <p className="text-slate-400 mt-1">Konfigurasi model AI dan API key untuk generasi soal</p>
        </div>

        {/* API KEY */}
        <section className="glass-card p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">🔑</div>
            <div>
              <h2 className="font-semibold text-white">OpenRouter API Key</h2>
              <p className="text-xs text-slate-400">Dapatkan API key di <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">openrouter.ai/keys</a></p>
            </div>
          </div>

          <div className="relative">
            <input
              type={showKey ? "text" : "password"}
              value={settings.apiKey}
              onChange={(e) => setSettings({ ...settings, apiKey: e.target.value })}
              placeholder="sk-or-v1-..."
              className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 pr-12 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono text-sm"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
            >
              {showKey ? "🙈" : "👁️"}
            </button>
          </div>

          <div className="flex gap-3 flex-wrap">
            <button
              onClick={handleTestConnection}
              disabled={testing || !settings.apiKey}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {testing ? (
                <>
                  <span className="ai-thinking"><span /><span /><span /></span>
                  Menguji...
                </>
              ) : (
                <><span>⚡</span> Uji Koneksi</>
              )}
            </button>
          </div>

          {testResult && (
            <div className={`rounded-lg px-4 py-3 text-sm flex items-start gap-2 ${testResult.ok ? "bg-green-500/10 border border-green-500/30 text-green-400" : "bg-red-500/10 border border-red-500/30 text-red-400"}`}>
              <span>{testResult.ok ? "✅" : "❌"}</span>
              <span>{testResult.msg}</span>
            </div>
          )}
        </section>

        {/* TEXT MODEL */}
        <section className="glass-card p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">✍️</div>
            <div>
              <h2 className="font-semibold text-white">Model Generasi Teks</h2>
              <p className="text-xs text-slate-400">Digunakan untuk membuat soal ujian</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 max-h-72 overflow-y-auto pr-1 custom-scroll">
            {POPULAR_TEXT_MODELS.map((m) => (
              <label
                key={m.id}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                  settings.textModel === m.id && !isCustomText
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-slate-700 hover:border-slate-500 bg-slate-900/30"
                }`}
                onClick={() => {
                  setCustomTextModel("");
                  setSettings({ ...settings, textModel: m.id });
                }}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${settings.textModel === m.id && !isCustomText ? "border-blue-500" : "border-slate-600"}`}>
                  {settings.textModel === m.id && !isCustomText && <div className="w-2 h-2 rounded-full bg-blue-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{m.name}</div>
                  <div className="text-xs text-slate-500">{m.provider} · {m.id}</div>
                </div>
                {m.id.includes(":free") && (
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">FREE</span>
                )}
              </label>
            ))}
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1.5">Custom Model ID (opsional)</label>
            <input
              type="text"
              value={customTextModel}
              onChange={(e) => {
                setCustomTextModel(e.target.value);
                if (e.target.value) setSettings({ ...settings, textModel: e.target.value });
              }}
              placeholder="contoh: qwen/qwen3-235b-a22b:free"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm font-mono"
            />
          </div>
        </section>

        {/* IMAGE GENERATION */}
        <section className="glass-card p-6 rounded-xl space-y-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400">🖼️</div>
              <div>
                <h2 className="font-semibold text-white">Generasi Gambar (Opsional)</h2>
                <p className="text-xs text-slate-400">Untuk soal yang membutuhkan ilustrasi gambar</p>
              </div>
            </div>
            <button
              onClick={() => setSettings({ ...settings, enableImageGeneration: !settings.enableImageGeneration })}
              className={`relative w-12 h-6 rounded-full transition-colors ${settings.enableImageGeneration ? "bg-blue-500" : "bg-slate-600"}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${settings.enableImageGeneration ? "translate-x-6" : "translate-x-0.5"}`} />
            </button>
          </div>

          {settings.enableImageGeneration && (
            <>
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
                ⚠️ Generasi gambar membutuhkan model yang mendukung image generation. Biaya per gambar lebih tinggi dari teks.
              </div>

              <div className="grid grid-cols-1 gap-2">
                {POPULAR_IMAGE_MODELS.map((m) => (
                  <label
                    key={m.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                      settings.imageModel === m.id && !isCustomImage
                        ? "border-amber-500 bg-amber-500/10"
                        : "border-slate-700 hover:border-slate-500 bg-slate-900/30"
                    }`}
                    onClick={() => {
                      setCustomImageModel("");
                      setSettings({ ...settings, imageModel: m.id });
                    }}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${settings.imageModel === m.id && !isCustomImage ? "border-amber-500" : "border-slate-600"}`}>
                      {settings.imageModel === m.id && !isCustomImage && <div className="w-2 h-2 rounded-full bg-amber-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white">{m.name}</div>
                      <div className="text-xs text-slate-500">{m.provider} · {m.id}</div>
                    </div>
                  </label>
                ))}
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1.5">Custom Image Model ID (opsional)</label>
                <input
                  type="text"
                  value={customImageModel}
                  onChange={(e) => {
                    setCustomImageModel(e.target.value);
                    if (e.target.value) setSettings({ ...settings, imageModel: e.target.value });
                  }}
                  placeholder="contoh: black-forest-labs/flux-1.1-pro"
                  className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-sm font-mono"
                />
              </div>
            </>
          )}
        </section>

        {/* ADVANCED */}
        <section className="glass-card p-6 rounded-xl space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-slate-300">⚙️</div>
            <h2 className="font-semibold text-white">Pengaturan Lanjutan</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Max Tokens</label>
              <input
                type="number"
                value={settings.maxTokens}
                onChange={(e) => setSettings({ ...settings, maxTokens: parseInt(e.target.value) || 8192 })}
                min={1024}
                max={32000}
                step={1024}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-blue-500 text-sm"
              />
              <p className="text-xs text-slate-500 mt-1">Rekomenasi: 8192</p>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1.5">Temperature: {settings.temperature}</label>
              <input
                type="range"
                value={settings.temperature}
                onChange={(e) => setSettings({ ...settings, temperature: parseFloat(e.target.value) })}
                min={0}
                max={1}
                step={0.05}
                className="w-full mt-3 accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>Presisi (0)</span>
                <span>Kreatif (1)</span>
              </div>
            </div>
          </div>
        </section>

        {/* SAVE */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            className="px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold transition-colors"
          >
            Simpan Pengaturan
          </button>
          {saved && (
            <div className="flex items-center gap-2 text-green-400 text-sm">
              <span>✅</span>
              <span>Pengaturan berhasil disimpan!</span>
            </div>
          )}
        </div>

        {/* INFO */}
        <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 text-xs text-slate-400 space-y-1">
          <p className="font-medium text-slate-300">📌 Cara mendapatkan API Key OpenRouter:</p>
          <p>1. Daftar di <a href="https://openrouter.ai" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">openrouter.ai</a></p>
          <p>2. Masuk ke dashboard dan pilih "Keys"</p>
          <p>3. Buat API Key baru dan salin ke kolom di atas</p>
          <p>4. Isi kredit (credit) minimal untuk mulai menggunakan</p>
          <p className="mt-2 text-slate-500">API Key disimpan hanya di browser Anda (localStorage) dan tidak dikirim ke server kami.</p>
        </div>
      </div>
    </AppLayout>
  );
}
