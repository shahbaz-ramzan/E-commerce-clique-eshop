import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  glow = false,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--overlay-soft)] px-3 py-1 text-xs font-medium text-[var(--color-fg-muted)]",
        glow && "shadow-[0_0_20px_-4px_var(--color-primary)]",
        className
      )}
    >
      {children}
    </span>
  );
}

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-[var(--color-surface-2)] px-2 py-0.5 text-xs font-medium text-[var(--color-fg-muted)]",
        className
      )}
    >
      {children}
    </span>
  );
}
