import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, hover = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl border backdrop-blur-md shadow-card transition-all duration-300",
          "bg-white/70 border-[var(--glass-border)]",
          hover && "hover:shadow-lg hover:scale-[1.02] hover:bg-white/80",
          "dark:bg-card/70 dark:border-[var(--glass-border)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";

export { GlassCard };
