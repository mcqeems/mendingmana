"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { playRetroSound } from "@/lib/audio";
import { VibeCheckResponse } from "@/app/api/vibe-check/route";
import { ArrowRight } from "lucide-react";

export default function LastResultCard() {
  const router = useRouter();
  const [lastResult, setLastResult] = useState<VibeCheckResponse | null>(null);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("vibe_result");
      if (stored) {
        setLastResult(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to read vibe_result from sessionStorage:", err);
    }
  }, []);

  if (!lastResult) return null;

  const handleClick = () => {
    playRetroSound("click");
    router.push("/result");
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "bg-neo-red text-white";
    if (score >= 50) return "bg-neo-orange text-white";
    return "bg-neo-lime text-black";
  };

  return (
    <div
      onClick={handleClick}
      className="w-full bg-white text-black border-4 border-black px-5 py-7 shadow-neo hover:shadow-neo-hover hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-neo cursor-pointer select-none relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 -rotate-1 group mt-2"
    >
      <div className="absolute top-0 left-0 bg-neo-purple text-white border-b-2 border-r-2 border-black px-3 py-0.5 font-mono text-[9px] font-black uppercase">
        🔍 RIWAYAT TERAKHIR
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 w-full md:w-auto mt-2 md:mt-0">
        {/* Slanted category-free brand badge */}
        <div className="bg-black text-white border-2 border-black px-3 py-1 font-mono text-xs font-black uppercase tracking-wider -rotate-2">
          {lastResult.nama_barang}
        </div>

        <div className="font-mono text-sm font-black text-zinc-900 bg-zinc-100 border-2 border-black px-2 py-0.5">
          {lastResult.harga_formatted}
        </div>

        {/* Slanted vibe status */}
        <div className="bg-neo-orange text-white border-2 border-black px-2 py-0.5 font-archivo text-xs uppercase -rotate-1 hidden sm:inline-block">
          🔥 {lastResult.vibe_status}
        </div>
      </div>

      <div className="flex items-center justify-between w-full md:w-auto gap-4">
        {/* Sarcasm Gauge representation */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-black text-zinc-500 uppercase">SKOR IMPULSIF:</span>
          <span
            className={`font-mono font-black text-sm px-2 py-0.5 border-2 border-black ${getScoreColor(lastResult.sarcasm_score)}`}
          >
            {lastResult.sarcasm_score}%
          </span>
        </div>

        <button className="bg-neo-lime text-black border-2 border-black p-1.5 hover:scale-105 transition-all font-archivo text-[10px] uppercase font-black tracking-tight flex items-center gap-1 group-hover:bg-neo-orange group-hover:text-white transition-neo cursor-pointer">
          <span>LIHAT DETAIL</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}
