'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TerminalWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Terminal Window Component
 *
 * Simulates a vintage terminal window with:
 * - Colored control dots
 * - Title bar
 * - Content area
 */
export function TerminalWindow({ title = 'terminal', children, className }: TerminalWindowProps) {
  return (
    <div
      className={cn(
        'overflow-hidden',
        'border-2 border-secondary',
        'bg-black/80',
        'shadow-[0_0_20px_rgba(0,255,255,0.2)]',
        className
      )}
    >
      {/* Title Bar */}
      <div
        className={cn(
          'flex items-center gap-3',
          'bg-secondary/10',
          'border-b border-secondary',
          'px-4 py-2'
        )}
      >
        {/* Control Dots */}
        <div className="flex gap-2">
          <div className="h-3 w-3 rounded-full bg-primary" />
          <div className="h-3 w-3 rounded-full bg-secondary" />
          <div className="h-3 w-3 rounded-full bg-accent" />
        </div>

        {/* Title */}
        <span className="font-mono text-sm text-secondary/80">{`> ${title}`}</span>
      </div>

      {/* Content */}
      <div className="p-4 font-mono text-sm text-foreground">{children}</div>
    </div>
  );
}