import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Canterra Group | Quality Real Estate & Property Management",
  description: "Canterra Group embodies quality, meticulous attention to detail, and a commitment to excellence. Discover Canterra Properties and Canterra Management.",
  keywords: ["real estate", "property management", "luxury properties", "commercial real estate", "residential properties"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
