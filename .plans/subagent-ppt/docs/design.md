# subagent-ppt - Design

> Raycast Developer API visual style specification (from official demo).

## Palette

```ts
const palette = {
  bg: '#0E0E0E',
  surface: '#1A1A1A',
  surfaceHi: '#222222',
  border: '#2A2A2A',
  text: '#F5F5F5',
  muted: '#8B8B8B',
  accent: '#FF6363',
  accentSoft: 'rgba(255, 99, 99, 0.12)',
};
```

## Typography

```ts
const fonts = {
  sans: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
};
```

- Hero title: 112px, weight 800, letter-spacing -0.03em
- Section heading: 76–84px, weight 800, letter-spacing -0.02em
- Body: 24px (English) / 28–32px (Chinese)
- Caption/label: 18–22px, mono or sans

## Layout

- Canvas: 1920×1080
- Content padding: 120–160px
- Card border-radius: 14px (`var(--osd-radius)`)
- Card gap: 20–24px

## Components

- **Glow**: radial-gradient accent blur, absolute position, pointer-events none
- **Eyebrow**: pill label with three-dot accent indicator, uppercase, letter-spacing wide
- **Footer**: left site path + right `current / total` page number, mono font
- **Card**: surface background + border + radius
- **Code block**: surface background, mono font, colored syntax tokens

## Animation

- `rcFadeUp`: `translateY(16px)` → 0, opacity 0 → 1, 700ms, cubic-bezier(0.22, 1, 0.36, 1)
- `rcFade`: opacity fade 800ms ease-out
- `rcGlow`: 4s pulsing glow
