import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { ServicesOverview } from "@/components/sections/services-overview";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { Features } from "@/components/sections/features";
import { Statistics } from "@/components/sections/statistics";
import { Portfolio } from "@/components/sections/portfolio";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { Team } from "@/components/sections/team";
import { CTABanner } from "@/components/sections/cta-banner";
import { Contact } from "@/components/sections/contact";
import { FAQS } from "@/lib/faq-data";

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Navbar />
      <main className="relative">
        <Hero />
        <TrustedBy />
        <ServicesOverview />
        <WhyChooseUs />
        <ProcessTimeline />
        <Features />
        <Statistics />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <Team />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
