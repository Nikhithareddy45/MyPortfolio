
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

import { PortfolioProvider } from "@/context/PortfolioProvider";

const satoshi = localFont({
  src: [
    { path: "../assets/fonts/Satoshi-Regular.woff2", weight: "400" },
    { path: "../assets/fonts/Satoshi-Bold.woff2", weight: "700" },
    { path: "../assets/fonts/Satoshi-Medium.woff2", weight: "600" },
    { path: "../assets/fonts/Satoshi-Black.woff2", weight: "900" },
  ],
  variable: "--font-satoshi",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nikhitha Reddy",
  description: "Full Stack Web Developer | Mobile App Developer",
  icons: {
    icon: "/MyPortfolio/Myportfolio/N-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${satoshi.variable} antialiased`}
      >
        <PortfolioProvider>
          {children}
        </PortfolioProvider>
      </body>
    </html>
  );
}
