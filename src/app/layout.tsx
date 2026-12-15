import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const title = "Ruzzidan — Full Stack Developer";

export const metadata: Metadata = {
  title,
  description:
    "I'm Ruzzidan, a Full Stack Developer from Malaysia building practical web applications, backend systems and digital solutions.",
  authors: [{ name: "Ruzzidan" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title,
    description: "Building practical web applications, backend systems and digital solutions.",
    locale: "en_MY",
    siteName: "Ruzzidan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Building practical web applications, backend systems and digital solutions.",
  },
};

export const viewport: Viewport = {
  themeColor: "#F3F1EC",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript runs, before first paint, so GSAP reveals start hidden instead of flashing. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
