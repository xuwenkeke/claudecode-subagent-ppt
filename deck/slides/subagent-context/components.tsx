import { useSlidePageNumber } from '@open-slide/core';
import { palette, fonts, fill, Style } from './theme';
import { getGlowParams, Glow } from './utils';
import type { SlideData, SlideProps, CardData } from './types';
import type { ReactNode } from 'react';

export const Highlight = ({ children }: { children: ReactNode }) => (
  <span style={{ color: palette.accent, fontWeight: 700 }}>{children}</span>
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
      <span>ClaudeCode SubAgent</span>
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

const Card = ({ title, body, delay = 0, compact = false }: CardData & { delay?: number; compact?: boolean }) => (
  <div className="rc-fadeup" style={{ background: palette.surface, border: `1px solid ${palette.border}`, borderRadius: 'var(--osd-radius)', padding: compact ? '20px' : '24px', display: 'flex', flexDirection: 'column', gap: compact ? 12 : 14, animationDelay: `${delay}ms`, boxSizing: 'border-box' }}>
    <h3 style={{ fontSize: 30, fontWeight: 700, margin: 0, lineHeight: 1.25 }}>{title}</h3>
    <div style={{ fontSize: 28, color: palette.muted, lineHeight: compact ? 1.35 : 1.45, margin: 0, whiteSpace: 'pre-line' }}>{body}</div>
  </div>
);

const CardsLayout = ({ cards }: { cards: CardData[] }) => {
  if (cards.length === 5) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 24 }}>
        {cards.slice(0, 3).map((card, i) => (
          <div key={i} style={{ gridColumn: `${i * 2 + 1} / span 2` }}>
            <Card {...card} delay={200 + i * 80} />
          </div>
        ))}
        {cards.slice(3).map((card, i) => (
          <div key={i + 3} style={{ gridColumn: `${i * 2 + 2} / span 2` }}>
            <Card {...card} delay={200 + (i + 3) * 80} />
          </div>
        ))}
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

const Col = ({ title, bullets }: { title: ReactNode; bullets: string[] }) => (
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

const TableLayout = ({ data }: SlideProps) => {
  const table = data.table || { headers: [], rows: [] };
  const colCount = table.headers.length || 1;
  if (process.env.NODE_ENV !== 'production') {
    table.rows.forEach((r, i) => {
      if (r.length !== colCount) console.warn(`[TableLayout] row ${i} has ${r.length} cells, expected ${colCount}`);
    });
  }
  return (
    <div style={fill}>
      <Style />
      <Glow {...getGlowParams(data.title, 'table')} />
      <div style={{ padding: '140px 160px 0' }}>
        <Eyebrow>{data.eyebrow}</Eyebrow>
        <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 48px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
        <div className="rc-fadeup" style={{ animationDelay: '200ms' }}>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${colCount}, 1fr)`, border: `1px solid ${palette.border}`, borderRadius: 'var(--osd-radius)', overflow: 'hidden', background: palette.surface }}>
            {table.headers.map((h, i) => (
              <div key={i} style={{ padding: '22px 32px', background: palette.surfaceHi, borderBottom: `1px solid ${palette.border}`, borderRight: i < colCount - 1 ? `1px solid ${palette.border}` : undefined, fontSize: 26, fontWeight: 700, color: 'var(--osd-accent)', textAlign: i === 0 ? 'left' : 'center' }}>
                {h}
              </div>
            ))}
            {/* 当前为静态展示数据，运行期不会增删行；如改为动态数据请替换为业务 key */}
            {table.rows.map((row, rowIndex) => (
              row.map((cell, cellIndex) => (
                <div
                  key={`${rowIndex}-${cellIndex}`}
                  style={{
                    padding: '22px 32px',
                    borderBottom: rowIndex < table.rows.length - 1 ? `1px solid ${palette.border}` : undefined,
                    borderRight: cellIndex < colCount - 1 ? `1px solid ${palette.border}` : undefined,
                    fontSize: 24,
                    lineHeight: 1.5,
                    color: cellIndex === 0 ? palette.text : palette.muted,
                    fontWeight: cellIndex === 0 ? 600 : 400,
                    textAlign: cellIndex === 0 ? 'left' : 'center',
                  }}
                >
                  {cell}
                </div>
              ))
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const ImageLayout = ({ data }: SlideProps) => (
  <div style={fill}>
    <Style />
    <Glow {...getGlowParams(data.title, 'image')} />
    <div style={{ padding: '140px 160px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 48px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, textAlign: 'center', animationDelay: '120ms' }}>{data.title}</h2>
      {data.image && (
        <div className="rc-fadeup" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', paddingBottom: 140, animationDelay: '200ms' }}>
          <img
            src={data.image.src}
            alt={data.image.alt || ''}
            style={{ maxWidth: 1600, maxHeight: 720, width: 'auto', height: 'auto', objectFit: 'contain', borderRadius: 'var(--osd-radius)', border: `1px solid ${palette.border}` }}
          />
        </div>
      )}
    </div>
    <Footer />
  </div>
);

export const Slide = ({ data }: SlideProps) => {
  const { layout } = data;
  if (layout === 'cover') {
    const titleContent = data.titleLines || [data.title];
    return (
      <div style={fill}>
        <Style />
        <Glow {...getGlowParams(data.title, 'cover')} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 160px' }}>
          <div style={{ alignSelf: 'flex-start' }}>
            <Eyebrow>{data.eyebrow}</Eyebrow>
          </div>
          <h1 className="rc-fadeup" style={{ fontSize: 'var(--osd-size-hero)', fontWeight: 800, margin: '32px 0 24px', lineHeight: 1.05, letterSpacing: '-0.03em', animationDelay: '120ms' }}>
            {titleContent.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </h1>
          <p className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 900, lineHeight: 1.5, animationDelay: '220ms' }}>{data.body || ''}</p>
          <div className="rc-fadeup" style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 16, fontFamily: fonts.mono, fontSize: 26, color: palette.muted, animationDelay: '320ms' }}>
            <span style={{ width: 40, height: 1, background: palette.border }} />
            <span>2026年7月</span>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  if (layout === 'section') return <SectionLayout data={data} />;
  if (layout === 'cards' || layout === 'cards-2x2' || layout === 'cards-2' || layout === 'cards-3') {
    const cards = data.cards || [];
    const is2x2 = layout === 'cards-2x2';
    const columns = is2x2 ? 2 : layout === 'cards-2' ? 2 : layout === 'cards-3' ? 3 : cards.length <= 2 ? cards.length : cards.length === 3 ? 3 : cards.length === 4 ? 2 : 3;
    return (
      <div style={fill}>
        <Style />
        <Glow {...getGlowParams(data.title, layout)} />
        <div style={{ padding: is2x2 ? '140px 160px 160px' : '140px 160px 0' }}>
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 48px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>{data.title}</h2>
          {layout === 'cards' && cards.length === 5 ? <CardsLayout cards={cards} /> : (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 24, alignItems: 'start' }}>
              {cards.map((card, i) => <Card key={i} {...card} delay={200 + i * 80} compact={is2x2} />)}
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
  if (layout === 'table') return <TableLayout data={data} />;
  if (layout === 'image') return <ImageLayout data={data} />;
  return <BulletsLayout data={data} />;
};

