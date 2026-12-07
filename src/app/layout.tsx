import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const siteUrl = "https://eventgurus.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Event Gurus – Party planning & events management in Australia",
  description:
    "Event Gurus are pioneering the party planning and events management industry in Australia. Our brands include Get Loose, Easy Boat Hire and Party Hero.",
  openGraph: {
    type: "website",
    siteName: "Event Gurus",
    url: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
