"use client";

import { ButtonHTMLAttributes, forwardRef, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "text-white shadow-[var(--shadow-glow)] bg-[image:var(--gradient-brand)] bg-size-[200%_200%] hover:bg-[position:100%_50%]",
  secondary: "bg-[var(--color-surface)] text-(--color-fg) border border-[var(--color-border-strong)] hover:bg-[var(--color-surface-2)]",
  outline: "bg-transparent border border-[var(--color-border-strong)] text-(--color-fg) hover:bg-[var(--overlay-soft)]",
  ghost: "bg-transparent text-(--color-fg-muted) hover:text-(--color-fg) hover:bg-[var(--overlay-soft)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, onClick, ...props }, ref) => {
    const rippleHost = useRef<HTMLSpanElement>(null);

    function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
      const host = rippleHost.current;
      if (host) {
        const rect = host.getBoundingClientRect();
        const ripple = document.createElement("span");
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        ripple.className =
          "absolute rounded-full bg-white/30 pointer-events-none animate-[ripple_600ms_ease-out]";
        host.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      }
      onClick?.(e);
    }

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        onClick={handleClick}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium",
          "transition-colors duration-300 ease-[var(--ease-soft)] cursor-pointer select-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
          "disabled:opacity-50 disabled:pointer-events-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- framer-motion's HTMLMotionProps conflicts with native button event types (e.g. onDrag)
        {...(props as any)}
      >
        <span ref={rippleHost} className="absolute inset-0 overflow-hidden rounded-full" />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.button>
    );
  }
);
Button.displayName = "Button";
