import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "TechCurator — Precision Engineering. Minimalist Soul.",
  description:
    "Curating the intersection of high-performance hardware and avant-garde industrial design for the modern workspace.",
  keywords: ["tech", "curated", "workspace", "premium", "hardware", "design"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
