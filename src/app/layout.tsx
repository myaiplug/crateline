import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Crateline | Louisville Moving Tote Rentals",
  description:
    "Industrial-strength interlocking moving crates delivered to your Louisville door. Ozone-sanitized, smoke-free options, live quote tracking. Skip the cardboard boxes.",
  keywords: [
    "moving tote rental Louisville",
    "moving crates Louisville KY",
    "reusable moving bins",
    "ozone sanitized totes",
    "Louisville movers supplies",
  ],
  openGraph: {
    title: "Crateline | Move Smarter. Rent Totes.",
    description: "Industrial-strength interlocking moving crates delivered to your Louisville door.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
