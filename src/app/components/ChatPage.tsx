import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { Trash2, Send, Shield, Wifi, Lightbulb } from "lucide-react";

interface Message {
  id: string;
  role: "system" | "user";
  text: string;
  timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "sys-1",
    role: "system",
    text: "Halo! Saya ValidTrust AI Assistant. Tempelkan atau ketik teks berita yang ingin Anda verifikasi di kotak di bawah ini. Saya akan menganalisis kredibilitasnya dan memberikan hasil klasifikasi secara lengkap.",
    timestamp: "09:00",
  },
];

const SAMPLE_TEXTS = [
  "Vaksin COVID-19 mengandung chip pelacak yang dapat memantau pergerakan manusia secara real-time menggunakan teknologi 5G.",
  "Pemerintah RI akan membagikan BLT sebesar Rp 3 juta kepada seluruh warga negara Indonesia melalui aplikasi MyGov mulai bulan depan.",
  "Ilmuwan menemukan bahwa mengonsumsi air rebusan daun sirsak setiap hari dapat menyembuhkan kanker stadium 4 dalam waktu 7 hari.",
];

export function ChatPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const charCount = inputText.length;
  const MAX_CHARS = 5000;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const now = () => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
  };

  const handleSend = () => {
    if (!inputText.trim() || charCount > MAX_CHARS) return;
    const text = inputText.trim();
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      text,
      timestamp: now(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setTimeout(() => {
      navigate("/chat/analysis", { state: { text } });
    }, 300);
  };

  const handleClear = () => {
    setMessages(INITIAL_MESSAGES);
    setInputText("");
  };

  return (
    <div className="flex gap-6 h-full" style={{ minHeight: "calc(100vh - 120px)" }}>
      {/* Chat Panel */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-[rgba(30,41,59,0.07)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#1E293B] flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <div>
              <p className="text-[#1E293B]" style={{ fontSize: "15px", fontWeight: 700 }}>ValidTrust AI Assistant</p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
                <span className="text-[#64748B]" style={{ fontSize: "12px" }}>Aktif & Siap Membantu</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleClear}
            className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-[#FEF2F2] text-[#DC2626] transition-colors border border-transparent hover:border-[#FCA5A5]"
            style={{ fontSize: "13px", fontWeight: 600 }}
          >
            <Trash2 size={14} />
            Hapus Riwayat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5" style={{ scrollbarWidth: "none" }}>
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "system" && (
                <div className="w-8 h-8 rounded-full bg-[#1E293B] flex items-center justify-center mr-3 shrink-0 mt-1">
                  <Shield size={14} className="text-white" />
                </div>
              )}
              <div className={`max-w-[70%] flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`px-5 py-3.5 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-[#1E293B] text-white rounded-tr-sm"
                      : "bg-[#F8FAFC] text-[#1E293B] border border-[rgba(30,41,59,0.08)] rounded-tl-sm"
                  }`}
                  style={{ fontSize: "14px", lineHeight: 1.7 }}
                >
                  {msg.text}
                </div>
                <span className="text-[#94A3B8] mt-1.5" style={{ fontSize: "11px" }}>{msg.timestamp}</span>
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="border-t border-[rgba(30,41,59,0.07)] px-6 py-4">
          <div className="flex gap-3">
            <div className="flex-1 bg-[#F8FAFC] border border-[rgba(30,41,59,0.1)] rounded-xl px-4 py-3 focus-within:border-[#1E293B] transition-colors">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="Tempel atau ketik teks berita di sini... (Maks. 5000 karakter)"
                className="w-full bg-transparent resize-none outline-none text-[#1E293B] placeholder-[#94A3B8]"
                style={{ fontSize: "14px", lineHeight: 1.7, minHeight: "72px", maxHeight: "200px" }}
              />
              <div className="flex items-center justify-between mt-2 pt-2 border-t border-[rgba(30,41,59,0.06)]">
                <div className="flex items-center gap-1.5 text-[#94A3B8]">
                  <Wifi size={12} />
                  <span style={{ fontSize: "12px" }}>Koneksi stabil</span>
                </div>
                <span
                  className={charCount > MAX_CHARS ? "text-[#DC2626]" : "text-[#94A3B8]"}
                  style={{ fontSize: "12px", fontWeight: 500 }}
                >
                  {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()}
                </span>
              </div>
            </div>
            <button
              onClick={handleSend}
              disabled={!inputText.trim() || charCount > MAX_CHARS}
              className={`w-14 h-14 self-end rounded-xl flex items-center justify-center transition-all shadow-md ${
                inputText.trim() && charCount <= MAX_CHARS
                  ? "bg-[#059669] hover:bg-[#047857] active:scale-95 shadow-[#059669]/30"
                  : "bg-[#E2E8F0] cursor-not-allowed"
              }`}
            >
              <Send size={18} className={inputText.trim() && charCount <= MAX_CHARS ? "text-white" : "text-[#94A3B8]"} />
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-72 shrink-0 flex flex-col gap-4">
        <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-5">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#FFFBEB] flex items-center justify-center">
              <Lightbulb size={15} className="text-[#D97706]" />
            </div>
            <p className="text-[#1E293B]" style={{ fontSize: "14px", fontWeight: 700 }}>Cara Menggunakan</p>
          </div>
          <div className="flex flex-col gap-3">
            {[
              "Salin teks berita yang ingin diperiksa",
              "Tempel ke kotak input di sebelah kiri",
              "Tekan Enter atau tombol Kirim",
              "Tunggu hasil analisis AI ValidTrust",
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#1E293B] text-white flex items-center justify-center shrink-0 mt-0.5" style={{ fontSize: "10px", fontWeight: 800 }}>
                  {i + 1}
                </div>
                <p className="text-[#475569]" style={{ fontSize: "13px", lineHeight: 1.5 }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[rgba(30,41,59,0.07)] shadow-sm p-5">
          <p className="text-[#1E293B] mb-3" style={{ fontSize: "14px", fontWeight: 700 }}>Contoh Teks Uji</p>
          <div className="flex flex-col gap-2">
            {SAMPLE_TEXTS.map((text, i) => (
              <button
                key={i}
                onClick={() => setInputText(text)}
                className="text-left p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[rgba(30,41,59,0.06)] transition-colors"
                style={{ fontSize: "12px", color: "#475569", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" } as React.CSSProperties}
              >
                {text}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#1E293B] rounded-2xl p-5">
          <p className="text-white mb-1" style={{ fontSize: "14px", fontWeight: 700 }}>Batas Input</p>
          <p className="text-[#94A3B8]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
            Maksimal 5.000 karakter per analisis. Untuk teks lebih panjang, potong menjadi beberapa bagian.
          </p>
        </div>
      </div>
    </div>
  );
}
