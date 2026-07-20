"use client";

import { MessageCircle, Briefcase } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const team = [
  { name: "Alex Rivera", role: "Founder & CEO" },
  { name: "Morgan Lee", role: "Amazon Account Manager" },
  { name: "Jamie Chen", role: "Walmart & TikTok Shop Manager" },
  { name: "Taylor Kim", role: "Sourcing & Listings Lead" },
];

export function Team() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Our team</Badge>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">
            Meet the people <span className="text-gradient">behind it</span>
          </h2>
        </Reveal>

        <StaggerGroup className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {team.map((member) => (
            <StaggerItem key={member.name}>
              <motion.div whileHover={{ y: -6 }} className="group text-center">
                <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-[var(--radius-lg)] bg-[image:var(--gradient-brand)] opacity-90 transition-opacity group-hover:opacity-100">
                  <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                      <MessageCircle className="h-4 w-4 text-white" />
                    </a>
                    <a href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                      <Briefcase className="h-4 w-4 text-white" />
                    </a>
                  </div>
                </div>
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="text-sm text-[var(--color-fg-muted)]">{member.role}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
