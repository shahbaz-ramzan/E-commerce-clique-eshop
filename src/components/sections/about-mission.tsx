import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";

export function AboutMission() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Our mission is simple</h1>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal direction="right" className="relative aspect-4/3 overflow-hidden rounded-[var(--radius-xl)]">
            <Image
              src="https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1200&q=80"
              alt="Clique eShop team at work"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal direction="left">
            <Badge>About Clique eShop</Badge>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-4xl">
              Transparency <span className="text-gradient">You Can Trust</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-fg-muted)]">
              Clique eShop was founded to give e-commerce sellers a partner they can rely on — one that treats
              every account like its own. We combine hands-on account management with authentic sourcing and
              data-driven strategy so sellers on Amazon, Walmart, TikTok Shop, and eBay can grow without the
              guesswork.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--color-fg-muted)]">
              Every client gets full visibility into the work being done on their account, with real-time access
              and honest reporting at every step.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
