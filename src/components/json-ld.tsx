import { education, experience, hero, site, socials } from "@/portfolio";

export const sameAs = [socials.linkedin, socials.github].filter(Boolean);

export const person = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  description: site.description,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  worksFor: { "@type": "Organization", name: experience[0].company, url: experience[0].url },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressRegion: "Karnataka", addressCountry: "IN" },
  seeks: {
    "@type": "Demand",
    name: "Java full-stack, banking technology and AI integration roles",
    areaServed: hero.regions.map((name) => ({ "@type": "Place", name })),
  },
  knowsAbout: site.keywords.slice(1),
  sameAs,
};

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}
