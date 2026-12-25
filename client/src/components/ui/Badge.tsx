import React from "react";
import { cn } from "@/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "solid" | "outline" | "neutral";
}

const BADGE_CLASSES = {
  primary: "bg-primary/12 text-primary border border-primary/20",
  solid: "bg-primary text-surface border border-primary",
  outline: "bg-surface text-ink/75 border border-ink/20",
  neutral: "bg-ink/8 text-ink/80 border border-ink/10",
};

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-tight whitespace-nowrap",
        BADGE_CLASSES[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
