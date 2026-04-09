import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RadEnergy Nexus",
  description:
    "Centralized inventory, sales, and advertising intelligence (Phase 1 mock data).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
