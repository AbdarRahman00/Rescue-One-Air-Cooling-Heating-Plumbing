"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "cta" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center justify-center font-bold rounded-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer shadow-sm",
    {
      // Variants
      "bg-primary text-white hover:bg-primary-light focus-visible:ring-primary": variant === "primary",
      "bg-secondary text-white hover:bg-secondary-dark focus-visible:ring-secondary": variant === "secondary",
      "bg-cta-gradient text-white hover:opacity-95 shadow-md shadow-accent/20 focus-visible:ring-accent": variant === "cta",
      "border-2 border-primary text-primary bg-transparent hover:bg-slate-50 focus-visible:ring-primary": variant === "outline",
      "text-slate-700 bg-transparent hover:bg-slate-100 focus-visible:ring-slate-400": variant === "ghost",
      
      // Sizes
      "text-xs px-3 py-1.5": size === "sm",
      "text-sm px-5 py-2.5": size === "md",
      "text-base px-8 py-3.5": size === "lg",
    },
    className
  );

  if (href) {
    return (
      <Link href={href} className="contents">
        <motion.span
          className={baseClasses}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {children}
        </motion.span>
      </Link>
    );
  }

  return (
    <motion.button
      className={baseClasses}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
