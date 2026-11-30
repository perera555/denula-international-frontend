import type { Metadata } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import { Suspense } from "react";
import Nav from "@/components/Nav";
import { TopbarAd } from "@/components/Ads";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Denula International — Travel, Jobs Abroad, Gems, Vehicles & Trade",
    template: "%s | Denula International",
  },
  description:
    "Denula International (Pvt) Ltd: tours and hotels, visas and overseas jobs, Ceylon gems and jewellery, vehicles and spare parts, events, and import/export.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <Suspense fallback={<div className="h-9 bg-navy" />}>
          <TopbarAd />
        </Suspense>
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
