import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bibit Unggul - Premium Plant Nursery",
  description: "Toko bibit tanaman berkualitas premium dengan pilihan lengkap tanaman hias dan produktif. Kami menyediakan bibit unggul dengan garansi kualitas terbaik.",
  keywords: ["bibit tanaman", "nursery", "tanaman hias", "bibit unggul", "kebun", "pertanian", "tanaman produktif"],
  authors: [{ name: "Bibit Unggul Team" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Bibit Unggul - Premium Plant Nursery",
    description: "Toko bibit tanaman berkualitas premium dengan pilihan lengkap tanaman hias dan produktif",
    url: "https://bibitunggul.com",
    siteName: "Bibit Unggul",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bibit Unggul - Premium Plant Nursery",
    description: "Toko bibit tanaman berkualitas premium",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
