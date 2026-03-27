'use client';

interface PerspectiveGridProps {
  className?: string;
}

/**
 * Perspective Grid Background
 * 透视网格背景，经典的 Outrun/Vaporwave 视觉元素
 */
export function PerspectiveGrid({ className = '' }: PerspectiveGridProps) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute bottom-0 left-1/2"
        style={{
          transform: 'translateX(-50%) perspective(500px) rotateX(60deg)',
          width: '200%',
          height: '200%',
          backgroundImage: `
            linear-gradient(transparent 95%, rgba(255, 0, 255, 0.3) 95%),
            linear-gradient(90deg, transparent 95%, rgba(255, 0, 255, 0.3) 95%)
          `,
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to top, black, transparent 50%)',
          WebkitMaskImage: 'linear-gradient(to top, black, transparent 50%)',
        }}
      />
    </div>
  );
}