import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card = ({ className, hoverable = false, ...props }: CardProps) => (
  <div
    className={cn(
      "rounded-2xl border border-slate-200/80 bg-white shadow-sm",
      hoverable && "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
      className,
    )}
    {...props}
  />
);
