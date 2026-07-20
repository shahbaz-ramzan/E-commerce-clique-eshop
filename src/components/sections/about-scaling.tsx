"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function AboutScaling() {
  const router = useRouter();

  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal direction="left">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Start Scaling Today</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--color-fg-muted)]">
              Whether you&apos;re launching your first store or managing a multi-platform brand, Clique eShop
              provides the expertise, tools, distributor connections, and strategies you need to scale with
              confidence. Experience transparency, professionalism, and measurable success — all under one roof.
            </p>
            <Button size="lg" className="mt-10" onClick={() => router.push("/#contact")}>
              Book a Meeting
            </Button>
          </Reveal>

          <Reveal direction="right" className="relative aspect-square overflow-hidden rounded-[var(--radius-xl)]">
            <Image
              src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1000&q=80"
              alt="Seller dashboard workspace"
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
