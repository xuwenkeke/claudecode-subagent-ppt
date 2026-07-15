import { type DesignSystem, type Page, type SlideMeta, useSlidePageNumber } from '@open-slide/core';

export const design: DesignSystem = {
  palette: { bg: '#0E0E0E', text: '#F5F5F5', accent: '#FF6363' },
  fonts: {
    display: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
    body: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
  },
  typeScale: { hero: 120, body: 28 },
  radius: 14,
};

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

const fonts = {
  sans: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
};

const fill = {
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

const Style = () => <style>{keyframes}</style>;

const getGlowParams = (title: string, layout: string) => {
  const hash = (s: string) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h << 5) - h + s.charCodeAt(i);
      h |= 0;
    }
    return Math.abs(h);
  };
  const h = hash(`${layout}:${title}`);
  const x = 10 + (h % 80);
  const y = 10 + ((h >> 8) % 80);
  const size = 850 + ((h >> 16) % 1150);
  const opacity = 0.12 + ((h >> 24) % 9) / 100;
  return { x: `${x}%`, y: `${y}%`, size, opacity };
};

const Glow = ({ x = '50%', y = '50%', size = 1200, opacity = 0.18 }) => (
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

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div
    className="rc-fadeup"
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 18px',
      borderRadius: 999,
      border: `1px solid ${palette.border}`,
      background: palette.surface,
      fontSize: 22,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: palette.muted,
    }}
  >
    <svg width={32} height={32} viewBox="0 0 32 32" style={{ display: 'block', flexShrink: 0, marginLeft: -8, marginRight: -4 }} aria-hidden="true">
      <circle cx={16} cy={16} r={14} fill="var(--osd-accent)" opacity={0.12} />
      <circle cx={16} cy={16} r={10} fill="var(--osd-accent)" opacity={0.22} />
      <circle cx={16} cy={16} r={6} fill="var(--osd-accent)" opacity={0.45} />
      <circle cx={16} cy={16} r={4} fill="var(--osd-accent)" />
    </svg>
    {children}
  </div>
);

const Footer = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 56,
        left: 120,
        right: 120,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: 22,
        color: palette.muted,
        fontFamily: fonts.mono,
        letterSpacing: '0.04em',
      }}
    >
      <span>ClaudeCode Subagent</span>
      <span>{String(current).padStart(2, '0')} <span style={{ opacity: 0.4 }}>/ {String(total).padStart(2, '0')}</span></span>
    </div>
  );
};

const Bullet = ({ text, delay = 0 }: { text: string; delay?: number }) => (
  <li
    className="rc-fadeup"
    style={{
      fontSize: 'var(--osd-size-body)',
      lineHeight: 1.6,
      paddingLeft: 40,
      position: 'relative',
      marginBottom: 24,
      animationDelay: `${delay}ms`,
    }}
  >
    <span style={{ position: 'absolute', left: 0, color: 'var(--osd-accent)' }}>—</span>
    {text}
  </li>
);

const CodeBlock = ({ code }: { code: string }) => (
  <pre
    className="rc-fadeup"
    style={{
      background: palette.surface,
      border: `1px solid ${palette.border}`,
      borderRadius: 'var(--osd-radius)',
      padding: '28px 32px',
      fontFamily: fonts.mono,
      fontSize: 22,
      lineHeight: 1.55,
      margin: 0,
      whiteSpace: 'pre-wrap',
      animationDelay: '200ms',
    }}
  >
    <code>{code}</code>
  </pre>
);

interface CardData {
  title: string;
  body: string;
}

interface SlideData {
  layout: 'cover' | 'section' | 'emphasis' | 'question' | 'code' | 'links' | 'steps' | 'bullets' | 'cards' | 'cards-2x2' | 'cards-2' | 'cards-3' | 'comparison' | 'left-right' | 'principle' | 'closing';
  eyebrow: string;
  title: string;
  body?: string;
  bullets?: string[];
  code?: string;
  cards?: CardData[];
  left?: { title: string; bullets: string[] };
  right?: { title: string; bullets: string[] };
  leftTitle?: string;
  rightTitle?: string;
  highlight?: string;
  quote?: string;
}

interface SlideProps {
  data: SlideData;
}

const Card = ({ title, body, delay = 0 }: CardData & { delay?: number }) => (
  <div className="rc-fadeup" style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 'var(--osd-radius)', padding: '32px', display: 'flex', flexDirection: 'column', gap: 16, animationDelay: `${delay}ms`, height: '100%', boxSizing: 'border-box' }}>
    <h3 style={{ fontSize: 30, fontWeight: 700, margin: 0, lineHeight: 1.25 }}>{title}</h3>
    <p style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, lineHeight: 1.55, margin: 0, whiteSpace: 'pre-line' }}>{body}</p>
  </div>
);

