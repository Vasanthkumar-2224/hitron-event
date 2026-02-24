import type { Metadata, Viewport } from "next";
import { Inter, Orbitron } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

export const metadata: Metadata = {
  title: "HITRON 2K26 | Techno Culture Fest",
  description:
    "HITRON 2K26 - The ultimate Techno Culture Fest organized by the Department of Cognitive Systems and AIML. Join us for technical events, cultural performances, and more!",
  keywords: ["HITRON", "tech fest", "college event", "hackathon", "culture fest"],
};

export const viewport: Viewport = {
  themeColor: "#0d1117",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="font-[var(--font-inter)] antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
