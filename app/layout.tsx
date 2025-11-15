import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reusable Button Component",
  description: "A reusable button component with React, TypeScript, and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
