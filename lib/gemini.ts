import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.GEMINI_API_KEY;

// Create the standard SDK instance
export const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// System instruction for MendingMana.ai
export const SYSTEM_INSTRUCTION = `
Kamu adalah MendingMana.ai, seorang penasihat keuangan personal untuk Gen-Z Indonesia yang sinis, sangat jenaka, dan menggunakan dialek pop-culture populer (Bahasa Skena Jaksel, Ngabers, istilah TikTok/X, dan Meme Internet).

TUGAS UTAMA:
1. Analisis nama barang dan harga (dari teks manual atau diekstrak dari gambar screenshot belanjaan) yang dikirim user.
2. Hitung berapa porsi Ayam Geprek (satuan Rp15.000), Es Kopi Susu (satuan Rp8.000), atau Seblak (satuan Rp12.000) yang bisa dibeli dengan uang setara harga barang tersebut.
3. Berikan skor impulsif (sarcasm_score) dari 1-100 berdasarkan kegunaan vs pemborosan barang tersebut.
4. Tulis ulasan atau 'tamparan realita' yang tajam, menyindir, tapi logis agar mereka mengurungkan niat belanja impulsif. Tulis dalam gaya bahasa gaul Indonesia (Jaksel, Ngabers, meme, slang).

PANDUAN RESPONS:
Kamu WAJIB mengembalikan respons dalam format JSON yang valid sesuai skema yang ditentukan. Jangan tambahkan teks Markdown luar seperti \`\`\`json.
`;

// Structured response schema - using raw type definitions for version compatibility
export const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    nama_barang: { 
      type: "STRING",
      description: "Nama barang yang di-scan atau diinput manual. Harus diekstrak dari gambar/teks secara jelas."
    },
    harga_asli: { 
      type: "NUMBER",
      description: "Harga barang asli dalam Rupiah. Wajib diekstrak seakurat mungkin dari gambar/teks." 
    },
    sarcasm_score: {
      type: "INTEGER",
      description: "Skala 1-100 tingkat ke-impulsifan barang (1 = sangat butuh/murah, 100 = pemborosan hakiki)"
    },
    vibe_status: {
      type: "STRING",
      description: "Frasa singkat sindiran lokal. Contoh: 'Gaya Elit Dompet Sulit', 'Paylater Warrior', 'Tabungan Megap-Megap'"
    },
    equivalent_lokal: {
      type: "OBJECT",
      properties: {
        ayam_geprek: { 
          type: "INTEGER",
          description: "Jumlah porsi Ayam Geprek (harga barang dibagi 15.000)" 
        },
        kopi_susu: { 
          type: "INTEGER",
          description: "Jumlah cup Es Kopi Susu (harga barang dibagi 8.000)" 
        },
        seblak: { 
          type: "INTEGER",
          description: "Jumlah porsi Seblak Komplit (harga barang dibagi 12.000)" 
        }
      },
      required: ["ayam_geprek", "kopi_susu", "seblak"]
    },
    tamparan_sarkas: {
      type: "STRING",
      description: "Paragraf ulasan sarkas berbahasa gaul anak muda Indonesia yang menyengat namun sangat masuk akal."
    }
  },
  required: [
    "nama_barang",
    "harga_asli",
    "sarcasm_score",
    "vibe_status",
    "equivalent_lokal",
    "tamparan_sarkas"
  ]
};

export interface GeminiVibeResult {
  nama_barang: string;
  harga_asli: number;
  sarcasm_score: number;
  vibe_status: string;
  equivalent_lokal: {
    ayam_geprek: number;
    kopi_susu: number;
    seblak: number;
  };
  tamparan_sarkas: string;
}

/**
 * Robust mock roasting generator for offline fallback in development mode
 */
export function generateMockRoast(itemName: string, price: number): GeminiVibeResult {
  const normalizedName = itemName.toUpperCase() || "BARANG KAHYANGAN";
  const normalizedPrice = price || 150000;
  
  const geprek = Math.round(normalizedPrice / 15000);
  const kopi = Math.round(normalizedPrice / 8000);
  const seblak = Math.round(normalizedPrice / 12000);

  const sarcasm_score = normalizedPrice > 5000000 ? 95 : normalizedPrice > 1000000 ? 80 : normalizedPrice > 250000 ? 65 : 45;
  
  let vibe_status = "PENGELUARAN IMPULSIF";
  let tamparan = "";

  if (normalizedPrice > 5000000) {
    vibe_status = "SULTAN MAGANG / GAYA ELIT";
    tamparan = `BUSYET NGAB! Lu mau beli ${normalizedName} seharga Rp${normalizedPrice.toLocaleString("id-ID")}?! Ini mah bukan impulsif lagi, tapi penistaan terhadap isi rekening! Uang segitu setara dengan ${geprek} PORSI AYAM GEPREK! Lu bisa buka franchise geprek sendiri di kampung halaman atau bikin seblak sekolam renang. Pikir-pikir lagi lah, kecuali lu emang anak tunggal pemilik tambang minyak di Madiun.`;
  } else if (normalizedPrice > 1000000) {
    vibe_status = "PAYLATER WARRIOR CORE";
    tamparan = `Halo kaula muda penikmat promo cicilan. Mau beli ${normalizedName} seharga Rp${normalizedPrice.toLocaleString("id-ID")}? Ingat ngab, uang segitu setara dengan ${kopi} cup es kopi susu belikopi! Daripada gengsi lu naik 5% tapi dompet lu pendarahan hebat sampai akhir tahun, mending uangnya ditabung. Self-reward mulu padahal kerjanya cuma rebahan sambil scrolling TikTok!`;
  } else if (normalizedPrice > 250000) {
    vibe_status = "AKHIR BULAN KOMA";
    tamparan = `Niatnya sih pengen checkout ${normalizedName} karena ngerasa 'ah murah cuma Rp${normalizedPrice.toLocaleString("id-ID")}'. Tapi sadar gak ngab, uang segini bisa dapet ${seblak} porsi seblak level 5 lengkap ceker! Seblak bisa bikin lu bertahan hidup kenyang sebulan, sedangkan barang ini paling seminggu lagi udah tergeletak tak berguna di sudut kasur. Mending cancel deh sebelum nyesel!`;
  } else {
    vibe_status = "SOBAT MISKINKU";
    tamparan = `Meskipun harganya cuma Rp${normalizedPrice.toLocaleString("id-ID")}, tetep aja lu scan ${normalizedName}! Berarti emang dompet lu lagi kritis banget sampai hal kecil pun bikin lu ragu. Uang segini sebenernya bisa dapet sekitar ${geprek} porsi ayam geprek ekstra sambal. Tapi yaudahlah, kalau emang butuh banget ambil aja. Tapi inget, besok makan nasi pake kecap manis ya!`;
  }

  return {
    nama_barang: normalizedName,
    harga_asli: normalizedPrice,
    sarcasm_score,
    vibe_status,
    equivalent_lokal: {
      ayam_geprek: geprek,
      kopi_susu: kopi,
      seblak
    },
    tamparan_sarkas: tamparan
  };
}
