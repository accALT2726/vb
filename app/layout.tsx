import type { Metadata } from "next";
import { Onest, Figtree } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme-provider";
import { cn } from "@/lib/utils";

const figtree = Figtree({subsets:['latin'],variable:'--font-sans'});

const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-onest",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Alliance Volleyball Club | Toronto & York Region",
    template: "%s | Alliance Volleyball Club",
  },
  description:
    "Alliance Volleyball Club offers elite youth and adult volleyball programs across Toronto and York Region — clinics, leagues, camps, and rep training in Richmond Hill, Markham, Aurora, and Vaughan.",
  keywords: [
    "volleyball club Toronto",
    "volleyball York Region",
    "volleyball Richmond Hill",
    "volleyball Markham",
    "youth volleyball Ontario",
    "beach volleyball Toronto",
    "adult volleyball league",
    "Alliance Volleyball Club",
  ],
  authors: [{ name: "Alliance Volleyball Club" }],
  creator: "Alliance Volleyball Club",
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://www.alliancevbc.ca",
    siteName: "Alliance Volleyball Club",
    title: "Alliance Volleyball Club | Toronto & York Region",
    description:
      "Elite volleyball programs for youth and adults across Toronto and York Region. Clinics, leagues, camps, and rep training.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alliance Volleyball Club",
    description: "Elite volleyball programs across Toronto & York Region.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", figtree.variable)} suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}