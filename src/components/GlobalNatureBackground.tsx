import React from 'react';

interface LeafSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  variant: 'a' | 'b';
  color: string;
}

const LEAVES: LeafSpec[] = [
  { left: '6%', size: 15, duration: '22s', delay: '-2s', opacity: 0.16, variant: 'a', color: '#B6C5B0' },
  { left: '16%', size: 11, duration: '26s', delay: '-9s', opacity: 0.13, variant: 'b', color: '#70C66B' },
  { left: '28%', size: 16, duration: '24s', delay: '-5s', opacity: 0.15, variant: 'a', color: '#D5C8A5' },
  { left: '39%', size: 11, duration: '28s', delay: '-14s', opacity: 0.12, variant: 'b', color: '#B77D53' },
  { left: '51%', size: 14, duration: '23s', delay: '-7s', opacity: 0.14, variant: 'a', color: '#B6C5B0' },
  { left: '63%', size: 12, duration: '27s', delay: '-11s', opacity: 0.13, variant: 'b', color: '#7295A0' },
  { left: '74%', size: 15, duration: '21s', delay: '-3s', opacity: 0.15, variant: 'a', color: '#70C66B' },
  { left: '84%', size: 12, duration: '25s', delay: '-16s', opacity: 0.12, variant: 'b', color: '#D5C8A5' },
  { left: '93%', size: 14, duration: '29s', delay: '-12s', opacity: 0.13, variant: 'b', color: '#B6C5B0' },
];

const PARTICLES = [
  { left: '18%', top: '28%', delay: '0s' },
  { left: '42%', top: '62%', delay: '-3s' },
  { left: '64%', top: '34%', delay: '-5s' },
  { left: '82%', top: '72%', delay: '-2s' },
  { left: '29%', top: '80%', delay: '-4s' },
];

export const GlobalNatureBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Subtle Atmospheric Radial Glows */}
      <div
        className="atmospheric-glow absolute -top-32 -left-24 w-[34rem] h-[34rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(27,94,59,0.28) 0%, rgba(5,14,8,0) 70%)',
        }}
      />
      <div
        className="atmospheric-glow absolute top-1/3 -right-28 w-[30rem] h-[30rem] rounded-full blur-3xl"
        style={{
          animationDelay: '-6s',
          background:
            'radial-gradient(circle, rgba(112,198,107,0.12) 0%, rgba(5,14,8,0) 70%)',
        }}
      />
      <div
        className="atmospheric-glow absolute -bottom-32 left-1/3 w-[32rem] h-[32rem] rounded-full blur-3xl"
        style={{
          animationDelay: '-10s',
          background:
            'radial-gradient(circle, rgba(212,163,115,0.08) 0%, rgba(5,14,8,0) 70%)',
        }}
      />

      {/* Falling Translucent Leaves */}
      {LEAVES.map((leaf, idx) => (
        <div
          key={idx}
          className={leaf.variant === 'a' ? 'leaf-fall-a absolute top-0' : 'leaf-fall-b absolute top-0'}
          style={
            {
              left: leaf.left,
              '--fall-duration': leaf.duration,
              '--fall-delay': leaf.delay,
              '--leaf-opacity': leaf.opacity,
            } as React.CSSProperties
          }
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M19.5 4.5C12.5 4.5 6.5 8.5 5 16.5C13 15 18 10.5 19.5 4.5Z"
              fill={leaf.color}
              fillOpacity="0.85"
            />
            <path
              d="M5 16.5C8.5 13 12.5 9.5 17 6.5"
              stroke={leaf.color}
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}

      {/* Subtle Floating Particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="particle-float absolute w-1.5 h-1.5 rounded-full bg-[#B7E4A8]/40"
          style={{ left: p.left, top: p.top, animationDelay: p.delay }}
        />
      ))}
    </div>
  );
};
