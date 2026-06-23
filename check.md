# ValidTrust KPPL — Audit Laporan Kemajuan Implementasi

---

## A. Daftar File & Struktur Folder

### Core Application

| File | Peran |
|---|---|
| `src/main.tsx` | Entry point — me-mount React `<App />` ke `#root` |
| `src/app/App.tsx` | Wraps `RouterProvider` dengan react-router |
| `src/app/routes.tsx` | Definisi route: `/`, `/chat`, `/chat/analysis`, `/catalog`, `/stats` |
| `src/app/layouts/RootLayout.tsx` | Shell layout — sidebar + top bar (judul, tanggal, search) |
| `src/app/components/Sidebar.tsx` | Navigasi sidebar (Beranda, Uji Informasi, Katalog, Statistik) |

### Page Components

| File | Peran |
|---|---|
| `HomePage.tsx` | Dashboard — stat cards, hero banner, viral hoax feed |
| `ChatPage.tsx` | Chatbot UI — input teks, riwayat pesan, contoh teks |
| `AnalysisPage.tsx` | Layar hasil AI — loading, klasifikasi 3 kelas, error state |
| `CatalogPage.tsx` | Katalog hoaks — tabel dengan search, filter, sort |
| `StatsPage.tsx` | Statistik & analitik — bar/pie/line chart via Recharts |
| `NotFound.tsx` | Halaman 404 fallback |

### UI Component Library

| Direktori | Peran |
|---|---|
| `src/app/components/ui/` | **48 komponen shadcn/ui** (accordion, button, card, chart, dialog, table, tooltip, dll.) — sebagian besar belum digunakan oleh halaman |
| `src/app/components/figma/ImageWithFallback.tsx` | Helper fallback gambar |

### Styles & Config

| File | Peran |
|---|---|
| `src/styles/theme.css` | CSS custom properties (token light/dark), bridge tema Tailwind |
| `src/styles/tailwind.css` | Import Tailwind v4 + konfigurasi source |
| `src/styles/index.css` | Barrel import style (fonts + tailwind + theme) |
| `vite.config.ts` | Konfigurasi Vite: React, Tailwind, figma-asset-resolver plugin |
| `package.json` | Dependencies — Vite 6, React 18, Tailwind 4, Recharts, Radix UI, Lucide, Motion |

### Data & Dokumentasi

| File | Peran |
|---|---|
| `data/Cleaned Dataset V3/*.csv` | 4 dataset cleaned (antaranews, detik, kompas, tbh) — **belum diimpor ke aplikasi** |
| `data_preps.ipynb` | Jupyter notebook untuk persiapan data — **tool offline saja** |
| `src/imports/design.md` | Dokumen prompt Figma Make — rationale desain |
| `guidelines/Guidelines.md` | Placeholder — belum ada guidelines tertulis |

---

## B. Status Implementasi Fungsional

### Use Cases

| Spesifikasi | Fitur | Status | Keterangan |
|---|---|---|---|
| **UC-01** | Input Teks (maks 5000 karakter) | **[DONE]** | `ChatPage.tsx`: `MAX_CHARS = 5000`, counter real-time, textarea dengan validasi, tombol kirim disabled jika melebihi batas |
| **UC-02** | Klasifikasi AI (3 kelas) | **[PARTIAL]** | `AnalysisPage.tsx`: Tiga kelas ada (`valid`, `uncertain`, `hoax`) dengan UI lengkap, **tetapi klasifikasi menggunakan `Math.random()`** — belum ada model AI atau API yang terhubung |
| **UC-03** | Katalog Informasi Hoaks Terkini | **[DONE]** | `CatalogPage.tsx`: 12 entri hoaks hardcoded, filter 7 kategori, search, sort, tampilan tabel dengan cakupan "Indonesia Only" |
| **Exception** | Deteksi offline real-time | **[PARTIAL]** | `ChatPage.tsx`: Teks statis "Koneksi stabil" — **tidak ada `navigator.onLine` atau event listener `online/offline`**. `AnalysisPage.tsx`: UI error ada tapi hanya dipicu manual via tombol debug "Simulasi Error Koneksi" |

### Entitas Data (Class Diagram)

