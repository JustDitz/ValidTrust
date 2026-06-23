import { useNavigate } from "react-router";
import { Shield, Search, ChevronRight, AlertTriangle, Clock, TrendingUp, CheckCircle, XCircle, Activity } from "lucide-react";

const VIRAL_HOAXES = [
  {
    id: "1",
    category: "Kesehatan",
    title: "Vaksin COVID-19 Mengandung Chip Pelacak dari Pemerintah",
    date: "11 Juni 2026",
    summary: "Klaim ini telah dibantah oleh WHO dan Kemenkes RI. Vaksin hanya mengandung bahan aktif medis yang telah terverifikasi klinis.",
  },
  {
    id: "2",
    category: "Politik",
    title: "Presiden Akan Perpanjang Jabatan Menjadi 3 Periode",
    date: "10 Juni 2026",
    summary: "Tidak ada dasar hukum atau dekrit resmi yang mendukung klaim ini. Konstitusi RI mengatur batas maksimal 2 periode presiden.",
  },
  {
    id: "3",
    category: "Teknologi",
    title: "Ponsel 5G Menyebabkan Radiasi Berbahaya yang Memicu Kanker",
    date: "10 Juni 2026",
    summary: "Penelitian WHO dan ITU menegaskan teknologi 5G aman dan berada jauh di bawah ambang batas radiasi yang membahayakan kesehatan.",
  },
];

const STATS = [
  { value: "12.4K", label: "Total Hoaks Teridentifikasi", icon: XCircle, color: "#DC2626", bg: "#FEF2F2" },
  { value: "98.7%", label: "Akurasi Analisis AI", icon: CheckCircle, color: "#059669", bg: "#F0FDF4" },
  { value: "3.2K", label: "Pengecekan Hari Ini", icon: Activity, color: "#D97706", bg: "#FFFBEB" },
  { value: "147", label: "Kategori Disinformasi", icon: Shield, color: "#1E293B", bg: "#F1F5F9" },
];

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-[#1E293B]" style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em" }}>Dashboard</h1>
        <p className="text-[#64748B] mt-1" style={{ fontSize: "15px" }}>Selamat datang kembali. Berikut ringkasan aktivitas ValidTrust hari ini.</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-5">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 border border-[rgba(30,41,59,0.07)] shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: s.bg }}>
                <s.icon size={18} style={{ color: s.color }} />
              </div>
              <TrendingUp size={14} className="text-[#059669]" />
            </div>
            <p style={{ fontSize: "28px", fontWeight: 800, color: s.color, letterSpacing: "-0.02em" }}>{s.value}</p>
            <p className="text-[#64748B] mt-1" style={{ fontSize: "13px" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Hero Banner + Quick Action */}
      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 rounded-2xl bg-[#1E293B] p-8 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 70% 50%, #059669 0%, transparent 60%)" }} />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#059669]/20 mb-5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
              <span className="text-[#4ADE80]" style={{ fontSize: "12px", fontWeight: 600 }}>AI Engine Aktif</span>
            </div>
            <h2 className="text-white mb-3" style={{ fontSize: "32px", fontWeight: 800, lineHeight: 1.2, letterSpacing: "-0.03em" }}>
              Saring Sebelum<br />Sharing
            </h2>
            <p className="text-[#94A3B8] mb-8" style={{ fontSize: "15px", lineHeight: 1.7 }}>
              Verifikasi informasi secara instan dengan teknologi AI terdepan.<br />
              Lawan disinformasi dengan data dan fakta yang terverifikasi.
            </p>
            <button
              onClick={() => navigate("/chat")}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#059669] text-white hover:bg-[#047857] transition-all active:scale-[0.98] shadow-lg shadow-[#059669]/30"
              style={{ fontSize: "14px", fontWeight: 700 }}
            >
              <Search size={16} />
              Mulai Verifikasi Sekarang
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => navigate("/chat")}
            className="flex-1 bg-white rounded-2xl p-5 border-2 border-[#059669]/25 hover:border-[#059669]/60 transition-all text-left group shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-[#059669]/10 flex items-center justify-center mb-3 group-hover:bg-[#059669]/20 transition-colors">
              <Search size={18} className="text-[#059669]" />
            </div>
            <p className="text-[#1E293B]" style={{ fontSize: "15px", fontWeight: 700 }}>Uji Informasi Baru</p>
            <p className="text-[#64748B] mt-1" style={{ fontSize: "13px" }}>Analisis teks dengan AI secara instan</p>
          </button>
          <button
            onClick={() => navigate("/catalog")}
            className="flex-1 bg-white rounded-2xl p-5 border border-[rgba(30,41,59,0.07)] hover:border-[rgba(30,41,59,0.2)] transition-all text-left group shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] flex items-center justify-center mb-3 group-hover:bg-[#E2E8F0] transition-colors">
              <Shield size={18} className="text-[#1E293B]" />
            </div>
            <p className="text-[#1E293B]" style={{ fontSize: "15px", fontWeight: 700 }}>Katalog Hoaks</p>
            <p className="text-[#64748B] mt-1" style={{ fontSize: "13px" }}>Jelajahi database hoaks terkini</p>
          </button>
        </div>
      </div>

      {/* Hoax Feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#1E293B]" style={{ fontSize: "18px", fontWeight: 800 }}>Hoaks Viral Hari Ini</h2>
          <button onClick={() => navigate("/catalog")} className="flex items-center gap-1 text-[#059669] hover:underline" style={{ fontSize: "13px", fontWeight: 600 }}>
            Lihat Semua <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {VIRAL_HOAXES.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-[rgba(30,41,59,0.06)] shadow-sm hover:shadow-md transition-shadow">
              <div className="h-1 bg-[#DC2626]" />
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DC2626]/10 text-[#DC2626]" style={{ fontSize: "11px", fontWeight: 700 }}>
                    <AlertTriangle size={10} />
                    HOAKS
                  </span>
                  <span className="text-[#CBD5E1]" style={{ fontSize: "11px" }}>•</span>
                  <span className="text-[#94A3B8]" style={{ fontSize: "11px" }}>{item.category}</span>
                </div>
                <p className="text-[#1E293B] mb-2" style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {item.title}
                </p>
                <p className="text-[#64748B]" style={{ fontSize: "13px", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {item.summary}
                </p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-[rgba(30,41,59,0.06)]">
                  <div className="flex items-center gap-1.5 text-[#94A3B8]">
                    <Clock size={12} />
                    <span style={{ fontSize: "12px" }}>{item.date}</span>
                  </div>
                  <button onClick={() => navigate("/catalog")} className="text-[#059669] hover:underline" style={{ fontSize: "12px", fontWeight: 600 }}>
                    Lihat Fakta →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
