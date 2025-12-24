"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

type ButtonSize = "default" | "sm" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const baseClasses =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-white dark:ring-offset-neutral-950";

const variantClasses: Record<ButtonVariant, string> = {
  /** Primary (Emerald) */
  default:
    `
    bg-emerald-600 text-white
    hover:bg-emerald-700
    focus-visible:ring-emerald-600
    dark:bg-emerald-500 dark:text-neutral-950
    dark:hover:bg-emerald-600
    dark:focus-visible:ring-emerald-500
    `,

  /** Destructive */
  destructive:
    `
    bg-red-600 text-white
    hover:bg-red-700
    focus-visible:ring-red-600
    dark:bg-red-500 dark:hover:bg-red-600
    dark:focus-visible:ring-red-500
    `,

  /** Outline */
  outline:
    `
    border border-neutral-300 bg-white text-neutral-900
    hover:bg-neutral-100
    focus-visible:ring-neutral-400
    dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100
    dark:hover:bg-neutral-800
    dark:focus-visible:ring-neutral-600
    `,

  /** Secondary */
  secondary:
    `
    bg-neutral-100 text-neutral-900
    hover:bg-neutral-200
    focus-visible:ring-neutral-400
    dark:bg-neutral-800 dark:text-neutral-100
    dark:hover:bg-neutral-700
    dark:focus-visible:ring-neutral-600
    `,

  /** Ghost */
  ghost:
    `
    text-neutral-900
    hover:bg-neutral-100
    focus-visible:ring-neutral-400
    dark:text-neutral-100 dark:hover:bg-neutral-800
    dark:focus-visible:ring-neutral-600
    `,

  /** Link */
  link:
    `
    text-emerald-600 underline-offset-4 hover:underline
    dark:text-emerald-400
    `,
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "h-10 px-4 py-2",
  sm: "h-9 px-3 rounded-md",
  lg: "h-11 px-8 rounded-md",
  icon: "h-10 w-10",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
