import type { Metadata, Viewport } from "next";
import { Bangers, Inter } from "next/font/google";
import "./globals.css";

// Comic lettering for headlines, captions and speech bubbles
const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bangers",
  display: "swap",
});

// Clean sans for portfolio body copy
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Md Bakhtiar Fahim — Full Stack Web Developer",
  description:
    "Full Stack Web Developer based in Dhaka, Bangladesh. TypeScript, Node.js, NestJS, React and Next.js. The Last Engineer — a comic-book portfolio.",
  keywords: [
    "Md Bakhtiar Fahim",
    "Full Stack Developer",
    "Web Developer",
    "Dhaka",
    "Bangladesh",
    "TypeScript",
    "Next.js",
    "Node.js",
    "React",
  ],
  authors: [{ name: "Md Bakhtiar Fahim" }],
  openGraph: {
    title: "Md Bakhtiar Fahim — The Last Engineer",
    description:
      "The city was overrun by broken builds and bad hires. Then the signal was answered. Full Stack Web Developer, Dhaka, Bangladesh.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bangers.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-night text-paper font-sans">
        {children}
      </body>
    </html>
  );
}
