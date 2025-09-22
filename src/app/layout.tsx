import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/Link';
import "./globals.css";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/AboutPage">About</Link>
        </nav>
        <main>
        {children}
        </main>
        <footer>
          "© 2025 My Next.js App. All rights reserved."
        </footer>
      </body>
    </html>
  );
}
