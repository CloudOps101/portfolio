import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Toolkit from "@/components/Toolkit";
import Process from "@/components/Process";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { profile } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.role,
  address: { "@type": "PostalAddress", addressLocality: "Frisco", addressRegion: "TX", addressCountry: "US" },
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Work />
        <Services />
        <Toolkit />
        <Process />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
