import type { Metadata } from "next";
import "./globals.css"; // Pastikan file ini ada dan mengimpor Tailwind

export const metadata: Metadata = {
  title: "Tayang Group Indonesia",
  // Anda bisa menambahkan metadata lain di sini, seperti open graph, keywords, dll.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}