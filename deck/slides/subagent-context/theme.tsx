export const palette = {
  bg: '#0E0E0E',
  surface: '#1A1A1A',
  surfaceHi: '#222222',
  border: '#2A2A2A',
  text: '#F5F5F5',
  muted: '#8B8B8B',
  accent: '#FF6363',
  accentSoft: 'rgba(255, 99, 99, 0.12)',
};

export const fonts = {
  sans: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
};

export const fill = {
  width: '100%',
  height: '100%',
  fontFamily: 'var(--osd-font-body)',
  color: 'var(--osd-text)',
  background: 'var(--osd-bg)',
  position: 'relative',
  overflow: 'hidden',
} as const;

const keyframes = `
@keyframes rcFadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes rcFade { from { opacity: 0; } to { opacity: 1; } }
@keyframes rcGlow { 0%, 100% { opacity: 0.55; } 50% { opacity: 0.85; } }
.rc-fadeup { animation: rcFadeUp 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.rc-fade { animation: rcFade 800ms ease-out both; }
.rc-glow { animation: rcGlow 4s ease-in-out infinite; }
`;

export const Style = () => <style>{keyframes}</style>;

