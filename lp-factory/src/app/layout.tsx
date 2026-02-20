import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LP Factory",
  description: "content.json を差し替えるだけでLPを生成するテンプレート",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
