import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ServicesHero } from "@/components/sections/services-hero";
import { ServicesDetail } from "@/components/sections/services-detail";
import { ServicesWhyChoose } from "@/components/sections/services-why-choose";
import { CTABanner } from "@/components/sections/cta-banner";
import { breadcrumbSchema, SITE_URL } from "@/lib/seo";

const title = "Services — Clique eShop";
const description = "Professional Amazon, Walmart, TikTok Shop, and eBay account management services from Clique eShop.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services" },
  twitter: { title, description },
};

const breadcrumbJsonLd = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "E-commerce account management",
  provider: {
    "@type": "ProfessionalService",
    name: "Clique eShop",
    url: SITE_URL,
  },
  areaServed: "US",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Marketplace Account Management",
    itemListElement: [
      "Amazon Account Management Services",
      "Walmart Seller Account Management",
      "TikTok Shop Management",
      "eBay Account Management & Optimization",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export default function Services() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <Navbar />
      <main className="relative">
        <ServicesHero />
        <ServicesDetail />
        <ServicesWhyChoose />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
