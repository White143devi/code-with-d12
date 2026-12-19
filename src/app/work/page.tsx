import type { Metadata } from "next";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio — Seven concept systems",
  description:
    "Seven original concept projects from CODE | WITH - D: AI agent platforms, e-commerce, fintech dashboards, real estate, healthcare booking, marketing intelligence and CRM automation. Each with a live interactive demonstration.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Portfolio — CODE | WITH - D",
    description: "Seven concept systems, built end to end, each with a live interactive demo.",
    url: "/work",
    images: [{ url: "/images/projects/nexora.svg", width: 1200, height: 800, alt: "Nexora AI concept" }],
  },
};

export default function WorkPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "CODE | WITH - D concept portfolio",
    description: "Original demonstration projects showcasing capability across AI, software, commerce, fintech, health, growth and CRM.",
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `/work/${p.slug}`,
      description: p.usp,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="pt-28 sm:pt-36">
        <PortfolioGrid />
      </div>
    </>
  );
}
