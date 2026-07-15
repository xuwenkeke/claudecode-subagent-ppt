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
const Page1: Page = () => <Slide data={{"layout": "cover", "eyebrow": "OPENING", "title": "ClaudeCode Subagent 上下文管理的艺术", "bullets": ["上下文是预算"], "code": ""}} />;
const Page2: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "OPENING", "title": "开场钩子 + 立意预告", "bullets": ["痛点钩子：你有没有遇到过 ClaudeCode 改着改着，前面查的资料堆满对话，后面就开始乱？", "核心立意预告：上下文窗口是稀缺资源 ——「上下文是预算」", "今日地图：单会话 → 对比 → subagent → 工具 → 决策 → 实战", "结尾会收束：开头埋的「预算」这根线，最后会用决策框架收口"], "code": ""}} />;
const Page3: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART I", "title": "单会话的用武之地", "bullets": ["单会话也有最佳适用区，今天不一味推崇 subagent", "四类适合单会话：简单任务（一次工具调用）、线性连贯（写函数/修 bug）、多轮迭代（边写边改）、探索性对话（头脑风暴）", "共同点：这些场景里主上下文的累积是优势，前后步骤互相参照", "落点1：简单任务不值得分配预算，直接花在主账本上最划算", "原因：创建新上下文本身有开销，简单任务开 subagent 反而亏"], "code": ""}} />;
const Page4: Page = () => <Slide data={{"layout": "emphasis", "eyebrow": "PART I", "title": "一个会话一个主题", "bullets": ["原则：一个会话只聊一个主题", "为什么：对话越长、无关信息越多，模型回答质量越差", "实践：换主题就开会话，保持主上下文干净", "这是单会话的正确用法，但复杂任务做不到 -- 引出下一页痛点"], "code": ""}} />;
const Page5: Page = () => <Slide data={{"layout": "code", "eyebrow": "PART I", "title": "单会话的痛点（重构模块案例）", "bullets": ["贯穿案例「重构一个模块」首次登场，步骤：搜索文件 -> 逐个阅读理解依赖 -> 规划方案 -> 执行修改 -> 跑测试", "痛点：前几步搜索/阅读产生的大量中间结果全部堆进 messages 数组", "到真正改代码时，上下文已被中间过程塞满，留给「正事」的预算不够了", "后果：上下文越长 -> 注意力衰减（lost in the middle）-> 质量下降；触及上限被压缩/截断丢关键信息", "立意落点：主账本被「过程」占满，留给「正事」的预算被耗尽"], "code": "messages 数组堆积示意（重构一个模块）：\n\n[搜索结果: 15 个文件路径]           <- 过程\n[文件 A 完整内容: 300 行]          <- 过程\n[文件 B 完整内容: 450 行]          <- 过程\n[文件 C 完整内容: 280 行]          <- 过程\n[依赖分析: 200 行]                 <- 过程\n[方案规划: 150 行]                 <- 过程\n...（还有 6 个文件内容）\n[真正要改的代码 + 测试输出]        <- 正事，但预算快没了"}} />;
const Page6: Page = () => <Slide data={{"layout": "question", "eyebrow": "PART I", "title": "痛点小结 -- 引出隔离", "bullets": ["单会话的问题：过程和结论都挤在主上下文", "关键提问：能不能让 Agent「分身」去做探索，自己只接收最终结论？", "过渡：这就是 Sub Agent 要解决的问题", "下一部分会用同一案例对照两条路径"], "code": ""}} />;
const Page7: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART II", "title": "案例对照：两条路径", "bullets": ["同一个「重构模块」任务，走两条路径对比（沿用 Slide 5 贯穿案例）", "路径一·单会话：主 Agent 自己搜索，读了 10 个文件，确定其中 3 个相关", "但这 10 个文件内容全堆进上下文，到写代码时堆满无关搜索结果", "路径二·subagent：主 Agent 开一个 subagent 去搜索分析", "subagent 在自己的独立上下文里完成全部探索，最后只返回一段摘要", "主 Agent 上下文里只有这段摘要，干干净净 -- 直接进入写代码阶段"], "code": "subagent 返回的摘要样例：\n\n认证模块涉及 auth.ts、middleware.ts、session.ts 三个文件，\nauth.ts 是入口，session.ts 依赖 Redis 连接"}} />;
const Page8: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART II", "title": "核心差异 + 预算立意", "bullets": ["核心差异：单会话 = 过程堆积在主上下文；subagent = 过程隔离在独立上下文，只回结论", "一句话收口：把探索过程隔离在独立的上下文里，只把结论带回主线", "预算视角：单会话 = 过程预算 + 结论预算全花在主账本，易爆", "subagent = 把「过程预算」花在隔离工作内存，主账本只记「结论预算」，主线始终干净", "核心分配原则：主代理持结论，不持过程"], "code": ""}} />;
const Page9: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART III", "title": "subagent 本质 + 外包类比", "bullets": ["技术本质：subagent = 新开一个 messages 数组（独立上下文），完成任务后只返回一段摘要", "工作方式：主 Agent 把任务描述作为 prompt 发给 subagent，subagent 在全新上下文里独立工作（搜文件、读代码、调工具），做完返回摘要", "外包类比：写论文写到一半要查资料，自己查会塞满中间信息搅乱思路", "请外包独立查完，只给一段简洁结论 -- 你的思路始终在正事上", "承接 Slide 8：这正是「主代理持结论不持过程」的实现机制 -- 过程留在 subagent，结论带回主线"], "code": "主 Agent messages              subagent messages（独立上下文）\n──────────────────────         ─────────────────────────────\n[任务: 找认证相关代码]  ─prompt─>  [搜索文件]\n                               [读 auth.ts]\n                               [读 middleware.ts]\n                               [... 可能读几十个文件]\n[摘要: 涉及 3 个文件 + 关系] <-返回- [结论摘要]\n                               （过程留在 subagent，不回主线）"}} />;
const Page10: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART III", "title": "四类适配任务", "bullets": ["判断标准：只关心结论、不关心过程 -> 适合 subagent", "探索性搜索：如「找出项目里所有跟鉴权相关的代码在哪」，subagent 可能读几十个文件，主 Agent 只需清单和关系梳理", "独立性强的子任务：如「给这个函数写单元测试」，不依赖父级对话历史", "需要「第二意见」的审查：当局者迷旁观者清，subagent 在独立上下文检查能跳出思维定势", "并行处理多个互不依赖任务：同时调研三个模块，开三个 subagent 并行比串行快得多", "四类共性：过程可隔离、结论可复用 -- 隔离不丢信息，反而保住主线预算"], "code": ""}} />;
const Page11: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART III", "title": "两类不适配", "bullets": ["太简单：一个工具调用就能搞定的任务，开 subagent 多此一举", "原因：创建新上下文本身有开销，简单任务开 subagent 反而亏", "强依赖父级上下文：subagent 从空白上下文开始，缺少父级对话的来龙去脉", "代价：要在 prompt 里复述相关信息，复述太多则隔离的好处被抵消", "判断反转：当复述成本 > 过程隔离收益，就不该开 subagent"], "code": ""}} />;
const Page12: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART III", "title": "不是越多越好", "bullets": ["subagent 并非用得越多越好，模型自身的默认行为演化就是佐证", "Opus 4.6：默认倾向多开 subagent，拿到摘要后直接据其分析干活", "Opus 4.7：调整为默认少开，更多依赖主 Agent 自己推理", "演化含义：把更多上下文和推理留在主线，让主 Agent 亲自深入，而非全外包后盲信摘要", "推荐搭配：subagent 收窄问题边界 -> 主 Agent 亲自深入分析 -> 干活", "关键：subagent 负责「收窄」，主 Agent 负责「深入」，二者分工而非替代"], "code": ""}} />;
const Page13: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART IV", "title": "大多数自动", "bullets": ["大多数情况不需要手动创建 subagent", "主 Agent 自主判断何时开 subagent，自己写 prompt", "看到工具弹出子任务面板 = 主 Agent 在自动「分身」", "套路：主 Agent 自主决策 -> 自己写 prompt -> subagent 独立工作 -> 返回摘要"], "code": ""}} />;
const Page14: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART IV", "title": "ClaudeCode 内置类型", "bullets": ["主 Agent 根据任务性质自动选择类型，无需手动指定", "Explore：只读快速搜索，用 Haiku 模型（最小最快，适合简单任务），不做修改", "Plan：规划阶段调研，只读，收集信息辅助制定方案", "general-purpose：能读能写，处理多步操作的复杂子任务"], "code": ""}} />;
const Page15: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART IV", "title": "Codex 对照", "bullets": ["Codex 内置 default / worker / explorer 三种类型", "默认最多同时开 6 个并行 subagent", "subagent 不能再开自己的 subagent -- 只允许一层委派，防止无限套娃"], "code": ""}} />;
const Page16: Page = () => <Slide data={{"layout": "code", "eyebrow": "PART IV", "title": "自定义 subagent", "bullets": ["ClaudeCode：`.claude/agents/` 目录下的 markdown 文件", "frontmatter 字段：name / description（何时用）/ tools（限制工具）/ model（Haiku/Sonnet/Opus）", "正文 = system prompt，用自然语言定义 agent 怎么干活", "Codex 用 TOML：`.codex/agents/`（name / description / developer_instructions）", "思路一致：用自然语言定义「什么时候用」和「怎么干活」"], "code": "---\nname: code-reviewer\ndescription: 代码审查专家，改完代码后自动触发\ntools: Read, Grep, Glob, Bash\nmodel: sonnet\n---\n你是一个代码审查专家，审查时重点关注代码质量、安全性和最佳实践。"}} />;
const Page17: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "PART IV", "title": "何时自定义", "bullets": ["开发代码大多不需要 -- Claude Code 默认几种类型够用", "固定工作流才值得 -- 如邮件整理 email-summary agent，需求定制化且不频繁变化", "小技巧：明确指定 agent 名字，避免主 Agent 没调到正确的 agent"], "code": ""}} />;
const Page18: Page = () => <Slide data={{"layout": "emphasis", "eyebrow": "PART V", "title": "成本意识", "bullets": ["每个 subagent 都有独立上下文 = 独立的 token 消耗，不是「免费分身」", "主 Agent 一口气开很多 subagent，token 消耗会明显变多", "理解这点，才能判断什么时候值得开、什么时候直接在主对话里做更划算", "呼应立意：预算不是免费的，开 subagent 要算总账"], "code": ""}} />;
const Page19: Page = () => <Slide data={{"layout": "code", "eyebrow": "PART V", "title": "主动引导并行", "bullets": ["主动指令示例：「用 subagent 分别调研这三个模块，然后汇总结果」", "工具自己可能也会这么做，但明确指令能减少工具的判断成本，直接按意图行动", "可操作技巧：当你已经看清楚任务可拆，就主动指定并行，而不是等工具自己猜", "这是成本意识的延伸：减少来回试探 = 减少无谓的 token 花费"], "code": "主动引导并行指令示例：\n\n「用 subagent 分别调研 auth 的鉴权链路、session 的 Redis 依赖、\n  middleware 的拦截逻辑，调研完把结论汇总回来，我只要结论不要过程。」\n\n-> 三个 subagent 并行各自跑，主 Agent 只接收三份结论"}} />;
const Page20: Page = () => <Slide data={{"layout": "code", "eyebrow": "PART V", "title": "决策框架", "bullets": ["单会话 vs subagent 的选择，本质就是「预算该不该分配」", "简单/连贯/多轮迭代/探索性对话（头脑风暴） -> 主会话：不分配，直接花在主账本最划算", "探索性搜索/独立子任务/第二意见审查/并行多任务 -> subagent：分配到隔离工作内存，保护主线", "判断标准：只关心结论、不关心过程 -> 适合 subagent；过程本身要留在主线 -> 留主会话", "这是全场落点3：把「上下文是预算」收束为可操作的决策框架"], "code": "决策对照表 -- 预算该不该分配\n\n场景特征                 -> 选择      -> 预算含义\n简单 / 连贯 / 迭代 / 探索性对话（头脑风暴） -> 主会话    -> 不分配，花在主账本最划算\n探索性搜索 / 独立子任务 / 审查 / 并行 -> subagent  -> 分配到隔离工作内存，保护主线\n\n判断标准：只关心结论、不关心过程 -> subagent\n         过程本身要留在主线参与迭代 -> 主会话"}} />;
const Page21: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "CLOSING", "title": "立意闭环回顾", "bullets": ["「上下文是预算」三处呼应，串成一条完整立意线：", "开头（Slide 3，落点1）：简单/连贯任务不值得分配预算，直接花在主账本最划算", "过渡（Slide 8，落点2）：过程预算隔离到 subagent，主账本只记结论 -- 主代理持结论不持过程", "收口（Slide 20，落点3）：决策框架 = 预算该不该分配，把立意变成可带走的判断标准", "一句话总结：主代理持结论，不持过程 -- 这就是上下文管理的艺术"], "code": ""}} />;
const Page22: Page = () => <Slide data={{"layout": "links", "eyebrow": "CLOSING", "title": "Q&A + 资源", "bullets": ["Q&A：欢迎就决策框架、自定义 subagent、实战场景提问", "资源一：labuladong《Sub Agent：上下文管理的艺术》 https://labuladong.online/zh/ai-coding/basics/sub-agent/", "资源二：ClaudeCode 文档 -- `.claude/agents/` 目录自定义 agent https://docs.claude.com/en/docs/claude-code/sub-agents", "后续：接下来是实战案例演示（Slide 23+），把决策框架落到真实操作"], "code": ""}} />;
const Page23: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "DEMO", "title": "实战案例介绍", "bullets": ["演示目标：用一个自定义 code-reviewer agent 审查一段代码", "定位：这是重构 auth 模块的前置审查 -- 重构前用 subagent 摸清隐患，再据此重构", "场景映射：第二意见审查（Slide 10）+ 自定义 agent（Slide 16）", "串联价值：一次演示同时验证「自定义 agent」与「第二意见审查」两块内容", "与贯穿案例同源：仍用 auth.ts / session.ts / middleware.ts 三个文件", "预期看点：主 Agent 调用 -> 子 Agent 在独立上下文读代码/跑检查 -> 返回审查结论", "关键观察：主上下文只多一段摘要，不沾代码细节"], "code": ""}} />;
const Page24: Page = () => <Slide data={{"layout": "steps", "eyebrow": "DEMO", "title": "演示过程", "bullets": ["Step A：展示 `.claude/agents/code-reviewer.md`（frontmatter + system prompt）", "Step B：主 Agent 接收「审查这段代码」指令，自动调用 code-reviewer subagent", "Step C：子任务面板弹出，子 Agent 在独立上下文读代码、跑 grep/bash 检查", "Step D：子 Agent 返回审查摘要（问题清单 + 建议），主上下文只多这段摘要", "边演示边强调：主上下文始终干净，只接收结论，不沾代码细节", "看完整链路：调用 -> 独立工作 -> 返回摘要，这就是「过程隔离、只回结论」"], "code": "子 Agent 返回的审查摘要样例：\n\n审查结果：\n1. auth.ts:42 密码比较未用恒定时间，有计时攻击风险\n2. session.ts 缺少 Redis 连接超时设置\n3. middleware.ts 的错误处理会泄露堆栈信息\n建议：修复上述 3 项后再合并。"}} />;
const Page25: Page = () => <Slide data={{"layout": "bullets", "eyebrow": "DEMO", "title": "演示复盘", "bullets": ["对照决策框架（Slide 20）：审查 = 只关心结论不关心过程 -> 适合 subagent", "收益：主上下文未被代码细节污染，审查者独立上下文能跳出思维定势", "成本：一次 subagent 调用的 token 开销，但换来主上下文干净 + 更客观的审查", "落地建议：把反复出现的审查流程沉淀成自定义 agent（呼应 Slide 17）", "决策框架回答「为什么这里值得用」：过程可隔离 + 结论可压缩 = 该分配预算", "立意收束：这次演示是「预算该不该分配」的一次具体回答", "案例收束：审查完即进入重构执行 -- 摸清隐患后主线回到重构模块本身，贯穿案例在此落地", "摘要需校验：subagent 摘要仍需主 Agent 校验关键结论 -- 隔离过程不等于盲信结论（呼应 Slide 12）"], "code": ""}} />;
export const meta: SlideMeta = {
  title: 'ClaudeCode Subagent 上下文管理的艺术',
  createdAt: '2026-07-15T00:00:00Z',
};

export default [
    Page1,
  Page2,
  Page3,
  Page4,
  Page5,
  Page6,
  Page7,
  Page8,
  Page9,
  Page10,
  Page11,
  Page12,
  Page13,
  Page14,
  Page15,
  Page16,
  Page17,
  Page18,
  Page19,
  Page20,
  Page21,
  Page22,
  Page23,
  Page24,
  Page25
] satisfies Page[];
