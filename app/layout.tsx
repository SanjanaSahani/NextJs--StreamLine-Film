import Sidebar from "@/components/Sidebar";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Streamline | Discover Movies",
  description:
    "Discover movies, search your favorites, and explore detailed movie information with Streamline.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen text-white">
        <div className="flex min-h-screen flex-col lg:flex-row">
          <Sidebar />

          <div className="min-w-0 flex-1">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}

