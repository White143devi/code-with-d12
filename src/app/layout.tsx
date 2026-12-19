import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFab from "@/components/layout/WhatsAppFab";
import Cursor from "@/components/layout/Cursor";
import Preloader from "@/components/layout/Preloader";

export const metadata: Metadata = {
  metadataBase: new URL("https://codewithd.studio"),
  title: {
    default: "CODE | WITH - D — Building What's Next",
    template: "%s | CODE | WITH - D",
  },
  description:
    "CODE | WITH - D is a remote-first global digital innovation studio. We engineer websites, custom software, AI agents, business automation, product design and digital growth systems that move businesses forward.",
  keywords: [
    "digital innovation agency",
    "AI agents development",
    "business automation agency",
    "custom software development",
    "SaaS development",
    "e-commerce development",
    "UI UX product design",
    "lead generation agency",
    "digital marketing agency",
    "remote global technology studio",
    "CODE WITH D",
  ],
  authors: [{ name: "CODE | WITH - D" }],
  creator: "CODE | WITH - D",
  publisher: "CODE | WITH - D",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "CODE | WITH - D",
    title: "CODE | WITH - D — Building What's Next",
    description:
      "Where intelligent technology meets extraordinary digital experiences. AI systems, software, automation, design and growth — delivered remotely worldwide.",
    images: [{ url: "/images/hero-abstract.svg", width: 1600, height: 900, alt: "CODE | WITH - D digital architecture" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CODE | WITH - D — Building What's Next",
    description:
      "Global digital innovation & business growth studio. AI, software, automation, design and growth.",
    images: ["/images/hero-abstract.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "CODE | WITH - D",
  slogan: "Building What's Next.",
  description:
    "Remote-first global digital innovation, software development, AI automation, product design and digital growth studio.",
  url: "https://codewithd.studio",
  telephone: "+91 93114 70789",
  areaServed: "Worldwide",
  knowsLanguage: ["en", "hi"],
  priceRange: "$$",
  serviceType: [
    "Website Development",
    "Software Development",
    "AI Agents & Intelligent Systems",
    "Business Automation",
    "Digital Media Marketing",
    "Lead Generation",
    "Product Design & UI/UX",
  ],
  availableChannel: {
    "@type": "ServiceChannel",
    servicePhone: { "@type": "ContactPoint", telephone: "+91-9311470789", contactType: "sales", areaServed: "WW" },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230a0a10'/%3E%3Cpath d='M14 20h14v5H20v14h8v5H14z' fill='%23ff5a1f'/%3E%3Cpath d='M40 20h10v24H40v-5h5V25h-5z' fill='%23f7f3ed'/%3E%3C/svg%3E"
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="bg-void text-warm antialiased">
        <Preloader />
        <Cursor />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
