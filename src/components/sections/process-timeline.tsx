"use client";

import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const steps = [
  { step: "01", title: "Account Audit", desc: "We review your account health, listings, and marketplace compliance." },
  { step: "02", title: "Sourcing & Strategy", desc: "We source authentic products and build a listing and pricing strategy." },
  { step: "03", title: "Optimize & Manage", desc: "We optimize listings and manage orders, returns, and reviews daily." },
  { step: "04", title: "Grow & Scale", desc: "We monitor performance and scale your account across marketplaces." },
];

export function ProcessTimeline() {
  return (
    <section id="process" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Our process</Badge>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            A proven path to <span className="text-gradient">launch</span>
          </h2>
        </Reveal>

        <div className="relative mt-20 grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="absolute top-8 hidden h-px w-full bg-gradient-to-r from-transparent via-[var(--color-border-strong)] to-transparent md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.12} className="relative flex flex-col items-start">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: i * 0.12 }}
                className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[image:var(--gradient-brand)] text-lg font-semibold text-white shadow-[var(--shadow-glow)]"
              >
                {s.step}
              </motion.div>
              <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
