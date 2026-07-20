"use client";

import { useRouter } from "next/navigation";
import { ShoppingCart, HeadsetIcon, Music2, Briefcase } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: ShoppingCart,
    title: "Amazon Account Management Services",
    points: [
      "Boost your sales with expert Amazon seller account management.",
      "We handle everything — product listings, order fulfillment, customer service, and account health.",
      "Work with authentic and verified suppliers.",
      "Get category ungating and product approvals.",
      "Improve visibility with SEO-optimized listings.",
      "Maintain top-rated account performance metrics.",
      "Check live performance anytime through Anydesk — real results, real clients.",
    ],
  },
  {
    icon: HeadsetIcon,
    title: "Walmart Seller Account Management",
    points: [
      "We provide complete Walmart account management services with proven results.",
      "Manage sales, returns, and customer service.",
      "Maintain excellent account health and compliance.",
      "Source products from trusted wholesale suppliers.",
      "Offer both full management and customized services.",
      "You can verify live running accounts anytime through Anydesk or TeamViewer.",
    ],
  },
  {
    icon: Music2,
    title: "TikTok Shop Management",
    points: [
      "Maximize your TikTok Shop growth with professional management.",
      "Full setup, optimization, and daily operations.",
      "Consistent sales with great account health.",
      "Already managing TikTok Shops with 78+ positive feedback ratings.",
      "Real results you can see live through Anydesk.",
      "Turn your TikTok Shop into a powerful sales channel with Clique eShop.",
    ],
  },
  {
    icon: Briefcase,
    title: "eBay Account Management & Optimization",
    points: [
      "We provide expert eBay seller account management with proven, real-world success.",
      "Starting from zero feedback, we successfully grew an eBay store to 2,254 positive feedbacks with a 99.8% customer satisfaction rating — all within one year.",
      "Optimize product listings for visibility and conversions.",
      "Handle order management, messages, and returns efficiently.",
      "Maintain Top Rated Seller standards and strong account health.",
      "Source items from authentic, reliable suppliers.",
    ],
  },
];

export function ServicesDetail() {
  const router = useRouter();

  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <StaggerGroup className="grid grid-cols-1 gap-16 sm:grid-cols-2">
          {services.map((s) => (
            <StaggerItem key={s.title} className="text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[var(--radius-lg)] bg-[image:var(--gradient-brand)] shadow-[var(--shadow-glow)]">
                <s.icon className="h-9 w-9 text-white" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--color-fg-muted)]">
                {s.points.join(" ")}
              </p>
              <Button variant="outline" className="mt-6" onClick={() => router.push("/#contact")}>
                Explore More
              </Button>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
