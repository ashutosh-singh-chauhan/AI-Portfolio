import type { Metadata } from "next";
import { Space_Grotesk, Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FloatingDock from "@/components/ui/FloatingDock";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ashutosh Chauhan | Full Stack Engineer",
  description:
    "Full Stack MERN Engineer specializing in AI-powered applications, Next.js, React, and scalable web systems. Based in Bengaluru, India.",
  keywords: [
    "Ashutosh Chauhan",
    "Full Stack Engineer",
    "MERN",
    "React",
    "Next.js",
    "AI",
    "Node.js",
    "Bengaluru",
  ],
  authors: [{ name: "Ashutosh Chauhan" }],
  openGraph: {
    type: "website",
    title: "Ashutosh Chauhan | Full Stack Engineer",
    description:
      "Full Stack MERN Engineer building AI-powered digital experiences.",
    siteName: "Ashutosh Chauhan Portfolio",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SmoothScroll>
          <CustomCursor />
          <ScrollProgress />
          <FloatingDock />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
