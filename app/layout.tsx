import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Surprise Gift | Buy from Taobao, Tmall & Chinese Platforms with Help",
  description:
    "Surprise Gift helps you buy products, gifts, and hard-to-find items from Chinese platforms like Taobao, Tmall, JD.com, Xiaohongshu-inspired shops, and more. Send a link or screenshot on WeChat and get a personal quote.",
  keywords: [
    "buy from Taobao in USA",
    "Taobao shopping agent",
    "personal shopper China",
    "Chinese shopping assistant",
    "China gift delivery service",
    "Taobao agent PayPal",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        {children}
      </body>
    </html>
  );
}
