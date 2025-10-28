import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amsterdam",
  description: "Photos from Amsterdam",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="bg-gray-100 text-gray-900">
        {/* MENU GŁÓWNE */}
        <nav className="flex justify-center gap-6 py-4 bg-white shadow-md mb-6">
          <Link href="/" className="hover:text-blue-500 font-semibold">
            Home
          </Link>
          <Link href="/amsterdam" className="hover:text-blue-500 font-semibold">
            Amsterdam
          </Link>
          <Link href="/lofoten" className="hover:text-blue-500 font-semibold">
            Lofoten
          </Link>
        </nav>

        {/* STRONA WŁAŚCIWA */}
        {children}
      </body>
    </html>
  );
}
