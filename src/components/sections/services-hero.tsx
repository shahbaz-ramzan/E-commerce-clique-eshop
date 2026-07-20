"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function ServicesHero() {
  const router = useRouter();

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1800&q=80"
        alt="E-commerce analytics dashboard"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/65" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-28 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">Services</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            Contact us today to grow your online business with professional e-commerce account management.
          </p>
          <Button size="lg" className="mt-10" onClick={() => router.push("/#contact")}>
            Get a Free Consultation <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
