import { useNavigate } from "react-router";
import { Shield, Home, AlertTriangle } from "lucide-react";

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-20 h-20 rounded-2xl bg-[#FEF2F2] flex items-center justify-center mb-6">
        <AlertTriangle size={36} className="text-[#DC2626]" />
      </div>
      <div className="flex items-center gap-2 mb-3">
        <Shield size={16} className="text-[#059669]" />
        <span className="text-[#059669]" style={{ fontSize: "13px", fontWeight: 700 }}>ValidTrust</span>
      </div>
      <h1 className="text-[#1E293B] mb-3" style={{ fontSize: "48px", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>404</h1>
      <p className="text-[#1E293B] mb-2" style={{ fontSize: "20px", fontWeight: 700 }}>Halaman Tidak Ditemukan</p>
      <p className="text-[#64748B] max-w-sm mb-8" style={{ fontSize: "14px", lineHeight: 1.6 }}>
        Halaman yang Anda cari tidak ada atau telah dipindahkan. Kembali ke dashboard untuk melanjutkan.
      </p>
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E293B] text-white hover:bg-[#0F172A] transition-all"
        style={{ fontSize: "14px", fontWeight: 700 }}
      >
        <Home size={16} />
        Kembali ke Dashboard
      </button>
    </div>
  );
}
