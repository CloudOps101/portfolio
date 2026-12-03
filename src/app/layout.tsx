import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Preloader from "@/components/Preloader";
import { profile } from "@/lib/data";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const description =
  "Senior full-stack developer with 8+ years building web apps, SaaS platforms and e-commerce stores, backed by ten years of cloud and DevOps engineering.";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — Senior Full-Stack Developer`,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Laravel",
    "Shopify",
    "DevOps",
    "AWS",
    "Kubernetes",
  ],
  authors: [{ name: profile.fullName, url: profile.github }],
  openGraph: {
    title: `${profile.name} — Senior Full-Stack Developer`,
    description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} antialiased`}
    >
      <body>
        <SmoothScroll />
        <Preloader />
        <Cursor />
        <div className="grain" aria-hidden />
        <Nav />
        {children}
      </body>
    </html>
  );
}
