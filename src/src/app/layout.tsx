import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YieldScanner | The Home of Onchain Yields",
  description: "Track, compare, and discover yield opportunities across DeFi protocols and chains.",
  keywords: ["yield", "defi", "crypto", "staking", "lending", "apy"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-slate-950`}>
        {children}
      </body>
    </html>
  );
}
