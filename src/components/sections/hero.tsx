"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, PlayCircle, ChevronDown, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AuroraBackground, GridOverlay } from "@/components/motion/background-fx";

const AVATARS = [
  "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80",
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  const headline = "How can we help you?".split(" ");

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20"
    >
      <AuroraBackground />
      <GridOverlay />
      <div className="absolute inset-0 bg-mesh opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--color-bg)]" />

      <div className="relative z-10 mx-auto grid max-w-[var(--container-max)] gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col items-start justify-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge glow>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-success)] animate-pulse-glow" />
              Your trusted partner for Amazon, Walmart, TikTok Shop &amp; eBay
            </Badge>
          </motion.div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            {headline.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`mr-3 inline-block ${i >= 2 && i <= 3 ? "text-gradient" : ""}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 max-w-md text-lg text-[var(--color-fg-muted)]"
          >
            We help e-commerce sellers grow faster with complete account solutions — from product sourcing and listing optimization to sales, order, and performance management.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button size="lg">
              About Us <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">
              <PlayCircle className="h-4 w-4" /> Get a Quote
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-12 flex items-center gap-4 text-xs text-[var(--color-fg-subtle)]"
          >
            <div className="flex -space-x-3">
              {AVATARS.map((src, i) => (
                <span key={src} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[var(--color-bg)]">
                  <Image src={src} alt="" fill sizes="32px" className="object-cover" />
                </span>
              ))}
            </div>
            Trusted by 100+ satisfied sellers
          </motion.div>
        </div>

        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1200 }}
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:flex lg:items-center lg:justify-center"
        >
          <div className="animated-border glass-strong relative w-full max-w-md rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-lg)]">
            <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[var(--color-danger)]/70" />
                <span className="h-3 w-3 rounded-full bg-[var(--color-warning)]/70" />
                <span className="h-3 w-3 rounded-full bg-[var(--color-success)]/70" />
              </div>
              <Badge className="text-[10px]">Live dashboard</Badge>
            </div>

            <div className="mt-6 space-y-5">
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--overlay-subtle)] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-[var(--color-fg-subtle)]">Revenue this month</p>
                  <span className="flex items-center gap-1 rounded-full bg-[var(--color-success)]/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--color-success)]">
                    <TrendingUp className="h-3 w-3" /> +18%
                  </span>
                </div>
                <p className="mt-1 text-2xl font-semibold">$84,210</p>

                <svg viewBox="0 0 240 64" className="mt-3 h-16 w-full overflow-visible" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="heroRevenueFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M0,48 L24,42 L48,46 L72,30 L96,34 L120,20 L144,26 L168,14 L192,18 L216,8 L240,12 L240,64 L0,64 Z"
                    fill="url(#heroRevenueFill)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                  />
                  <motion.path
                    d="M0,48 L24,42 L48,46 L72,30 L96,34 L120,20 L144,26 L168,14 L192,18 L216,8 L240,12"
                    fill="none"
                    stroke="var(--color-primary-3)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {["Clients", "Revenue Driven", "Years", "Marketplaces"].map((label, i) => (
                  <div key={label} className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--overlay-subtle)] p-3">
                    <p className="text-[10px] text-[var(--color-fg-subtle)]">{label}</p>
                    <p className="mt-1 text-lg font-semibold">{["100+", "$1M", "3+", "4"][i]}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-[10px] text-[var(--color-fg-subtle)]">Weekly order volume</p>
                <div className="mt-2 flex h-16 items-end gap-1.5">
                  {[40, 65, 45, 80, 60, 95, 70, 50, 85, 100, 75, 90].map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.8 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="flex-1 rounded-full bg-gradient-to-t from-[var(--color-primary)] to-[var(--color-primary-2)]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -top-8 -left-10 z-20 rounded-[var(--radius-md)] px-4 py-3 shadow-[var(--shadow-md)]"
          >
            <p className="text-[10px] text-[var(--color-fg-subtle)]">New order</p>
            <p className="text-sm font-semibold text-[var(--color-success)]">Amazon +$1,204.00</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -right-8 -bottom-8 z-20 rounded-[var(--radius-md)] px-4 py-3 shadow-[var(--shadow-md)]"
          >
            <p className="text-[10px] text-[var(--color-fg-subtle)]">Account Health</p>
            <p className="text-sm font-semibold">Excellent</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          <ChevronDown className="h-5 w-5 text-[var(--color-fg-subtle)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
