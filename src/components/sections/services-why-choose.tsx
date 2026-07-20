"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const points = [
  "Proven success on Amazon, Walmart, TikTok Shop, and eBay",
  "100% authentic suppliers and verified sourcing",
  "Transparent work — check live progress anytime via Anydesk or TeamViewer",
  "Long-term client partnerships and real, measurable growth",
];

export function ServicesWhyChoose() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal direction="left">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Why Choose Clique eShop?</h2>
            <ul className="mt-10 space-y-5">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-fg)] text-[var(--color-bg)]">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-[var(--color-fg-muted)]">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal direction="right" className="relative aspect-4/3 overflow-hidden rounded-[var(--radius-xl)]">
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
              alt="Marketing and advertising dashboard"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
