import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "J.ART | Original Digital & Handcrafted Art",
    template: "%s | J.ART",
  },
  description: "Explore and purchase unique, original artworks by J. From digital masterpieces to handcrafted creations, discover art that speaks to you.",
  keywords: ["art", "original art", "digital art", "paintings", "sketches", "artwork for sale", "J art"],
  authors: [{ name: "J" }],
  creator: "J",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://j-art.vercel.app", // Placeholder until deployment
    siteName: "J.ART",
    title: "J.ART | Original Digital & Handcrafted Art",
    description: "Explore and purchase unique, original artworks by J.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "J.ART Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "J.ART | Original Digital & Handcrafted Art",
    description: "Explore and purchase unique, original artworks by J.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
