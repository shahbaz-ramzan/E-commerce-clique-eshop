"use client";

import { ShoppingCart, Search, FileText, MessageSquareText, ShieldCheck, LockKeyhole } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";

const services = [
  {
    icon: ShoppingCart,
    title: "Full Account Management",
    desc: "We handle everything — listings, orders, returns, reviews, pricing, and sales optimization — ensuring your store runs efficiently across all marketplaces.",
  },
  {
    icon: Search,
    title: "Product Research, Sourcing & Distributor Partnerships",
    desc: "We find high-demand, low-competition products and work directly with authentic distributors and wholesalers to provide reliable, high-quality inventory at competitive rates.",
  },
  {
    icon: FileText,
    title: "Listing Optimization",
    desc: "We create compelling, keyword-focused titles and descriptions that attract customers and drive conversions.",
  },
  {
    icon: MessageSquareText,
    title: "Sales Growth & Marketing Strategy",
    desc: "Through data-driven marketing, advertising campaigns, and strategic pricing, we help you boost visibility, conversion rates, and overall profitability.",
  },
  {
    icon: ShieldCheck,
    title: "Account Health & Policy Compliance",
    desc: "Our experts maintain full compliance with marketplace rules, monitor performance metrics, and take proactive steps to protect your account from policy violations or suspensions.",
  },
  {
    icon: LockKeyhole,
    title: "Category Ungating & Brand Approval",
    desc: "We help sellers get approved in restricted categories such as grocery, beauty, and toys — expanding your product range and market reach.",
  },
];

export function AboutCoreServices() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Our Core Services</h2>
        </Reveal>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.title}>
              <s.icon className="h-7 w-7 text-[var(--color-primary)]" />
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">{s.desc}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
