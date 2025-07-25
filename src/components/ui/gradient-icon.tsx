import React from 'react';
import { cn } from "@/lib/utils";
import { LucideIcon } from 'lucide-react';

interface GradientIconProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: LucideIcon;
  variant?: 'environmental' | 'financial' | 'community' | 'impact';
  size?: 'sm' | 'md' | 'lg';
}

const variantStyles = {
  environmental: {
    outer: 'from-env-primary via-env-secondary to-env-accent',
    inner: 'from-env-secondary via-env-accent to-env-primary',
    glow: 'shadow-env-primary/50',
    text: 'text-env-primary'
  },
  financial: {
    outer: 'from-fin-primary via-fin-secondary to-fin-accent',
    inner: 'from-fin-secondary via-fin-accent to-fin-primary',
    glow: 'shadow-fin-primary/50',
    text: 'text-fin-primary'
  },
  community: {
    outer: 'from-com-primary via-com-secondary to-com-accent',
    inner: 'from-com-secondary via-com-accent to-com-primary',
    glow: 'shadow-com-primary/50',
    text: 'text-com-primary'
  },
  impact: {
    outer: 'from-imp-primary via-imp-secondary to-imp-accent',
    inner: 'from-imp-secondary via-imp-accent to-imp-primary',
    glow: 'shadow-imp-primary/50',
    text: 'text-imp-primary'
  }
};

const sizeStyles = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16'
};

const iconSizes = {
  sm: 20,
  md: 28,
  lg: 36
};

export function GradientIcon({ 
  icon: Icon,
  variant = 'environmental',
  size = 'md',
  className,
  ...props 
}: GradientIconProps) {
  return (
    <div
      className={cn(
        "group relative",
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {/* Background glow effect */}
      <div 
        className={cn(
          "absolute inset-0 rounded-xl opacity-0 transition-all duration-500",
          "bg-gradient-to-br animate-gradient-cycle blur-lg",
          variantStyles[variant].outer,
          "shadow-glow-lg",
          variantStyles[variant].glow,
          "group-hover:opacity-75"
        )} 
      />

      {/* Main icon container */}
      <div
        className={cn(
          "absolute inset-0 rounded-xl overflow-hidden",
          "bg-gradient-to-br animate-gradient-cycle",
          variantStyles[variant].inner,
          "transition-all duration-300",
          "backdrop-blur-sm",
          "group-hover:scale-105",
        )}
      >
          {/* Content wrapper */}
          <div className="relative h-full w-full flex items-center justify-center">
            {/* Icon */}
            <Icon 
              size={iconSizes[size]}
              className={cn(
                "drop-shadow-lg transition-all duration-300",
                "text-white group-hover:scale-110",
                "group-hover:filter group-hover:brightness-110"
              )}
              strokeWidth={1.5}
            />

            {/* Shine effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
              <div 
                className={cn(
                  "absolute inset-[-100%] w-[400%]",
                  "bg-gradient-shimmer",
                  "animate-shine",
                  "opacity-20"
                )}
              />
            </div>
          </div>
        </div>
    </div>
  );
}