const CardsLayout = ({ cards }: { cards: CardData[] }) => {
  if (cards.length === 5) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {cards.slice(0, 3).map((card, i) => <Card key={i} {...card} delay={200 + i * 80} />)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24, padding: '0 170px' }}>
          {cards.slice(3).map((card, i) => <Card key={i} {...card} delay={200 + (i + 3) * 80} />)}
        </div>
      </div>
    );
  }
  const cols = cards.length <= 2 ? cards.length : cards.length === 3 ? 3 : cards.length === 4 ? 2 : 3;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 24 }}>
      {cards.map((card, i) => <Card key={i} {...card} delay={200 + i * 80} />)}
    </div>
  );
};

const Col = ({ title, bullets }: { title: string; bullets: string[] }) => (
  <div className="rc-fadeup" style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 'var(--osd-radius)', padding: '36px', display: 'flex', flexDirection: 'column', gap: 20 }}>
    <h3 style={{ fontSize: 34, fontWeight: 700, margin: 0, lineHeight: 1.2, color: 'var(--osd-accent)' }}>{title}</h3>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {bullets.map((b, i) => <li key={i} style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.6, marginBottom: 16, paddingLeft: 32, position: 'relative' }}><span style={{ position: 'absolute', left: 0, color: 'var(--osd-accent)' }}>—</span>{b}</li>)}
    </ul>
  </div>
);

const SectionLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'section')} />
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 200px', textAlign: 'center' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 84, fontWeight: 800, margin: '32px 0 48px', lineHeight: 1.15, letterSpacing: '-0.02em', animationDelay: '120ms' }}>{data.title}</h2>
      {data.body && <p className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 1200, lineHeight: 1.6, animationDelay: '220ms' }}>{data.body}</p>}
      {data.cards && <div className="rc-fadeup" style={{ marginTop: 56, width: '100%', maxWidth: 1200, animationDelay: '300ms' }}><CardsLayout cards={data.cards} /></div>}
    </div>
    <Footer />
  </div>
);

const ComparisonLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'comparison')} />
    <div style={{ padding: '140px 160px 0' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 56px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        {data.left && <Col title={data.left.title} bullets={data.left.bullets} />}
        {data.right && <Col title={data.right.title} bullets={data.right.bullets} />}
      </div>
      {data.highlight && <div className="rc-fadeup" style={{ marginTop: 40, padding: '24px 32px', borderRadius: 'var(--osd-radius)', background: palette.accentSoft, border: `1px solid ${palette.border}`, fontSize: 'var(--osd-size-body)', textAlign: 'center', animationDelay: '400ms' }}>{data.highlight}</div>}
    </div>
    <Footer />
  </div>
);

const LeftRightLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'left-right')} />
    <div style={{ padding: '140px 160px 0' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 56px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
        <div className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.7, color: palette.text, animationDelay: '200ms' }}>{data.body}</div>
        {data.cards && data.cards[0] && <div className="rc-fadeup" style={{ animationDelay: '280ms' }}><Card {...data.cards[0]} delay={0} /></div>}
      </div>
      {data.quote && <p className="rc-fadeup" style={{ marginTop: 48, fontSize: 'var(--osd-size-body)', color: palette.muted, fontStyle: 'italic', borderLeft: `3px solid var(--osd-accent)`, paddingLeft: 24, animationDelay: '360ms' }}>“{data.quote}”</p>}
    </div>
    <Footer />
  </div>
);

const PrincipleLayout = ({ data }: SlideProps) => {
  const items = data.bullets || [];
  const mid = Math.ceil(items.length / 2);
  const left = items.slice(0, mid);
  const right = items.slice(mid);
  return (
    <div style={fill}>
      <Style />
      <Glow {...getGlowParams(data.title, 'principle')} />
      <div style={{ padding: '140px 160px 0' }}>
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 24px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
        {data.body && <p className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 1400, lineHeight: 1.6, marginBottom: 48, animationDelay: '180ms' }}>{data.body}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div className="rc-fadeup" style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 'var(--osd-radius)', padding: '32px', animationDelay: '220ms' }}>
            <h3 style={{ fontSize: 30, fontWeight: 700, margin: '0 0 20px', color: 'var(--osd-accent)' }}>{data.leftTitle || ''}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>{left.map((b, i) => <li key={i} style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.6, marginBottom: 16 }}>{b}</li>)}</ul>
          </div>
          <div className="rc-fadeup" style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 'var(--osd-radius)', padding: '32px', animationDelay: '300ms' }}>
            <h3 style={{ fontSize: 30, fontWeight: 700, margin: '0 0 20px', color: 'var(--osd-accent)' }}>{data.rightTitle || ''}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>{right.map((b, i) => <li key={i} style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.6, marginBottom: 16 }}>{b}</li>)}</ul>
          </div>
        </div>
        {data.highlight && <div className="rc-fadeup" style={{ marginTop: 40, padding: '24px 32px', borderRadius: 'var(--osd-radius)', background: palette.accentSoft, border: `1px solid ${palette.border}`, fontSize: 'var(--osd-size-body)', textAlign: 'center', animationDelay: '400ms' }}>{data.highlight}</div>}
      </div>
      <Footer />
    </div>
  );
};

const CodeLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'code')} />
    <div style={{ padding: '140px 160px 0' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 40px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
      {data.body && !data.bullets && <p className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 1400, lineHeight: 1.6, marginBottom: 32, animationDelay: '180ms' }}>{data.body}</p>}
      {data.bullets && data.code ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <ul className="rc-fadeup" style={{ listStyle: 'none', padding: 0, margin: 0, animationDelay: '200ms' }}>
            {data.bullets.map((b, i) => <li key={i} style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.6, marginBottom: 24, paddingLeft: 40, position: 'relative' }}><span style={{ position: 'absolute', left: 0, color: 'var(--osd-accent)' }}>—</span>{b}</li>)}
          </ul>
          <CodeBlock code={data.code} />
        </div>
      ) : (
        data.code && <CodeBlock code={data.code} />
      )}
    </div>
    <Footer />
  </div>
);

const LinksLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'links')} />
    <div style={{ padding: '160px 160px 0' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 80, fontWeight: 800, margin: '28px 0 56px', lineHeight: 1.1, letterSpacing: '-0.02em', animationDelay: '120ms' }}>{data.title}</h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {data.bullets?.map((b, i) => <li key={i} className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.6, marginBottom: 32, paddingLeft: 48, position: 'relative', animationDelay: `${200 + i * 80}ms` }}><span style={{ position: 'absolute', left: 0, color: 'var(--osd-accent)' }}>→</span>{b}</li>)}
      </ul>
    </div>
    <Footer />
  </div>
);

const StepsLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'steps')} />
    <div style={{ padding: '140px 160px 0' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 40px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
      {data.body && <p className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 1400, lineHeight: 1.6, marginBottom: 40, animationDelay: '180ms' }}>{data.body}</p>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {data.bullets?.map((b, i) => <div key={i} className="rc-fadeup" style={{ display: 'flex', alignItems: 'baseline', gap: 24, animationDelay: `${200 + i * 100}ms` }}>
          <span style={{ fontFamily: fonts.mono, fontSize: 28, color: 'var(--osd-accent)', minWidth: 64 }}>Step {String.fromCharCode(65 + i)}</span>
          <span style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.5 }}>{b}</span>
        </div>)}
      </div>
    </div>
    <Footer />
  </div>
);

const ClosingLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'closing')} />
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 200px', textAlign: 'center' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 88, fontWeight: 800, margin: '32px 0 48px', lineHeight: 1.15, letterSpacing: '-0.02em', animationDelay: '120ms' }}>{data.title}</h2>
      {data.body && <p className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 1200, lineHeight: 1.6, animationDelay: '220ms' }}>{data.body}</p>}
    </div>
    <Footer />
  </div>
);

const EmphasisLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'emphasis')} />
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 200px', textAlign: 'center' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 80, fontWeight: 800, margin: '32px 0 48px', lineHeight: 1.15, letterSpacing: '-0.02em', animationDelay: '120ms' }}>{data.title}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1300, width: '100%' }}>
        {data.bullets?.map((b, i) => <div key={i} className="rc-fadeup" style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 'var(--osd-radius)', padding: '28px 36px', fontSize: 'var(--osd-size-body)', lineHeight: 1.5, textAlign: 'left', animationDelay: `${200 + i * 80}ms` }}>{b}</div>)}
      </div>
      {data.highlight && <div className="rc-fadeup" style={{ marginTop: 40, padding: '20px 36px', borderRadius: 'var(--osd-radius)', background: palette.accentSoft, border: `1px solid ${palette.border}`, fontSize: 'var(--osd-size-body)', animationDelay: `${200 + (data.bullets?.length || 0) * 80}ms` }}>{data.highlight}</div>}
    </div>
    <Footer />
  </div>
);

const QuestionLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'question')} />
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 200px', textAlign: 'center' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '32px 0 48px', lineHeight: 1.2, letterSpacing: '-0.02em', animationDelay: '120ms' }}>{data.title}</h2>
      {data.bullets?.map((b, i) => <p key={i} className="rc-fadeup" style={{ fontSize: 36, color: palette.muted, maxWidth: 1300, lineHeight: 1.5, margin: '0 0 12px', animationDelay: `${200 + i * 80}ms` }}>{b}</p>)}
    </div>
    <Footer />
  </div>
);

const BulletsLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'bullets')} />
    <div style={{ padding: '160px 160px 0' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 56px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxWidth: 1500 }}>
        {data.bullets?.map((b, i) => <Bullet key={i} text={b} delay={200 + i * 80} />)}
      </ul>
    </div>
    <Footer />
  </div>
);

const Slide = ({ data }: SlideProps) => {
  const { layout } = data;
  if (layout === 'cover') {
    return (
      <div style={fill}>
        <Style />
        <Glow {...getGlowParams(data.title, 'cover')} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 160px' }}>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h1 className="rc-fadeup" style={{ fontSize: 'var(--osd-size-hero)', fontWeight: 800, margin: '32px 0 24px', lineHeight: 1.05, letterSpacing: '-0.03em', animationDelay: '120ms' }}>{data.title}</h1>
          <p className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 900, lineHeight: 1.5, animationDelay: '220ms' }}>{data.body || ''}</p>
          <div className="rc-fadeup" style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 16, fontFamily: fonts.mono, fontSize: 26, color: palette.muted, animationDelay: '320ms' }}>
            <span style={{ width: 40, height: 1, background: palette.border }} />
            <span>上海万达 - 张雄</span>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  if (layout === 'section') return <SectionLayout data={data} />;
  if (layout === 'cards' || layout === 'cards-2x2' || layout === 'cards-2' || layout === 'cards-3') {
    const cards = data.cards || [];
    const columns = layout === 'cards-2x2' ? 2 : layout === 'cards-2' ? 2 : layout === 'cards-3' ? 3 : cards.length <= 2 ? cards.length : cards.length === 3 ? 3 : cards.length === 4 ? 2 : 3;
    return (
      <div style={fill}>
        <Style />
        <Glow {...getGlowParams(data.title, layout)} />
        <div style={{ padding: '140px 160px 0' }}>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 48px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
          {layout === 'cards' && cards.length === 5 ? <CardsLayout cards={cards} /> : (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 24 }}>
              {cards.map((card, i) => <Card key={i} {...card} delay={200 + i * 80} />)}
            </div>
          )}
          {data.highlight && <div className="rc-fadeup" style={{ marginTop: 40, padding: '20px 32px', borderRadius: 'var(--osd-radius)', background: palette.accentSoft, border: `1px solid ${palette.border}`, fontSize: 'var(--osd-size-body)', textAlign: 'center', animationDelay: '400ms' }}>{data.highlight}</div>}
        </div>
        <Footer />
      </div>
    );
  }
  if (layout === 'comparison') return <ComparisonLayout data={data} />;
  if (layout === 'left-right') return <LeftRightLayout data={data} />;
  if (layout === 'principle') return <PrincipleLayout data={data} />;
  if (layout === 'code') return <CodeLayout data={data} />;
  if (layout === 'links') return <LinksLayout data={data} />;
  if (layout === 'steps') return <StepsLayout data={data} />;
  if (layout === 'closing') return <ClosingLayout data={data} />;
  if (layout === 'emphasis') return <EmphasisLayout data={data} />;
  if (layout === 'question') return <QuestionLayout data={data} />;
  return <BulletsLayout data={data} />;
};

