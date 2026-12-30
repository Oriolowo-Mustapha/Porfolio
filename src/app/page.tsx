import { AboutSection } from "@/components/about";
import { RolesSection } from "@/components/about-sections";
import { ContactSection } from "@/components/contact";
import { Hero } from "@/components/hero";
import { SidequestsSection } from "@/components/sidequests-section";
import { SkillsShowcase } from "@/components/skills-showcase";
import { WorkAndHackathons } from "@/components/work-and-hackathons";
import { site } from "@/lib/site";

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.shortName,
  jobTitle: site.role,
  description: site.description,
  email: `mailto:${site.email}`,
  url: "https://oriolowomustapha.me",
  sameAs: [
    site.links.github,
    site.links.linkedin,
    site.links.twitter,
    site.links.instagram,
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "NG",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: site.university,
  },
  knowsAbout: [
    "C#",
    ".NET",
    "ASP.NET Core",
    "TypeScript",
    "Node.js",
    "Clean Architecture",
    "CQRS",
    "PostgreSQL",
    "MongoDB",
    "AI Integration",
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />
      <Hero />
      <SkillsShowcase />
      <WorkAndHackathons />
      <SidequestsSection />
      <RolesSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
