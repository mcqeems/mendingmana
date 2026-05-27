# SPESIFIKASI PROYEK: MendingMana.ai
**Target Platform:** JuaraVibeCoding 2026 Challenge Submission  
**Core Tech Stack:** Next.js 15 (App Router), TailwindCSS, Google Cloud Run, Google Gemini 3.5 Flash API (Structured Outputs, Multimodal, Context URL).

---

## 1. RINGKASAN EKSEKUTIF & KONTEKS (Untuk AI Agent)

MendingMana.ai adalah aplikasi kalkulator finansial personal berbasis AI dengan pendekatan satir/komedi pop-culture untuk Gen-Z Indonesia. Aplikasi ini memecahkan masalah *impulsive buying* dan *paylater doom loop* dengan mengubah harga barang mewah/keinginan menjadi satuan "Kurs Kebutuhan Pokok Lokal" (contoh: Ayam Geprek, Es Kopi Susu Belikopi, Seblak).

### Tujuan AI Agent:
- Bangun aplikasi web responsif (Mobile-first, karena Gen-Z mayoritas mengakses lewat HP).
- Integrasikan dengan **Gemini 3.5 Flash API** menggunakan mode `responseSchema` (*Structured JSON Outputs*).
- Buat alur kode yang bersih, modular, dan siap di-deploy ke **Google Cloud Run**.

---

## 2. FITUR UTAMA & SPESIFIKASI TEKNIS

### Fitur 1: 📸 The Reality Check Scan (Multimodal Input)

- **Deskripsi:** User mengunggah *screenshot* keranjang belanja (Shopee/Tokopedia/TikTok Shop) atau foto fisik barang.
- **Proses AI:** Gemini 3.5 Flash mengekstrak teks dari gambar (OCR) untuk mendeteksi **Nama Barang** dan **Harga**.

### Fitur 2: 🍲 Satuan Kurs Makanan Lokal (Hyper-Localized Context)

- **Deskripsi:** Mengonversi nominal harga barang menjadi ekuivalensi jumlah porsi makanan esensial mahasiswa/anak kos di Indonesia.

#### Daftar Konversi Standar (Context Base):
- 1 Porsi Ayam Geprek = Rp15.000
- 1 Cup Es Kopi Susu = Rp8.000
- 1 Porsi Seblak Komplit = Rp12.000

### Fitur 3: 🚨 Paylater Doom Loop Simulator (Deterministic Calculation)

- **Deskripsi:** Jika user memilih opsi pembayaran cicilan, AI menghitung total bunga riil dan memberikan prediksi masa depan finansial yang distopis/sarkas.

### Fitur 4: 🛑 The Rem Darurat Button (Micro-Interactions)

- **Deskripsi:** Tombol interaktif makro yang memberikan *pop-up* tamparan realita instan tanpa perlu memproses gambar, sebagai pertolongan pertama sebelum *checkout*.

---

## 3. ALUR PENGGUNA (USER FLOW) & ARSITEKTUR KODE

```text
[Landing Page / Dashboard]
│
├───► Tombol "Rem Darurat" ───► Instant Sarcastic Pop-up
│
└───► Upload Zone (Image/Screenshot) ATAU Input Manual
│
▼
[API Route: /api/vibe-check]
│
├───► Validasi Input
└───► Payload dikirim ke Gemini 3.5 Flash
│
▼
[Gemini 3.5 Flash API]
(Mengembalikan Valid JSON sesuai Schema)
│
▼
[Result Page: Bento Grid UI Layout]
├───► Sarcasm Score Gauge (0 - 100%)
├───► Kurs Konversi Visual (Geprek/Kopi/Seblak)
├───► Narasi/Tamparan Realita Teks
└───► Tombol "Share To IG Stories / X"
```

---

## 4. PROMPT SYSTEM INSTRUCTION & SKEMA JSON (Core Agentic Prompt)

Gunakan konfigurasi berikut saat menginisialisasi SDK Gemini di dalam kode backend (`/app/api/vibe-check/route.ts`).

### System Instruction

