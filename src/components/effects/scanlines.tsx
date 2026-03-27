'use client';

/**
 * CRT Scanlines Effect
 * 全局扫描线效果，模拟老式 CRT 显示器
 */
export function Scanlines() {
  return (
    <>
      {/* Scanlines */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          background:
            'linear-gradient(rgba(18,16,20,0) 50%, rgba(0,0,0,0.25) 50%)',
          backgroundSize: '100% 4px',
        }}
        aria-hidden="true"
      />
      {/* RGB Chromatic Aberration */}
      <div
        className="pointer-events-none fixed inset-0 z-49"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,0,0,0.03), rgba(0,255,0,0.02), rgba(0,0,255,0.03))',
        }}
        aria-hidden="true"
      />
    </>
  );
}