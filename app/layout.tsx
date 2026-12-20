import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alan Frigo — AI Engineer",
  description: "AI Engineer building multi-agent systems and AI solutions with Databricks, LangChain, Python, and NextJS. Full Stack Engineer and AI Lead shipping scalable products.",
  keywords: ["AI Engineer", "Full Stack Developer", "AI Agents", "Databricks", "LangChain", "NextJS", "Python", "AWS", "Multi-Agent Systems"],
  authors: [{ name: "Alan Frigo" }],
  creator: "Alan Frigo",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "pt_BR",
    title: "Alan Frigo | AI Engineer",
    description: "AI Engineer building multi-agent systems with Databricks, LangChain, and Python.",
    siteName: "Alan Frigo Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alan Frigo | AI Engineer",
    description: "AI Engineer building multi-agent systems with Databricks, LangChain, and Python.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