| Entitas | Status | Keterangan |
|---|---|---|
| **User** (idUser, nama, role, inputTeks) | **[MISSING]** | Tidak ada type/interface/class `User`. Sidebar menampilkan "Admin VT" hardcoded — tanpa auth, tanpa model user |
| **Teks** (idTeks, isiTeks, waktuInput) | **[MISSING]** | Teks dikirim via `navigate({ state: { text } })` — ephemeral, tidak dipersisten, tanpa definisi tipe formal |
| **Hasil Analisis** (idHasil, statusKlasifikasi) | **[MISSING]** | `AnalysisState` ada sebagai union type lokal, bukan entitas domain. Tidak ada persistence |
| **Informasi Hoaks** (idInformasi, judul, isi) | **[MISSING]** | Data hoaks berupa array inline hardcoded tanpa interface — tidak ada koneksi ke dataset CSV |

### Halaman UI

| Halaman | Status | Catatan |
|---|---|---|
| **Dashboard/Beranda** | **[DONE]** | 4 stat cards, hero banner, 2 quick-action cards, 3 viral hoax cards — semua ter-render dengan data statis |
| **Halaman Uji Informasi (Chatbot)** | **[DONE]** | UI chat dua arah lengkap, message bubbles, character counter, contoh teks, hapus riwayat — tanpa backend AI nyata |
| **Halaman Katalog Hoaks** | **[DONE]** | Tabel lengkap dengan 12 entri, 7 filter kategori, pencarian, pengurutan, empty state |
| **Halaman Statistik & Analitik** | **[DONE]** | 3 KPI cards, bar chart (volume bulanan), pie chart (distribusi kategori), line chart (tren akurasi), top-5 list — semua via Recharts dengan data statis |

---

## C. Evaluasi & Rekomendasi Teknis

### Penilaian Umum

Proyek memiliki **fondasi frontend yang kuat** — ke-4 halaman UI sudah dibangun dengan design tokens yang konsisten dan visual yang polished. Namun, aplikasi saat ini adalah **prototipe statis/mockup**. Kesenjangan utama:

1. **Nol integrasi backend/AI** — klasifikasi menggunakan `Math.random()`, bukan model nyata
2. **Tidak ada data layer** — tanpa TypeScript interfaces, tanpa state management, tanpa API calls, tanpa koneksi database
3. **Dataset CSV terputus** — 4 cleaned dataset berada di `/data` tapi tidak pernah diimpor atau digunakan
4. **Exception handling kosmetik** — deteksi offline hanya visual, tidak fungsional
5. **Tidak ada sistem user** — profil admin hardcoded, tanpa flow autentikasi
6. **48 komponen shadcn/ui terpasang tapi tidak dipakai** — menambah bobot bundle tanpa manfaat saat ini

### 3 Langkah Konkret Selanjutnya

#### 1. Integrasikan Backend AI Klasifikasi Nyata (Kritikal — memblokir UC-02)

- Bangun atau hubungkan API endpoint yang menerima teks dan mengembalikan salah satu dari 3 kelas (`valid`, `uncertain`, `hoax`) beserta confidence score
- Ganti `getRandomResult()` di `AnalysisPage.tsx` dengan `fetch()` nyata ke endpoint tersebut
- Gunakan cleaned CSV datasets untuk melatih model NLP sederhana (gunakan `data_preps.ipynb` sebagai starting point), lalu expose via FastAPI/Flask

#### 2. Definisikan TypeScript Domain Interfaces & Data Service Layer

- Buat `src/types/index.ts` dengan interface formal: `IUser`, `ITeks`, `IHasilAnalisis`, `IInformasiHoaks` sesuai class diagram DPPL
- Buat data service (`src/services/`) yang memuat data hoaks dari file CSV (atau API) alih-alih array hardcoded — menghilangkan duplikasi antara HomePage dan CatalogPage
- Hubungkan cleaned datasets (`antaranews_cleaned_v3.csv`, `detik_cleaned_v3.csv`, dll.) ke katalog via `assetsInclude: ['**/*.csv']` yang sudah dikonfigurasi di `vite.config.ts`

#### 3. Implementasikan Deteksi Koneksi Jaringan Nyata

- Buat React hook `useNetworkStatus()` yang mendengarkan `window.addEventListener('online'/'offline')` dan membaca `navigator.onLine`
- Integrasikan ke `RootLayout` untuk menampilkan global offline banner
- Di `AnalysisPage`, gate inference call di belakang pengecekan ini — jika offline, langsung tampilkan UI error alih-alih mencoba `fetch()`
- Ganti teks statis "Koneksi stabil" di `ChatPage.tsx` dengan status real-time dari hook ini
