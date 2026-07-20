"use client";

import { Sparkles, Gauge, LockKeyhole, Workflow, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

const features = [
  { icon: Gauge, title: "Account health monitoring", desc: "We track account health, metrics, and marketplace policy compliance in real time." },
  { icon: Workflow, title: "Order & inventory management", desc: "We handle orders, returns, and inventory so your store runs smoothly every day." },
  { icon: LockKeyhole, title: "Compliance & ungating", desc: "We keep your accounts compliant and assist with category ungating when needed." },
  { icon: Sparkles, title: "Smart product sourcing", desc: "We identify high-demand, low-competition products through verified suppliers." },
];

const checklist = [
  { label: "Listings optimized", value: "48/48" },
  { label: "Orders fulfilled on time", value: "100%" },
  { label: "Category ungating", value: "Approved" },
];

export function Features() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal direction="right" className="order-2 lg:order-1">
            <div className="animated-border relative overflow-hidden rounded-[var(--radius-xl)] glass-strong p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                <p className="text-sm font-semibold">Account Overview</p>
                <Badge className="text-[10px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-success)] animate-pulse-glow" />
                  Live
                </Badge>
              </div>

              <div className="mt-6 flex items-center gap-5">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[image:var(--gradient-brand)] shadow-[var(--shadow-glow)]">
                  <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-[var(--color-bg-elevated)]">
                    <span className="text-xl font-semibold">98%</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold">Account Health Score</p>
                  <p className="mt-1 text-sm text-[var(--color-fg-muted)]">Excellent — fully compliant across all marketplaces.</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {checklist.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--overlay-subtle)] px-4 py-3"
                  >
                    <span className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" />
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-[var(--color-fg-muted)]">{item.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal direction="left">
              <Badge>Platform features</Badge>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
                Full-service account <span className="text-gradient">management</span>
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 space-y-6">
              {features.map((f) => (
                <StaggerItem key={f.title} direction="left">
                  <div className="flex gap-4 rounded-[var(--radius-md)] p-2 transition-colors hover:bg-[var(--overlay-subtle)]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--overlay-soft)]">
                      <f.icon className="h-5 w-5 text-[var(--color-primary)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{f.title}</h3>
                      <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{f.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
