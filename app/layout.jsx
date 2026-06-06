import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Nivonto — Describe it. It&rsquo;s live.",
  description:
    "Nivonto turns plain English into a working, personalised AI agent in under 60 seconds. The Lovable for AI agents. Privacy-first, USA-first.",
  metadataBase: new URL("https://nivonto.com"),
  openGraph: {
    title: "Nivonto — Describe it. It&rsquo;s live.",
    description:
      "Your AI agent, live in 60 seconds. No code. No setup. Just describe it.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${plexMono.variable}`}
    >
      <body className="bg-bg text-fg antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
