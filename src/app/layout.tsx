import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fantasy Roadmap — Find Your Taste in Fantasy Books",
  description:
    "An interactive roadmap to help you discover which fantasy sub-genres match your taste. Track your reading journey through 50+ books across cozy, grimdark, urban, YA, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="h-full flex flex-col overflow-hidden">
        <ProgressProvider>
          {children}
        </ProgressProvider>
      </body>
    </html>
  );
}
