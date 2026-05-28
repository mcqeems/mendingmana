"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playRetroSound } from "@/lib/audio";
import { ShieldAlert, X, HeartCrack, Info } from "lucide-react";

const ROASTS = [
  "HEH PAYLATER WARRIOR! Itu keranjang belanja udah kayak utang negara, tebel amat! Mending tidur sekarang, besok kerja rodi lagi!",
  "Ingat kata pepatah: Gaya Elit, Dompet Sulit. Capek-capek kerja bagai kuda, cuma buat beli barang yang minggu depan bakal berdebu di pojokan kamar.",
  "Mau checkout barang ginian? Halo, dinas intelijen kemiskinan? Ya, target ada di sini, sedang mencoba menghabiskan sisa Rp20.000 terakhir di rekeningnya.",
  "Seblak komplit 12 porsi bisa bikin lu kenyang seminggu. Barang ini cuma bikin lu seneng 5 menit pas unboxing, sisanya nangis pas liat mutasi rekening!",
  "Lu itu anak kosan, bukan anak Elon Musk. Mending beli beras satu karung daripada checkout gengsi kekinian!",
  "Ingat ngab, Paylater itu bukan duit gratis! Itu adalah tagihan masa depan yang siap meneror tidur lu tiap tanggal jatuh tempo!",
  "Barang ini gak akan bikin lu diterima di tongkrongan skena Jaksel. Yang ada lu malah makan promag dicelup air hangat di akhir bulan!",
  "STOP CHECKOUT! Dompet lu udah megap-megap kayak ikan kehabisan air. Sayangi kesehatan mental rekeningmu, plis.",
  "Self-reward mulu, kerjanya kagak. Reward buat apa lu? Berhasil bertahan hidup tanpa ngeluh cuma 2 jam?",
  "Mending mana: beli ginian atau tabung buat masa depan? Oh iya lupa, jodoh aja belum keliatan hilalnya. Tapi tetep tabung aja, dodol!",
  "Ngakunya pengen hemat demi beli rumah, tapi tiap ada diskon flash sale langsung kesurupan. Sadar ngab, sadar!",
];

export default function RemDarurat() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentRoast, setCurrentRoast] = useState("");

  const triggerEmergency = () => {
    const randomRoast = ROASTS[Math.floor(Math.random() * ROASTS.length)];
    setCurrentRoast(randomRoast);
    setIsOpen(true);
    playRetroSound("buzz");
  };

  const closeEmergency = () => {
    setIsOpen(false);
    playRetroSound("success");
  };

  return (
    <>
      <button
        onClick={triggerEmergency}
        className="w-full text-left md:text-center block bg-neo-orange text-white border-4 border-black p-4 md:p-6 shadow-neo hover:shadow-neo-hover hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-neo cursor-pointer select-none neo-skew-1"
      >
        <div className="flex items-center justify-between md:justify-center gap-3">
          <div>
            <h2 className="font-archivo text-xl md:text-3xl tracking-tight leading-none uppercase">
              🚨 REM DARURAT FINANSIAL 🚨
            </h2>
            <p className="inline-block bg-black text-neo-lime font-mono text-[10px] md:text-xs px-2 py-0.5 mt-1.5 font-bold uppercase border-2 border-black shadow-[2px_2px_0px_0px_#000000]">
              [ PENCET INI SEBELUM CHECKOUT BIAR TOBAT! ]
            </p>
          </div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark heavy background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Warning Poster Modal */}
            <motion.div
              initial={{ scale: 0.8, y: 50, rotate: -5, opacity: 0 }}
              animate={{ scale: 1, y: 0, rotate: 1, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, rotate: -5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative w-full max-w-md bg-neo-red text-white border-4 border-black p-6 md:p-8 shadow-neo-white z-10 flex flex-col items-center text-center neo-skew-2"
            >
              {/* Sticker alert sign */}
              <div className="absolute -top-6 bg-neo-lime text-black border-4 border-black font-archivo text-sm px-4 py-1 uppercase tracking-wider -rotate-6 shadow-[4px_4px_0px_0px_#000000]">
                TAMPARAN REALITA!
              </div>

              {/* Close button with shake hover */}
              <button
                onClick={() => {
                  playRetroSound("click");
                  setIsOpen(false);
                }}
                className="absolute top-3 right-3 bg-white text-black border-2 border-black p-1 hover:bg-neo-lime hover:rotate-90 hover:scale-110 active:scale-95 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mt-4 mb-4 bg-black text-neo-lime p-3 border-4 border-black rounded-none">
                <HeartCrack className="w-12 h-12 mx-auto animate-pulse" />
              </div>

              <h3 className="font-archivo text-2xl md:text-3xl tracking-tight leading-none uppercase mb-4 text-neo-lime">
                REKENINGMU KRITIS!
              </h3>

              <div className="bg-white text-black border-4 border-black px-4 py-6 font-mono font-bold text-sm md:text-base text-left mb-6 relative shadow-neo">
                <div className="absolute top-0 right-0 bg-neo-purple text-white px-2 py-0.5 text-xs uppercase leading-none border-b-2 border-l-2 border-black font-sans">
                  ROAST
                </div>
                "{currentRoast}"
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <button
                  onClick={closeEmergency}
                  className="flex-1 bg-neo-lime text-black border-4 border-black font-archivo py-3 px-4 uppercase text-xs md:text-sm tracking-tight shadow-[4px_4px_0px_0px_#000000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
                >
                  😭 SAYA TOBAT, BATAL BELANJA!
                </button>
                <button
                  onClick={() => {
                    playRetroSound("buzz");
                    // Randomize a new roast
                    const randomRoast = ROASTS[Math.floor(Math.random() * ROASTS.length)];
                    setCurrentRoast(randomRoast);
                  }}
                  className="bg-neo-purple text-white border-4 border-black font-archivo py-3 px-4 uppercase text-xs md:text-sm tracking-tight shadow-[4px_4px_0px_0px_#000000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
                >
                  Lagi!
                </button>
              </div>

              <div className="mt-5 text-[10px] font-mono text-zinc-300 flex items-center justify-center gap-1">
                <Info className="w-3.5 h-3.5" /> MendingMana.ai: Penyelamat Keuangan Impulsif Gen-Z
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
