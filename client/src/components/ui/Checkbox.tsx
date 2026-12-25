"use client";

import React, { useId } from "react";
import { Check } from "lucide-react";
import { cn } from "@/utils/cn";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export const Checkbox = React.memo(function Checkbox({
  label,
  className,
  checked,
  id,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;

  return (
    <label
      htmlFor={checkboxId}
      className={cn(
        "inline-flex items-center gap-2.5 text-sm text-ink/80 cursor-pointer select-none",
        className
      )}
    >
      <span className="relative flex h-[18px] w-[18px] shrink-0 items-center justify-center">
        <input
          id={checkboxId}
          type="checkbox"
          checked={checked}
          className="peer sr-only"
          {...props}
        />
        <span className="h-[18px] w-[18px] rounded-md border border-ink/25 bg-surface transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40" />
        <Check
          className="pointer-events-none absolute h-3 w-3 text-surface opacity-0 transition-opacity peer-checked:opacity-100"
          strokeWidth={3}
          aria-hidden="true"
        />
      </span>
      <span>{label}</span>
    </label>
  );
});
