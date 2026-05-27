/**
 * Deterministic Financial Calculations for MendingMana.ai
 * Ensures mathematically accurate conversions to Indonesian food equivalents
 * and computes simulated high-interest Paylater debt schedules.
 */

export interface FoodEquivalents {
  ayam_geprek: number;
  kopi_susu: number;
  seblak: number;
}

export interface PaylaterDetails {
  enabled: boolean;
  months: number;
  admin_fee: number;
  monthly_interest_rate: number;
  monthly_payment: number;
  total_interest: number;
  total_payment: number;
  doom_prediction: string;
}

// Fixed food currency rates as defined in AGENTS.md / DESIGN.md
export const FOOD_RATES = {
  AYAM_GEPREK: 15000,
  KOPI_SUSU: 8000,
  SEBLAK: 12000,
};

const DOOM_PREDICTIONS_3_MONTHS = [
  "Bulan pertama lu masih senyum pamer barang baru. Bulan kedua lu mulai skip makan malam demi bayar tagihan. Bulan ketiga lu didatangi debt collector berwajah seblak komplit.",
  "Cicilan 3 bulan doang tapi penderitaannya kayak 3 dekade. Di akhir masa cicilan, lu terpaksa minum air keran kosan demi menyeimbangkan neraca keuangan.",
  "Reward 5 menit unboxing dibayar dengan 90 hari penderitaan makan mi instan sebungkus bagi dua. Mantap ngab!"
];

const DOOM_PREDICTIONS_6_MONTHS = [
  "Setengah tahun terjebak cicilan demi barang gengsi. Di bulan ke-4, temen-temen lu nongkrong di Jaksel, sedangkan lu di kamar meratapi tagihan sambil mencium aroma promag.",
  "6 bulan penuh teror SMS tagihan jatuh tempo. Finansial lu hancur lebur kayak kerupuk seblak kelamaan direndam kuah.",
  "Pacar lu minta putus karena lu gak sanggup beliin dia batagor, uangnya abis buat bayar cicilan paylater barang gak guna ini!"
];

const DOOM_PREDICTIONS_12_MONTHS = [
  "SATU TAHUN PENUH PENYESALAN! Barang lu udah rusak/bosen di bulan ke-2, tapi cicilannya masih berjalan sampai tahun depan. Selamat menempuh hidup penuh beban, pejuang paylater!",
  "Masa depan suram terjamin. 12 bulan ke depan lu resmi jadi budak korporat kasta terendah yang bekerja hanya untuk memperkaya platform fintech pinjol.",
  "Selamat! Setahun penuh lu gak bakal tau rasanya makan Ayam Geprek double nasi. Hidup lu akan didominasi oleh nasi kucing kecap tanpa karet."
];

/**
 * Calculates local food equivalents deterministically.
 */
export function calculateFoodEquivalents(
  price: number,
  rate1: number = FOOD_RATES.AYAM_GEPREK,
  rate2: number = FOOD_RATES.KOPI_SUSU,
  rate3: number = FOOD_RATES.SEBLAK
): FoodEquivalents {
  const r1 = Math.max(1, rate1);
  const r2 = Math.max(1, rate2);
  const r3 = Math.max(1, rate3);
  return {
    ayam_geprek: Math.max(0, Math.round(price / r1)),
    kopi_susu: Math.max(0, Math.round(price / r2)),
    seblak: Math.max(0, Math.round(price / r3)),
  };
}

/**
 * Calculates a highly realistic high-interest Indonesian Paylater payment plan
 * with customized satirical commentary based on duration.
 */
export function calculatePaylaterDoom(price: number, months: number): PaylaterDetails {
  // Typical Indonesian fintech paylater: 10% admin fee, 4% flat interest per month
  const admin_fee = Math.round(price * 0.1);
  const monthly_interest_rate = 0.04; 
  
  const total_interest = Math.round(price * monthly_interest_rate * months);
  const total_payment = price + admin_fee + total_interest;
  const monthly_payment = Math.round(total_payment / months);

  let predictions = DOOM_PREDICTIONS_3_MONTHS;
  if (months > 4 && months <= 8) {
    predictions = DOOM_PREDICTIONS_6_MONTHS;
  } else if (months > 8) {
    predictions = DOOM_PREDICTIONS_12_MONTHS;
  }

  const doom_prediction = predictions[Math.floor(Math.random() * predictions.length)];

  return {
    enabled: true,
    months,
    admin_fee,
    monthly_interest_rate,
    monthly_payment,
    total_interest,
    total_payment,
    doom_prediction
  };
}
