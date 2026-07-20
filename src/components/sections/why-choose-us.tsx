"use client";

import { Trophy, BadgeCheck, MonitorCheck, HeartHandshake } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

const points = [
  { icon: Trophy, title: "Proven success", desc: "Proven success on Amazon, Walmart, TikTok Shop, and eBay." },
  { icon: BadgeCheck, title: "Authentic sourcing", desc: "100% authentic suppliers and verified sourcing." },
  { icon: MonitorCheck, title: "Transparent work", desc: "Check live progress anytime via Anydesk or TeamViewer." },
  { icon: HeartHandshake, title: "Long-term partnerships", desc: "Long-term client partnerships and real, measurable growth." },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0 bg-mesh opacity-30" />
      <div className="relative mx-auto grid max-w-[var(--container-max)] gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal direction="left">
          <Badge>Why choose us</Badge>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            Why Choose <span className="text-gradient">Clique eShop?</span>
          </h2>
          <p className="mt-4 max-w-md text-lg text-[var(--color-fg-muted)]">
            We help e-commerce sellers grow faster with complete account solutions across every major marketplace.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:max-w-md">
            {[
              { value: "100+", label: "Satisfied Clients" },
              { value: "$1M", label: "Revenue Driven" },
              { value: "3+", label: "Combined Years" },
              { value: "4", label: "Marketplaces" },
            ].map((s) => (
              <div key={s.label} className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--overlay-subtle)] p-4">
                <p className="text-2xl font-semibold text-gradient">{s.value}</p>
                <p className="mt-1 text-xs text-[var(--color-fg-subtle)]">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {points.map((p) => (
            <StaggerItem key={p.title} direction="right">
              <div className="gradient-border h-full rounded-[var(--radius-lg)] bg-[var(--color-surface)] p-6 transition-transform duration-500 hover:-translate-y-1">
                <p.icon className="h-7 w-7 text-[var(--color-primary)]" />
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{p.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