const slidesData: SlideData[] = [
  {
    layout: 'cover',
    eyebrow: 'OPENING',
    title: 'ClaudeCode Subagent 使用经验分享',
    body: '上下文管理的艺术',
  },
  {
    layout: 'cards',
    eyebrow: 'OPENING',
    title: '目录',
    cards: [
      { title: '01 单会话的用武之地与边界', body: '解析单一会话的适用场景与核心原则，明确其在处理复杂多步任务时的能力边界与局限性。' },
      { title: '02 案例对照：Subagent的核心价值', body: '通过实际案例直观对比，展示 Subagent 在任务隔离、保护主线上下文连贯性方面的关键作用。' },
      { title: '03 Subagent的本质与实战指南', body: '深入拆解 Subagent 的技术内核与运行逻辑，并总结四类最适合其发挥价值的典型任务场景。' },
      { title: '04 Subagent的高级用法与定制', body: '探索自动创建机制、内置功能类型，以及如何通过自定义配置打造适配业务需求的专属智能工作流。' },
      { title: '05 成本意识与决策框架', body: '建立对智能会话成本的清晰认知，掌握上下文预算分配的科学方法，形成可落地的决策判断框架。' },
    ],
  },
  {
    layout: 'section',
    eyebrow: 'PART 1',
    title: '单会话的用武之地与边界',
    body: '明确单一会话的最佳适用场景，是高效使用 ClaudeCode 的前提。',
  },
  {
    layout: 'cards-2x2',
    eyebrow: 'PART 1',
    title: '单会话的四大适用场景',
    cards: [
      { title: '简单任务 (One-off Tasks)', body: '特征：仅需单次或少量工具调用即可完成，如编写基础函数。原因：任务信息量小，直接执行比创建 Subagent 更高效、成本更低。' },
      { title: '线性连贯任务 (Linear Tasks)', body: '特征：步骤环环相扣，每步输出为下一步输入，如从头编写复杂函数。原因：上下文的持续累积是优势，能有效保证任务的连贯性和逻辑一致性。' },
      { title: '多轮迭代任务 (Iterative Tasks)', body: '特征：需人机频繁互动反馈，如反复调整图表样式。原因：模型需时刻感知对话上下文，精准理解用户每一步的最新意图。' },
      { title: '探索性对话 (Exploratory)', body: '特征：无明确目标，旨在激发灵感，如头脑风暴 App 功能点子。原因：持续的对话流能更好地捕捉、发展那些稍纵即逝的想法。' },
    ],
  },
  {
    layout: 'principle',
    eyebrow: 'PART 1',
    title: '单会话的核心原则：一个会话一个主题',
    body: '要最大化单会话的效率，必须遵守一个基本原则：一个会话只专注于一个主题，以此保持上下文的纯净，避免无关信息干扰模型判断。',
    leftTitle: '为何需要“单主题”？',
    rightTitle: '关键实践：主题切换即新建',
    bullets: [
      '对话越长，无关信息越多，模型的“信噪比”就越低，回答质量随之下降。',
      '跨主题的突然切换会增加模型的思维负担，甚至导致上下文混淆，让回答偏离预期。',
      '当讨论的任务、领域或核心问题发生改变时，应果断开启新的会话。',
      '保持主上下文的干净和专注，是保证模型回答精准度与效率的必要前提。',
    ],
    highlight: '坚持“一个会话一个主题”能有效降低模型处理信息的复杂度，不仅能提升回答的相关性与准确性，还能减少因上下文过长导致的理解偏差，从而最大化 AI 的交互价值。',
  },
  {
    layout: 'left-right',
    eyebrow: 'PART 1',
    title: '单会话的痛点：当过程压垮结论',
    body: '以“重构模块”为例，大量的搜索结果、文件内容、分析报告等过程信息不断堆积，挤占了有限的上下文窗口。',
    cards: [
      { title: '上下文预算的“公地悲剧”', body: '过程信息泛滥：搜索结果、代码片段、分析报告等一次性信息大量占据窗口，导致上下文迅速膨胀。核心任务被稀释：当需要生成真正的代码或方案时，留给核心思考的有效预算已所剩无几，模型“记忆”不足。' },
    ],
    quote: '过程和结论被迫挤在同一空间，导致真正用于解决问题的算力被严重挤占。',
  },
  {
    layout: 'section',
    eyebrow: 'PART 2',
    title: '案例对照：Subagent如何拯救你的上下文',
  },
  {
    layout: 'comparison',
    eyebrow: 'PART 2',
    title: '路径对比：单会话 vs. Subagent',
    left: {
      title: '路径一：传统的单会话模式',
      bullets: [
        '过程：主 Agent 独立执行所有步骤，从搜索、读取文件到分析与规划，全程在单一上下文中完成。',
        '结果：全部文件内容、详细分析过程堆积在主上下文，导致信息过载，增加后续编码阶段的处理负担。',
        '痛点：上下文被无关信息塞满，“大脑”负担重，影响决策效率。',
      ],
    },
    right: {
      title: '路径二：引入 Subagent 的新模式',
      bullets: [
        '过程：主 Agent 创建独立的 Subagent，赋予明确任务；Subagent 在独立环境中完成所有探索与分析工作。',
        '结果：Subagent 仅返回一份精炼的摘要报告，主上下文保持干净、聚焦。',
        '优势：信息过滤，主 Agent 可直接基于摘要进入核心编码，效率大幅提升。',
      ],
    },
  },
  {
    layout: 'comparison',
    eyebrow: 'PART 2',
    title: '核心差异与预算立意',
    left: {
      title: '单会话模式',
      bullets: [
        '过程预算与结论预算全部消耗在主账本上。',
        '无隔离机制，极易导致预算爆炸，系统不可控。',
      ],
    },
    right: {
      title: 'Subagent 模式',
      bullets: [
        '过程预算被隔离在独立的工作内存中。',
        '主账本仅记录结论预算，将昂贵的探索过程隔离，保护主线资源。',
      ],
    },
    highlight: '把探索过程隔离在独立的上下文里，只把结论带回主线。核心原则：主代理持结论，不持过程。',
  },
  {
    layout: 'section',
    eyebrow: 'PART 3',
    title: 'Subagent的本质与实战指南',
    body: '深入解析协作智能体的技术内核，探索主 Agent 与 Subagent 的分工协作模式，掌握在复杂场景下高效调度与协同的实战方法论，解锁智能体系统的更强效能。',
  },
  {
    layout: 'cards-3',
    eyebrow: 'PART 3',
    title: 'Subagent的本质：一个高效的“外包助理”',
    cards: [
      { title: '技术本质', body: 'Subagent 本质上是主 Agent 新开的独立 messages 数组，拥有全新、干净的上下文环境，确保任务处理的独立性。' },
      { title: '工作方式', body: `1. 派遣任务：主 Agent 将子任务作为 Prompt 发送给 Subagent。
2. 独立工作：在独立上下文环境中，自主调用工具完成任务。
3. 返回结论：将处理后的最终结果返回给主 Agent。` },
      { title: '生动类比', body: '就像请一位外包助理，让他独立完成资料搜集与整理，最后只返回一份简洁结论。这样你的主线思路始终清晰，不会被繁杂细节干扰。' },
    ],
  },
  {
    layout: 'cards-2x2',
    eyebrow: 'PART 3',
    title: '四类最适合Subagent的任务',
    body: '判断标准：我们只关心结论，不关心过程。',
    cards: [
      { title: '探索性搜索', body: '示例：找出项目里所有跟用户鉴权相关的代码文件，并梳理它们之间的调用关系。' },
      { title: '独立性强的子任务', body: '示例：给我刚才写的那个 calculate_shipping 函数写一套完整的单元测试。' },
      { title: '需要“第二意见”的审查', body: '示例：我写完了这段代码，请帮我审查一下，重点关注代码质量、安全性和最佳实践。' },
      { title: '并行处理多个任务', body: '示例：同时调研三个不同的第三方支付 API，比较它们的优缺点。' },
    ],
    highlight: '共性：过程可隔离，结论可复用。',
  },
  {
    layout: 'cards-2',
    eyebrow: 'PART 3',
    title: '两类不适合Subagent的任务',
    cards: [
      { title: '01 过于简单的任务', body: '创建 Subagent 本身存在固定的初始化开销。如果一个任务仅需一次简单的工具调用即可完成（例如“修改变量名为 user_id”这类轻量操作），启用独立的 Subagent 反而会增加不必要的延迟与资源成本，完全没有必要。' },
      { title: '02 强依赖父级上下文的任务', body: 'Subagent 启动时处于空白上下文状态，无法直接共享主会话的历史信息。若子任务需要大量复述前置对话、背景细节才能推进，其信息传递的成本将远高于“过程隔离”带来的收益，此时直接在主会话中处理会更高效。' },
    ],
    highlight: '当“为让 Subagent 理解任务而复述信息的成本”，明显超过“使用 Subagent 进行过程隔离所带来的收益”时，应果断放弃使用 Subagent，选择更直接的处理方式。',
  },
  {
    layout: 'emphasis',
    eyebrow: 'PART 3',
    title: 'Subagent并非越多越好：与主Agent的协同',
    bullets: [
      'ClaudeCode 版本演化印证：Opus 4.6 vs 4.7——从默认多开 Subagent 直接执行，转向少开 Subagent，更依赖主 Agent 进行深入推理。',
      'Subagent 负责收窄边界：承担探索性、信息收集性工作，将模糊问题转化为清晰、具体的问题。',
      '关键洞察：Subagent 是主 Agent 的得力助手，而非替代者。合理的分工协作，才能最大化模型的效能与推理质量。',
    ],
  },
  {
    layout: 'section',
    eyebrow: 'PART 4',
    title: 'Subagent的高级用法',
    body: '探索自动创建机制、内置功能类型，以及如何通过自定义配置打造适配业务需求的专属智能工作流。',
    cards: [
      { title: '自动创建机制', body: '深入解析 Subagent 的自动生成与管理逻辑，实现任务的智能分发与并行处理，提升系统响应效率。' },
      { title: '自定义专属工作流', body: '通过灵活配置 Subagent 参数与功能模块，构建高度定制化的任务处理流程，满足复杂业务场景需求。' },
    ],
  },
  {
    layout: 'steps',
    eyebrow: 'PART 4',
    title: '大多数情况下，让ClaudeCode自动处理',
    body: '在日常开发中，你几乎不需要手动创建 Subagent。ClaudeCode 的主 Agent 具备高度智能，能够自主判断任务复杂度并决定是否需要“分身”。当界面弹出“子任务面板”时，即代表主 Agent 已自动创建并调度 Subagent 并行处理子任务，整个过程无需干预，你只需关注最终结果。',
    bullets: [
      '自主决策：主 Agent 分析任务需求，独立判断是否需要拆分，决定是否生成 Subagent。',
      '生成指令：自动编写精准的子任务 Prompt，明确目标、范围与交付标准。',
      '独立执行：Subagent 接管具体子任务，并行完成编码、调试或分析工作。',
      '结果聚合：子任务结果自动汇总并提炼摘要，返回给主 Agent 形成最终交付。',
    ],
  },
  {
    layout: 'cards-3',
    eyebrow: 'PART 4',
    title: 'ClaudeCode内置的Subagent类型',
    body: '主 Agent 会根据任务的性质与复杂度，自动调度并选择最合适的内置 Subagent 类型，实现从信息检索到执行落地的全流程智能化处理。',
    cards: [
      { title: 'Explore Agent', body: `用途：快速只读搜索，用于快速熟悉代码库结构、定位目标文件或检索特定代码片段。
特点：搭载轻量级 Haiku 模型，响应速度最快，计算成本最低，适合高频轻量查询场景。` },
      { title: 'Plan Agent', body: `用途：在规划阶段进行深度调研，收集上下文信息、梳理逻辑脉络，辅助制定执行方案。
特点：保持只读模式，专注于信息整合与分析，不执行实际修改，确保方案规划的客观性。` },
      { title: '通用型 Agent', body: `用途：处理复杂、多步骤的核心编码子任务，覆盖代码理解、修改、重构与生成等操作。
特点：支持读写双向交互，功能最全面、适配性最强，是处理复杂开发需求的核心执行者。` },
    ],
    highlight: '智能调度机制无需手动干预，系统将根据任务特性自动匹配最优资源与执行单元，最大化效率。',
  },
  {
    layout: 'code',
    eyebrow: 'PART 4',
    title: '自定义Subagent：打造专属工作流',
    body: '对于一些固定的、个性化的工作流，自定义 Subagent 能极大提升效率。通过简单的配置，即可将其定制为专属领域的专家，自动处理特定任务。',
    bullets: [
      '高度定制化：按需定义名称、描述及触发条件，贴合个人习惯。',
      '灵活工具集：自由组合代码读取、搜索等工具，扩展 Agent 能力。',
      '精准 Prompt：编写专业指令，引导 Agent 专注于核心审查维度。',
      '模型自选：根据需求选择合适的模型，平衡速度与智能。',
    ],
    code: `# code-reviewer.yaml 配置示例
name: code-reviewer
tools: [Read, Grep, Glob, Bash]
model: sonnet
prompt: |
  你是一位资深代码审查专家，请重点关注：
  1. 代码质量与可读性
  2. 潜在安全漏洞
  3. 最佳实践遵循情况
  4. 性能优化建议`,
  },
  {
    layout: 'cards-2',
    eyebrow: 'PART 4',
    title: '何时需要自定义？',
    cards: [
      { title: '常规开发：默认已足够', body: '系统内置的基础能力已具备高度智能，能够自动适配并处理绝大多数通用开发任务，无需额外配置即可满足日常编码、调试需求。' },
      { title: '固定流：定制化提效', body: '针对代码审查、日志分析、邮件摘要等高频且规则固定的场景，自定义 Subagent 能精准匹配需求，显著降低重复操作成本，提升执行一致性。' },
    ],
    highlight: '避坑指南：在 Prompt 中通过符号（如 @code-reviewer）显式指定目标 Agent 名称，可避免主模型因语义模糊而错误分发任务，确保复杂工作流中工具调用的准确性与稳定性。',
  },
  {
    layout: 'section',
    eyebrow: 'PART 5',
    title: '成本意识与决策框架',
    body: '在享受 Subagent 带来的便利时，我们必须具备成本意识，并建立一套清晰的决策框架，来指导我们如何最优地分配上下文预算，确保在提升效率的同时，实现资源利用的最大化。',
  },
  {
    layout: 'emphasis',
    eyebrow: 'PART 5',
    title: '成本意识：Subagent不是“免费分身”',
    bullets: [
      '独立上下文 = 独立 Token 消耗：每个 Subagent 拥有独立的运行上下文，这意味着每一个分身都会产生独立的 Token 消耗，而非共享主 Agent 的资源池。',
      '并行越多，总成本显著增加：主 Agent 同时开启多个 Subagent 并行工作时，Token 消耗会呈叠加效应上升。我们需要在效率提升与成本增加之间做理性权衡。',
      '预算不是免费的，每一分都要算总账：在决定是否拆分任务给 Subagent 前，需评估其带来的价值是否覆盖额外的成本消耗，每一次资源分配都要以“投入产出比”为标尺。',
    ],
  },
  {
    layout: 'code',
    eyebrow: 'PART 5',
    title: '主动引导并行',
    body: '我们可以通过明确的指令，主动引导主 Agent 进行并行处理，从而最大化效率。主 Agent 会理解意图，创建独立的 Subagent 并行工作，最终输出清晰的结论。',
    code: `请用三个独立的 subagent，分别调研以下三个模块：
1. auth 模块的鉴权链路；
2. session 模块的 Redis 依赖；
3. middleware 模块的请求拦截逻辑。
调研完成后，只把每个模块的结论汇总回来给我，我不需要过程细节。`,
  },
  {
    layout: 'comparison',
    eyebrow: 'PART 5',
    title: '决策框架：我的上下文预算，到底该怎么花？',
    left: {
      title: '主会话 Main Session',
      bullets: [
        '适用场景：简单任务、线性连贯任务、多轮迭代任务、探索性对话。',
        '预算含义：过程本身即资产，需保持上下文连续以确保迭代流畅，直接消耗主线预算。',
      ],
    },
    right: {
      title: 'Subagent 子智能体',
      bullets: [
        '适用场景：探索性搜索、独立子任务、寻求“第二意见”、并行处理。',
        '预算含义：隔离过程预算，只带回结论以保护主线，实现资源并行利用与效率最大化。',
      ],
    },
    highlight: '核心判断标准：只关心结论，不关心过程？ → Subagent。过程本身需要留在主线参与迭代？ → 主会话。',
  },
  {
    layout: 'closing',
    eyebrow: 'CLOSING',
    title: '总结：上下文管理的艺术',
    body: '学会使用 Subagent，将过程与结论分离，是掌控 ClaudeCode 上下文、释放其真正潜力的关键。',
  },
  {
    layout: 'links',
    eyebrow: 'CLOSING',
    title: 'Q&A & 资源',
    bullets: [
      '欢迎提问：大家对今天分享的决策框架、自定义 Subagent 或任何实战场景有什么问题吗？',
      'labuladong - 上下文管理的艺术：深入探讨 Sub Agent 的核心原理与设计模式，详解如何构建高效的上下文管理机制。https://labuladong.online/zh/ai-coding/basics/sub-agent/',
      'ClaudeCode 官方文档：官方技术指南，提供自定义 Agent 的详细接口说明、API 参考及最佳实践案例。https://docs.claude.com/en/docs/claude-code/sub-agents',
    ],
  },
];

