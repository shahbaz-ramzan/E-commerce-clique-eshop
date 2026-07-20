"use client";

import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { FloatingBlobs } from "@/components/motion/background-fx";

export function CTABanner() {
  return (
    <section className="relative px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-[var(--container-max)] overflow-hidden rounded-[var(--radius-xl)] bg-[image:var(--gradient-brand)] animate-gradient px-8 py-20 text-center shadow-[var(--shadow-glow)] sm:px-16">
          <FloatingBlobs />
          <div className="relative z-10">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Would you like to start a project with us?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              We help e-commerce sellers grow faster with complete account solutions — from product sourcing and listing optimization to sales, order, and performance management.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button variant="secondary" size="lg" className="bg-white text-[var(--color-primary)] hover:bg-white/90">
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Book a Meeting
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
