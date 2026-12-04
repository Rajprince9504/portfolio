import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { profile } from "@/lib/data";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

const description =
  "Software developer with a B.Tech in Computer Science and Engineering, building scalable web applications with React, Next.js, Node.js and MongoDB.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} | Software Developer`, template: `%s | ${profile.name}` },
  description,
  openGraph: { title: `${profile.name} | Software Developer`, description, type: "website", url: "/" },
  twitter: { card: "summary", title: `${profile.name} | Software Developer`, description },
};

export const viewport: Viewport = { themeColor: "#FAFAF8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
