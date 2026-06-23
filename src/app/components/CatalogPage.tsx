import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Filter, ChevronRight, Globe, SlidersHorizontal, AlertTriangle } from "lucide-react";

const CATEGORIES = ["Semua", "Politik", "Kesehatan", "Teknologi", "Ekonomi", "Sosial", "Lingkungan"];

const HOAX_DATA = [
  { id: "1", category: "Kesehatan", date: "11 Juni 2026", title: "Vaksin COVID-19 Mengandung Chip Pelacak dari Pemerintah", result: "Hoaks", views: "48.2K" },
  { id: "2", category: "Politik", date: "10 Juni 2026", title: "Presiden Akan Perpanjang Jabatan Menjadi 3 Periode Berdasarkan Dekrit Khusus", result: "Hoaks", views: "31.7K" },
  { id: "3", category: "Teknologi", date: "10 Juni 2026", title: "Ponsel 5G Menyebabkan Radiasi Berbahaya yang Memicu Kanker Otak", result: "Hoaks", views: "22.4K" },
  { id: "4", category: "Ekonomi", date: "9 Juni 2026", title: "Bank Indonesia Akan Hapus Utang UMKM Senilai Rp 500 Triliun Sebelum Lebaran", result: "Hoaks", views: "19.8K" },
  { id: "5", category: "Sosial", date: "9 Juni 2026", title: "Pemerintah Bagikan BLT Rp 3 Juta untuk Semua Warga melalui Aplikasi MyGov", result: "Hoaks", views: "15.1K" },
  { id: "6", category: "Kesehatan", date: "8 Juni 2026", title: "Air Rebusan Daun Sirsak Dapat Menyembuhkan Kanker Stadium 4 dalam 7 Hari", result: "Hoaks", views: "14.3K" },
  { id: "7", category: "Politik", date: "8 Juni 2026", title: "Hasil Pemilu Dicurangi: 40 Juta Surat Suara Ditemukan di Gudang Rahasia", result: "Hoaks", views: "12.6K" },
  { id: "8", category: "Ekonomi", date: "7 Juni 2026", title: "Rupiah Akan Ditukar 1:1 dengan Dolar AS Mulai Bulan Depan", result: "Hoaks", views: "11.9K" },
  { id: "9", category: "Lingkungan", date: "7 Juni 2026", title: "BMKG: Indonesia Akan Mengalami Kemarau Panjang 3 Tahun Mulai Juli 2026", result: "Hoaks", views: "9.7K" },
  { id: "10", category: "Sosial", date: "6 Juni 2026", title: "WhatsApp Akan Membebankan Biaya Berlangganan Rp 50.000 Per Bulan Mulai Agustus", result: "Hoaks", views: "8.4K" },
  { id: "11", category: "Kesehatan", date: "6 Juni 2026", title: "Makan Nasi Hangat Bisa Memicu Diabetes Tipe 2 Menurut Penelitian Harvard", result: "Meragukan", views: "7.2K" },
  { id: "12", category: "Teknologi", date: "5 Juni 2026", title: "Apple Akan Menghapus Semua Foto di iPhone Pengguna yang Tidak Update iOS 20", result: "Hoaks", views: "6.8K" },
];

const SORT_OPTIONS = ["Terbaru", "Paling Dilihat", "Kategori"];

export function CatalogPage() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Terbaru");

  const filtered = HOAX_DATA.filter((item) => {
    const matchCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[#1E293B]" style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.02em" }}>Katalog Hoaks Terkini</h1>
          <div className="flex items-center gap-2 mt-1.5">
            <Globe size={14} className="text-[#64748B]" />
            <span className="text-[#64748B]" style={{ fontSize: "14px" }}>Cakupan:</span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#1E293B] text-white" style={{ fontSize: "12px", fontWeight: 700 }}>Indonesia Only</span>
          </div>
        </div>
        <span className="text-[#64748B]" style={{ fontSize: "13px" }}>{filtered.length} entri ditemukan</span>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Cari judul hoaks atau kata kunci..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-[rgba(30,41,59,0.1)] rounded-xl pl-10 pr-4 py-2.5 text-[#1E293B] placeholder-[#94A3B8] outline-none focus:border-[#1E293B] transition-colors"
              style={{ fontSize: "14px" }}
            />
          </div>
          <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-[rgba(30,41,59,0.1)]">
            <SlidersHorizontal size={14} className="text-[#64748B]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-[#1E293B] outline-none cursor-pointer"
              style={{ fontSize: "13px", fontWeight: 600 }}
            >
              {SORT_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
            </select>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[rgba(30,41,59,0.1)] text-[#64748B] hover:border-[rgba(30,41,59,0.25)] transition-colors" style={{ fontSize: "13px", fontWeight: 600 }}>
            <Filter size={14} />
            Filter
          </button>
        </div>

        <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-4 py-1.5 rounded-full transition-all border ${
                activeCategory === cat
                  ? "bg-[#1E293B] text-white border-[#1E293B]"
                  : "bg-white text-[#64748B] border-[rgba(30,41,59,0.12)] hover:border-[rgba(30,41,59,0.3)]"
              }`}
              style={{ fontSize: "13px", fontWeight: 600 }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] py-20 flex flex-col items-center">
          <Filter size={36} className="text-[#CBD5E1] mb-3" />
          <p className="text-[#94A3B8]" style={{ fontSize: "15px" }}>Tidak ada hasil yang cocok</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm overflow-hidden">
          <div className="grid px-6 py-3 bg-[#F8FAFC] border-b border-[rgba(30,41,59,0.07)]" style={{ gridTemplateColumns: "1fr 130px 110px 90px 130px" }}>
            {["Judul Hoaks", "Kategori", "Tanggal", "Dilihat", "Tindakan"].map((h) => (
              <p key={h} className="text-[#64748B]" style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</p>
            ))}
          </div>

          {filtered.map((item, i) => (
            <div
              key={item.id}
              className={`grid px-6 py-4 items-center border-b border-[rgba(30,41,59,0.05)] hover:bg-[#F8FAFC] transition-colors ${i === filtered.length - 1 ? "border-b-0" : ""}`}
              style={{ gridTemplateColumns: "1fr 130px 110px 90px 130px" }}
            >
              <div className="pr-6">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={12} className="text-[#DC2626] shrink-0 mt-1" />
                  <p className="text-[#1E293B]" style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" } as React.CSSProperties}>
                    {item.title}
                  </p>
                </div>
              </div>
              <span className="inline-flex w-fit px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#475569]" style={{ fontSize: "12px", fontWeight: 600 }}>
                {item.category}
              </span>
              <p className="text-[#64748B]" style={{ fontSize: "13px" }}>{item.date}</p>
              <p className="text-[#64748B]" style={{ fontSize: "13px", fontWeight: 600 }}>{item.views}</p>
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: item.result === "Hoaks" ? "#FEF2F2" : "#FFFBEB",
                    color: item.result === "Hoaks" ? "#DC2626" : "#D97706",
                    fontSize: "11px",
                    fontWeight: 700,
                  }}
                >
                  {item.result}
                </span>
                <button
                  onClick={() => navigate("/chat")}
                  className="flex items-center gap-1 text-[#059669] hover:underline"
                  style={{ fontSize: "12px", fontWeight: 700 }}
                >
                  Fakta <ChevronRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="text-center text-[#CBD5E1] pb-2" style={{ fontSize: "13px" }}>
        Menampilkan {filtered.length} dari {HOAX_DATA.length} entri · Diperbarui 11 Juni 2026
      </p>
    </div>
  );
}
