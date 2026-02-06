import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/**
 * Google font setup:
 * - next/font downloads/optimizes fonts and exposes them as CSS variables.
 * - `variable` defines the CSS variable name you use in globals.css (font-family: var(--font-...)).
 */
const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

/**
 * Next.js metadata for the whole app (title/description).
 * Used by Next.js to generate <title> and meta tags.
 */
export const metadata: Metadata = {
  title: "Leospa",
  description: "Leospa eksame projekt",
};

export default function RootLayout({
  children,
}: Readonly<{
  // `children` is the page content for the current route.
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${playfair.variable} antialiased`}>
        {/* Shared layout components shown on every page */}
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
