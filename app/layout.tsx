import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["opsz"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ConceptViz — Turn equations into artifacts you can drag",
  description:
    "Transform technical concepts into interactive React artifacts in the style of 3Blue1Brown and Cleo Abram.",
  openGraph: {
    title: "ConceptViz",
    description: "Turn equations into artifacts you can drag.",
    type: "website",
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
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-ink-900 font-sans text-paper-50 antialiased">
        {children}
      </body>
    </html>
  );
}
