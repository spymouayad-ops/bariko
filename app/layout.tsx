import type { Metadata } from "next";
import "@fontsource/cairo/arabic-300.css";
import "@fontsource/cairo/arabic-400.css";
import "@fontsource/cairo/arabic-500.css";
import "@fontsource/cairo/arabic-600.css";
import "@fontsource/cairo/arabic-700.css";
import "@fontsource/markazi-text/arabic-500.css";
import "@fontsource/markazi-text/arabic-600.css";
import "@fontsource/markazi-text/arabic-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "بيت الأثاث | أثاث منزلي عصري بهوية جزائرية",
  description: "متجر أثاث منزلي: أسرّة، طاولات، خزائن وكنبات بتصميم عصري دافئ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[var(--cream)]">{children}</body>
    </html>
  );
}
