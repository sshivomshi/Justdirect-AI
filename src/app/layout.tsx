import type { Metadata } from "next";
import "./globals.css";
import "@/styles/theme.css";
import { MugguPet } from "@/components/MugguPet";

export const metadata: Metadata = {
  metadataBase: new URL("https://justdirect.ai"),
  title: "JUSTDIRECT AI | AI-First Digital Engineering & Consulting Company",
  description:
    "Intelligence Engineered. Possibilities Unlocked. Justdirect AI transforms enterprise operations through artificial intelligence, intelligent automation, digital engineering, data platforms, and scalable infrastructure.",
  keywords: [
    "AI Consulting",
    "Digital Engineering",
    "AI Development",
    "Agentic AI",
    "Generative AI",
    "Machine Learning",
    "DevOps",
    "Cloud Architecture",
    "Justdirect AI",
  ],
  authors: [{ name: "Justdirect AI Team" }],
  icons: {
    icon: [
      { url: "/images/jd-logo-3d-cutout.png", type: "image/png" },
    ],
    shortcut: "/images/jd-logo-3d-cutout.png",
    apple: "/images/jd-logo-3d-cutout.png",
  },
  openGraph: {
    title: "JUSTDIRECT AI — Intelligence Engineered. Possibilities Unlocked.",
    description:
      "Enterprise AI consulting, multi-agent systems, intelligent automation, modern software engineering, and managed AI services.",
    url: "https://justdirect.ai",
    siteName: "JUSTDIRECT AI",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 200,
        alt: "JUSTDIRECT AI Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="min-h-screen bg-white text-[var(--text-primary)] antialiased relative selection:bg-mint selection:text-forest">
        {/* All routes and pages inherit the clean white theme */}
        {children}
        <MugguPet />
      </body>
    </html>
  );
}
