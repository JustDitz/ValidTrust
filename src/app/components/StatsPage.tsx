import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, Award, Zap } from "lucide-react";

const MONTHLY_DATA = [
  { month: "Jan", hoaks: 1820, valid: 340, meragukan: 280 },
  { month: "Feb", hoaks: 2100, valid: 410, meragukan: 320 },
  { month: "Mar", hoaks: 1950, valid: 380, meragukan: 290 },
  { month: "Apr", hoaks: 2400, valid: 450, meragukan: 410 },
  { month: "Mei", hoaks: 2250, valid: 520, meragukan: 380 },
  { month: "Jun", hoaks: 3200, valid: 610, meragukan: 440 },
];

const CATEGORY_DATA = [
  { name: "Politik", value: 32, color: "#1E293B" },
  { name: "Kesehatan", value: 28, color: "#DC2626" },
  { name: "Ekonomi", value: 18, color: "#D97706" },
  { name: "Teknologi", value: 12, color: "#059669" },
  { name: "Sosial", value: 10, color: "#94A3B8" },
];

const ACCURACY_TREND = [
  { month: "Jan", accuracy: 95.2 },
  { month: "Feb", accuracy: 96.1 },
  { month: "Mar", accuracy: 96.8 },
  { month: "Apr", accuracy: 97.4 },
  { month: "Mei", accuracy: 98.1 },
  { month: "Jun", accuracy: 98.7 },
];

const TOP_HOAXES = [
  { rank: 1, title: "Vaksin COVID-19 Mengandung Chip Pelacak", views: "48.2K", category: "Kesehatan" },
  { rank: 2, title: "Presiden Perpanjang Jabatan 3 Periode", views: "31.7K", category: "Politik" },
  { rank: 3, title: "Ponsel 5G Memicu Kanker Otak", views: "22.4K", category: "Teknologi" },
  { rank: 4, title: "BLT Rp 3 Juta via Aplikasi MyGov", views: "19.8K", category: "Sosial" },
  { rank: 5, title: "Sirsak Sembuhkan Kanker Stadium 4", views: "14.3K", category: "Kesehatan" },
];

export function StatsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-[#1E293B]" style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em" }}>Statistik & Analitik</h1>
        <p className="text-[#64748B] mt-1" style={{ fontSize: "15px" }}>Data diperbarui secara real-time · Periode: Januari – Juni 2026</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {[
          { icon: TrendingUp, label: "Tren Hoaks Bulan Ini", value: "+42%", sub: "vs bulan lalu", color: "#DC2626", bg: "#FEF2F2" },
          { icon: Award, label: "Akurasi Model AI", value: "98.7%", sub: "naik dari 95.2% di Januari", color: "#059669", bg: "#F0FDF4" },
          { icon: Zap, label: "Rata-rata Waktu Analisis", value: "1.8 dtk", sub: "per permintaan verifikasi", color: "#D97706", bg: "#FFFBEB" },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: kpi.bg }}>
              <kpi.icon size={18} style={{ color: kpi.color }} />
            </div>
            <p style={{ fontSize: "28px", fontWeight: 800, color: kpi.color, letterSpacing: "-0.02em" }}>{kpi.value}</p>
            <p className="text-[#1E293B] mt-1" style={{ fontSize: "14px", fontWeight: 700 }}>{kpi.label}</p>
            <p className="text-[#64748B]" style={{ fontSize: "12px" }}>{kpi.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-6">
          <p className="text-[#1E293B] mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>Volume Pengecekan per Bulan</p>
          <p className="text-[#64748B] mb-5" style={{ fontSize: "13px" }}>Distribusi hasil analisis AI ValidTrust</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={MONTHLY_DATA} barSize={16} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #E2E8F0", fontSize: "13px" }} />
              <Bar dataKey="hoaks" fill="#DC2626" radius={[4, 4, 0, 0]} name="Hoaks" />
              <Bar dataKey="meragukan" fill="#D97706" radius={[4, 4, 0, 0]} name="Meragukan" />
              <Bar dataKey="valid" fill="#059669" radius={[4, 4, 0, 0]} name="Valid" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-5 mt-3">
            {[{ color: "#DC2626", label: "Hoaks" }, { color: "#D97706", label: "Meragukan" }, { color: "#059669", label: "Valid" }].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: l.color }} />
                <span className="text-[#64748B]" style={{ fontSize: "12px" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-6">
          <p className="text-[#1E293B] mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>Distribusi Kategori</p>
          <p className="text-[#64748B] mb-4" style={{ fontSize: "13px" }}>Persentase per topik hoaks</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {CATEGORY_DATA.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => `${val}%`} contentStyle={{ borderRadius: "10px", fontSize: "13px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-2">
            {CATEGORY_DATA.map((d) => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-[#475569]" style={{ fontSize: "12px" }}>{d.name}</span>
                </div>
                <span className="text-[#1E293B]" style={{ fontSize: "12px", fontWeight: 700 }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-6">
          <p className="text-[#1E293B] mb-1" style={{ fontSize: "16px", fontWeight: 700 }}>Tren Akurasi AI</p>
          <p className="text-[#64748B] mb-5" style={{ fontSize: "13px" }}>Perkembangan performa model 6 bulan terakhir</p>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={ACCURACY_TREND}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[94, 100]} tick={{ fill: "#94A3B8", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(val) => `${val}%`} contentStyle={{ borderRadius: "10px", fontSize: "13px" }} />
              <Line type="monotone" dataKey="accuracy" stroke="#059669" strokeWidth={2.5} dot={{ fill: "#059669", r: 4 }} name="Akurasi" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-6">
          <p className="text-[#1E293B] mb-5" style={{ fontSize: "16px", fontWeight: 700 }}>5 Hoaks Paling Banyak Dilihat</p>
          <div className="flex flex-col gap-3">
            {TOP_HOAXES.map((item) => (
              <div key={item.rank} className="flex items-center gap-3">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: item.rank === 1 ? "#1E293B" : "#F1F5F9",
                    color: item.rank === 1 ? "white" : "#64748B",
                    fontSize: "11px",
                    fontWeight: 800,
                  }}
                >
                  {item.rank}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[#1E293B] truncate" style={{ fontSize: "13px", fontWeight: 600 }}>{item.title}</p>
                  <p className="text-[#94A3B8]" style={{ fontSize: "11px" }}>{item.category}</p>
                </div>
                <span className="text-[#DC2626] shrink-0" style={{ fontSize: "12px", fontWeight: 700 }}>{item.views}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
