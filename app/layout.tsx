import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./opening.css";
import { site } from "./site.mjs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { title, description, url: publicSiteUrl, image: socialImageUrl } = site;

export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl),
  title,
  description,
  alternates: {
    canonical: publicSiteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: publicSiteUrl,
    siteName: "Mufli Agnal Portfolio",
    locale: "en_US",
    images: [{
      url: socialImageUrl,
      width: 1200,
      height: 627,
      type: "image/png",
      alt: "Mufli Agnal — AI and Machine Learning Portfolio",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{
      url: socialImageUrl,
      alt: "Mufli Agnal — AI and Machine Learning Portfolio",
    }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
