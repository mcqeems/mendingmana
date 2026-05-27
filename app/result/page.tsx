"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import BentoResult from "@/components/bento-result";
import { playRetroSound } from "@/lib/audio";
import { VibeCheckResponse } from "@/app/api/vibe-check/route";
import { ShieldAlert, ArrowLeft, Frown } from "lucide-react";

export default function ResultPage() {
  const router = useRouter();
  const [resultData, setResultData] = useState<VibeCheckResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = sessionStorage.getItem("vibe_result");
        if (stored) {
          setResultData(JSON.parse(stored) as VibeCheckResponse);
        } else {
          // Play fail alert buzz if empty access
          playRetroSound("buzz");
        }
      } catch (err) {
        console.error("Gagal membaca data scan dari sessionStorage", err);
      } finally {
        setLoading(false);
      }
    }
  }, []);

  const handleGoBack = () => {
    playRetroSound("click");
    router.replace("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neo-creme text-black flex flex-col items-center justify-center p-6">
        <p className="font-mono text-sm mt-4 uppercase tracking-widest text-zinc-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neo-creme text-black p-4 md:p-8 flex flex-col justify-between selection:bg-neo-lime selection:text-black">
      {/* HEADER SECTION */}
      <header className="max-w-4xl w-full mx-auto mb-8 flex items-center justify-between mt-4 border-b-4 border-black pb-4">
        <button
          onClick={handleGoBack}
          className="bg-white text-black border-2 border-black py-1.5 px-3 uppercase font-mono text-xs font-black shadow-[3px_3px_0px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" /> Kembali
        </button>

        <div onClick={handleGoBack} className="bg-black p-4 hover:rotate-1 cursor-pointer transition-all">
          <h1 className="font-archivo text-xl md:text-2xl tracking-tighter uppercase leading-none text-neo-creme  hover:text-neo-orange select-none transition-colors">
            Mending<span className="text-neo-lime">Mana</span>.ai
          </h1>
        </div>

        <div className="bg-neo-orange text-white border-2 border-black font-archivo text-[10px] uppercase px-2 py-0.5 hidden sm:block rotate-1 shadow-[2px_2px_0px_0px_#000000]">
          🚨 ROAST COMPLETED
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-4xl w-full mx-auto flex-1 flex flex-col justify-center">
        {resultData ? (
          /* RESULT PRESENTATION BENTO GRID */
          <BentoResult data={resultData} />
        ) : (
          /* REDIRECT EMPTY ERROR STATE */
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-md w-full mx-auto bg-neo-red text-white border-4 border-black p-6 md:p-8 shadow-neo-white text-center neo-skew-2"
          >
            <ShieldAlert className="w-16 h-16 mx-auto text-neo-lime mb-4" />

            <h2 className="font-archivo text-2xl md:text-3xl leading-none uppercase mb-3 text-neo-lime">
              MANA BUKTI DOSAMU?!
            </h2>

            <div className="bg-black text-white border-4 border-black p-4 font-mono text-xs md:text-sm font-bold mb-6">
              "Lu masuk ke halaman ini kosongan ngab. Mau pamer saldo Rp0 ya? Balik gih ke beranda terus upload
              screenshot belanjaanmu atau ketik manual harganya biar di-roast!"
            </div>

            <button
              onClick={handleGoBack}
              className="w-full bg-neo-lime text-black border-4 border-black font-archivo py-3 px-4 uppercase text-xs md:text-sm tracking-tight shadow-[4px_4px_0px_0px_#000000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
            >
              🏃 KEMBALI KE JALAN YANG BENAR
            </button>
          </motion.div>
        )}
      </main>

      {/* FOOTER SECTION */}
      <footer className="max-w-4xl w-full mx-auto border-t-4 border-black mt-12 pt-6 pb-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left select-none">
        <div>
          <p className="font-archivo text-sm uppercase tracking-tight">© 2026 MENDINGMANA.AI</p>
          <p className="font-mono text-[10px] text-zinc-400 font-semibold mt-1">
            Built for #JuaraVibeCoding Submission. No wallet was harmed during roasting.
          </p>
        </div>
        <p className="font-mono text-[10px] text-zinc-400 font-semibold mt-1">By Mcqeems.</p>
        {/* <div className="flex gap-2">
          <a
            href="https://github.com"
            target="_blank"
            className="bg-black text-white hover:bg-neo-lime hover:text-black border-2 border-black p-1.5 text-xs font-mono font-bold tracking-tight uppercase transition-all"
          >
            GitHub
          </a>
          <a
            href="#"
            className="bg-black text-white hover:bg-neo-orange border-2 border-black p-1.5 text-xs font-mono font-bold tracking-tight uppercase transition-all"
          >
            Lapor Polisi Tabungan
          </a>
        </div> */}
      </footer>
    </div>
  );
}
