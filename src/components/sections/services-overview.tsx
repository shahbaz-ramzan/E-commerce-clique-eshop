"use client";

import { ShoppingCart, Store, Video, Boxes, Search, FileText, ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";

const services = [
  {
    icon: ShoppingCart,
    title: "Amazon Account Management",
    desc: "Boost your sales with expert Amazon seller account management.",
  },
  {
    icon: Store,
    title: "Walmart Seller Account Management",
    desc: "We provide complete Walmart account management services with proven results.",
  },
  {
    icon: Video,
    title: "TikTok Shop Management",
    desc: "Maximize your TikTok Shop growth with professional management.",
  },
  {
    icon: Boxes,
    title: "eBay Account Management & Optimization",
    desc: "Full eBay account oversight, listing optimization, and sales performance management.",
  },
  {
    icon: Search,
    title: "Product Research & Sourcing",
    desc: "We find high-demand, low-competition products and work directly with authentic distributors and wholesalers.",
  },
  {
    icon: FileText,
    title: "Listing Optimization",
    desc: "We create compelling, keyword-focused titles and descriptions that attract customers and drive conversions.",
  },
];

export function ServicesOverview() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Services</Badge>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="mt-4 text-lg text-[var(--color-fg-muted)]">
            Our goal is to keep your accounts profitable, healthy, and fully compliant with marketplace policies.
          </p>
        </Reveal>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.title}>
              <GlassCard className="h-full">
                <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-[image:var(--gradient-brand)] shadow-[var(--shadow-glow)]">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-6 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">{service.desc}</p>
                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-primary)] transition-transform group-hover:translate-x-1"
                >
                  Learn more <ArrowUpRight className="h-4 w-4" />
                </a>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
