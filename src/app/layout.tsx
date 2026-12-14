import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-nastaliq",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amjad Law Association — Tax, Corporate, Travel & Digital Services | Faisalabad",
  description:
    "FBR taxation, NTN & sales tax registration, return filing, trademarks, study abroad, visas, Hajj & Umrah, websites and Facebook ads — Muhammad Adnan Hameed, Faisalabad. Talk to Ayesha, our 24/7 AI assistant.",
};

export const viewport: Viewport = {
  themeColor: "#0f3d2e",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${nastaliq.variable}`}>
      <body>{children}</body>
    </html>
  );
}
