import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PackCheck — npm Package Analyzer",
  description:
    "Search, analyze, and compare npm packages with dependency trees, download stats, and bundle size estimates.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} min-h-screen bg-slate-900 text-slate-200`}
      >
        {children}
      </body>
    </html>
  );
}