const Page1: Page = () => <Slide data={slidesData[0]} />;
const Page2: Page = () => <Slide data={slidesData[1]} />;
const Page3: Page = () => <Slide data={slidesData[2]} />;
const Page4: Page = () => <Slide data={slidesData[3]} />;
const Page5: Page = () => <Slide data={slidesData[4]} />;
const Page6: Page = () => <Slide data={slidesData[5]} />;
const Page7: Page = () => <Slide data={slidesData[6]} />;
const Page8: Page = () => <Slide data={slidesData[7]} />;
const Page9: Page = () => <Slide data={slidesData[8]} />;
const Page10: Page = () => <Slide data={slidesData[9]} />;
const Page11: Page = () => <Slide data={slidesData[10]} />;
const Page12: Page = () => <Slide data={slidesData[11]} />;
const Page13: Page = () => <Slide data={slidesData[12]} />;
const Page14: Page = () => <Slide data={slidesData[13]} />;
const Page15: Page = () => <Slide data={slidesData[14]} />;
const Page16: Page = () => <Slide data={slidesData[15]} />;
const Page17: Page = () => <Slide data={slidesData[16]} />;
const Page18: Page = () => <Slide data={slidesData[17]} />;
const Page19: Page = () => <Slide data={slidesData[18]} />;
const Page20: Page = () => <Slide data={slidesData[19]} />;
const Page21: Page = () => <Slide data={slidesData[20]} />;
const Page22: Page = () => <Slide data={slidesData[21]} />;
const Page23: Page = () => <Slide data={slidesData[22]} />;
const Page24: Page = () => <Slide data={slidesData[23]} />;
const Page25: Page = () => <Slide data={slidesData[24]} />;


export const meta: SlideMeta = {
  title: 'ClaudeCode Subagent 使用经验分享',
  createdAt: '2026-07-15T00:00:00Z',
};

export default [
  Page1, Page2, Page3, Page4, Page5, Page6, Page7, Page8, Page9, Page10,
  Page11, Page12, Page13, Page14, Page15, Page16, Page17, Page18, Page19, Page20,
  Page21, Page22, Page23, Page24, Page25
] satisfies Page[];
