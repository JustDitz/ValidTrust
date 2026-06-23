# Dokumen Optimalisasi Ragam Prompt UI/UX untuk Figma Make

Dokumen ini disusun untuk mengubah deskripsi kebutuhan fungsional (DPPL/SRS) yang bersifat abstrak menjadi prompt visual yang siap dieksekusi oleh mesin generator Figma Make atau Figma AI. 

## Kritik Analisis Rekayasa Prompt & Desain UI/UX

Sebelum masuk ke dalam struktur prompt, kita perlu membedah mengapa deskripsi awal Anda tidak akan menghasilkan desain yang optimal jika dimasukkan langsung ke Figma Make:

1. **Overload Logika Backend:** Keterangan seperti "Maksimal 5000 karakter", "Korelasi DPPL UC-01", dan "Validasi koneksi internet" adalah logika bisnis dan fungsionalitas sistem. Mesin generator UI tidak mendesain arsitektur perangkat lunak; mereka membutuhkan instruksi spasial, tata letak (layout), komponen atomik, dan hierarki visual. Menyisipkan kode use case justru membingungkan model AI dalam mengonstruksi bentuk visual.
2. **Ketiadaan Tokens dan Desain Sistem:** Istilah "Banner selamat datang" atau "Kartu navigasi" terlalu ambigu. AI memerlukan parameter spesifik seperti struktur kolom, penempatan *spacing*, kepadatan informasi (*information density*), serta nuansa psikologis warna (misalnya, aplikasi cek hoaks membutuhkan *vibe* yang kredibel, aman, dan institusional, bukan kasual atau terlalu futuristik).
3. **Abstraksi State:** Pada Layar Analisis, deskripsi Anda mencampurkan *loading state*, *success state*, dan *error/exception state* dalam satu narasi. Dalam praktik UI/UX yang ketat, aspek ini harus dipecah menjadi komponen atau sub-screen terpisah agar tata letak tidak tumpang tindih.

Berikut adalah rekonstruksi deskripsi Anda menjadi prompt terstruktur dengan pendekatan *Atomic Design* dan tata letak spasial yang dipahami secara presisi oleh Figma Make.

---

