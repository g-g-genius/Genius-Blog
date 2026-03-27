'use client';

interface FloatingSunProps {
  className?: string;
}

/**
 * Floating Sun Background Effect
 * 大型模糊渐变球，营造氛围深度
 */
export function FloatingSun({ className = '' }: FloatingSunProps) {
  return (
    <div
      className={`pointer-events-none fixed z-1 ${className}`}
      style={{
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'linear-gradient(to bottom, #FF9900, #FF00FF)',
        filter: 'blur(100px)',
        opacity: '0.15',
        top: '-200px',
        right: '-100px',
      }}
      aria-hidden="true"
    />
  );
}