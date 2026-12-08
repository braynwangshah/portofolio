import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers/theme-provider";

export const metadata: Metadata = {
  title: "Brayn Richard Wangshah | Portfolio",
  description: "Portfolio Brayn Richard Wangshah",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning data-scroll-behavior="smooth">
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
