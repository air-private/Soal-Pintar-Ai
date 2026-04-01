import { useState } from "react";
import { Sparkles, Eye, EyeOff, ArrowRight, BookOpen, Zap, Shield } from "lucide-react";

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) {
      newErrors.email = "Email tidak boleh kosong";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Format email tidak valid";
    }
    if (!password) {
      newErrors.password = "Password tidak boleh kosong";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div className="min-h-screen flex" style={{ background: '#020617' }}>
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:flex-1 flex-col justify-between p-12 relative overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
        {/* Gradient glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-10"
          style={{ background: 'radial-gradient(circle, #C9A96E, transparent)' }} />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3B82F6, #1d4ed8)' }}>
            <Sparkles size={18} className="text-white" />
          </div>
          <div>
            <div className="text-base font-bold text-white">Soal Pintar AI</div>
            <div className="text-xs font-medium" style={{ color: '#C9A96E' }}>Platform Ujian Berbasis AI</div>
          </div>
        </div>

        {/* Main content */}
        <div className="relative">
          <div className="text-4xl font-bold text-white leading-tight mb-4">
            Buat Soal Ujian<br />
            <span style={{ color: '#C9A96E' }}>Lebih Cerdas</span>,<br />
            Lebih Efisien
          </div>
          <p className="text-sm leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.45)' }}>
            Platform berbasis kecerdasan buatan untuk membantu guru dan institusi pendidikan menciptakan soal berkualitas tinggi dengan lebih cepat dan terstruktur.
          </p>

          {/* Feature badges */}
          <div className="flex flex-col gap-3">
            {[
              { icon: Zap, label: "Generasi soal otomatis dalam hitungan detik", color: '#3B82F6' },
              { icon: BookOpen, label: "Bank soal terstruktur sesuai kurikulum nasional", color: '#C9A96E' },
              { icon: Shield, label: "Analisis mendalam dengan laporan komprehensif", color: '#10b981' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                  <Icon size={13} style={{ color }} />
                </div>
                <span className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="relative flex items-center gap-8">
          {[
            { value: "50K+", label: "Soal Dibuat" },
            { value: "2.4K+", label: "Guru Aktif" },
            { value: "98%", label: "Kepuasan" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="text-lg font-bold text-white">{value}</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - login form */}
      <div className="w-full lg:w-[440px] flex flex-col items-center justify-center p-8">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #3B82F6, #1d4ed8)' }}>
            <Sparkles size={16} className="text-white" />
          </div>
          <div className="text-base font-bold text-white">Soal Pintar AI</div>
        </div>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Masuk ke Akun</h2>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Selamat datang kembali. Masukkan kredensial Anda.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Email / Username
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: undefined })); }}
                placeholder="guru@sekolah.id"
                className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/25 outline-none transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: errors.email ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.08)',
                }}
                onFocus={(e) => {
                  if (!errors.email) e.target.style.borderColor = 'rgba(59,130,246,0.5)';
                }}
                onBlur={(e) => {
                  if (!errors.email) e.target.style.borderColor = 'rgba(255,255,255,0.08)';
                }}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs" style={{ color: '#ef4444' }}>{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: undefined })); }}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-11 rounded-xl text-sm text-white placeholder:text-white/25 outline-none transition-all duration-200"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: errors.password ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  }}
                  onFocus={(e) => {
                    if (!errors.password) e.target.style.borderColor = 'rgba(59,130,246,0.5)';
                  }}
                  onBlur={(e) => {
                    if (!errors.password) e.target.style.borderColor = 'rgba(255,255,255,0.08)';
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 transition-colors"
                  style={{ color: 'rgba(255,255,255,0.3)' }}>
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs" style={{ color: '#ef4444' }}>{errors.password}</p>
              )}
            </div>

            {/* Forgot password */}
            <div className="flex justify-end">
              <button type="button" className="text-xs transition-colors hover:text-white" 
                style={{ color: '#3B82F6' }}>
                Lupa password?
              </button>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200"
              style={{
                background: isLoading ? 'rgba(59,130,246,0.6)' : 'linear-gradient(135deg, #3B82F6, #2563eb)',
                boxShadow: '0 4px 20px rgba(59,130,246,0.25)',
              }}>
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-thinking-1" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-thinking-2" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-thinking-3" />
                  </div>
                  <span>Memverifikasi...</span>
                </div>
              ) : (
                <>
                  <span>Masuk</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Belum punya akun? </span>
            <button className="text-xs font-medium transition-colors hover:text-white" 
              style={{ color: '#3B82F6' }}>
              Daftar sekarang
            </button>
          </div>

          <div className="mt-8 pt-6 border-t text-center" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
            <p className="text-[10px]" style={{ color: 'rgba(255,255,255,0.2)' }}>
              Dengan masuk, Anda menyetujui Syarat & Ketentuan serta Kebijakan Privasi kami.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
