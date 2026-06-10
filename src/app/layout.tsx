import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aman Sharma | Founder, Builder & CS Student",
  description: "Personal brand portfolio of Aman Sharma. Co-founder of Nirmaan, building technology that solves unorganized labor market issues, and engineering emo-z.",
  keywords: [
    "Aman Sharma",
    "Nirmaan",
    "emo-z",
    "Founder Portfolio",
    "Computer Science Student",
    "Tech Entrepreneur",
    "Software Engineer",
    "Next.js Portfolio",
  ],
  authors: [{ name: "Aman Sharma" }],
  openGraph: {
    title: "Aman Sharma | Founder, Builder & CS Student",
    description: "Co-founder of Nirmaan, building unorganized labor marketplace digitizing systems, and engineering emo-z.",
    url: "https://amansharma.dev",
    siteName: "Aman Sharma Brand Website",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Sharma | Founder & CS Student",
    description: "Co-founder of Nirmaan and builder of emo-z. Solving real-world problems through technology.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-black text-white selection:bg-white/20 selection:text-white flex flex-col font-sans overflow-x-hidden">
        {/* Custom Glow Cursor Track */}
        <CursorGlow />
        {/* Lenis Smooth Scroll Setup */}
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
