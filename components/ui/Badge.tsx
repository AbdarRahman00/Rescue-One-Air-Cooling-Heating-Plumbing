import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "accent" | "success" | "outline";
}

export default function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wider transition-colors border",
        {
          "bg-primary text-white border-transparent": variant === "default",
          "bg-secondary text-white border-transparent": variant === "secondary",
          "bg-accent text-primary border-transparent": variant === "accent",
          "bg-emerald-50 text-emerald-700 border-emerald-200": variant === "success",
          "text-slate-700 border-slate-300 bg-transparent": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}
