"use client";

import React, { useId } from "react";
import { cn } from "@/utils/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightSlot?: React.ReactNode;
}

export const Input = React.memo(
  React.forwardRef<HTMLInputElement, InputProps>(function Input(
    { label, error, hint, leftIcon, rightSlot, className, id, ...props },
    ref
  ) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-ink/85 select-none"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span
              className="pointer-events-none absolute left-3.5 flex items-center text-ink/45"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            className={cn(
              "w-full min-h-[48px] rounded-xl border bg-surface px-4 text-base sm:text-[15px] text-ink placeholder:text-ink/40 transition-colors duration-150",
              leftIcon ? "pl-11" : undefined,
              rightSlot ? "pr-12" : undefined,
              error
                ? "border-ink bg-ink/[0.03] focus:border-ink"
                : "border-ink/15 hover:border-ink/30 focus:border-primary",
              "disabled:cursor-not-allowed disabled:opacity-60",
              className
            )}
            {...props}
          />

          {rightSlot && (
            <div className="absolute right-2 flex items-center">{rightSlot}</div>
          )}
        </div>

        {error ? (
          <p id={errorId} role="alert" className="text-xs font-medium text-ink/85 flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-ink shrink-0" aria-hidden="true" />
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-xs text-ink/55">
            {hint}
          </p>
        ) : null}
      </div>
    );
  })
);
