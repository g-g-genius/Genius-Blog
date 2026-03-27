'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'cyan' | 'magenta' | 'orange';
  children: ReactNode;
}

/**
 * Vaporwave Style Badge
 *
 * Features:
 * - Skew effect
 * - Neon colors
 * - Used for tags and categories
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const baseStyles = `
      inline-flex items-center px-3 py-1
      font-mono text-xs uppercase tracking-wider
      -skew-x-12
      transition-all duration-200
    `;

    const variants = {
      default: 'border border-border text-foreground/80',
      cyan: 'border border-secondary text-secondary hover:bg-secondary/20',
      magenta: 'border border-primary text-primary hover:bg-primary/20',
      orange: 'border border-accent text-accent hover:bg-accent/20',
    };

    return (
      <span ref={ref} className={cn(baseStyles, variants[variant], className)} {...props}>
        <span className="skew-x-12">{children}</span>
      </span>
    );
  }
);

Badge.displayName = 'Badge';