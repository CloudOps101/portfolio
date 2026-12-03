import Hero from "@/components/Hero";
import About, { Marquee } from "@/components/About";
import Work from "@/components/Work";
import Services from "@/components/Services";
import DevOps from "@/components/DevOps";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { profile } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Frisco", addressRegion: "TX", addressCountry: "US" },
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Services />
        <DevOps />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
