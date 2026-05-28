import RemDarurat from "@/components/rem-darurat";
import UploadZone from "@/components/upload-zone";
import LastResultCard from "@/components/last-result-card";
import {
  Flame,
  Landmark,
  HeartCrack,
  Volume2,
  ShieldAlert,
  Drumstick,
  Coffee,
  Soup,
  Coins,
  Utensils,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-neo-creme text-black p-4 md:p-8 flex flex-col justify-between selection:bg-neo-lime selection:text-black">
      {/* HEADER SECTION */}
      <header className="max-w-4xl w-full mx-auto mb-8 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 mt-4">
        <div className="relative">
          {/* Aggressive tilted label sticker */}
          <div className="absolute -top-6 -left-2 bg-neo-purple text-white border-2 border-black font-mono text-[9px] font-black uppercase px-2 py-0.5 -rotate-6 shadow-[2px_2px_0px_0px_#000000] tracking-wider z-10 animate-pulse">
            💥 INDONESIAN GEN-Z FINANCIAL SATIRE
          </div>

          <h1 className="font-archivo text-3xl sm:text-5xl md:text-7xl tracking-tighter leading-none uppercase text-neo-lime border-4 border-black bg-black p-3 inline-block shadow-[6px_6px_0px_0px_#FFFFFF] -rotate-1 select-none">
            Mending<span className="text-white">Mana</span>.ai
          </h1>
          <p className="font-mono text-xs md:text-sm text-zinc-600 mt-3 font-semibold max-w-md">
            Ubah pengeluaran impulsif & cicilan paylater-mu menjadi satuan Kurs Pangan Mahasiswa Kosan!
          </p>
        </div>

        {/* Dynamic Vibe Stats Badges */}
        <div className="flex flex-wrap gap-2">
          <span className="bg-neo-orange text-white border-2 border-black font-archivo text-xs uppercase px-3 py-1 rotate-2 shadow-[2px_2px_0px_0px_#000000]">
            🔥 100% Pedas
          </span>
          <span className="bg-white text-black border-2 border-black font-archivo text-xs uppercase px-3 py-1 -rotate-3 shadow-[2px_2px_0px_0px_#000000]">
            💸 Skena Wallet
          </span>
          <span className="bg-neo-lime text-black border-2 border-black font-mono text-xs font-black px-3 py-1 rotate-1 shadow-[2px_2px_0px_0px_#000000] animate-pulse">
            🔊 Sound On
          </span>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-4xl w-full mx-auto flex-1 flex flex-col gap-6">
        {/* ROW 1: THE CRITICAL EMERGENCY BRAKE */}
        <section className="w-full">
          <RemDarurat />
        </section>

        {/* ROW 2: DETAILED SCANNING & ROAST ENGINE */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* UPLOAD ZONE (Left Column 7 Cols) */}
          <div className="md:col-span-8 flex flex-col gap-6">
            <UploadZone />
          </div>

          {/* SIDEBAR DECORATIVE / RULES (Right Column 4 Cols) */}
          <div className="md:col-span-4 flex flex-col gap-6">
            {/* Vibe Warning Banner */}
            <div className="bg-neo-purple text-white border-4 border-black py-8 px-6 shadow-neo relative overflow-hidden flex-auto shrink-0 flex flex-col justify-between -rotate-1 min-h-[290px]">
              <div className="absolute top-0 right-0 bg-neo-lime text-black border-b-2 border-l-2 border-black px-2 py-0.5 font-mono text-[9px] font-black uppercase">
                TAKTIS
              </div>

              <div>
                <h3 className="font-archivo text-lg md:text-xl tracking-tight leading-none uppercase mb-2 flex items-center gap-1.5 text-neo-lime">
                  💡 CARA MAINNYA:
                </h3>
                <ol className="font-mono text-xs text-zinc-200 list-decimal list-inside space-y-1.5 leading-relaxed font-bold">
                  <li>Upload screenshot keranjang Shopee/Tokopedia atau ketik manual.</li>
                  <li>Sertakan simulasi Paylater jika ingin melihat kepunahan tabungan.</li>
                  <li>AI Gemini 3.5 Flash akan memproses nominal & mengekstrak harganya.</li>
                  <li>Lihat berapa Ayam Geprek, Kopi, atau Seblak yang kau pertaruhkan!</li>
                </ol>
              </div>

              <div className="mt-4 bg-black border-2 border-black text-neo-lime p-2 text-center text-[10px] font-mono font-bold leading-tight">
                "Funny first. Painfully relatable second."
              </div>
            </div>

            {/* Local Food Currency exchange standard */}
            <div className="bg-white text-black border-4 border-black p-5 shadow-neo rotate-1 flex-auto shrink-0 flex flex-col justify-between min-h-[220px]">
              <div className="absolute top-0 right-0 bg-neo-orange text-white border-b-2 border-l-2 border-black px-2 py-0.5 font-mono text-[9px] font-black uppercase">
                MARKET PRICE
              </div>

              <div>
                <h3 className="font-archivo text-lg md:text-xl tracking-tight leading-none uppercase mb-3 flex items-center gap-2">
                  <Coins className="w-5 h-5 text-neo-orange shrink-0" strokeWidth={2.5} />
                  KURS MAKANAN LOKAL:
                </h3>
                <div className="max-h-[160px] overflow-y-hidden hover:overflow-y-auto pr-1 custom-scrollbar transition-all duration-300">
                  <ul className="font-mono text-xs font-black space-y-2">
                    <li className="flex justify-between items-center border-b border-zinc-200 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Drumstick className="w-4 h-4 text-neo-orange shrink-0" strokeWidth={2.5} />
                        1x Ayam Geprek
                      </span>
                      <span className="bg-neo-lime px-1.5 py-0.5 border border-black text-[10px]">Rp15.000</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-zinc-200 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Coffee className="w-4 h-4 text-neo-purple shrink-0" strokeWidth={2.5} />
                        1x Cup Es Kopi
                      </span>
                      <span className="bg-neo-purple text-white px-1.5 py-0.5 border border-black text-[10px]">
                        Rp8.000
                      </span>
                    </li>
                    <li className="flex justify-between items-center border-b border-zinc-200 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Soup className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={2.5} />
                        1x Seblak Komplit
                      </span>
                      <span className="bg-neo-orange text-white px-1.5 py-0.5 border border-black text-[10px]">
                        Rp12.000
                      </span>
                    </li>
                    <li className="flex justify-between items-center border-b border-zinc-200 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Utensils className="w-4 h-4 text-neo-orange shrink-0" strokeWidth={2.5} />
                        1x Mie Ayam
                      </span>
                      <span className="bg-neo-lime px-1.5 py-0.5 border border-black text-[10px]">Rp15.000</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-zinc-200 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Soup className="w-4 h-4 text-emerald-600 shrink-0" strokeWidth={2.5} />
                        1x Bakso Malang
                      </span>
                      <span className="bg-neo-orange text-white px-1.5 py-0.5 border border-black text-[10px]">
                        Rp20.000
                      </span>
                    </li>
                    <li className="flex justify-between items-center border-b border-zinc-200 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Coffee className="w-4 h-4 text-neo-purple shrink-0" strokeWidth={2.5} />
                        1x Es Teh Manis
                      </span>
                      <span className="bg-neo-purple text-white px-1.5 py-0.5 border border-black text-[10px]">
                        Rp4.000
                      </span>
                    </li>
                    <li className="flex justify-between items-center border-b border-zinc-200 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Coffee className="w-4 h-4 text-neo-purple shrink-0" strokeWidth={2.5} />
                        1x Americano
                      </span>
                      <span className="bg-neo-purple text-white px-1.5 py-0.5 border border-black text-[10px]">
                        Rp22.000
                      </span>
                    </li>
                    <li className="flex justify-between items-center border-b border-zinc-200 pb-1.5">
                      <span className="flex items-center gap-1.5">
                        <Coffee className="w-4 h-4 text-neo-purple shrink-0" strokeWidth={2.5} />
                        1x Espresso
                      </span>
                      <span className="bg-neo-purple text-white px-1.5 py-0.5 border border-black text-[10px]">
                        Rp18.000
                      </span>
                    </li>
                    <li className="flex justify-between items-center">
                      <span className="flex items-center gap-1.5">
                        <Utensils className="w-4 h-4 text-neo-orange shrink-0" strokeWidth={2.5} />
                        1x Croissant
                      </span>
                      <span className="bg-neo-lime px-1.5 py-0.5 border border-black text-[10px]">Rp25.000</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 font-mono text-[9px] text-zinc-500 text-center leading-none font-bold">
                ⚠️ Harga fiktif disesuaikan dengan UMR Mahasiswa Akhir Bulan.
              </div>
            </div>
          </div>
        </section>

        {/* ROW 3: LAST RESULT RECAP */}
        <section className="w-full">
          <LastResultCard />
        </section>
      </main>

      {/* FOOTER SECTION */}
      <footer className="max-w-4xl w-full mx-auto border-t-4 border-black mt-12 pt-6 pb-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left select-none">
        <div>
          <p className="font-archivo text-sm uppercase tracking-tight">© 2026 MENDINGMANA.AI</p>
          <p className="font-mono text-[10px] text-zinc-500 font-semibold mt-1">
            Built for #JuaraVibeCoding Submission. No wallet was harmed during roasting.
          </p>
        </div>
        <p className="font-mono text-[10px] text-zinc-500 font-semibold mt-1">By Mcqeems.</p>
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
