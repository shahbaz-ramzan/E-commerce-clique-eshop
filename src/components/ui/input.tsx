"use client";

import { InputHTMLAttributes, TextareaHTMLAttributes, useId, useState } from "react";
import { cn } from "@/lib/utils";

interface FieldWrapperProps {
  label: string;
  error?: string;
  success?: boolean;
}

export function TextField({
  label,
  error,
  success,
  className,
  ...props
}: FieldWrapperProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState(props.defaultValue ?? "");
  const filled = String(value ?? "").length > 0;

  return (
    <div className="relative">
      <input
        id={id}
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        onChange={(e) => {
          setValue(e.target.value);
          props.onChange?.(e);
        }}
        className={cn(
          "peer w-full rounded-[var(--radius-md)] border bg-[var(--overlay-subtle)] px-4 pt-5 pb-2 text-sm text-[var(--color-fg)] outline-none transition-all duration-300",
          "border-[var(--color-border-strong)] focus:border-[var(--color-primary)] focus:bg-[var(--overlay-medium)] focus:shadow-[0_0_0_4px_rgba(47,102,144,0.15)]",
          error && "border-[var(--color-danger)] focus:border-[var(--color-danger)] focus:shadow-[0_0_0_4px_rgba(248,113,113,0.15)]",
          success && "border-[var(--color-success)]",
          className
        )}
      />
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-4 text-[var(--color-fg-subtle)] transition-all duration-300 ease-[var(--ease-soft)]",
          focused || filled ? "top-1.5 text-[10px] text-[var(--color-primary)]" : "top-3.5 text-sm"
        )}
      >
        {label}
      </label>
      {error && <p className="mt-1.5 text-xs text-[var(--color-danger)]">{error}</p>}
    </div>
  );
}

export function TextAreaField({
  label,
  error,
  className,
  ...props
}: FieldWrapperProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState(props.defaultValue ?? "");
  const filled = String(value ?? "").length > 0;

  return (
    <div className="relative">
      <textarea
        id={id}
        rows={4}
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        onChange={(e) => {
          setValue(e.target.value);
          props.onChange?.(e);
        }}
        className={cn(
          "peer w-full resize-none rounded-[var(--radius-md)] border bg-[var(--overlay-subtle)] px-4 pt-6 pb-2 text-sm text-[var(--color-fg)] outline-none transition-all duration-300",
          "border-[var(--color-border-strong)] focus:border-[var(--color-primary)] focus:bg-[var(--overlay-medium)] focus:shadow-[0_0_0_4px_rgba(47,102,144,0.15)]",
          error && "border-[var(--color-danger)]",
          className
        )}
      />
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-4 text-[var(--color-fg-subtle)] transition-all duration-300 ease-[var(--ease-soft)]",
          focused || filled ? "top-1.5 text-[10px] text-[var(--color-primary)]" : "top-3.5 text-sm"
        )}
      >
        {label}
      </label>
      {error && <p className="mt-1.5 text-xs text-[var(--color-danger)]">{error}</p>}
    </div>
  );
}
