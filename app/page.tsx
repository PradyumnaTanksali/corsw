import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { Products } from "@/components/home/Products";
import { Platform } from "@/components/home/Platform";
import { Drawings } from "@/components/home/Drawings";
import { Engineering } from "@/components/home/Engineering";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/site/Footer";
import { DEMO_EMAIL, engagements, products, projectHref, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Corner Software · Industry platforms, built and run.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

const ORG_ID = "https://corsw.com/#organization";

// Section components get only the fields they render.
const pick = ({ kind, slug, n, name, status, tagline, capture }: (typeof projects)[number]) => ({
  kind,
  slug,
  n,
  name,
  status,
  tagline,
  capture,
});

// Only facts stated on the page (Hero, Products, Company, Contact).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Corner Software",
      alternateName: "Corsw",
      url: "https://corsw.com",
      logo: "https://corsw.com/brand/monogram-dark.svg",
      description: "Industry platforms, built and run.",
      foundingDate: "2024",
      email: DEMO_EMAIL,
      founder: {
        "@type": "Person",
        name: "Pradyumna Tanksali",
        // A personal profile: it identifies the founder, not the company.
        sameAs: ["https://github.com/PradyumnaTanksali"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://corsw.com/#website",
      name: "Corner Software",
      url: "https://corsw.com",
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "ItemList",
      itemListElement: products.map((p) => ({
        "@type": "ListItem",
        position: p.n,
        item: {
          "@type": "SoftwareApplication",
          name: p.name,
          description: p.tagline,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          url: `https://corsw.com${projectHref(p)}`,
          publisher: { "@id": ORG_ID },
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main id="content" data-tone-start="bone">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Statement />
      <Products products={products.map(pick)} />
      <Platform />
      <Drawings />
      <Engineering engagements={engagements.map(pick)} />
      <Contact />
      <Footer tone="carbon" />
    </main>
  );
}
