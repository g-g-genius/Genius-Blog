'use client';

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'terminal' | 'glass';
  hover?: boolean;
}

/**
 * Vaporwave Style Card
 *
 * Features:
 * - Glassmorphism with backdrop blur
 * - Neon border (cyan top border)
 * - Hover lift effect
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = true, children, ...props }, ref) => {
    const baseStyles = 'relative overflow-hidden';

    const variants = {
      default: `
        border border-primary/30 border-t-2 border-t-secondary
        bg-card backdrop-blur-md
        ${hover ? 'transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,255,255,0.15)]' : ''}
      `,
      terminal: `
        border-2 border-secondary
        bg-black/80
        shadow-[0_0_20px_rgba(0,255,255,0.2)]
      `,
      glass: `
        border border-border/50
        bg-card/60 backdrop-blur-xl
        ${hover ? 'transition-all duration-200 hover:-translate-y-1' : ''}
      `,
    };

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

/* Card Header */
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('p-6', className)} {...props}>
      {children}
    </div>
  )
);

CardHeader.displayName = 'CardHeader';

/* Card Title */
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, children, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        'font-heading text-2xl font-semibold text-secondary',
        'drop-shadow-[0_0_5px_rgba(0,255,255,0.8)]',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  )
);

CardTitle.displayName = 'CardTitle';

/* Card Description */
interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, children, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('font-mono text-sm text-foreground/70', className)}
      {...props}
    >
      {children}
    </p>
  )
);

CardDescription.displayName = 'CardDescription';

/* Card Content */
interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0', className)} {...props}>
      {children}
    </div>
  )
);

CardContent.displayName = 'CardContent';

/* Card Footer */
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props}>
      {children}
    </div>
  )
);

CardFooter.displayName = 'CardFooter';