"use client";

import { cn } from "@/lib/utils";

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div className="absolute -top-1/3 left-1/4 h-[60vw] w-[60vw] rounded-full bg-[var(--color-primary)]/14 blur-[120px] animate-aurora" />
      <div className="absolute top-1/4 right-1/4 h-[50vw] w-[50vw] rounded-full bg-[var(--color-primary-3)]/12 blur-[120px] animate-aurora [animation-delay:-6s]" />
      <div className="absolute bottom-0 left-1/3 h-[45vw] w-[45vw] rounded-full bg-[var(--color-accent)]/10 blur-[120px] animate-aurora [animation-delay:-12s]" />
    </div>
  );
}

export function FloatingBlobs({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      <div className="absolute top-10 left-[8%] h-24 w-24 rounded-[40%] bg-gradient-to-br from-[var(--color-primary)]/40 to-transparent blur-2xl animate-float" />
      <div className="absolute top-1/2 right-[10%] h-32 w-32 rounded-[45%] bg-gradient-to-br from-[var(--color-primary-3)]/30 to-transparent blur-2xl animate-float-slow" />
      <div className="absolute bottom-10 left-1/3 h-20 w-20 rounded-[35%] bg-gradient-to-br from-[var(--color-accent)]/30 to-transparent blur-2xl animate-float [animation-delay:-3s]" />
    </div>
  );
}

export function GridOverlay({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]",
        className
      )}
      aria-hidden
    />
  );
}

export function NoiseOverlay({ className }: { className?: string }) {
  return <div className={cn("noise pointer-events-none absolute inset-0", className)} aria-hidden />;
}
