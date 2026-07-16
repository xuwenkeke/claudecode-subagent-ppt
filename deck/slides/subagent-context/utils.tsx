import type { ReactNode } from 'react';

const nodeToString = (node: ReactNode): string => {
  if (node === null || node === undefined) return '';
  if (typeof node === 'string' || typeof node === 'number' || typeof node === 'boolean') return String(node);
  try {
    return JSON.stringify(node);
  } catch {
    return '';
  }
};

export const getGlowParams = (title: ReactNode, layout: string) => {
  const hash = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h << 5) - h + s.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  };
  const h = hash(`${layout}:${nodeToString(title)}`);
  const x = 10 + (h % 80);
  const y = 10 + ((h >> 8) % 80);
  const size = 850 + ((h >> 16) % 1150);
  const opacity = 0.12 + ((h >> 24) % 9) / 100;
  return { x: `${x}%`, y: `${y}%`, size, opacity };
};

export const Glow = ({ x = '50%', y = '50%', size = 1200, opacity = 0.18 }) => (
  <div
    className="rc-glow"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: size,
      height: size,
      transform: 'translate(-50%, -50%)',
      background: `radial-gradient(circle, var(--osd-accent) 0%, transparent 60%)`,
      opacity,
      filter: 'blur(40px)',
      pointerEvents: 'none',
    }}
  />
);
