import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/ui/FloatingButtons";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "CARE 'N' CURE CLINIC & DIAGNOSTICS | Medical Clinic in ECIL Secunderabad",
  description: "CARE 'N' CURE CLINIC & DIAGNOSTICS provides reliable medical consultation and accurate diagnostic services in ECIL, Moula Ali, Secunderabad.",
  keywords: ["medical clinic ECIL", "diagnostic center ECIL", "clinic in Moula Ali", "clinic in Secunderabad", "blood test ECIL"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <FloatingButtons />
        <Footer />
      </body>
    </html>
  );
}
