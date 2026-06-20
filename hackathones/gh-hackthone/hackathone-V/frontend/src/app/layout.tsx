import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import { ClientLayout } from "@/components/client-layout";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HezziNexus | Digital FTE Control",
  description:
    "Autonomous Digital Full-Time Equivalent (FTE) for 24/7 omnichannel customer support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased text-slate-900 bg-slate-50 selection:bg-orange-500/30 selection:text-orange-900`}>
        <TooltipProvider>
          <ClientLayout>{children}</ClientLayout>
        </TooltipProvider>
      </body>
    </html>
  );
}
