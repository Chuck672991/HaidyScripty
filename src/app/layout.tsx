import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevShortcuts — Shortcuts every developer wishes they had",
  description:
    "Buy the exact script, boilerplate, or automation that turns a day of setup into ten minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
