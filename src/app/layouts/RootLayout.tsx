import { Outlet, useLocation } from "react-router";
import { Sidebar } from "../components/Sidebar";
import { Bell, Search } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  "/": "Dashboard",
  "/chat": "Uji Informasi",
  "/chat/analysis": "Hasil Analisis",
  "/catalog": "Katalog Hoaks",
  "/stats": "Statistik",
};

export function RootLayout() {
  const { pathname } = useLocation();
  const title = PAGE_TITLES[pathname] ?? "ValidTrust";

  return (
    <div className="size-full flex bg-[#F1F5F9]">
      <Sidebar />

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-[rgba(30,41,59,0.07)] px-8 py-4 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-[#1E293B]" style={{ fontSize: "15px", fontWeight: 700 }}>{title}</h2>
            <p className="text-[#94A3B8]" style={{ fontSize: "12px" }}>
              {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Cari hoaks, berita..."
                className="bg-[#F8FAFC] border border-[rgba(30,41,59,0.1)] rounded-xl pl-9 pr-4 py-2 text-[#1E293B] placeholder-[#94A3B8] outline-none focus:border-[#1E293B] transition-colors"
                style={{ fontSize: "13px", width: "220px" }}
              />
            </div>
            <button className="w-9 h-9 rounded-xl bg-[#F8FAFC] border border-[rgba(30,41,59,0.1)] flex items-center justify-center relative hover:border-[rgba(30,41,59,0.25)] transition-colors">
              <Bell size={16} className="text-[#64748B]" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#DC2626] border-2 border-white" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto px-8 py-8" style={{ scrollbarWidth: "thin", scrollbarColor: "#CBD5E1 transparent" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
