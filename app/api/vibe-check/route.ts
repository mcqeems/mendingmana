import { NextRequest, NextResponse } from "next/server";
import { genAI, SYSTEM_INSTRUCTION, RESPONSE_SCHEMA, generateMockRoast, GeminiVibeResult } from "@/lib/gemini";
import { calculateFoodEquivalents, calculatePaylaterDoom, PaylaterDetails } from "@/lib/calculations";

// Define the response payload returned to the client
export interface VibeCheckResponse extends GeminiVibeResult {
  harga_formatted: string;
  paylater_doom?: PaylaterDetails;
  is_mock: boolean;
  equivalent_names?: {
    ayam_geprek: string;
    kopi_susu: string;
    seblak: string;
  };
  equivalent_prices?: {
    ayam_geprek: number;
    kopi_susu: number;
    seblak: number;
  };
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const isManual = formData.get("isManual") === "true";
    const isPaylater = formData.get("isPaylater") === "true";
    const paylaterMonths = parseInt((formData.get("paylaterMonths") as string) || "3");

    let finalResult: GeminiVibeResult;
    let isMock = false;

    if (isManual) {
      const itemName = (formData.get("itemName") as string) || "Barang Impulsif";
      const itemPrice = parseFloat((formData.get("itemPrice") as string) || "0");

      if (!genAI) {
        // Dev offline fallback
        finalResult = generateMockRoast(itemName, itemPrice);
        isMock = true;
      } else {
        try {
          // Query Gemini with manual text input
          const prompt = `Analisis barang berikut:\nNama: ${itemName}\nHarga: Rp${itemPrice.toLocaleString("id-ID")}\nBerikan ulasan dan tamparan sarkas sesuai sistem instruksi.`;

          const model = genAI.getGenerativeModel({
            model: "gemini-3.5-flash",
            systemInstruction: SYSTEM_INSTRUCTION,
          });

          const response = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              responseSchema: RESPONSE_SCHEMA as any,
              temperature: 1.0,
            },
          });

          const textResult = response.response.text();
          if (!textResult) {
            throw new Error("Gemini returned an empty text response");
          }
          finalResult = JSON.parse(textResult) as GeminiVibeResult;
        } catch (err) {
          console.error("Gemini manual processing failed. Falling back to Mock Roast.", err);
          finalResult = generateMockRoast(itemName, itemPrice);
          isMock = true;
        }
      }
    } else {
      // SCREENSHOT OCR EXTRACTION
      const file = formData.get("image") as File;
      if (!file) {
        return NextResponse.json({ error: "Mana file gambarnya ngab? Kirim dong!" }, { status: 400 });
      }

      if (!genAI) {
        // Fallback for image when Gemini API key is missing
        console.warn("Gemini API key is missing. Image scan fell back to a default mock roast.");
        finalResult = generateMockRoast("JAKET SKENA / LABUBU SCREENSHOT", 389000);
        isMock = true;
      } else {
        try {
          const buffer = Buffer.from(await file.arrayBuffer());
          const base64Data = buffer.toString("base64");

          const imagePart = {
            inlineData: {
              data: base64Data,
              mimeType: file.type,
            },
          };

          const prompt =
            "Ekstrak nama produk/barang belanjaan dan total nominal harga barang asli dalam Rupiah dari gambar keranjang belanja atau detail checkout ini. Lakukan analisa finansial sarkas.";

          const model = genAI.getGenerativeModel({
            model: "gemini-3.5-flash",
            systemInstruction: SYSTEM_INSTRUCTION,
          });

          const response = await model.generateContent({
            contents: [{ role: "user", parts: [imagePart, { text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              responseSchema: RESPONSE_SCHEMA as any,
              temperature: 0.8,
            },
          });

          const textResult = response.response.text();
          if (!textResult) {
            throw new Error("Gemini returned an empty text response during OCR");
          }
          finalResult = JSON.parse(textResult) as GeminiVibeResult;

          // Double check: if OCR failed to extract a sensible name or price, set defaults
          if (!finalResult.harga_asli || finalResult.harga_asli <= 0) {
            finalResult.harga_asli = 185000;
          }
          if (!finalResult.nama_barang || finalResult.nama_barang === "unknown") {
            finalResult.nama_barang = "Barang Misterius Hasil OCR";
          }
        } catch (err) {
          console.error("Gemini Image Scan failed. Falling back to Mock Roast.", err);
          finalResult = generateMockRoast("BARANG SCANNING MISTERIUS", 450000);
          isMock = true;
        }
      }
    }

    // CRITICAL REQUIREMENT (AGENTS.md):
    // Force deterministic, 100% mathematically accurate local food equivalency calculations in post-processing.
    // This overrides any potential LLM division errors.
    const price = finalResult.harga_asli;

    const currency1Name = (formData.get("currency1Name") as string) || "Ayam Geprek";
    const currency1Price = parseFloat((formData.get("currency1Price") as string) || "15000");
    const currency2Name = (formData.get("currency2Name") as string) || "Cup Es Kopi";
    const currency2Price = parseFloat((formData.get("currency2Price") as string) || "8000");
    const currency3Name = (formData.get("currency3Name") as string) || "Seblak Komplit";
    const currency3Price = parseFloat((formData.get("currency3Price") as string) || "12000");

    finalResult.equivalent_lokal = calculateFoodEquivalents(price, currency1Price, currency2Price, currency3Price);

    // Build the final extended response payload
    const responsePayload: VibeCheckResponse = {
      ...finalResult,
      harga_formatted: `Rp${price.toLocaleString("id-ID")}`,
      is_mock: isMock,
      equivalent_names: {
        ayam_geprek: currency1Name,
        kopi_susu: currency2Name,
        seblak: currency3Name,
      },
      equivalent_prices: {
        ayam_geprek: currency1Price,
        kopi_susu: currency2Price,
        seblak: currency3Price,
      }
    };

    // Inject simulated Paylater Doom schedule if checked
    if (isPaylater) {
      responsePayload.paylater_doom = calculatePaylaterDoom(price, paylaterMonths);
    }

    return NextResponse.json(responsePayload);
  } catch (error: any) {
    console.error("API Route error in /api/vibe-check:", error);
    return NextResponse.json({ error: error.message || "Gagal mengolah vibe check keuanganmu!" }, { status: 500 });
  }
}
