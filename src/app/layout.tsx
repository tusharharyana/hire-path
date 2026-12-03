import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import MainLayout from "@/components/layout/layout";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hirepath.example.com"),
  title: {
    default: "HirePath",
    template: "%s | HirePath",
  },
  description:
    "HirePath - Premium placement preparation platform for CSE/IT students. Master subjects, track progress, and practice interview questions.",
  openGraph: {
    title: "HirePath — Placement Preparation Platform",
    description: "Prepare for technical interviews and assessments across all domains.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "HirePath — Placement Preparation Platform",
    description: "Prepare for technical interviews and assessments across all domains.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" sizes="any" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className="min-h-full flex flex-col">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
