import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "green" | "blue" | "blue-soft" | "neutral" | "amber";

const tones: Record<Tone, string> = {
  green: "bg-brand-soft text-brand-strong",
  blue: "bg-blue-dark text-white",
  "blue-soft": "bg-blue-soft text-blue-mid",
  neutral: "bg-surface-muted text-ink-soft",
  amber: "bg-amber-100 text-amber-700",
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
