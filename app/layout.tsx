import type { Metadata, Viewport } from "next";
import { Archivo_Black, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "MendingMana.ai — Stop Impulsive Buying! Kurs Ayam Geprek & Seblak",
  description: "Kalkulator finansial komedi/satir pop-culture Indonesia Gen-Z. Ubah tagihan belanjamu ke kurs Ayam Geprek, Es Kopi Susu, & Seblak Komplit biar sadar finansial!",
  keywords: ["MendingMana", "Finansial Satir", "Gen-Z Indonesia", "Ayam Geprek", "Seblak", "Impulsive Buying", "Paylater Doom Loop", "JuaraVibeCoding"],
  authors: [{ name: "MendingMana.ai Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${archivoBlack.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neo-creme text-black font-space selection:bg-neo-lime selection:text-black">
        {children}
      </body>
    </html>
  );
}
