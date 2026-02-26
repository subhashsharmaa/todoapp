import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "To-Do — Premium",
  description: "A minimal, elegant, offline-first To-Do list with animations and LocalStorage persistence.",
  applicationName: "To-Do — Premium",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
  themeColor: "#0B1020",
  openGraph: {
    title: "To-Do — Premium",
    description: "Minimal, elegant, animated To-Do list.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}