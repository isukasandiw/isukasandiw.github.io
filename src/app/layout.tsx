import type { Metadata } from "next";
import localFont from "next/font/local";
import { links } from "@/data/links";
import { personal } from "@/data/personal";
import "./globals.css";
import "./projects.css";

const geist = localFont({ src: "./fonts/Geist-Variable.woff2", variable: "--font-geist-sans", weight: "100 900", display: "swap" });
const geistMono = localFont({ src: "./fonts/GeistMono-Variable.woff2", variable: "--font-geist-mono", weight: "100 900", display: "swap", preload: false });

const title = `${personal.name} | ${personal.title}`;
const description = "Personal portfolio of Isuka Sandiw, a Computer Science and Engineering undergraduate at the University of Moratuwa, interested in backend engineering, distributed systems, scalable applications and Agentic AI.";
const socialImage = { url: "/social-card.png", width: 1200, height: 630, alt: title };

export const metadata: Metadata = {
  metadataBase: new URL(links.site),
  title,
  description,
  alternates: { canonical: links.site },
  openGraph: { title, description, type: "website", url: links.site, siteName: personal.name, locale: "en_LK", images: [socialImage] },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
