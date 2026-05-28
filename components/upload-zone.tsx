"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { playRetroSound } from "@/lib/audio";
import { UploadCloud, FileImage, ClipboardSignature, Landmark, Flame, ArrowRight, Frown, X, Info } from "lucide-react";

const LOADING_STEPS = [
  "Mengendus bau-bau keputusan impulsif...",
  "Mengalkulasi total kerusakan finansial...",
  "Menghubungi dewan ketahanan pangan (ayam geprek)...",
  "Menghitung berapa porsi seblak yang kau sia-siakan...",
  "Membaca kartu tarot tagihan Paylater-mu...",
  "Menyiapkan tamparan realita super pedas...",
  "Membuat naskah roasting yang paling menyakitkan...",
];

export default function UploadZone() {
  const router = useRouter();
  const [isDragActive, setIsDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Manual input state
  const [isManual, setIsManual] = useState(false);
  const [itemName, setItemName] = useState("");
  const [itemPrice, setItemPrice] = useState("");

  // Paylater Simulation state
  const [isPaylater, setIsPaylater] = useState(false);
  const [paylaterMonths, setPaylaterMonths] = useState("3");
  const [isCustomMonths, setIsCustomMonths] = useState(false);
  const [customMonthsInput, setCustomMonthsInput] = useState("24");

  // Food Currency Choice state
  const [currencyMode, setCurrencyMode] = useState<"default" | "warkop" | "cafe" | "custom">("default");
  const [customCurrency1Name, setCustomCurrency1Name] = useState("Kustom 1");
  const [customCurrency1Price, setCustomCurrency1Price] = useState("15000");
  const [customCurrency2Name, setCustomCurrency2Name] = useState("Kustom 2");
  const [customCurrency2Price, setCustomCurrency2Price] = useState("8000");
  const [customCurrency3Name, setCustomCurrency3Name] = useState("Kustom 3");
  const [customCurrency3Price, setCustomCurrency3Price] = useState("12000");

  const handleCustomMonthsChange = (val: string) => {
    const cleanVal = val.replace(/[^0-9]/g, "");
    if (cleanVal) {
      const numVal = parseInt(cleanVal);
      if (numVal > 120) {
        setCustomMonthsInput("120");
        setPaylaterMonths("120");
      } else {
        setCustomMonthsInput(cleanVal);
        if (numVal > 0) {
          setPaylaterMonths(numVal.toString());
        }
      }
    } else {
      setCustomMonthsInput("");
      setPaylaterMonths("1"); // Minimum fallback to prevent server divide by zero or empty string crash
    }
  };

  // Loading state
  const [isLoading, setIsLoading] = useState(false);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [isApiErrorOpen, setIsApiErrorOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Cycle loading messages
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingTextIndex((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 1800);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const processFile = (selectedFile: File) => {
    if (!selectedFile.type.startsWith("image/")) {
      playRetroSound("buzz");
      setErrorMsg("Format file wajib gambar, ngab! (PNG/JPG/JPEG)");
      return;
    }
    setErrorMsg("");
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(selectedFile);
    playRetroSound("success");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    playRetroSound("click");
    fileInputRef.current?.click();
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    playRetroSound("click");
    setFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Submit scan to Gemini API
  const handleVibeCheck = async () => {
    playRetroSound("coin");
    setIsLoading(true);
    setErrorMsg("");
    setLoadingTextIndex(0);
    let isApiCall = false;

    try {
      if (isPaylater) {
        const monthsNum = parseInt(paylaterMonths);
        if (isNaN(monthsNum) || monthsNum <= 0) {
          throw new Error("Durasi cicilan paylater harus minimal 1 bulan!");
        }
      }

      let finalC1Name = "Ayam Geprek";
      let finalC1Price = 15000;
      let finalC2Name = "Es Kopi Susu";
      let finalC2Price = 8000;
      let finalC3Name = "Seblak Komplit";
      let finalC3Price = 12000;

      if (currencyMode === "warkop") {
        finalC1Name = "Mie Ayam";
        finalC1Price = 15000;
        finalC2Name = "Es Teh Manis";
        finalC2Price = 4000;
        finalC3Name = "Bakso Malang";
        finalC3Price = 20000;
      } else if (currencyMode === "cafe") {
        finalC1Name = "Americano";
        finalC1Price = 22000;
        finalC2Name = "Espresso";
        finalC2Price = 18000;
        finalC3Name = "Croissant";
        finalC3Price = 25000;
      } else if (currencyMode === "custom") {
        finalC1Name = customCurrency1Name.trim() || "Item Kustom 1";
        finalC1Price = parseFloat(customCurrency1Price.replace(/[^0-9]/g, "")) || 15000;
        finalC2Name = customCurrency2Name.trim() || "Item Kustom 2";
        finalC2Price = parseFloat(customCurrency2Price.replace(/[^0-9]/g, "")) || 8000;
        finalC3Name = customCurrency3Name.trim() || "Item Kustom 3";
        finalC3Price = parseFloat(customCurrency3Price.replace(/[^0-9]/g, "")) || 12000;
      }

      const formData = new FormData();
      formData.append("isManual", isManual ? "true" : "false");
      formData.append("isPaylater", isPaylater ? "true" : "false");
      formData.append("paylaterMonths", paylaterMonths);
      formData.append("currency1Name", finalC1Name);
      formData.append("currency1Price", finalC1Price.toString());
      formData.append("currency2Name", finalC2Name);
      formData.append("currency2Price", finalC2Price.toString());
      formData.append("currency3Name", finalC3Name);
      formData.append("currency3Price", finalC3Price.toString());

      if (isManual) {
        if (!itemName.trim()) {
          throw new Error("Isi nama barangnya dong ngab, masa gaada namanya!");
        }
        const parsedPrice = parseFloat(itemPrice.replace(/[^0-9]/g, ""));
        if (isNaN(parsedPrice) || parsedPrice <= 0) {
          throw new Error("Harganya yang bener dong! Masa gratisan.");
        }
        formData.append("itemName", itemName);
        formData.append("itemPrice", parsedPrice.toString());
      } else {
        if (!file) {
          throw new Error("Drop dulu gambar keranjang belanjamu, atau pake mode Ketik Manual!");
        }
        formData.append("image", file);
      }

      // API request
      isApiCall = true;
      const response = await fetch("/api/vibe-check", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Gagal menghubungi AI, server sedang ngambek!");
      }

      const result = await response.json();

      // Store in SessionStorage
      sessionStorage.setItem("vibe_result", JSON.stringify(result));

      // Delay slightly for dramatic effect
      setTimeout(() => {
        playRetroSound("powerup");
        router.push("/result");
      }, 1500);
    } catch (err: any) {
      playRetroSound("buzz");
      setErrorMsg(err.message || "Ada error tak terduga pas meracik roasting-an!");
      setIsLoading(false);
      if (isApiCall) {
        setIsApiErrorOpen(true);
      }
    }
  };

  const handlePricePreset = (val: number) => {
    playRetroSound("click");
    setItemPrice(val.toLocaleString("id-ID"));
  };

  return (
    <div className="w-full">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black p-6"
          >
            <div className="max-w-md w-full text-center bg-white text-black border-4 border-black p-8 shadow-neo-lime neo-skew-1">
              <Flame className="w-16 h-16 mx-auto text-neo-orange mb-4" />

              <h2 className="font-archivo text-2xl md:text-3xl leading-none uppercase tracking-tight mb-2">
                PROSES INTERVENSI...
              </h2>

              <div className="w-full bg-zinc-200 border-4 border-black h-8 mb-6 overflow-hidden relative">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "95%" }}
                  transition={{ duration: 15, ease: "linear" }}
                  className="h-full bg-neo-lime pulse-neo-lime"
                />
              </div>

              <div className="bg-black text-neo-lime border-4 border-black p-4 font-mono font-bold text-sm md:text-base min-h-[80px] flex items-center justify-center">
                "{LOADING_STEPS[loadingTextIndex]}"
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isApiErrorOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark heavy background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsApiErrorOpen(false)}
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
                TOKEN HABIS, BESTIE!
              </div>

              {/* Close button with shake hover */}
              <button
                onClick={() => {
                  playRetroSound("click");
                  setIsApiErrorOpen(false);
                }}
                className="absolute top-3 right-3 bg-white text-black border-2 border-black p-1 hover:bg-neo-lime hover:rotate-90 hover:scale-110 active:scale-95 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mt-4 mb-4 bg-black text-neo-lime p-3 border-4 border-black rounded-none">
                <Frown className="w-12 h-12 mx-auto animate-bounce text-neo-lime" />
              </div>

              <h3 className="font-archivo text-xl md:text-2xl tracking-tight leading-snug uppercase mb-4 text-neo-lime">
                Mohon maaf kami tidak bisa melanjutkan pelayanan ini.
              </h3>

              <div className="bg-white text-black border-4 border-black px-4 py-6 font-mono font-bold text-xs md:text-sm text-left mb-6 relative shadow-neo">
                <div className="absolute top-0 right-0 bg-neo-purple text-white px-2 py-0.5 text-[9px] uppercase leading-none border-b-2 border-l-2 border-black font-sans font-black">
                  GEMINI LIMIT
                </div>
                Developer hanya memakai API gratisan dari Gemini dan sekarang sudah habis jadi mohon bersabar ya bestie hehe, kalo ada yang berminat buat support aplikasi ini bisa japri mimin ya <a href="https://qeem.site" target="_blank" rel="noopener noreferrer" className="underline font-black text-neo-purple hover:text-black transition-colors">disini</a>.
              </div>

              <div className="flex flex-col gap-3 w-full">
                <button
                  onClick={() => {
                    playRetroSound("success");
                    setIsApiErrorOpen(false);
                  }}
                  className="w-full bg-neo-lime text-black border-4 border-black font-archivo py-3 px-4 uppercase text-xs md:text-sm tracking-tight shadow-[4px_4px_0px_0px_#000000] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
                >
                  😭 SIAP BESTIE, AKU SABAR
                </button>
              </div>

              <div className="mt-5 text-[10px] font-mono text-zinc-300 flex items-center justify-center gap-1">
                <Info className="w-3.5 h-3.5" /> MendingMana.ai: Penyelamat Keuangan Impulsif Gen-Z
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="bg-white text-black border-4 border-black p-6 md:p-8 shadow-neo relative">
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 bg-neo-purple text-white border-b-4 border-l-4 border-black px-4 py-1.5 font-mono text-xs uppercase tracking-wider font-black">
          REALITY SHACK
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-col sm:flex-row gap-2 mb-6 mt-6">
          <button
            onClick={() => {
              playRetroSound("click");
              setIsManual(false);
              setErrorMsg("");
            }}
            className={`flex-1 border-4 border-black py-2 px-3 uppercase font-archivo text-xs md:text-sm tracking-tight transition-all cursor-pointer ${
              !isManual
                ? "bg-neo-lime text-black shadow-[4px_4px_0px_0px_#000000] translate-x-[-2px] translate-y-[-2px]"
                : "bg-zinc-100 hover:bg-zinc-200"
            }`}
          >
            📸 Scan Keranjang (OCR)
          </button>
          <button
            onClick={() => {
              playRetroSound("click");
              setIsManual(true);
              setErrorMsg("");
            }}
            className={`flex-1 border-4 border-black py-2 px-3 uppercase font-archivo text-xs md:text-sm tracking-tight transition-all cursor-pointer ${
              isManual
                ? "bg-neo-lime text-black shadow-[4px_4px_0px_0px_#000000] translate-x-[-2px] translate-y-[-2px]"
                : "bg-zinc-100 hover:bg-zinc-200"
            }`}
          >
            ✏️ Ketik Manual Aja
          </button>
        </div>

        {errorMsg && (
          <div className="bg-neo-red text-white border-4 border-black p-4 font-mono text-xs md:text-sm font-bold mb-6 flex items-center gap-2 animate-shake">
            <span>🚨 ERROR:</span> {errorMsg}
          </div>
        )}

        {/* INPUT TABS CONTENT */}
        {!isManual ? (
          /* SCAN IMAGE AREA */
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={onButtonClick}
            className={`border-4 border-dashed p-6 md:p-10 text-center cursor-pointer select-none relative transition-all duration-150 border-black ${
              isDragActive ? "bg-neo-lime/10 border-neo-purple" : "bg-zinc-50 hover:bg-zinc-100"
            }`}
          >
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleChange} />

            {previewUrl ? (
              <div className="flex flex-col items-center">
                <div className="relative border-4 border-black bg-white p-2 max-w-[200px] mb-4 shadow-[4px_4px_0px_0px_#000000] -rotate-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={previewUrl} alt="Scan Target" className="max-h-[160px] object-contain" />
                  <button
                    onClick={removeFile}
                    className="absolute -top-3 -right-3 bg-neo-red text-white border-2 border-black rounded-none p-1 hover:scale-110 cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
                <p className="font-mono text-xs font-bold text-zinc-600 mt-2">
                  <FileImage className="inline w-4 h-4 mr-1 text-neo-purple" /> {file?.name}
                </p>
                <p className="font-mono text-[10px] text-zinc-500">{file && (file.size / 1024).toFixed(1)} KB</p>
              </div>
            ) : (
              <div className="flex flex-col items-center py-4">
                <UploadCloud className="w-16 h-16 text-neo-purple mb-4 animate-pulse" />
                <h4 className="font-archivo text-base md:text-lg uppercase tracking-tight mb-2">
                  TARIK & LEPAS GAMBAR DI SINI
                </h4>
                <p className="font-mono text-xs text-zinc-600 mb-2 font-semibold">
                  Screenshot Shopee / Tokopedia / Foto Fisik Barang
                </p>
                <button
                  type="button"
                  className="bg-black text-white font-archivo text-xs px-4 py-2 border-2 border-black uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:-translate-y-0.5 hover:shadow-neo cursor-pointer"
                >
                  PILIH DARI GALERI
                </button>
              </div>
            )}
          </div>
        ) : (
          /* MANUAL DETAILS ENTRY */
          <div className="flex flex-col gap-4">
            <div>
              <label className="block font-archivo text-xs uppercase mb-1.5 font-black text-zinc-700">
                Nama Barang Impulsif
              </label>
              <input
                type="text"
                placeholder="CONTOH: JAKET SKENA OVERSIZED / LABUBU"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className="w-full border-4 border-black p-3 font-mono font-bold text-sm uppercase placeholder-zinc-400 focus:outline-none focus:bg-neo-lime focus:shadow-[4px_4px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-neo"
              />
            </div>

            <div>
              <label className="block font-archivo text-xs uppercase mb-1.5 font-black text-zinc-700">
                Harga Barang (Rupiah)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-3.5 font-mono font-black text-sm text-zinc-600 select-none">
                  Rp
                </span>
                <input
                  type="text"
                  placeholder="250.000"
                  value={itemPrice}
                  onChange={(e) => {
                    const cleanVal = e.target.value.replace(/[^0-9]/g, "");
                    setItemPrice(cleanVal ? parseInt(cleanVal).toLocaleString("id-ID") : "");
                  }}
                  className="w-full border-4 border-black p-3 pl-10 font-mono font-black text-sm placeholder-zinc-400 focus:outline-none focus:bg-neo-lime focus:shadow-[4px_4px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-neo"
                />
              </div>

              {/* Incremental Preset Quick Buttons */}
              <div className="flex flex-wrap gap-1 mt-2.5">
                <button
                  type="button"
                  onClick={() => handlePricePreset(15000)}
                  className="bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-mono text-[10px] font-bold py-1 px-2 cursor-pointer"
                >
                  +15k (Geprek)
                </button>
                <button
                  type="button"
                  onClick={() => handlePricePreset(50000)}
                  className="bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-mono text-[10px] font-bold py-1 px-2 cursor-pointer"
                >
                  +50k
                </button>
                <button
                  type="button"
                  onClick={() => handlePricePreset(150000)}
                  className="bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-mono text-[10px] font-bold py-1 px-2 cursor-pointer"
                >
                  +150k
                </button>
                <button
                  type="button"
                  onClick={() => handlePricePreset(500000)}
                  className="bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-mono text-[10px] font-bold py-1 px-2 cursor-pointer"
                >
                  +500k
                </button>
                <button
                  type="button"
                  onClick={() => handlePricePreset(1200000)}
                  className="bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-mono text-[10px] font-bold py-1 px-2 cursor-pointer"
                >
                  +1.2jt (iPhone Core)
                </button>
                <button
                  type="button"
                  onClick={() => handlePricePreset(15000000)}
                  className="bg-zinc-100 hover:bg-zinc-200 border-2 border-black font-mono text-[10px] font-bold py-1 px-2 cursor-pointer"
                >
                  +15jt (Gaya Sultan)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LOCAL FOOD CURRENCY SELECTOR ("KURS SATUAN") */}
        <div className="mt-6 border-4 border-black p-4 bg-zinc-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-neo-lime text-black border-b-2 border-l-2 border-black px-2 py-0.5 font-mono text-[9px] font-black uppercase">
            PILIH KURS SATUAN
          </div>
          <div className="font-archivo text-xs uppercase font-black tracking-tight select-none mb-3 flex items-center gap-1.5 mt-1">
            <Landmark className="w-4 h-4 text-neo-purple" /> KURS KONVERSI MAKANAN LOKAL
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { id: "default", label: "DEFAULT MAHASISWA 🍗", desc: "Geprek, Kopi, Seblak" },
              { id: "warkop", label: "MIE AYAM & BAKSO 🍜", desc: "Mie Ayam, Teh, Bakso" },
              { id: "cafe", label: "SKENA CAFE ☕", desc: "Americano, Espresso, Croissant" },
              { id: "custom", label: "KUSTOM SENDIRI ✏️", desc: "Bebas tentukan sendiri!" }
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  playRetroSound("click");
                  setCurrencyMode(mode.id as any);
                }}
                className={`border-2 border-black p-2 font-mono text-left transition-all cursor-pointer flex flex-col justify-between ${
                  currencyMode === mode.id
                    ? "bg-neo-purple text-white shadow-[2px_2px_0px_0px_#000000]"
                    : "bg-white hover:bg-zinc-100 text-black"
                }`}
              >
                <span className="text-[10px] font-black uppercase block leading-tight">{mode.label}</span>
                <span className={`text-[8px] font-bold mt-1 block leading-none ${currencyMode === mode.id ? "text-zinc-300" : "text-zinc-500"}`}>{mode.desc}</span>
              </button>
            ))}
          </div>

          <AnimatePresence>
            {currencyMode === "custom" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-4 pt-4 border-t-2 border-dashed border-black"
              >
                <p className="font-mono text-[10px] text-zinc-600 mb-3 font-semibold">
                  Tentukan 3 jenis pengeluaran kustom dengan ikon yang sama untuk visualisasi perbandingan dosa belanjamu.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Custom 1 */}
                  <div className="border-2 border-black p-3 bg-white">
                    <div className="font-archivo text-[9px] uppercase font-black text-zinc-500 mb-1.5 flex items-center gap-1">
                      🍗 KURS KUSTOM 1
                    </div>
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Nama Kurs 1 (e.g. Mie Ayam)"
                        value={customCurrency1Name}
                        onChange={(e) => setCustomCurrency1Name(e.target.value)}
                        className="w-full border-2 border-black p-1 text-[11px] font-mono font-bold focus:outline-none focus:bg-neo-lime"
                      />
                      <div className="relative">
                        <span className="absolute left-1.5 top-1.5 font-mono text-[10px] font-black text-zinc-500 select-none">Rp</span>
                        <input
                          type="text"
                          placeholder="Harga Kurs 1 (e.g. 15000)"
                          value={customCurrency1Price}
                          onChange={(e) => setCustomCurrency1Price(e.target.value.replace(/[^0-9]/g, ""))}
                          className="w-full border-2 border-black p-1 pl-6 text-[11px] font-mono font-bold focus:outline-none focus:bg-neo-lime"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Custom 2 */}
                  <div className="border-2 border-black p-3 bg-white">
                    <div className="font-archivo text-[9px] uppercase font-black text-zinc-500 mb-1.5 flex items-center gap-1">
                      ☕ KURS KUSTOM 2
                    </div>
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Nama Kurs 2 (e.g. Americano)"
                        value={customCurrency2Name}
                        onChange={(e) => setCustomCurrency2Name(e.target.value)}
                        className="w-full border-2 border-black p-1 text-[11px] font-mono font-bold focus:outline-none focus:bg-neo-lime"
                      />
                      <div className="relative">
                        <span className="absolute left-1.5 top-1.5 font-mono text-[10px] font-black text-zinc-500 select-none">Rp</span>
                        <input
                          type="text"
                          placeholder="Harga Kurs 2 (e.g. 20000)"
                          value={customCurrency2Price}
                          onChange={(e) => setCustomCurrency2Price(e.target.value.replace(/[^0-9]/g, ""))}
                          className="w-full border-2 border-black p-1 pl-6 text-[11px] font-mono font-bold focus:outline-none focus:bg-neo-lime"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Custom 3 */}
                  <div className="border-2 border-black p-3 bg-white">
                    <div className="font-archivo text-[9px] uppercase font-black text-zinc-500 mb-1.5 flex items-center gap-1">
                      🍲 KURS KUSTOM 3
                    </div>
                    <div className="space-y-2">
                      <input
                        type="text"
                        placeholder="Nama Kurs 3 (e.g. Bakso Malang)"
                        value={customCurrency3Name}
                        onChange={(e) => setCustomCurrency3Name(e.target.value)}
                        className="w-full border-2 border-black p-1 text-[11px] font-mono font-bold focus:outline-none focus:bg-neo-lime"
                      />
                      <div className="relative">
                        <span className="absolute left-1.5 top-1.5 font-mono text-[10px] font-black text-zinc-500 select-none">Rp</span>
                        <input
                          type="text"
                          placeholder="Harga Kurs 3 (e.g. 18000)"
                          value={customCurrency3Price}
                          onChange={(e) => setCustomCurrency3Price(e.target.value.replace(/[^0-9]/g, ""))}
                          className="w-full border-2 border-black p-1 pl-6 text-[11px] font-mono font-bold focus:outline-none focus:bg-neo-lime"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* PAYLATER DOOM LOOP INJECTOR */}
        <div className="mt-6 border-4 border-black p-4 bg-zinc-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-neo-orange text-white border-b-2 border-l-2 border-black px-2 py-0.5 font-mono text-[9px] font-black uppercase">
            SIMULASI DOOM LOOP
          </div>
          <div className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              id="paylater-doom"
              checked={isPaylater}
              onChange={(e) => {
                playRetroSound("click");
                setIsPaylater(e.target.checked);
              }}
              className="w-5 h-5 accent-black border-2 border-black cursor-pointer rounded-none"
            />
            <label
              htmlFor="paylater-doom"
              className="font-archivo text-xs uppercase font-black tracking-tight select-none cursor-pointer flex items-center gap-1.5"
            >
              <Landmark className="w-4 h-4 text-neo-orange animate-pulse" /> SIMULASI CICILAN PAYLATER (BUNGA RIIL)
            </label>
          </div>

          <AnimatePresence>
            {isPaylater && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <p className="font-mono text-[11px] text-zinc-600 mb-3 font-semibold mt-1">
                  Pilih durasi cicilan bulanan. AI akan menghitung total bunga riil fiktif dan memprediksi seberapa
                  hancur masa depan finansialmu.
                </p>
                <div className="flex flex-wrap sm:flex-nowrap gap-2">
                  {["3", "6", "12"].map((months) => (
                    <button
                      key={months}
                      type="button"
                      onClick={() => {
                        playRetroSound("click");
                        setIsCustomMonths(false);
                        setPaylaterMonths(months);
                      }}
                      className={`flex-1 border-2 border-black py-1.5 font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                        !isCustomMonths && paylaterMonths === months
                          ? "bg-neo-purple text-white shadow-[2px_2px_0px_0px_#000000]"
                          : "bg-white hover:bg-zinc-100"
                      }`}
                    >
                      {months} BULAN
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      playRetroSound("click");
                      setIsCustomMonths(true);
                      if (customMonthsInput && parseInt(customMonthsInput) > 0) {
                        setPaylaterMonths(customMonthsInput);
                      } else {
                        setPaylaterMonths("24");
                        setCustomMonthsInput("24");
                      }
                    }}
                    className={`flex-1 border-2 border-black py-1.5 font-mono text-xs font-black uppercase transition-all cursor-pointer ${
                      isCustomMonths
                        ? "bg-neo-purple text-white shadow-[2px_2px_0px_0px_#000000]"
                        : "bg-white hover:bg-zinc-100"
                    }`}
                  >
                    {isCustomMonths && customMonthsInput ? `${customMonthsInput} BULAN` : "TENTUKAN SENDIRI"}
                  </button>
                </div>

                {isCustomMonths && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2 border-2 border-black p-3 bg-white"
                  >
                    <label className="font-mono text-xs font-bold text-zinc-700 shrink-0">
                      MASUKKAN DURASI CICILAN:
                    </label>
                    <div className="relative flex-1 max-w-[120px]">
                      <input
                        type="text"
                        value={customMonthsInput}
                        onChange={(e) => handleCustomMonthsChange(e.target.value)}
                        placeholder="24"
                        className="w-full border-2 border-black p-1 pl-2 pr-8 font-mono font-black text-xs placeholder-zinc-400 focus:outline-none focus:bg-neo-lime focus:shadow-[2px_2px_0px_0px_#000000] shadow-[1px_1px_0px_0px_#000000] transition-neo"
                      />
                      <span className="absolute right-2 top-1.5 font-mono text-[10px] font-bold text-zinc-500 select-none">
                        bln
                      </span>
                    </div>
                    <p className="font-mono text-[10px] text-zinc-500 font-bold leading-tight">
                      (Maksimal 120 bulan / 10 tahun)
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="mt-8">
          <button
            onClick={handleVibeCheck}
            disabled={!isManual && !file}
            className={`w-full bg-neo-lime text-black border-4 border-black font-archivo text-sm md:text-base py-4 uppercase tracking-wider font-black shadow-neo hover:shadow-neo-hover hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0.5 active:translate-y-0.5 transition-neo cursor-pointer flex items-center justify-center gap-2 select-none ${
              !isManual &&
              !file &&
              "opacity-50 cursor-not-allowed hover:translate-x-0 hover:translate-y-0 hover:shadow-neo"
            }`}
          >
            🔥 CHECK VIBE KEUANGANMU 🔥 <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
