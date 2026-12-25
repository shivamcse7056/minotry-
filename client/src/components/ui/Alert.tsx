import React from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/utils/cn";

export interface AlertProps {
  variant?: "primary" | "info" | "emphasis";
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const STYLES = {
  primary: {
    container: "border-primary/25 bg-primary/[0.08] text-ink",
    icon: <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />,
  },
  info: {
    container: "border-ink/15 bg-ink/[0.04] text-ink",
    icon: <Info className="h-4 w-4 text-ink/70 shrink-0 mt-0.5" />,
  },
  emphasis: {
    container: "border-ink/35 bg-ink/[0.07] text-ink",
    icon: <AlertCircle className="h-4 w-4 text-ink shrink-0 mt-0.5" />,
  },
};

export function Alert({
  variant = "info",
  title,
  children,
  className,
}: AlertProps) {
  const style = STYLES[variant];

  return (
    <div
      role={variant === "emphasis" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm leading-relaxed",
        style.container,
        className
      )}
    >
      {style.icon}
      <div className="min-w-0 flex-1">
        {title && <p className="font-semibold text-ink mb-0.5">{title}</p>}
        <div className="text-ink/80">{children}</div>
      </div>
    </div>
  );
}