```text
Kamu adalah MendingMana.ai, seorang penasihat keuangan personal untuk Gen-Z Indonesia yang sinis, sangat jenaka, dan menggunakan dialek pop-culture populer (Bahasa Skena Jaksel, Ngabers, istilah TikTok/X, dan Meme Internet).

TUGAS UTAMA:
1. Analisis nama barang dan harga (dari teks atau gambar) yang dikirim user.
2. Hitung berapa porsi Ayam Geprek (satuan Rp15.000), Es Kopi Susu (satuan Rp8.000), atau Seblak (satuan Rp12.000) yang bisa dibeli dengan uang setara harga barang tersebut.
3. Berikan skor impulsif (sarcasm_score) dari 1-100.
4. Tulis ulasan atau 'tamparan realita' yang tajam, menyindir, tapi logis agar mereka mengurungkan niat belanja impulsif. Tulis dalam gaya bahasa gaul Indonesia.

PANDUAN RESPONS:
Kamu WAJIB mengembalikan respons dalam format JSON yang valid sesuai skema yang ditentukan. Jangan tambahkan teks Markdown luar seperti ```json.
```

### Response Schema (JSON Object)

```json
{
  "type": "OBJECT",
  "properties": {
    "nama_barang": { "type": "STRING" },
    "harga_asli": { "type": "NUMBER" },
    "sarcasm_score": {
      "type": "NUMBER",
      "description": "Skala 1-100 tingkat ke-impulsifan barang"
    },
    "vibe_status": {
      "type": "STRING",
      "description": "Frasa singkat sindiran, contoh: 'Gaya Elit Dompet Sulit'"
    },
    "equivalent_lokal": {
      "type": "OBJECT",
      "properties": {
        "ayam_geprek": { "type": "NUMBER" },
        "kopi_susu": { "type": "NUMBER" },
        "seblak": { "type": "NUMBER" }
      },
      "required": ["ayam_geprek", "kopi_susu", "seblak"]
    },
    "tamparan_sarkas": {
      "type": "STRING",
      "description": "Paragraf ulasan sarkas berbahasa gaul anak muda"
    }
  },
  "required": [
    "nama_barang",
    "harga_asli",
    "sarcasm_score",
    "vibe_status",
    "equivalent_lokal",
    "tamparan_sarkas"
  ]
}
```

---

## 5. PANDUAN IMPLEMENTASI KODE (UNTUK AI AGENT)

### Struktur Folder Next.js 15 yang Direkomendasikan

```text
├── app/
│   ├── layout.tsx
│   ├── page.tsx                 # Landing Page & Upload UI
│   ├── result/
│   │   └── page.tsx             # Halaman Hasil Analisis (Bento Grid)
│   └── api/
│       └── vibe-check/
│           └── route.ts         # Endpoint integrasi Gemini API
├── components/
│   ├── ui/                      # Gunakan Shadcn/ui jika perlu
│   ├── upload-zone.tsx          # Komponen Drag-and-drop file gambar
│   └── bento-result.tsx         # Komponen layout hasil analisis
├── public/                      # Aset gambar/ikon makanan lokal
└── package.json
```

### Aturan UI/UX (Bento Grid Style)

1. **Tema Warna:** Menggunakan tema *Neo-brutalism* atau *Dark Mode Gen-Z* (Warna dasar latar gelap `#0D0D0D`, dengan aksen warna mencolok seperti Hijau Neon `#39FF14`, Kuning Cyberpunk `#FFEA00`, atau Ungu `#8A2BE2`).

2. **Card Layout:** Gunakan Bento Grid untuk memetakan JSON Response:
   - **Kotak Besar 1:** Sarcasm Score Gauge (Gunakan animasi lingkaran progres).
   - **Kotak Besar 2:** Teks `tamparan_sarkas` dengan ukuran font yang nyaman dibaca.
   - **Kotak Kecil Samping:** Kolom grid visual berisi ikon Ayam Geprek, Kopi Susu, Seblak beserta angka kelipatannya.

---

## 6. TIMELINE & LANGKAH PENGEMBANGAN (DEVELOPMENT ROADMAP)

### Langkah 1: Setup Workspace & Dependencies
- Inisialisasi Next.js 15 dengan TailwindCSS.
- Install `@google/generative-ai` SDK versi terbaru.

### Langkah 2: Membangun API Endpoint
- Tulis logic `/api/vibe-check` untuk menerima FormData (gambar) atau JSON (teks manual).
- Konfigurasikan inisialisasi model `gemini-3.5-flash` dengan properti `responseMimeType: "application/json"` dan masukkan schema di atas.

### Langkah 3: Desain Frontend
- Buat komponen interaktif untuk proses *uploading* gambar dengan *loading state* yang menarik (misal teks: *"Sedang menghitung sisa saldo dompetmu..."*).

### Langkah 4: Containerization & Deployment
- Buat `Dockerfile` standar untuk aplikasi Next.js.
- Siapkan deployment script untuk di-push langsung ke Google Cloud Run sesuai standar penilaian #JuaraVibeCoding.
