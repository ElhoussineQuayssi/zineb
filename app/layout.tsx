import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elhoussine & Zineb | Our Love Story",
  description: "A digital love letter celebrating our journey together. September 12, 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
