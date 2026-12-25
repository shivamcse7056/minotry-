import React from "react";
import { cn } from "@/utils/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  subtle?: boolean;
}

const PADDING_MAP = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function Card({
  padding = "md",
  subtle = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border transition-colors",
        subtle
          ? "border-ink/10 bg-ink/[0.025]"
          : "border-ink/12 bg-surface shadow-sm shadow-ink/[0.03]",
        PADDING_MAP[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
