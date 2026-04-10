import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: "Akisha Mary — Lead Engineer | Frontend & Fullstack",
  description:
    "Senior frontend engineer with 8+ years building scalable, high-performance web applications. Expertise in React, Next.js, TypeScript, and Node.js. Available for senior engineering roles.",
  keywords: [
    "Lead Engineer",
    "Frontend Engineer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Fullstack",
    "Akisha Mary",
    "Portfolio",
  ],
  authors: [{ name: "Akisha Mary" }],
  creator: "Akisha Mary",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://akishamary.dev",
    title: "Akisha Mary — Lead Engineer",
    description:
      "8+ years building scalable React & Next.js applications. Available for senior frontend/fullstack roles.",
    siteName: "Akisha Mary Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akisha Mary — Lead Engineer",
    description: "8+ years building scalable React & Next.js applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
