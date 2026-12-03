import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import SpaceBackground from "@/components/SpaceBackground";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Preloader from "@/components/Preloader";
import { profile } from "@/lib/data";

// Outfit: geometric, round forms that echo the orbits; elegant at light weights for headings.
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["200", "300", "400", "500"] });
// Manrope: modern, open and very legible for body copy, with a quiet technical character.
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["300", "400", "500", "600"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500"] });
const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const description =
  "Senior full-stack developer with 8+ years building web apps, SaaS platforms, e-commerce stores and mobile apps with React, Next.js, Node.js and Laravel.";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — Senior Full-Stack Developer`,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: ["Full-Stack Developer", "React", "Next.js", "TypeScript", "Node.js", "Laravel", "Shopify", "SaaS"],
  authors: [{ name: profile.fullName, url: profile.github }],
  openGraph: {
    title: `${profile.name} — Senior Full-Stack Developer`,
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#03040b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${manrope.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <SmoothScroll />
        <SpaceBackground />
        <Preloader />
        <Cursor />
        <Nav />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
