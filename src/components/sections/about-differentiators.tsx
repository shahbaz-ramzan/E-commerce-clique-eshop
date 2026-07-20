"use client";

import { TrendingUp, ShieldCheck, BarChart3, MessageCircle, Wallet, Warehouse, Rocket } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

const points = [
  { icon: TrendingUp, title: "Proven Track Record", desc: "From zero feedback to 2,000+ verified positive reviews." },
  { icon: ShieldCheck, title: "100% Policy-Compliant Operations", desc: "Every action follows marketplace guidelines." },
  { icon: BarChart3, title: "Data-Driven Decisions", desc: "Measurable insights for sustainable growth." },
  { icon: MessageCircle, title: "Fast & Personalized Support", desc: "Responsive communication with dedicated managers." },
  { icon: Wallet, title: "Affordable Packages", desc: "Flexible pricing with guaranteed performance goals." },
  { icon: Warehouse, title: "Strong Supplier & Distributor Network", desc: "Partnerships that give you access to trusted, high-quality inventory." },
  { icon: Rocket, title: "All-in-One E-Commerce Expertise", desc: "Complete solutions across major marketplaces." },
];

export function AboutDifferentiators() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0 bg-mesh opacity-30" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <Badge>Why Clique eShop</Badge>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">What sets us apart</h2>
        </Reveal>

        <StaggerGroup className="mt-16 space-y-5">
          {points.map((p) => (
            <StaggerItem key={p.title}>
              <div className="flex items-start gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--overlay-subtle)] p-5">
                <p.icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]" />
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{p.desc}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
