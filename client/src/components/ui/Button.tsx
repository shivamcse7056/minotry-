"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "ghostLight"
  | "surface"
  | "ink";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-surface hover:bg-primary/90 active:bg-primary/85 shadow-sm shadow-primary/20",
  ink: "bg-ink text-surface hover:bg-ink/90 active:bg-ink/85 shadow-sm shadow-ink/15",
  surface:
    "bg-surface text-ink hover:bg-surface/90 active:bg-surface/85 shadow-md shadow-ink/15",
  secondary:
    "bg-primary/10 text-primary hover:bg-primary/15 active:bg-primary/20",
  outline:
    "border border-ink/20 bg-surface text-ink hover:bg-ink/5 active:bg-ink/10",
  ghost:
    "bg-transparent text-ink/75 hover:bg-ink/5 hover:text-ink active:bg-ink/10",
  ghostLight:
    "border border-surface/35 bg-transparent text-surface hover:bg-surface/15 active:bg-surface/20",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[38px] px-3.5 text-sm rounded-lg gap-1.5",
  md: "min-h-[46px] px-5 text-sm sm:text-[15px] rounded-xl gap-2",
  lg: "min-h-[50px] px-6 text-[15px] rounded-xl gap-2.5",
};

export const Button = React.memo(function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-150 cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-55",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
});
