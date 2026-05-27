"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { playRetroSound } from "@/lib/audio";
import { VibeCheckResponse } from "@/app/api/vibe-check/route";
import ShareButton from "@/components/share-button";
import {
  Flame,
  RefreshCw,
  AlertTriangle,
  HelpCircle,
  ChevronRight,
  Coins,
  Drumstick,
  Coffee,
  Soup,
  FileDown,
} from "lucide-react";

interface BentoResultProps {
  data: VibeCheckResponse;
}

export default function BentoResult({ data }: BentoResultProps) {
  const router = useRouter();

  // Play audio on load for dramatic feedback
  useEffect(() => {
    if (data.sarcasm_score > 75) {
      playRetroSound("buzz");
    } else {
      playRetroSound("success");
    }
  }, [data]);

  const handleReset = () => {
    playRetroSound("click");
    sessionStorage.removeItem("vibe_result");
    router.push("/");
  };

  const handleDownloadPDF = async () => {
    playRetroSound("coin");
    try {
      // 1. Dynamically import modules to avoid SSR issues
      const { pdf } = await import("@react-pdf/renderer");
      const Html = (await import("react-pdf-html")).default;
      const ReactPDFDocument = (await import("@react-pdf/renderer")).Document;
      const ReactPDFPage = (await import("@react-pdf/renderer")).Page;
      
      // Clean function to strip emojis and corrupt glyphs from PDF texts (Helvetica font constraints)
      const cleanText = (text: string): string => {
        if (!text) return "";
        return text
          .replace(/[\u2018\u2019]/g, "'") // curly single quotes
          .replace(/[\u201C\u201D]/g, '"') // curly double quotes
          .replace(/[\u2013\u2014]/g, "-") // en/em dashes
          .replace(/[\uD800-\uDFFF]./g, "") // surrogate pairs (emojis)
          .replace(/[\u2700-\u27BF]/g, "") // dingbats
          .replace(/[\u2600-\u26FF]/g, "") // miscellaneous symbols
          .replace(/[\uE000-\uF8FF]/g, "") // private use area
          .replace(/[^\x20-\x7E\xA0-\xFF\s]/g, ""); // non-latin/non-printable
      };

      // 2. Build HTML Page 1: Brand, Product, Score & Local Equivalents
      const htmlPage1 = `<html>
  <head>
    <style>
      body {
        background-color: #F5F2EB;
        color: #000000;
        font-family: 'Helvetica';
        padding: 20px;
        margin: 0;
      }
      .brand-box {
        background-color: #000000;
        border: 4px solid #000000;
        padding: 12px;
        text-align: center;
        margin-bottom: 20px;
      }
      .brand-title {
        color: #ADFF00;
        font-size: 24px;
        font-weight: 800;
        text-transform: uppercase;
        margin: 0;
      }
      .brand-title span {
        color: #FFFFFF;
      }
      .brand-subtitle {
        color: #888888;
        font-size: 9px;
        margin-top: 4px;
        font-weight: bold;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .card {
        background-color: #FFFFFF;
        border: 4px solid #000000;
        padding: 15px;
        margin-bottom: 15px;
        page-break-inside: avoid;
      }
      .card-header {
        font-size: 9px;
        color: #888888;
        font-weight: bold;
        text-transform: uppercase;
        margin-bottom: 8px;
        border-bottom: 2px dashed #000000;
        padding-bottom: 4px;
      }
      .product-title {
        font-size: 16px;
        font-weight: bold;
        text-transform: uppercase;
        margin: 4px 0;
        line-height: 1.2;
      }
      .product-price {
        background-color: #000000;
        color: #ADFF00;
        display: inline-block;
        padding: 6px 12px;
        font-size: 16px;
        font-weight: bold;
        margin-top: 8px;
      }
      .score-circle {
        border: 4px solid #000000;
        background-color: #FFFFFF;
        padding: 10px;
        text-align: center;
        min-height: 110px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
      }
      .score-number {
        font-size: 36px;
        font-weight: 800;
        margin: 2px 0;
      }
      .score-label {
        font-size: 8px;
        font-weight: bold;
        text-transform: uppercase;
      }
      .roast-box {
        background-color: #000000;
        color: #FFFFFF;
        border: 4px solid #000000;
        padding: 15px;
        font-size: 9px;
        font-style: italic;
        line-height: 1.4;
        min-height: 110px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      .section-title {
        font-size: 14px;
        font-weight: bold;
        text-transform: uppercase;
        border-bottom: 4px dashed #000000;
        padding-bottom: 6px;
        margin-bottom: 12px;
        text-align: center;
      }
      .equivalent-card {
        background-color: #F5F2EB;
        border: 4px solid #000000;
        padding: 10px;
        text-align: center;
      }
      .equivalent-badge {
        display: inline-block;
        padding: 2px 6px;
        font-size: 7px;
        font-weight: bold;
        border: 1px solid #000000;
      }
      .equivalent-count {
        font-size: 26px;
        font-weight: 800;
        margin: 6px 0;
      }
      .equivalent-label {
        font-size: 8px;
        font-weight: bold;
        color: #666666;
        text-transform: uppercase;
      }
      .equivalent-subtext {
        font-size: 7px;
        color: #555555;
        margin-top: 8px;
        border-top: 1px dashed #000000;
        padding-top: 4px;
      }
    </style>
  </head>
  <body>
    <!-- BRAND HEADER -->
    <div class="brand-box">
      <h1 class="brand-title">Mending<span>Mana</span>.ai</h1>
      <div class="brand-subtitle">Laporan Hasil Intervensi Finansial & Roasting Komedi</div>
    </div>

    <!-- PRODUCT DETAILS -->
    <div class="card">
      <div class="card-header">Barang Bukti & Nominal Pembelian</div>
      <h2 class="product-title">${cleanText(data.nama_barang).toUpperCase()}</h2>
      <div class="product-price">${cleanText(data.harga_formatted)}</div>
    </div>

    <!-- SCORE & ROAST ROW (TABLE DRIVEN FOR AUTO WRAP) -->
    <table style="width: 100%; border: none; margin-bottom: 15px;">
      <tr>
        <td style="width: 33%; padding-right: 10px; border: none; vertical-align: top;">
          <div class="score-circle">
            <div class="score-label">Skor Impulsif</div>
            <div class="score-number" style="color: ${data.sarcasm_score >= 80 ? '#FF1744' : data.sarcasm_score >= 50 ? '#FF3D00' : '#059669'}">${data.sarcasm_score}%</div>
            <div class="score-label" style="font-size: 7px; color: ${data.sarcasm_score >= 80 ? '#FF1744' : data.sarcasm_score >= 50 ? '#FF3D00' : '#059669'}">${data.sarcasm_score >= 80 ? 'KRITIS' : data.sarcasm_score >= 50 ? 'RAGU-RAGU' : 'TOLERANSI'}</div>
          </div>
        </td>
        <td style="width: 67%; border: none; vertical-align: top;">
          <div class="roast-box">
            "${cleanText(data.tamparan_sarkas).replace(/"/g, '&quot;')}"
          </div>
        </td>
      </tr>
    </table>

    <!-- LOCAL FOOD EQUIVALENCY -->
    <div class="card" style="margin-bottom: 0px;">
      <div class="section-title">Mending Beli Makanan Lokal Coy!</div>
      
      <table style="width: 100%; border: none;">
        <tr>
          <!-- Geprek -->
          <td style="width: 33%; border: none; padding-right: 8px; vertical-align: top;">
            <div class="equivalent-card">
              <div class="equivalent-badge" style="background-color: #ADFF00;">@Rp${(data.equivalent_prices?.ayam_geprek || 15000).toLocaleString("id-ID")}</div>
              <div class="equivalent-count">${data.equivalent_lokal.ayam_geprek}</div>
              <div class="equivalent-label">${cleanText(data.equivalent_names?.ayam_geprek || "Ayam Geprek")}</div>
              <div class="equivalent-subtext">Bisa buat makan ${data.equivalent_lokal.ayam_geprek} hari kosan!</div>
            </div>
          </td>
          
          <!-- Kopi -->
          <td style="width: 33%; border: none; padding-right: 8px; vertical-align: top;">
            <div class="equivalent-card">
              <div class="equivalent-badge" style="background-color: #7000FF; color: white;">@Rp${(data.equivalent_prices?.kopi_susu || 8000).toLocaleString("id-ID")}</div>
              <div class="equivalent-count">${data.equivalent_lokal.kopi_susu}</div>
              <div class="equivalent-label">${cleanText(data.equivalent_names?.kopi_susu || "Cup Es Kopi")}</div>
              <div class="equivalent-subtext">Suplai kafein lembur ${data.equivalent_lokal.kopi_susu} malam!</div>
            </div>
          </td>

          <!-- Seblak -->
          <td style="width: 33%; border: none; vertical-align: top;">
            <div class="equivalent-card">
              <div class="equivalent-badge" style="background-color: #FF3D00; color: white;">@Rp${(data.equivalent_prices?.seblak || 12000).toLocaleString("id-ID")}</div>
              <div class="equivalent-count">${data.equivalent_lokal.seblak}</div>
              <div class="equivalent-label">${cleanText(data.equivalent_names?.seblak || "Seblak")}</div>
              <div class="equivalent-subtext">Nafsu ngemil pedas ${data.equivalent_lokal.seblak} sore terpenuhi!</div>
            </div>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;

      // 3. Build HTML Page 2: Paylater Report & Signatures (IF ACTIVE)
      const htmlPage2 = `<html>
  <head>
    <style>
      body {
        background-color: #F5F2EB;
        color: #000000;
        font-family: 'Helvetica';
        padding: 20px;
        margin: 0;
      }
      .paylater-card {
        background-color: #FFFFFF;
        border: 4px solid #000000;
        padding: 20px;
        margin-bottom: 20px;
        page-break-inside: avoid;
      }
      .section-title {
        font-size: 14px;
        font-weight: bold;
        text-transform: uppercase;
        border-bottom: 4px dashed #FF3D00;
        padding-bottom: 6px;
        margin-bottom: 15px;
        text-align: center;
        color: #FF3D00;
      }
      .table-stats {
        width: 100%;
        border-collapse: collapse;
        margin-top: 10px;
      }
      .table-stats th {
        border-bottom: 2px solid #000000;
        padding: 6px;
        font-size: 9px;
        text-align: left;
        color: #555555;
        font-weight: bold;
        text-transform: uppercase;
      }
      .table-stats td {
        padding: 8px 6px;
        font-size: 11px;
        border-bottom: 1px dashed #000000;
      }
      .table-total {
        font-weight: bold;
        font-size: 13px;
        border-top: 2px solid #000000;
        padding-top: 8px;
      }
      .doom-prediction {
        background-color: #FF1744;
        color: #FFFFFF;
        border: 4px solid #000000;
        padding: 15px;
        font-size: 11px;
        font-weight: bold;
        line-height: 1.4;
        margin-top: 15px;
      }
      .footer {
        text-align: center;
        font-size: 8px;
        color: #888888;
        font-weight: bold;
        margin-top: 40px;
        border-top: 2px solid #000000;
        padding-top: 15px;
        text-transform: uppercase;
      }
    </style>
  </head>
  <body>
    ${data.paylater_doom ? `
    <div class="paylater-card">
      <div class="section-title">Laporan Kepunahan Finansial Paylater (${data.paylater_doom.months} Bulan)</div>
      
      <table class="table-stats">
        <thead>
          <tr>
            <th>Rincian Biaya</th>
            <th style="text-align: right;">Nominal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Harga Pokok Barang</td>
            <td style="text-align: right;">${cleanText(data.harga_formatted)}</td>
          </tr>
          <tr>
            <td>Admin Platform (10%)</td>
            <td style="text-align: right; color: #FF3D00;">Rp${data.paylater_doom.admin_fee.toLocaleString("id-ID")}</td>
          </tr>
          <tr>
            <td>Bunga Cicilan Flat (4%/bln)</td>
            <td style="text-align: right; color: #FF3D00;">Rp${data.paylater_doom.total_interest.toLocaleString("id-ID")}</td>
          </tr>
          <tr class="table-total">
            <td style="font-weight: bold; border-top: 2px solid #000000; padding-top: 8px;">TOTAL UTANG UTAMA</td>
            <td style="text-align: right; font-weight: bold; border-top: 2px solid #000000; padding-top: 8px;">Rp${data.paylater_doom.total_payment.toLocaleString("id-ID")}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #059669; border: none; padding-top: 10px;">CICILAN PER BULAN</td>
            <td style="text-align: right; font-weight: bold; color: #059669; border: none; padding-top: 10px; font-size: 13px;">Rp${data.paylater_doom.monthly_payment.toLocaleString("id-ID")} / bulan</td>
          </tr>
        </tbody>
      </table>

      <div class="doom-prediction">
        PREDIKSI MASA DEPAN KEUANGANMU:<br/>
        "${cleanText(data.paylater_doom.doom_prediction).replace(/"/g, '&quot;')}"
      </div>
    </div>
    ` : ''}

    <!-- FOOTER SIGNATURE -->
    <div class="footer">
      MendingMana.ai - Stop Impulsive Buying! Kurs Ayam Geprek & Seblak<br/>
      No wallets were harmed during the making of this roasting report.
    </div>
  </body>
</html>`;

      // 4. Compile standard PDF Document React Elements
      const docElement = (
        <ReactPDFDocument title={`Laporan Dosa Finansial - ${data.nama_barang}`}>
          {/* PAGE 1: Core Report Infographics */}
          <ReactPDFPage size="A4" style={{ backgroundColor: "#F5F2EB", padding: 20 }}>
            <Html style={{ fontSize: 10 }} resetStyles={false}>{htmlPage1}</Html>
          </ReactPDFPage>
          
          {/* PAGE 2: Paylater Doom Details (Only rendered if Paylater was checked) */}
          {data.paylater_doom && (
            <ReactPDFPage size="A4" style={{ backgroundColor: "#F5F2EB", padding: 20 }}>
              <Html style={{ fontSize: 10 }} resetStyles={false}>{htmlPage2}</Html>
            </ReactPDFPage>
          )}
        </ReactPDFDocument>
      );

      // 5. Generate standard Blob from the react-pdf tree
      const blobInstance = await pdf(docElement).toBlob();
      
      // 6. Download the Blob using browser APIs
      const url = URL.createObjectURL(blobInstance);
      const link = document.createElement("a");
      link.href = url;
      const cleanName = data.nama_barang.replace(/\s+/g, "_").toUpperCase();
      link.download = `Laporan_Dosa_Finansial_${cleanName}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      playRetroSound("success");
    } catch (err) {
      playRetroSound("buzz");
      console.error("Gagal membuat PDF menggunakan react-pdf-html:", err);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-neo-red text-white";
    if (score >= 50) return "bg-neo-orange text-white";
    return "bg-neo-lime text-black";
  };

  const getStickerColor = (score: number) => {
    if (score >= 80) return "bg-neo-orange";
    if (score >= 50) return "bg-neo-purple";
    return "bg-neo-lime";
  };

  // Stagger animation rules
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: any = {
    hidden: { y: 20, opacity: 0, scale: 0.95 },
    show: { y: 0, opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200, damping: 15 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-12 gap-6"
    >
      {/* Cohesive printable zine wrapper */}
      <div
        id="roast-report-card"
        className="col-span-1 md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-6 bg-neo-creme p-4 md:p-6 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative"
      >
        {/* HEADER CARD: Item Scanned & Price */}
      <motion.div
        variants={itemVariants}
        className="col-span-1 md:col-span-12 bg-white text-black border-4 border-black px-6 py-8 shadow-neo flex flex-col md:flex-row md:items-center justify-between gap-4 -rotate-1 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 bg-neo-purple text-white border-b-4 border-r-4 border-black px-4 py-1 font-mono text-[9px] font-black uppercase">
          BARANG BUKTI
        </div>

        <div className="mt-2 md:mt-0">
          <p className="font-mono text-xs text-zinc-500 font-bold uppercase tracking-widest">BERHASIL DI-ROAST:</p>
          <h2 className="font-archivo text-3xl md:text-4xl tracking-tighter uppercase leading-none mt-1">
            {data.nama_barang}
          </h2>
        </div>

        <div className="bg-black text-neo-lime border-4 border-black p-4 font-mono font-black text-2xl md:text-3xl text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,0.15)] md:rotate-2">
          {data.harga_formatted}
        </div>
      </motion.div>

      {/* TILE 1: Sarcasm Score Meter (Left 4 columns) */}
      <motion.div
        variants={itemVariants}
        className="col-span-1 md:col-span-4 bg-white text-black border-4 border-black p-6 shadow-neo flex flex-col items-center justify-center text-center relative"
      >
        <div className="absolute top-0 right-0 bg-black text-white border-b-4 border-l-4 border-black px-3 py-1 font-mono text-[9px] font-black uppercase">
          IMPULSIVE SCORE
        </div>

        <h3 className="font-archivo text-lg uppercase tracking-tight mb-4 mt-2">SKOR IMPULSIF</h3>

        {/* Chunky neo-brutalist custom circular gauge progress representation */}
        <div className="relative w-40 h-40 flex items-center justify-center border-4 border-black bg-zinc-50 shadow-[4px_4px_0px_0px_#000000] rounded-none mb-4">
          <div className="absolute inset-2 border-4 border-dashed border-black rounded-none" />

          {/* Dynamic color fill box that shifts height depending on score */}
          <div
            className={`absolute bottom-0 left-0 right-0 transition-all duration-1000 ${getScoreColor(data.sarcasm_score)}`}
            style={{ height: `${data.sarcasm_score}%` }}
          />

          <span className="relative font-mono font-black text-5xl md:text-6xl tracking-tighter mix-blend-difference text-white z-10 select-none">
            {data.sarcasm_score}%
          </span>
        </div>

        <div className="font-mono text-xs text-zinc-500 font-bold">
          {data.sarcasm_score >= 80 ? (
            <span className="text-neo-red uppercase font-black tracking-wider animate-pulse flex items-center gap-1 justify-center">
              <AlertTriangle className="w-4 h-4" /> SERET DOMPET LU ADANYA!
            </span>
          ) : data.sarcasm_score >= 50 ? (
            <span className="text-neo-orange uppercase font-black tracking-wider">⚠️ AGAK MAKSA SIH</span>
          ) : (
            <span className="text-emerald-600 uppercase font-black tracking-wider">✅ AMAN AJA INI MAH</span>
          )}
        </div>
      </motion.div>

      {/* TILE 2: Sarcasm Reality check review (Right 8 columns) */}
      <motion.div
        variants={itemVariants}
        className="col-span-1 md:col-span-8 bg-white text-black border-4 border-black p-6 md:p-8 shadow-neo flex flex-col justify-between relative md:rotate-1"
      >
        <div className="absolute top-0 right-0 bg-neo-lime text-black border-b-4 border-l-4 border-black px-4 py-1 font-mono text-[9px] font-black uppercase">
          TAMPARAN REALITA
        </div>

        <div className="mb-6 mt-4">
          {/* Rotated Slanted Sticker declaration */}
          <div
            className={`inline-block border-4 border-black px-4 py-1.5 font-archivo text-sm uppercase font-black text-white ${getStickerColor(data.sarcasm_score)} shadow-[4px_4px_0px_0px_#000000] -rotate-3 mb-5`}
          >
            ✨ {data.vibe_status} ✨
          </div>

          <div className="bg-black text-white border-4 border-black p-5 font-mono text-sm md:text-base md:leading-relaxed font-bold relative min-h-[120px]">
            {/* Speach bubble pointer triangle */}
            <div className="absolute -left-4 top-8 w-0 h-0 border-t-[10px] border-t-transparent border-r-[16px] border-r-black border-b-[10px] border-b-transparent hidden md:block" />
            "{data.tamparan_sarkas}"
          </div>
        </div>

        <div className="font-mono text-[10px] text-zinc-500 font-bold flex items-center justify-between">
          <span>🎯 KATEGORI DOSA: GEN-Z DISASTER</span>
          <span>INDONESIAN CONTEXT APPLIED</span>
        </div>
      </motion.div>

      {/* TILE 3: Food Equivalents list cards (Full 12 columns in grid layout) */}
      <motion.div
        variants={itemVariants}
        className="col-span-1 md:col-span-12 bg-white text-black border-4 border-black p-6 shadow-neo"
      >
        <h3 className="font-archivo text-xl md:text-2xl uppercase text-black tracking-tight mb-6 text-center select-none border-b-4 border-dashed border-black pb-4">
          🍲 MENDING BELI MAKANAN LOKAL COY!
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* AYAM GEPREK CARD */}
          <div className="bg-neo-creme text-black border-4 border-black p-5 shadow-neo hover:-translate-y-1 transition-all select-none">
            <div className="flex justify-between items-start">
              <span className="font-archivo text-xs uppercase tracking-wider text-zinc-500">
                {data.equivalent_names?.ayam_geprek || "AYAM GEPREK"}
              </span>
              <span className="bg-neo-lime px-2 py-0.5 border border-black font-mono text-[9px] font-bold">
                @Rp{(data.equivalent_prices?.ayam_geprek || 15000).toLocaleString("id-ID")}
              </span>
            </div>

            <div className="my-4 flex items-center justify-between">
              {/* Animated Drumstick Icon */}
              <div className="bg-neo-orange p-3 border-2 border-black rounded-none">
                <Drumstick className="w-10 h-10 text-white" strokeWidth={2.5} />
              </div>
              <div className="text-right">
                <span className="font-mono font-black text-4xl md:text-5xl tracking-tighter">
                  {data.equivalent_lokal.ayam_geprek}
                </span>
                <span className="font-mono text-xs font-bold block text-zinc-500 uppercase leading-none mt-1">
                  PORSI
                </span>
              </div>
            </div>
            <p className="font-mono text-[10px] text-zinc-600 font-bold border-t border-dashed border-black pt-2 text-center leading-snug">
              Bisa buat porsi {data.equivalent_names?.ayam_geprek || "Ayam Geprek"} selama {data.equivalent_lokal.ayam_geprek} hari penuh!
            </p>
          </div>

          {/* ES KOPI SUSU CARD */}
          <div className="bg-neo-creme text-black border-4 border-black p-5 shadow-neo hover:-translate-y-1 transition-all select-none">
            <div className="flex justify-between items-start">
              <span className="font-archivo text-xs uppercase tracking-wider text-zinc-500">
                {data.equivalent_names?.kopi_susu || "ES KOPI SUSU"}
              </span>
              <span className="bg-neo-purple text-white px-2 py-0.5 border border-black font-mono text-[9px] font-bold">
                @Rp{(data.equivalent_prices?.kopi_susu || 8000).toLocaleString("id-ID")}
              </span>
            </div>

            <div className="my-4 flex items-center justify-between">
              {/* Cup Coffee Icon */}
              <div className="bg-neo-purple p-3 border-2 border-black rounded-none">
                <Coffee className="w-10 h-10 text-white" strokeWidth={2.5} />
              </div>
              <div className="text-right">
                <span className="font-mono font-black text-4xl md:text-5xl tracking-tighter">
                  {data.equivalent_lokal.kopi_susu}
                </span>
                <span className="font-mono text-xs font-bold block text-zinc-500 uppercase leading-none mt-1">CUP</span>
              </div>
            </div>
            <p className="font-mono text-[10px] text-zinc-600 font-bold border-t border-dashed border-black pt-2 text-center leading-snug">
              Bisa menyuplai {data.equivalent_names?.kopi_susu || "Es Kopi Susu"} sebanyak {data.equivalent_lokal.kopi_susu} cup kafein!
            </p>
          </div>

          {/* SEBLAK KOMPLIT CARD */}
          <div className="bg-neo-creme text-black border-4 border-black p-5 shadow-neo hover:-translate-y-1 transition-all select-none">
            <div className="flex justify-between items-start">
              <span className="font-archivo text-xs uppercase tracking-wider text-zinc-500">
                {data.equivalent_names?.seblak || "SEBLAK KOMPLIT"}
              </span>
              <span className="bg-neo-orange text-white px-2 py-0.5 border border-black font-mono text-[9px] font-bold">
                @Rp{(data.equivalent_prices?.seblak || 12000).toLocaleString("id-ID")}
              </span>
            </div>

            <div className="my-4 flex items-center justify-between">
              {/* Bowl Icon */}
              <div className="bg-neo-lime p-3 border-2 border-black rounded-none">
                <Soup className="w-10 h-10 text-black" strokeWidth={2.5} />
              </div>
              <div className="text-right">
                <span className="font-mono font-black text-4xl md:text-5xl tracking-tighter">
                  {data.equivalent_lokal.seblak}
                </span>
                <span className="font-mono text-xs font-bold block text-zinc-500 uppercase leading-none mt-1">
                  PORSI
                </span>
              </div>
            </div>
            <p className="font-mono text-[10px] text-zinc-600 font-bold border-t border-dashed border-black pt-2 text-center leading-snug">
              Bisa menyelamatkan nafsu makan {data.equivalent_names?.seblak || "Seblak Komplit"} sebanyak {data.equivalent_lokal.seblak} porsi!
            </p>
          </div>
        </div>
      </motion.div>

      {/* TILE 4: PAYLATER DOOM SIMULATION SHEET (Conditional) */}
      {data.paylater_doom && (
        <motion.div
          variants={itemVariants}
          className="col-span-1 md:col-span-12 bg-white text-black border-4 border-black p-6 shadow-neo relative overflow-hidden"
        >
          {/* Doom loop stripe background */}
          <div className="absolute top-0 right-0 bg-neo-orange text-white border-b-4 border-l-4 border-black px-4 py-1 font-mono text-[9px] font-black uppercase tracking-wider animate-pulse">
            🚨 LAPORAN KEPUNAHAN FINANSIAL
          </div>

          <h3 className="font-archivo text-xl md:text-2xl uppercase tracking-tight mb-4 mt-2 flex items-center gap-1.5 text-neo-orange leading-none">
            💸 DETIL PAYLATER DOOM LOOP ({data.paylater_doom.months} Bulan)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left table stats 5 columns */}
            <div className="md:col-span-5 bg-zinc-50 border-4 border-black p-4 font-mono text-xs shadow-[4px_4px_0px_0px_#000000]">
              <div className="flex justify-between border-b-2 border-black pb-2 mb-2 font-black text-[11px] text-zinc-500 uppercase">
                <span>RINCIAN BIAYA</span>
                <span>NOMINAL</span>
              </div>
              <div className="space-y-1.5 font-bold">
                <div className="flex justify-between">
                  <span>Harga Pokok:</span>
                  <span>{data.harga_formatted}</span>
                </div>
                <div className="flex justify-between text-neo-orange">
                  <span>Admin Platform (10%):</span>
                  <span>Rp{data.paylater_doom.admin_fee.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between text-neo-orange">
                  <span>Bunga Flat (4%/bln):</span>
                  <span>Rp{data.paylater_doom.total_interest.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex justify-between border-t-2 border-dashed border-black pt-2 font-black text-sm">
                  <span>TOTAL UTANG:</span>
                  <span>Rp{data.paylater_doom.total_payment.toLocaleString("id-ID")}</span>
                </div>
              </div>

              <div className="mt-4 bg-black text-neo-lime border-2 border-black p-2.5 text-center text-xs font-black uppercase flex items-center justify-center gap-1">
                <Coins className="w-4 h-4 text-neo-lime shrink-0" />
                CICILAN: Rp{data.paylater_doom.monthly_payment.toLocaleString("id-ID")}/BLN
              </div>
            </div>

            {/* Right predictions 7 columns */}
            <div className="md:col-span-7 h-full flex flex-col justify-between">
              <div className="bg-neo-red text-white border-4 border-black px-4 py-6 font-mono text-xs md:text-sm font-bold shadow-[4px_4px_0px_0px_#000000] -rotate-1 relative">
                <div className="absolute top-0 right-0 bg-black text-white px-2 py-0.5 text-[8px] uppercase tracking-wider">
                  PREDIKSI MASA DEPAN SURAM
                </div>
                "{data.paylater_doom.doom_prediction}"
              </div>

              <div className="mt-4 font-mono text-[9px] text-zinc-500 leading-tight font-bold border-l-4 border-neo-orange pl-3">
                Disclaimer: Bunga paylater di atas dihitung berdasarkan simulasi satir yang sering kali mencerminkan
                kenyataan pahit lapangan fintech pinjol Indonesia. Jangan ditiru di rumah!
              </div>
            </div>
          </div>
        </motion.div>
      )}
      </div>

      {/* FOOTER ACTIONS: Share, PDF Download & Start New Scan */}
      <motion.div variants={itemVariants} className="col-span-1 md:col-span-12 flex flex-col gap-4 mt-2">
        {/* BIGGEST FULL-WIDTH ACTION: DOWNLOAD PDF */}
        <button
          onClick={handleDownloadPDF}
          className="w-full bg-neo-lime text-black border-4 border-black font-archivo text-sm md:text-base py-4 px-6 uppercase tracking-wider font-black shadow-neo hover:shadow-neo-hover hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-neo cursor-pointer flex items-center justify-center gap-2 select-none"
        >
          <FileDown className="w-5 h-5 shrink-0" />
          UNDUH LAPORAN DOSA FINANSIAL (PDF)
        </button>

        {/* ROW 2: SHARE & RESET BUTTONS EQUAL WIDTH */}
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <div className="flex-1 flex">
            <ShareButton data={data} />
          </div>

          <button
            onClick={handleReset}
            className="flex-1 bg-white text-black border-4 border-black font-archivo text-xs md:text-sm py-3.5 px-6 uppercase tracking-wider font-black shadow-neo hover:shadow-neo-hover hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-neo cursor-pointer flex items-center justify-center gap-2 select-none"
          >
            <RefreshCw className="w-4 h-4 shrink-0" /> MULAI SCAN BARU AJA
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
