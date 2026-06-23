import { NavLink } from "react-router";
import { Shield, Home, MessageSquare, BookOpen, BarChart2, Bell, Settings } from "lucide-react";

const NAV = [
  { to: "/", label: "Beranda", icon: Home, end: true },
  { to: "/chat", label: "Uji Informasi", icon: MessageSquare, end: false },
  { to: "/catalog", label: "Katalog Hoaks", icon: BookOpen, end: true },
  { to: "/stats", label: "Statistik", icon: BarChart2, end: true },
];

export function Sidebar() {
  return (
    <aside className="w-64 shrink-0 h-screen sticky top-0 flex flex-col bg-[#1E293B] border-r border-white/5">
      {/* Logo */}
      <div className="px-6 pt-8 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#059669] flex items-center justify-center shadow-lg">
            <Shield size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white" style={{ fontSize: "17px", fontWeight: 800, letterSpacing: "-0.02em" }}>ValidTrust</p>
            <p className="text-[#94A3B8]" style={{ fontSize: "11px" }}>Fact-Check Platform</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-5 flex flex-col gap-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        <p className="text-[#475569] px-3 mb-2" style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>Menu Utama</p>
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-[#94A3B8] hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={17} />
                <span style={{ fontSize: "14px", fontWeight: isActive ? 700 : 500 }}>{label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#059669]" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-5 border-t border-white/10 flex flex-col gap-1">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#94A3B8] hover:bg-white/5 hover:text-white transition-all text-left">
          <Bell size={17} />
          <span style={{ fontSize: "14px", fontWeight: 500 }}>Notifikasi</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#94A3B8] hover:bg-white/5 hover:text-white transition-all text-left">
          <Settings size={17} />
          <span style={{ fontSize: "14px", fontWeight: 500 }}>Pengaturan</span>
        </button>
        <div className="mt-3 px-3 py-3 rounded-xl bg-white/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#059669]/30 flex items-center justify-center text-[#059669]" style={{ fontSize: "12px", fontWeight: 700 }}>A</div>
          <div>
            <p className="text-white" style={{ fontSize: "13px", fontWeight: 600 }}>Admin VT</p>
            <p className="text-[#64748B]" style={{ fontSize: "11px" }}>admin@validtrust.id</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
