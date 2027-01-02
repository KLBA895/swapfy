import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://swapfy.ch"),

  title: "SWAPFY – Exchange Value. Not Money.",

  description:
    "SWAPFY is a Swiss platform for fair item swapping. Exchange unused items directly with others.",

  icons: {
    icon: [{ url: "/swapfy-favicon.png", type: "image/png", sizes: "64x64" }],
    shortcut: "/swapfy-favicon.png",
  },

  openGraph: {
    title: "SWAPFY – Exchange Value. Not Money.",
    description:
      "Swap unused items with others in Switzerland. Simple, transparent and sustainable.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
