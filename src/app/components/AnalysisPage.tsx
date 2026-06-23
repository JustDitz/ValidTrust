import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import { CheckCircle, AlertTriangle, XCircle, WifiOff, RefreshCw, Shield, ChevronLeft, ExternalLink, Copy, Check } from "lucide-react";

type AnalysisState = "loading" | "valid" | "uncertain" | "hoax";

function getRandomResult(): AnalysisState {
  const r = Math.random();
  if (r < 0.33) return "valid";
  if (r < 0.66) return "uncertain";
  return "hoax";
}

const RESULT_CONFIG = {
  valid: {
    badge: "VALID / DAPAT DIPERCAYA",
    icon: CheckCircle,
    color: "#059669",
    bg: "#F0FDF4",
    border: "#059669",
    confidence: 94,
    explanation:
      "Teks ini telah dianalisis dan ditemukan konsisten dengan fakta-fakta yang dapat diverifikasi dari sumber terpercaya. Informasi yang disampaikan akurat dan tidak mengandung unsur disinformasi atau manipulasi.",
    sources: [
      { name: "KemenKes RI", url: "kemkes.go.id" },
      { name: "WHO Indonesia", url: "who.int/id" },
      { name: "AFP Fact Check Indonesia", url: "factcheck.afp.com" },
    ],
  },
  uncertain: {
    badge: "MERAGUKAN / BUTUH KONFIRMASI",
    icon: AlertTriangle,
    color: "#D97706",
    bg: "#FFFBEB",
    border: "#D97706",
    confidence: 61,
    explanation:
      "Teks ini mengandung klaim yang belum dapat dikonfirmasi sepenuhnya. Beberapa bagian mungkin akurat, namun ada elemen yang perlu verifikasi lebih lanjut dari sumber primer sebelum disebarluaskan.",
    sources: [
      { name: "Cek Fakta Kompas", url: "cekfakta.kompas.id" },
      { name: "Turnbackhoax.id", url: "turnbackhoax.id" },
      { name: "Mafindo Indonesia", url: "mafindo.or.id" },
    ],
  },
  hoax: {
    badge: "HOAKS / TIDAK DAPAT DIPERCAYA",
    icon: XCircle,
    color: "#DC2626",
    bg: "#FEF2F2",
    border: "#DC2626",
    confidence: 97,
    explanation:
      "Teks ini mengandung informasi yang salah atau menyesatkan berdasarkan analisis AI dan referensi database hoaks nasional. Klaim utama bertentangan dengan fakta yang telah terverifikasi oleh lembaga terpercaya.",
    sources: [
      { name: "Fact Check BNPB", url: "bnpb.go.id" },
      { name: "Kominfo", url: "kominfo.go.id" },
      { name: "Reuters Fact Check", url: "reuters.com/fact-check" },
    ],
  },
};

