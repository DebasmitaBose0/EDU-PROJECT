import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { publicEnv } from "@/lib/env";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: {
    default: `${publicEnv.appName} | Production Next.js 16 Deployment`,
    template: `%s | ${publicEnv.appName}`,
  },
  description:
    "Production-ready Next.js 16 application configured for Vercel with Cache Components, CDN stale-while-revalidate caching, environment isolation, and GitHub Actions CI/CD.",
  openGraph: {
    title: publicEnv.appName,
    description:
      "Production Next.js 16 deployment showcasing Cache Components, edge caching, and GitHub Actions CI/CD.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
        {children}
      </body>
    </html>
  );
}
