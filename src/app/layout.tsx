import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DietProvider } from "@/context/DietContext";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Diyet Takip Asistanı",
  description: "Günlük diyet planınızı, su tüketiminizi ve öğünlerinizi takip edin.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <DietProvider>
          {children}
        </DietProvider>
      </body>
    </html>
  );
}
