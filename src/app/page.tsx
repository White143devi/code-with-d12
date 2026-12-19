import type { Metadata } from "next";
import Hero from "@/components/hero/Hero";
import Intro from "@/components/sections/Intro";
import Services from "@/components/sections/Services";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import WhyUs from "@/components/sections/WhyUs";
import Audiences from "@/components/sections/Audiences";
import Process from "@/components/sections/Process";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import { FAQS } from "@/data/faq";

export const metadata: Metadata = {
  title: "CODE | WITH - D — Global Digital Innovation & Business Growth Studio",
  description:
    "Remote-first global studio engineering websites, custom software, AI agents, business automation, product design and digital growth systems. Building what's next.",
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <Intro />
      <Services />
      <PortfolioGrid />
      <WhyUs />
      <Audiences />
      <Process />
      <Faq />
      <Contact />
    </>
  );
}
