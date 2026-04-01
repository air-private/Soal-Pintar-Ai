import { useLocation } from "wouter";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#020617' }}>
      <div className="text-center">
        <div className="text-6xl font-bold mb-4" style={{ color: 'rgba(59,130,246,0.3)' }}>404</div>
        <h1 className="text-xl font-semibold text-white mb-2">Halaman Tidak Ditemukan</h1>
        <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Halaman yang Anda cari tidak tersedia.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white mx-auto transition-all"
          style={{ background: '#3B82F6' }}>
          <ArrowLeft size={14} />
          Kembali ke Dashboard
        </button>
      </div>
    </div>
  );
}
