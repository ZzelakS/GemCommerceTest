import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Dog Bites | Real Food for Stronger Dogs",
  description:
    "Wholesome, vet-developed dog food made with real meat and veggies — formulated for better digestion and longer, healthier lives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
