import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Before/After Comparison & Slideshow Generator",
  description: "Create stunning before/after comparisons and animated slideshows with watermarks, text overlays, and Instagram-ready exports",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
