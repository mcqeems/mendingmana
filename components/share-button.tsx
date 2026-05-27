"use client";

import { useState } from "react";
import { playRetroSound } from "@/lib/audio";
import { Share2, Check, Copy } from "lucide-react";
import { VibeCheckResponse } from "@/app/api/vibe-check/route";

interface ShareButtonProps {
  data: VibeCheckResponse;
}

export default function ShareButton({ data }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      const shareText = `🚨 DIINTERVENSI OLEH MENDINGMANA.AI 🚨

Belanjaan Impulsif: ${data.nama_barang.toUpperCase()}
Harga Asli: ${data.harga_formatted}
Vibe Status: ${data.vibe_status.toUpperCase()}
Skor Impulsif: ${data.sarcasm_score}/100 🌶️

Mendingan mana? Uang segitu setara dengan:
🍗 ${data.equivalent_lokal.ayam_geprek} porsi ${data.equivalent_names?.ayam_geprek || "Ayam Geprek"}
☕ ${data.equivalent_lokal.kopi_susu} cup ${data.equivalent_names?.kopi_susu || "Es Kopi Susu"}
🍜 ${data.equivalent_lokal.seblak} porsi ${data.equivalent_names?.seblak || "Seblak Komplit"}

TAMPARAN REALITA:
"${data.tamparan_sarkas}"

${data.paylater_doom ? `💸 PLAN DEBT DOOM LOOP (${data.paylater_doom.months} Bulan):
Cicilan/bulan: Rp${data.paylater_doom.monthly_payment.toLocaleString("id-ID")}
Total bunga riil fiktif: Rp${data.paylater_doom.total_interest.toLocaleString("id-ID")}
"${data.paylater_doom.doom_prediction}"\n` : ""}
Cek kelemahan finansialmu sekarang di: https://mendingmana.ai`;

      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        playRetroSound("success");
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      playRetroSound("buzz");
      console.error("Gagal menyalin teks share ke clipboard", err);
    }
  };

  return (
    <button
      onClick={handleShare}
      className="w-full bg-neo-purple text-white border-4 border-black font-archivo text-xs md:text-sm py-3 px-6 uppercase tracking-wider font-black shadow-neo hover:shadow-neo-hover hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-neo cursor-pointer flex items-center justify-center gap-2 select-none"
    >
      {copied ? (
        <>
          <Check className="w-5 h-5 text-neo-lime shrink-0" /> 
          LAPORAN BERHASIL DISALIN!
        </>
      ) : (
        <>
          <Copy className="w-5 h-5 shrink-0" />
          SALIN LAPORAN
        </>
      )}
    </button>
  );
}
