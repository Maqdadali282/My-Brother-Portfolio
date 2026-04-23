import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Azeem Ali — Professional Forex Trader & Banking Expert",
  description: "Portfolio of Azeem Ali — Banking Professional, Customer Service Officer at Transguard Group, and Professional Forex Trader based in Dubai, UAE.",
  keywords: ["Azeem Ali", "Forex Trader", "Banking Professional", "Dubai", "UAE", "Transguard"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body animated-bg min-h-screen">{children}</body>
    </html>
  );
}
