import type { Metadata } from "next";
import { Epilogue, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";

const epilogue = Epilogue({
  subsets: ["latin"],
  variable: "--font-epilogue",
});

const beVietnamPro = Be_Vietnam_Pro({
  weight: ["400", "500", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-be-vietnam-pro",
});

export const metadata: Metadata = {
  title: "FitCheck - AI Personal Stylist",
  description: "Your closet, curated by AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
      </head>
      <body className={`${epilogue.variable} ${beVietnamPro.variable} font-body bg-[#f9f6f5] text-[#2f2e2e] min-h-screen antialiased`}>
        <Header />
        <main className="pt-20 pb-32">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
