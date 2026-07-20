import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <span
      className={cn("relative shrink-0 overflow-hidden rounded-full shadow-[var(--shadow-glow)]", className)}
      style={{ width: size, height: size }}
    >
      <Image src="/logo.png" alt="" fill sizes={`${size}px`} className="object-cover" priority />
    </span>
  );
}
