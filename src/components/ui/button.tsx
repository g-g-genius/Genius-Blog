'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactElement, type ReactNode } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'default' | 'lg' | 'icon';
  asChild?: boolean;
  children: ReactNode;
}

/**
 * Vaporwave Style Button
 *
 * Variants:
 * - primary: Cyan border, skew animation, hover fill
 * - secondary: Magenta background, hover scale
 * - outline: Transparent + magenta border, hover fill
 * - ghost: Minimal, hover cyan background
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    const baseStyles = `
      inline-flex items-center justify-center font-mono font-medium uppercase tracking-wider
      transition-all duration-200 ease-linear
      disabled:opacity-50 disabled:pointer-events-none
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background
    `;

    const variants = {
      primary: `
        -skew-x-12 border-2 border-secondary bg-transparent text-secondary
        hover:skew-x-0 hover:bg-secondary hover:text-background hover:shadow-[0_0_20px_#00FFFF]
      `,
      secondary: `
        -skew-x-12 border-2 border-primary bg-primary text-white
        hover:skew-x-0 hover:scale-105 hover:opacity-90 hover:shadow-[0_0_20px_#FF00FF]
      `,
      outline: `
        border-2 border-primary bg-transparent text-primary
        hover:bg-primary hover:text-white hover:shadow-[0_0_15px_#FF00FF]
      `,
      ghost: `
        text-foreground
        hover:bg-secondary/10 hover:text-secondary
      `,
    };

    const sizes = {
      sm: 'h-9 px-4 text-xs',
      default: 'h-12 px-6 text-sm',
      lg: 'h-14 px-8 text-base',
      icon: 'h-10 w-10',
    };

    return (
      <Comp
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {/* Counter-skew for text alignment */}
        <span className={cn(variant === 'primary' || variant === 'secondary' ? 'skew-x-12' : '')}>
          {children}
        </span>
      </Comp>
    );
  }
);

Button.displayName = 'Button';