import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AboutMission } from "@/components/sections/about-mission";
import { AboutCoreServices } from "@/components/sections/about-core-services";
import { AboutDifferentiators } from "@/components/sections/about-differentiators";
import { AboutScaling } from "@/components/sections/about-scaling";
import { CTABanner } from "@/components/sections/cta-banner";
import { breadcrumbSchema } from "@/lib/seo";

const title = "About Us — Clique eShop";
const description = "Learn how Clique eShop helps e-commerce sellers grow across Amazon, Walmart, TikTok Shop, and eBay.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about-us" },
  openGraph: { title, description, url: "/about-us" },
  twitter: { title, description },
};

const breadcrumbJsonLd = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
]);

export default function AboutUs() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Navbar />
      <main className="relative pt-32">
        <AboutMission />
        <AboutCoreServices />
        <AboutDifferentiators />
        <AboutScaling />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
