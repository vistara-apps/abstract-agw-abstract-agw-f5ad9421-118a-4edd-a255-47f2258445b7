import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TokenMint Pro - Simplified Token Minting on Abstract",
  description: "Launch and distribute tokens with gasless transactions, customizable mint pages, and Abstract Global Wallet integration.",
  keywords: ["token minting", "Abstract", "AGW", "gasless transactions", "Web3"],
  openGraph: {
    title: "TokenMint Pro",
    description: "Simplified token minting on Abstract with gasless transactions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
