import type { Metadata, Viewport } from "next";
import "@fontsource/bungee/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import EasterEgg from "@/components/EasterEgg";
import SmoothScroll from "@/components/SmoothScroll";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://saket-kumar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Saket Kumar · Full-Stack + AI Engineer · Issue #207",
  description:
    "Saket Kumar (aka Fitratt): full-stack, AI/ML and blockchain engineer from DSCE Bengaluru. 12 projects told as comic chapters, a published patent and a first-prize hackathon win.",
  keywords: ["Saket Kumar", "portfolio", "full-stack developer", "AI engineer", "blockchain", "React", "FastAPI", "DSCE", "Bengaluru"],
  authors: [{ name: "Saket Kumar" }],
  openGraph: {
    title: "Saket Kumar · Issue #207",
    description: "Full-stack + AI engineer. 12 projects, told as comic chapters.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Saket Kumar comic-style portfolio" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Saket Kumar · Issue #207", images: ["/og.jpg"] },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/apple-touch-icon.png" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0d0f14",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <EasterEgg />
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}
