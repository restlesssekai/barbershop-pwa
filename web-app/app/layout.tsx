import { SerwistProvider } from "@serwist/turbopack/react";
import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";

const sans = Manrope({
  variable: "--font-sans-stack",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono-stack",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "Запись в салон",
  title: "Запись в салон",
  description: "Запись в парикмахерскую без звонков: услуги, цены и удобное время.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Запись в салон",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#121417",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-full">
        <SerwistProvider swUrl="/serwist/sw.js">{children}</SerwistProvider>
      </body>
    </html>
  );
}
