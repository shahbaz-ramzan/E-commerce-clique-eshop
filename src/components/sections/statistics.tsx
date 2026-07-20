import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Badge } from "@/components/ui/badge";

const stats = [
  { value: 100, suffix: "+", label: "Satisfied clients" },
  { value: 1, suffix: "M", prefix: "$", label: "Revenue driven" },
  { value: 3, suffix: "+", label: "Combined years" },
  { value: 4, suffix: "", label: "Marketplaces served" },
];

export function Statistics() {
  return (
    <section className="relative overflow-hidden border-y border-[var(--color-border)] py-24">
      <div className="absolute inset-0 bg-mesh opacity-25" />
      <div className="relative mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <Badge>By the numbers</Badge>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">Results that speak for themselves</h2>
        </Reveal>

        <StaggerGroup className="mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="text-center">
              <p className="text-4xl font-semibold text-gradient sm:text-5xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} prefix={s.prefix} />
              </p>
              <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{s.label}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
