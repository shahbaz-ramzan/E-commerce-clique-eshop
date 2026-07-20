"use client";

import Image from "next/image";
import { ArrowUpRight, ShoppingCart, Store, Music2, Briefcase } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/badge";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Amazon Store Turnaround",
    category: "Amazon",
    icon: ShoppingCart,
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80",
  },
  {
    title: "Walmart Seller Growth",
    category: "Walmart",
    icon: Store,
    image: "https://images.unsplash.com/photo-1601598851547-4302969d0614?w=1200&q=80",
  },
  {
    title: "TikTok Shop Launch",
    category: "TikTok Shop",
    icon: Music2,
    image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1200&q=80",
  },
  {
    title: "eBay Account Optimization",
    category: "eBay",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&q=80",
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Success stories</Badge>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            Accounts that <span className="text-gradient">drive results</span>
          </h2>
        </Reveal>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <StaggerItem key={p.title}>
              <motion.div
                whileHover="hover"
                className="group relative overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)]"
              >
                <div className="relative h-72 w-full overflow-hidden">
                  <motion.div variants={{ hover: { scale: 1.08 } }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
                  <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[image:var(--gradient-brand)] shadow-[var(--shadow-glow)]">
                    <p.icon className="h-5 w-5 text-white" />
                  </div>
                </div>

                <motion.div
                  variants={{ hover: { y: -4 } }}
                  className="absolute inset-x-0 bottom-0 glass-strong m-4 rounded-[var(--radius-lg)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <Tag>{p.category}</Tag>
                      <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                    </div>
                    <motion.span
                      variants={{ hover: { rotate: 45, scale: 1.1 } }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--overlay-strong)]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.span>
                  </div>
                </motion.div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
