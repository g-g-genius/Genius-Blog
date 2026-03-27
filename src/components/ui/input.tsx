'use client';

import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'terminal';
}

/**
 * Vaporwave Style Input
 *
 * Variants:
 * - default: Standard input with border
 * - terminal: Terminal-style underline input
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = 'default', type = 'text', ...props }, ref) => {
    const baseStyles = `
      w-full font-mono
      transition-all duration-200 ease-linear
      focus-visible:outline-none
      disabled:opacity-50 disabled:cursor-not-allowed
    `;

    const variants = {
      default: `
        border-2 border-border bg-background/50
        px-3 py-2 text-foreground
        focus-visible:border-secondary focus-visible:shadow-[0_0_15px_#00FFFF]
        placeholder:text-foreground/30
      `,
      terminal: `
        border-b-2 border-primary bg-transparent
        px-0 py-2 text-secondary
        focus-visible:border-secondary focus-visible:shadow-[0_0_15px_#00FFFF]
        placeholder:text-primary/50
      `,
    };

    return (
      <input
        type={type}
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';