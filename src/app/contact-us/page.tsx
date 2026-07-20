import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContactHero } from "@/components/sections/contact-hero";
import { ContactMain } from "@/components/sections/contact-main";
import { CTABanner } from "@/components/sections/cta-banner";
import { breadcrumbSchema } from "@/lib/seo";

const title = "Contact Us — Clique eShop";
const description = "Get in touch with Clique eShop for a free consultation on Amazon, Walmart, TikTok Shop, and eBay account management.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact-us" },
  openGraph: { title, description, url: "/contact-us" },
  twitter: { title, description },
};

const breadcrumbJsonLd = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact-us" },
]);

export default function ContactUs() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Navbar />
      <main className="relative">
        <ContactHero />
        <ContactMain />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
