#!/usr/bin/env python3
"""Generate deck/slides/subagent-context/index.tsx from slides/*.md."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLIDES_DIR = ROOT / "slides"
OUT_DIR = ROOT / "deck" / "slides" / "subagent-context"
OUT_DIR.mkdir(parents=True, exist_ok=True)
OUT_FILE = OUT_DIR / "index.tsx"

LAYOUTS = {
    1: "cover",
    2: "bullets",
    3: "bullets",
    4: "emphasis",
    5: "code",
    6: "question",
    7: "bullets",
    8: "bullets",
    9: "bullets",
    10: "bullets",
    11: "bullets",
    12: "bullets",
    13: "bullets",
    14: "bullets",
    15: "bullets",
    16: "code",
    17: "bullets",
    18: "emphasis",
    19: "code",
    20: "code",
    21: "bullets",
    22: "links",
    23: "bullets",
    24: "steps",
    25: "bullets",
}

SECTION_EYEBROW = {
    "开场": "OPENING",
    "第一部分": "PART I",
    "第二部分": "PART II",
    "第三部分": "PART III",
    "第四部分": "PART IV",
    "第五部分": "PART V",
    "收尾": "CLOSING",
    "实战": "DEMO",
}


def js_string(s: str) -> str:
    """Escape a string for use inside a JS double-quoted string."""
    return (
        s.replace("\\", "\\\\")
        .replace('"', '\\"')
        .replace("\n", "\\n")
        .replace("\r", "")
    )


def split_slides(text: str):
    parts = []
    current = []
    for line in text.splitlines():
        if line.startswith("## Slide "):
            if current:
                parts.append("\n".join(current))
            current = [line]
        else:
            current.append(line)
    if current:
        parts.append("\n".join(current))
    return parts


def parse_slide(text: str) -> dict:
    import re
    lines = text.splitlines()
    title = lines[0].strip("# ").strip() if lines else ""
    meta = {}
    bullets = []
    code_lines = []
    section = None
    in_code = False
    for line in lines[1:]:
        # Combined meta line: "时长: X  所属部分: Y  立意落点: Z"
        if "时长:" in line and "所属部分:" in line:
            m = re.search(r"时长:\s*(.+?)\s+所属部分:\s*(.+?)\s+立意落点:\s*(.*)", line)
            if m:
                meta["duration"] = m.group(1).strip()
                meta["section"] = m.group(2).strip()
                meta["point"] = m.group(3).strip()
            continue
        if line == "### 正文要点":
            section = "bullets"
            continue
        if line == "### 案例 / 代码":
            section = "code"
            continue
        if line == "### 讲者备注":
            section = "notes"
            continue
        if line.startswith("```"):
            if section == "code":
                if in_code:
                    in_code = False
                    section = None
                else:
                    in_code = True
            continue
        if section == "bullets" and line.strip().startswith("-"):
            bullets.append(line.strip()[1:].strip())
            continue
        if section == "code" and in_code:
            code_lines.append(line)
            continue
    code = "\n".join(code_lines).strip()
    if code == "无":
        code = ""
    return {
        "title": title,
        "duration": meta.get("duration", ""),
        "section": meta.get("section", ""),
        "point": meta.get("point", ""),
        "bullets": bullets,
        "code": code,
    }


def eyebrow_for(section: str) -> str:
    for key, value in SECTION_EYEBROW.items():
        if key in section:
            return value
    return section.upper()


def build_pages() -> list[dict]:
    pages: list[dict] = []
    counter = 1
    for f in sorted(SLIDES_DIR.glob("*.md")):
        if f.name == "README.md":
            continue
        text = f.read_text(encoding="utf-8")
        for part in split_slides(text):
            slide = parse_slide(part)
            if not slide["title"].startswith("Slide "):
                continue
            title = slide["title"].split(":", 1)[1].strip()
            layout = LAYOUTS.get(counter, "bullets")
            bullets = slide["bullets"]
            # Cover overrides
            if counter == 1:
                main = next((b for b in bullets if b.startswith("主标题：")), "")
                sub = next((b for b in bullets if b.startswith("副标题：")), "")
                title = main.replace("主标题：", "").strip() or title
                bullets = [sub.replace("副标题：", "").strip()] if sub else bullets
            pages.append({
                "layout": layout,
                "eyebrow": eyebrow_for(slide["section"]),
                "title": title,
                "bullets": bullets,
                "code": slide["code"],
            })
            counter += 1
    return pages


TOP = '''import { type DesignSystem, type Page, type SlideMeta, useSlidePageNumber } from '@open-slide/core';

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

const Slide = ({ data }: { data: any }) => {
  const { layout, eyebrow, title, bullets, code } = data;

  if (layout === 'cover') {
    return (
      <div style={fill}>
        <Style />
        <Glow x="30%" y="40%" size={1400} opacity={0.16} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 160px' }}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="rc-fadeup" style={{ fontSize: 'var(--osd-size-hero)', fontWeight: 800, margin: '32px 0 24px', lineHeight: 1.05, letterSpacing: '-0.03em', animationDelay: '120ms' }}>
            {title}
          </h1>
          <p className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 900, lineHeight: 1.5, animationDelay: '220ms' }}>
            {bullets[0] || ''}
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  if (layout === 'emphasis') {
    return (
      <div style={fill}>
        <Style />
        <Glow x="50%" y="50%" size={1600} opacity={0.14} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 200px', textAlign: 'center' }}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="rc-fadeup" style={{ fontSize: 84, fontWeight: 800, margin: '32px 0 48px', lineHeight: 1.15, letterSpacing: '-0.02em', animationDelay: '120ms' }}>
            {title}
          </h2>
          {bullets.map((b: string, i: number) => (
            <p key={i} className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', color: palette.muted, maxWidth: 1200, lineHeight: 1.5, margin: '0 0 16px', animationDelay: `${200 + i * 80}ms` }}>{b}</p>
          ))}
        </div>
        <Footer />
      </div>
    );
  }

  if (layout === 'question') {
    return (
      <div style={fill}>
        <Style />
        <Glow x="50%" y="50%" size={1400} opacity={0.14} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 200px', textAlign: 'center' }}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '32px 0 48px', lineHeight: 1.2, letterSpacing: '-0.02em', animationDelay: '120ms' }}>
            {title}
          </h2>
          {bullets.map((b: string, i: number) => (
            <p key={i} className="rc-fadeup" style={{ fontSize: 36, color: palette.muted, maxWidth: 1300, lineHeight: 1.5, margin: '0 0 12px', animationDelay: `${200 + i * 80}ms` }}>{b}</p>
          ))}
        </div>
        <Footer />
      </div>
    );
  }

  if (layout === 'code') {
    return (
      <div style={fill}>
        <Style />
        <Glow x="80%" y="20%" size={1200} opacity={0.14} />
        <div style={{ padding: '140px 160px 0' }}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="rc-fadeup" style={{ fontSize: 72, fontWeight: 800, margin: '28px 0 40px', lineHeight: 1.1, letterSpacing: '-0.02em', animationDelay: '120ms' }}>
            {title}
          </h2>
          <CodeBlock code={code} />
        </div>
        <Footer />
      </div>
    );
  }

  if (layout === 'links') {
    return (
      <div style={fill}>
        <Style />
        <Glow x="50%" y="0%" size={1200} opacity={0.14} />
        <div style={{ padding: '160px 160px 0' }}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="rc-fadeup" style={{ fontSize: 80, fontWeight: 800, margin: '28px 0 56px', lineHeight: 1.1, letterSpacing: '-0.02em', animationDelay: '120ms' }}>
            {title}
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {bullets.map((b: string, i: number) => (
              <li key={i} className="rc-fadeup" style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.6, marginBottom: 32, paddingLeft: 40, position: 'relative', animationDelay: `${200 + i * 80}ms` }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--osd-accent)' }}>→</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <Footer />
      </div>
    );
  }

  if (layout === 'steps') {
    return (
      <div style={fill}>
        <Style />
        <Glow x="20%" y="80%" size={1200} opacity={0.14} />
        <div style={{ padding: '140px 160px 0' }}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="rc-fadeup" style={{ fontSize: 76, fontWeight: 800, margin: '28px 0 56px', lineHeight: 1.1, letterSpacing: '-0.02em', animationDelay: '120ms' }}>
            {title}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {bullets.map((b: string, i: number) => (
              <div key={i} className="rc-fadeup" style={{ display: 'flex', alignItems: 'baseline', gap: 24, animationDelay: `${200 + i * 100}ms` }}>
                <span style={{ fontFamily: fonts.mono, fontSize: 28, color: 'var(--osd-accent)', minWidth: 64 }}>Step {String.fromCharCode(65 + i)}</span>
                <span style={{ fontSize: 'var(--osd-size-body)', lineHeight: 1.5 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={fill}>
      <Style />
      <Glow x="100%" y="0%" size={1000} opacity={0.14} />
      <div style={{ padding: '160px 160px 0' }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="rc-fadeup" style={{ fontSize: 76, fontWeight: 800, margin: '28px 0 56px', lineHeight: 1.1, letterSpacing: '-0.02em', maxWidth: 1500, animationDelay: '120ms' }}>
          {title}
        </h2>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxWidth: 1500 }}>
          {bullets.map((b: string, i: number) => (
            <Bullet key={i} text={b} delay={200 + i * 80} />
          ))}
        </ul>
      </div>
      <Footer />
    </div>
  );
};

'''

BOTTOM = '''

export const meta: SlideMeta = {
  title: 'ClaudeCode Subagent 上下文管理的艺术',
  createdAt: '2026-07-15T00:00:00Z',
};

export default [
  %PAGES_ARRAY%
] satisfies Page[];
'''


def main() -> None:
    pages = build_pages()
    if len(pages) != 25:
        raise ValueError(f"Expected 25 slides, got {len(pages)}")

    bottom = BOTTOM.replace("%PAGES_ARRAY%", ",\n".join(f"  Page{i}" for i in range(1, 26)))

    lines = [TOP.rstrip()]
    for i, p in enumerate(pages, start=1):
        lines.append("const Page" + str(i) + ": Page = () => <Slide data={" + json.dumps(p, ensure_ascii=False) + "} />;")
    lines.append(bottom.lstrip())

    OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
    print(f"Wrote {OUT_FILE}")


if __name__ == "__main__":
    main()
