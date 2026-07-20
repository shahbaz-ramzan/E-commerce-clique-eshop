"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

const testimonials = [
  {
    quote: "Clique eShop took over our Amazon account and turned it around within weeks — sales and account health both improved fast.",
    name: "Jordan Avery",
    role: "Amazon Seller",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&h=100&fit=crop&q=80",
  },
  {
    quote: "Their team handles our Walmart listings and orders end-to-end. Transparent, reliable, and easy to work with.",
    name: "Sam Rivera",
    role: "Walmart Seller",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&q=80",
  },
  {
    quote: "From product sourcing to TikTok Shop management, Clique eShop has been a true growth partner for our store.",
    name: "Casey Morgan",
    role: "eBay & TikTok Shop Seller",
    avatar: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=100&h=100&fit=crop&q=80",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <Badge>Testimonials</Badge>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            Loved by <span className="text-gradient">our sellers</span>
          </h2>
        </Reveal>

        <div className="animated-border glass-strong relative mt-16 overflow-hidden rounded-[var(--radius-xl)] p-8 sm:p-12">
          <Quote className="h-10 w-10 text-[var(--color-primary)] opacity-40" />

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -24, filter: "blur(6px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[var(--color-warning)] text-[var(--color-warning)]" />
                ))}
              </div>
              <p className="mt-4 text-xl leading-relaxed sm:text-2xl">&ldquo;{active.quote}&rdquo;</p>
              <div className="mt-8 flex items-center gap-4">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                  <Image src={active.avatar} alt={active.name} fill sizes="48px" className="object-cover" />
                </span>
                <div>
                  <p className="font-semibold">{active.name}</p>
                  <p className="text-sm text-[var(--color-fg-muted)]">{active.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-[var(--color-primary)]" : "w-1.5 bg-[var(--color-border-strong)]"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-strong)] transition-colors hover:bg-[var(--overlay-soft)]"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-strong)] transition-colors hover:bg-[var(--overlay-soft)]"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