export function AnalysisPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const analyzedText: string = location.state?.text ?? "";

  const [state, setState] = useState<AnalysisState | "loading">("loading");
  const [showError, setShowError] = useState(false);
  const [animatedConf, setAnimatedConf] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setState("loading");
    setShowError(false);
    setAnimatedConf(0);
    const t = setTimeout(() => setState(getRandomResult()), 2400);
    return () => clearTimeout(t);
  }, [analyzedText]);

  useEffect(() => {
    if (state === "loading" || showError) return;
    const target = RESULT_CONFIG[state].confidence;
    let current = 0;
    const step = setInterval(() => {
      current += 2;
      setAnimatedConf(Math.min(current, target));
      if (current >= target) clearInterval(step);
    }, 20);
    return () => clearInterval(step);
  }, [state, showError]);

  const config = state !== "loading" ? RESULT_CONFIG[state] : null;

  const handleCopy = () => {
    navigator.clipboard.writeText(analyzedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const retryAnalysis = () => {
    setShowError(false);
    setState("loading");
    setTimeout(() => setState(getRandomResult()), 2400);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/chat")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgba(30,41,59,0.12)] text-[#64748B] hover:bg-white hover:text-[#1E293B] transition-all"
          style={{ fontSize: "13px", fontWeight: 600 }}
        >
          <ChevronLeft size={15} />
          Kembali
        </button>
        <div>
          <h1 className="text-[#1E293B]" style={{ fontSize: "24px", fontWeight: 800, letterSpacing: "-0.02em" }}>Hasil Analisis AI</h1>
          <p className="text-[#64748B]" style={{ fontSize: "14px" }}>ValidTrust Intelligence Engine · {new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left: Main Result */}
        <div className="col-span-2 flex flex-col gap-5">
          {/* Analyzed Text */}
          <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[#64748B]" style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>Teks yang Dianalisis</p>
              <button onClick={handleCopy} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] transition-colors" style={{ fontSize: "12px", color: "#64748B", fontWeight: 600 }}>
                {copied ? <Check size={12} className="text-[#059669]" /> : <Copy size={12} />}
                {copied ? "Tersalin" : "Salin"}
              </button>
            </div>
            <p className="text-[#1E293B]" style={{ fontSize: "14px", lineHeight: 1.7 }}>
              {analyzedText || <span className="text-[#94A3B8] italic">Tidak ada teks. Kembali ke halaman Uji Informasi untuk mengirim teks.</span>}
            </p>
          </div>

          {/* Loading */}
          {state === "loading" && !showError && (
            <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-16 flex flex-col items-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-full border-4 border-[#E2E8F0] border-t-[#1E293B] animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield size={22} className="text-[#1E293B]" />
                </div>
              </div>
              <p className="text-[#1E293B] mb-2" style={{ fontSize: "18px", fontWeight: 700 }}>AI sedang menganalisis kredibilitas teks...</p>
              <p className="text-[#64748B]" style={{ fontSize: "14px" }}>Memeriksa terhadap 12.400+ entri database hoaks nasional</p>
              <div className="flex items-center gap-2 mt-5 px-4 py-2 rounded-full bg-[#F0FDF4]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
                <span className="text-[#059669]" style={{ fontSize: "12px", fontWeight: 600 }}>Koneksi stabil · Estimasi 2–5 detik</span>
              </div>
            </div>
          )}

          {/* Result */}
          {config && !showError && (
            <>
              <div
                className="rounded-2xl p-8 flex flex-col items-center text-center border-2"
                style={{ backgroundColor: config.bg, borderColor: config.border }}
              >
                <config.icon size={56} color={config.color} strokeWidth={1.5} />
                <div
                  className="mt-5 px-6 py-3 rounded-xl"
                  style={{ backgroundColor: config.color, color: "white", fontSize: "15px", fontWeight: 800, letterSpacing: "0.06em" }}
                >
                  {config.badge}
                </div>
                <p className="mt-4 text-[#475569] max-w-lg" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                  {config.explanation}
                </p>
              </div>

              <button
                onClick={() => navigate("/chat")}
                className="w-full py-4 rounded-2xl bg-[#1E293B] text-white hover:bg-[#0F172A] transition-all active:scale-[0.99]"
                style={{ fontSize: "15px", fontWeight: 700 }}
              >
                Periksa Informasi Lain
              </button>
            </>
          )}

          {/* Error */}
          {showError && (
            <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-16 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-[#FEF2F2] flex items-center justify-center mb-5">
                <WifiOff size={32} className="text-[#DC2626]" />
              </div>
              <p className="text-[#1E293B] mb-2" style={{ fontSize: "20px", fontWeight: 800 }}>Koneksi Terputus</p>
              <p className="text-[#64748B] text-center max-w-sm mb-6" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                Tidak dapat terhubung ke server analisis. Periksa koneksi internet Anda dan coba kembali.
              </p>
              <button
                onClick={retryAnalysis}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#1E293B] text-[#1E293B] hover:bg-[#1E293B] hover:text-white transition-all"
                style={{ fontSize: "14px", fontWeight: 700 }}
              >
                <RefreshCw size={16} />
                Coba Lagi
              </button>
            </div>
          )}
        </div>

        {/* Right: Meta */}
        <div className="flex flex-col gap-4">
          {config && !showError && (
            <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-5">
              <p className="text-[#1E293B] mb-4" style={{ fontSize: "14px", fontWeight: 700 }}>Tingkat Kepercayaan AI</p>
              <div className="flex items-end gap-2 mb-3">
                <span style={{ fontSize: "40px", fontWeight: 800, color: config.color, lineHeight: 1 }}>{animatedConf}</span>
                <span style={{ fontSize: "20px", fontWeight: 700, color: config.color, paddingBottom: "3px" }}>%</span>
              </div>
              <div className="h-3 bg-[#F1F5F9] rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${animatedConf}%`, backgroundColor: config.color }} />
              </div>
              <p className="text-[#64748B] mt-3" style={{ fontSize: "12px" }}>Berdasarkan model NLP ValidTrust v2.4</p>
            </div>
          )}

          {config && !showError && (
            <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-5">
              <p className="text-[#1E293B] mb-4" style={{ fontSize: "14px", fontWeight: 700 }}>Referensi Pengecekan</p>
              <div className="flex flex-col gap-2.5">
                {config.sources.map((src) => (
                  <div key={src.name} className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] border border-[rgba(30,41,59,0.06)]">
                    <div>
                      <p className="text-[#1E293B]" style={{ fontSize: "13px", fontWeight: 600 }}>{src.name}</p>
                      <p className="text-[#94A3B8]" style={{ fontSize: "11px" }}>{src.url}</p>
                    </div>
                    <ExternalLink size={14} className="text-[#94A3B8]" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {config && !showError && (
            <div className="bg-[#FFF8F1] rounded-2xl border border-[#FED7AA] p-4">
              <p className="text-[#92400E] mb-2" style={{ fontSize: "12px", fontWeight: 700 }}>Mode Demo</p>
              <button
                onClick={() => setShowError(true)}
                className="w-full py-2 rounded-xl border border-[#FED7AA] text-[#92400E] hover:bg-[#FED7AA]/40 transition-colors"
                style={{ fontSize: "12px", fontWeight: 600 }}
              >
                Simulasi Error Koneksi
              </button>
            </div>
          )}

          <div className="bg-[#1E293B] rounded-2xl p-5">
            <Shield size={20} className="text-[#059669] mb-3" />
            <p className="text-white mb-2" style={{ fontSize: "14px", fontWeight: 700 }}>Tentang Analisis Ini</p>
            <p className="text-[#94A3B8]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
              Hasil dihasilkan oleh ValidTrust AI berdasarkan 12.400+ referensi hoaks dari lembaga fact-checking terpercaya Indonesia.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
