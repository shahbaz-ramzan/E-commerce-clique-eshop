import { Reveal } from "@/components/motion/reveal";

const logos = ["Amazon", "Walmart", "TikTok Shop", "eBay"];

export function TrustedBy() {
  return (
    <section className="relative border-y border-[var(--color-border)] bg-[var(--color-bg-elevated)] py-14">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-xs font-medium uppercase tracking-widest text-[var(--color-fg-subtle)]">
            Managing seller accounts on
          </p>
        </Reveal>
      </div>

      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max gap-16 animate-marquee">
          {[...logos, ...logos].map((logo, i) => (
            <span
              key={i}
              className="flex items-center text-2xl font-semibold tracking-tight text-[var(--color-fg-subtle)] opacity-60 transition-opacity hover:opacity-100"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
