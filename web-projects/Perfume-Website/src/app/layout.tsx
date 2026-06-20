import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/sections/Footer";

import { PageTransition } from "@/components/PageTransition";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

// Correct SEO setup using Next.js 14 Metadata API
export const metadata: Metadata = {
  title: {
    default: "Huzen Perfumes — Fragrances for Every Mood",
    template: "%s | Huzen Perfumes",
  },
  description:
    "Premium perfumes crafted with lasting notes and timeless scents. Explore collections, discover your signature fragrance, and learn the story behind Huzen Perfumes.",
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://huzen-perfumes.vercel.app/",
    siteName: "Huzen Perfumes",
    images: [
      {
        url: "https://huzen-perfumes.vercel.app/huzen-og-banner.png",
        width: 1200,
        height: 630,
        alt: "Huzen Perfumes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Huzen Perfumes — Fragrances for Every Mood",
    description:
      "Premium perfumes crafted with lasting notes and timeless scents.",
    images: ["https://huzen-perfumes.vercel.app/huzen-og-banner.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-black text-white`}>
        <Toaster position="top-center" reverseOrder={false} />
        <Navbar />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