## Global Design Tokens (Sistem Desain Umum)
*Aplikasi: Valid Trust Fact-Checking Mobile App Platform*
* **Warna Utama:** Deep Navy (#1E293B) untuk kesan institusional dan tepercaya, Emerald Green (#059669) untuk indikator fakta benar, Crimson Red (#DC2626) untuk indikator hoaks, dan Amber Gold (#D97706) untuk status meragukan.
* **Gaya Visual:** Clean modern, border-radius moderat (8px hingga 12px) untuk menjaga impresi formal, bayangan lembut (soft drop shadow), kontras tinggi untuk aksesibilitas, tanpa ornamen dekoratif yang mengganggu keterbacaan teks.
* **Tipografi:** Sans-serif (Inter/Roboto), hierarki ketat dengan skala rasio mayor (H1: 24pt bold, H2: 18pt semi-bold, Body: 14pt regular, Caption: 12pt light).

---

## Hasil Transformasi Prompt Komplit (Figma Make Ready)

### Prompt 1: Homepage (Landing Dashboard)
**Context & Vibe:** A highly professional, clean, and trustworthy mobile landing dashboard for a national fact-checking and anti-hoax application. The focus is structural clarity, immediate clarity of action, and high accessibility for all demographics.

**Layout Structure (Vertical Flow from Top to Bottom):**
1. **Header Zone:** Simple minimal header containing a user profile avatar on the left, an institutional application logo in the center, and a notification bell icon on the right. 
2. **Hero Banner Section:** A structured card with a deep navy background (#1E293B) and crisp white typography. Headline: "Saring Sebelum Sharing" (H1, bold). Subheadline: "Verifikasi informasi, lawan disinformasi dengan AI" (Body, regular). 
3. **Quick Action Grid (2 Columns):** * Left Card: "Uji Informasi Baru" with a prominent conversational chatbot icon. Promoted as the primary CTA with a subtle accent border.
   * Right Card: "Katalog Hoaks" with a list/shield icon for secondary action.
4. **Viral Highlight Section (Hoax of the Day):**
   * Section Header: "Hoaks Viral Hari Ini" (H2, semi-bold) with a text link "Lihat Semua" on the right.
   * Component: A single prominent card featuring a bold Crimson Red (#DC2626) top border or tag labeled "HOAKS POPULER". Inside contains a concise headline text placeholder (2 lines max), verification date badge, and a summary of the debunked fact.

---

### Prompt 2: Chatbot Interface (Conversational Fact-Checker)
**Context & Vibe:** An intuitive, minimal, and responsive conversational UI customized for long-text analysis. It mimics familiar instant messaging apps but emphasizes text-input efficiency and structured data submisison.

**Layout Structure (Fixed Screen Layout):**
1. **Top Navigation Bar:** Sticky header with a back arrow button, chatbot name "ValidTrust AI Assistant" with an active status green dot indicator, and a "Clear Chat" textual button on the top right.
2. **Chat History Stream (Scrollable Area):**
   * System Welcome Bubble: Left-aligned grey bubble (#F1F5F9) explaining instructions on how to paste news text for validation.
   * User Input Bubble (Simulated): Right-aligned deep navy bubble (#1E293B) containing a chunk of sample text being analyzed.
3. **Persistent Bottom Input Area:**
   * A fixed rectangular box with a clean white background and a subtle top border shadow separating it from the chat stream.
   * Form Field: A multiline text input field with placeholder text "Tempel atau ketik teks berita di sini... (Maks. 5000 karakter)".
   * Bottom-Right Contextual Indicators: A tiny, functional character counter showing "0 / 5000" in grey text, positioned just above a circular primary floating action button containing a "Send" paper-airplane icon.

---

### Prompt 3: Analysis Screen & States (AI Classification Output)
**Context & Vibe:** A split-state interface or dynamic overlay component inside the chat thread that communicates artificial intelligence processing results. It requires absolute clarity, stark visual contrast, and zero ambiguity in reporting states.

**Layout Component Variations to Generate:**
1. **State A: Loading/Processing UI:**
   * A centered modal overlay or focused layout block containing a modern, high-contrast circular indeterminate loading spinner.
   * A clear status text underneath reading: "AI sedang menganalisis kredibilitas teks..." accompanied by a micro-copy indicator of network stability.
2. **State B: Categorized Results UI (3 High-Contrast Badges):**
   * Card Layout: A structured results block displaying the analyzed snippet, followed by a bold visual block containing one of three mutually exclusive status indicators:
     * Category 1 (Dapat Dipercaya): Large Emerald Green badge (#059669) with a checkmark icon and text "VALID / DAPAT DIPERCAYA".
     * Category 2 (Meragukan): Large Amber Gold badge (#D97706) with a question mark icon and text "MERAGUKAN / BUTUH KONFIRMASI".
     * Category 3 (Tidak Dapat Dipercaya): Large Crimson Red badge (#DC2626) with an alert icon and text "HOAKS / TIDAK DAPAT DIPERCAYA".
3. **State C: Network Exception Error UI:**
   * A clean error card replacement containing a soft red background tint, an offline/broken cloud icon, an explicit error message title "Koneksi Terputus", and a prominent rectangular outline button labeled "Coba Lagi".

---

### Prompt 4: Latest Hoax Check (Educational Catalog)
**Context & Vibe:** An information-dense informational directory and news-style feed focused on regional Indonesian disinformational data. It needs high scannability, clear structural grouping, and a layout that encourages educational exploration.

**Layout Structure:**
1. **Top Bar & Context Controls:** * Screen Title: "Katalog Hoaks Terkini" (H1, Bold).
   * Filter/Scope Tag: A pre-selected global chip filter badge labeled "Cakupan: Indonesia Only" to lock visual boundaries.
2. **Linear List Card Layout:**
   * Repeater component consisting of stacked rectangular cards. Each card must contain:
     * Top Meta Row: A small categorization tag (e.g., "Politik", "Kesehatan") placed side-by-side with a muted grey text timestamp (e.g., "11 Juni 2026").
     * Title Row: Headline text using H2 typography (16-18pt bold) with a maximum constraint of 2 lines.
     * Bottom Action Bar: A distinct divider line, followed by a subtle "Hasil: Hoaks" marker on the left, and an explicit text button "Lihat Fakta Pembanding →" on the bottom right corner of the card to drive user interaction.
