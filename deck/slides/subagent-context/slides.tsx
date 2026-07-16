import type { SlideData } from './types';
import type { ReactNode } from 'react';
import { Highlight } from './components';
import agentTeamsComparison from './assets/agent-teams-comparison.png';

const Label = ({ children }: { children: ReactNode }) => (
  <span style={{ color: 'var(--osd-accent)', fontWeight: 700 }}>{children}</span>
);

export const slidesData: SlideData[] = [
  {
    layout: 'cover',
    eyebrow: 'OPENING',
    title: 'ClaudeCode SubAgent 使用经验分享',
    titleLines: ['ClaudeCode SubAgent', '使用经验分享'],
    body: '上海万达 - 张雄',
  },
  {
    layout: 'cards',
    eyebrow: 'OPENING',
    title: '目录',
    cards: [
      { title: <>01 - <Highlight>单会话</Highlight>的用武之地与边界</>, body: <>单会话的适用场景与核心原则，在复杂多步任务时的<Highlight>能力边界</Highlight>与局限性。</> },
      { title: <>02 - SubAgent 的核心价值</>, body: <><Highlight>任务隔离</Highlight>、保护<Highlight>上下文连贯性</Highlight>方面的关键作用。</> },
      { title: <>03 - SubAgent 的<Highlight>本质</Highlight></>, body: <>总结四类最适合其发挥价值的典型任务场景。</> },
      { title: <>04 - SubAgent 的高级用法与定制</>, body: <>探索<Highlight>自动创建</Highlight>机制、内置功能类型，以及如何通过<Highlight>自定义配置</Highlight>打造适配业务需求的专属智能工作流。</> },
      { title: <>05 - <Highlight>成本</Highlight>意识与<Highlight>决策</Highlight></>, body: <>建立对智能会话成本的清晰认知，掌握<Highlight>上下文分配</Highlight>的科学方法，形成可落地的决策判断框架。</> },
      { title: <>06 - <Highlight>Agent Teams</Highlight></>, body: <>从 <Highlight>SubAgent</Highlight> 到多智能体协作，理解 <Highlight>Agent Teams</Highlight> 与 <Highlight>Subagents</Highlight> 的差异与适用场景。</> },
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
      {
        title: '简单任务 (One-off Tasks)',
        body: (
          <>
            <br />
            <Label>特征：</Label>
            仅需单次或少量工具调用即可完成，如编写基础函数。
            <br />
            <Label>原因：</Label>
            任务信息量小，直接执行比创建子代理更高效、成本更低。
          </>
        ),
      },
      {
        title: '线性连贯任务 (Linear Tasks)',
        body: (
          <>
            <br />
            <Label>特征：</Label>
            步骤环环相扣，每步输出为下一步输入，如从头编写复杂函数。
            <br />
            <Label>原因：</Label>
            上下文的持续累积是优势，能有效保证任务的连贯性和逻辑一致性。
          </>
        ),
      },
      {
        title: '多轮迭代任务 (Iterative Tasks)',
        body: (
          <>
            <br />
            <Label>特征：</Label>
            需人机频繁互动反馈，如反复执行命令需要人工确认或调整需求。
            <br />
            <Label>原因：</Label>
            模型需时刻对话上下文，精准理解用户每一步的最新意图。
          </>
        ),
      },
      {
        title: '探索性对话 (Exploratory)',
        body: (
          <>
            <br />
            <Label>特征：</Label>
            无明确目标，旨在激发灵感，如头脑风暴 App 功能点子。
            <br />
            <Label>原因：</Label>
            持续的对话流能更好地捕捉、发展那些稍纵即逝的想法。
          </>
        ),
      },
    ],
  },
  {
    layout: 'principle',
    eyebrow: 'PART 1',
    title: <>单会话的核心原则：<Highlight>一个会话一个主题</Highlight></>,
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
    title: <>单会话的<Highlight>挤占</Highlight>：当过程压垮结论</>,
    body: '以“重构模块”为例，大量的搜索结果、文件内容、分析报告等过程信息不断堆积，挤占了有限的上下文窗口。',
    cards: [
      { title: <>上下文快速被<Highlight>挤占</Highlight></>, body: '搜索结果、代码片段、分析报告等一次性信息大量占据窗口，导致上下文迅速膨胀。核心任务被稀释：当需要生成真正的代码或方案时，留给核心思考的有效的上下文已所剩无几，模型“记忆”不足。' },
    ],
    quote: '过程和结论被迫挤在同一空间，导致真正用于解决问题的上下文被严重挤占。',
  },
  {
    layout: 'section',
    eyebrow: 'PART 2',
    title: 'SubAgent 如何拯救你的上下文',
  },
  {
    layout: 'comparison',
    eyebrow: 'PART 2',
    title: '路径对比：单会话 vs. SubAgent',
    left: {
      title: '路径一：单会话模式',
      bullets: [
        '过程：主 Agent 独立执行所有步骤，从搜索、读取文件到分析与规划，全程在单一上下文中完成。',
        '结果：全部文件内容、详细分析过程堆积在主上下文，导致信息过载，增加后续编码阶段的处理负担。',
        '痛点：上下文被无关信息塞满，“大脑”负担重，影响决策效率。',
      ],
    },
    right: {
      title: '路径二：引入 SubAgent 的新模式',
      bullets: [
        '过程：主 Agent 创建独立的 SubAgent，赋予明确任务；SubAgent 在独立环境中完成所有探索与分析工作。',
        '结果：SubAgent 仅返回一份精炼的摘要报告，主上下文保持干净、聚焦。',
        '优势：信息过滤，主 Agent 可直接基于摘要进入核心编码，效率大幅提升。',
      ],
    },
  },
  {
    layout: 'comparison',
    eyebrow: 'PART 2',
    title: '核心差异',
    left: {
      title: '单会话模式',
      bullets: [
        '过程预算与结论预算全部消耗在主账本上。',
        '无隔离机制，极易导致上下文爆炸，系统不可控。',
      ],
    },
    right: {
      title: 'SubAgent 模式',
      bullets: [
        '过程被隔离在独立的上下文中。',
        '主会话仅记录结论，将昂贵的探索过程隔离，保护主会话资源。',
      ],
    },
    highlight: '把探索过程隔离在独立的上下文里，只把结论带回主线。核心原则：主会话持结论，不参与过程。',
  },
  {
    layout: 'section',
    eyebrow: 'PART 3',
    title: 'SubAgent（子代理）的本质',
    body: '深入解析协作智能体的技术内核，探索主 Agent 与 SubAgent 的分工协作模式，掌握在复杂场景下高效调度与协同的实战方法论，解锁智能体系统的更强效能。',
  },
  {
    layout: 'cards-3',
    eyebrow: 'PART 3',
    title: <>子代理的<Highlight>本质</Highlight>：一个高效的“外包助理”</>,
    cards: [
      { title: '01 - 技术本质', body: 'SubAgent 本质上是主 Agent 新开的独立 messages 数组，拥有全新、干净的上下文环境，确保任务处理的独立性。' },
      { title: '02 - 工作方式', body: (
        <>
        - 派遣任务：主 Agent 将子任务作为 Prompt 发送给 SubAgent。<br />
        - 独立工作：在独立上下文环境中，自主调用工具完成任务。<br />
        - 返回结论：将处理后的最终结果返回给主 Agent。
        </>
      ) },
      { title: '03 - 生动类比', body: '就像请一位外包助理，让他独立完成资料搜集与整理，最后只返回一份简洁结论。这样你的主会话路始终清晰，不会被繁杂细节干扰。' },
    ],
  },
  {
    layout: 'cards-2x2',
    eyebrow: 'PART 3',
    title: <>四类<Highlight>最适合</Highlight> SubAgent 的任务</>,
    body: '判断标准：我们只关心结论，不关心过程。',
    cards: [
      { title: 'A. 探索性搜索', body: '示例：找出项目里所有跟用户鉴权相关的代码文件，并梳理它们之间的调用关系。' },
      { title: 'B. 独立性强的子任务', body: '示例：给我刚才写的那个 calculate_shipping 函数写一套完整的单元测试。' },
      { title: 'C. 需要“第二意见”的审查', body: '示例：我写完了这段代码，请帮我审查一下，重点关注代码质量、安全性和最佳实践。' },
      { title: 'D. 并行处理多个任务', body: '示例：同时调研三个不同的第三方支付 API，比较它们的优缺点。' },
    ],
    highlight: '共性：过程可隔离，结论可复用。',
  },
  {
    layout: 'cards-2',
    eyebrow: 'PART 3',
    title: <>两类<Highlight>不适合</Highlight> SubAgent 的任务</>,
    cards: [
      { title: '01 - 过于简单的任务', body: '创建 SubAgent 本身存在固定的初始化开销。如果一个任务仅需一次简单的工具调用即可完成（例如“修改变量名为 user_id”这类轻量操作），启用独立的 SubAgent 反而会增加不必要的延迟与资源成本，完全没有必要。' },
      { title: '02 - 强依赖父级上下文的任务', body: 'SubAgent 启动时处于空白上下文状态，无法直接共享主会话的历史信息。若子任务需要大量复述前置对话、背景细节才能推进，其信息传递的成本将远高于“过程隔离”带来的收益，此时直接在主会话中处理会更高效。' },
    ],
    highlight: '当“为让 SubAgent 理解任务而复述信息的成本”，明显超过“使用 SubAgent 进行过程隔离所带来的收益”时，应果断放弃使用 SubAgent，选择更直接的处理方式。',
  },
  {
    layout: 'emphasis',
    eyebrow: 'PART 3',
    title: 'SubAgent 并非越多越好',
    bullets: [
      'ClaudeCode 版本演化印证：从默认多开 SubAgent 直接执行，转向少开 SubAgent，更依赖主 Agent 进行深入推理。',
      'SubAgent 负责收窄边界：承担探索性、信息收集性工作，将模糊问题转化为清晰、具体的问题。',
      '关键洞察：SubAgent 是主 Agent 的得力助手，而非替代者。合理的分工协作，才能最大化模型的效能与推理质量。',
    ],
  },
  {
    layout: 'section',
    eyebrow: 'PART 4',
    title: 'SubAgent 的高级用法',
    body: '探索自动创建机制、内置功能类型，以及如何通过自定义配置打造适配业务需求的专属智能工作流。',
    cards: [
      { title: '自动创建机制', body: '深入解析 SubAgent 的自动生成与管理逻辑，实现任务的智能分发与并行处理，提升系统响应效率。' },
      { title: '自定义专属工作流', body: '通过灵活配置 SubAgent 参数与功能模块，构建高度定制化的任务处理流程，满足复杂业务场景需求。' },
    ],
  },
  {
    layout: 'steps',
    eyebrow: 'PART 4',
    title: '大多数情况下，让 ClaudeCode 自动处理',
    body: '在日常开发中，你几乎不需要手动创建 SubAgent。ClaudeCode 的主 Agent 具备高度智能，能够自主判断任务复杂度并决定是否需要“分身”。当界面弹出“子任务面板”时，即代表主 Agent 已自动创建并调度 SubAgent 并行处理子任务，整个过程无需干预，你只需关注最终结果。',
    bullets: [
      '自主决策：主 Agent 分析任务需求，独立判断是否需要拆分，决定是否生成 SubAgent。',
      '生成指令：自动编写精准的子任务 Prompt，明确目标、范围与交付标准。',
      '独立执行：SubAgent 接管具体子任务，并行完成编码、调试或分析工作。',
      '结果聚合：子任务结果自动汇总并提炼摘要，返回给主 Agent 形成最终交付。',
    ],
  },
  {
    layout: 'cards-3',
    eyebrow: 'PART 4',
    title: 'ClaudeCode 内置的 SubAgent 类型',
    body: '主 Agent 会根据任务的性质与复杂度，自动调度并选择最合适的内置 SubAgent 类型，实现从信息检索到执行落地的全流程智能化处理。',
    cards: [
      { title: 'Explore Agent', body: `用途：快速只读搜索，用于快速熟悉代码库结构、定位目标文件或检索特定代码片段。
特点：响应速度最快，计算成本最低，适合高频轻量查询场景。` },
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
    title: '自定义SubAgent：打造专属工作流',
    body: '对于一些固定的、个性化的工作流，自定义 SubAgent 能极大提升效率。通过简单的配置，即可将其定制为专属领域的专家，自动处理特定任务。',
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
      { title: '固定流：定制化提效', body: '针对代码审查、日志分析、邮件摘要等高频且规则固定的场景，自定义 SubAgent 能精准匹配需求，显著降低重复操作成本，提升执行一致性。' },
    ],
    highlight: '避坑指南：在 Prompt 中通过符号（如 @code-reviewer）显式指定目标 Agent 名称，可避免主模型因语义模糊而错误分发任务，确保复杂工作流中工具调用的准确性与稳定性。',
  },
  {
    layout: 'section',
    eyebrow: 'PART 5',
    title: '成本意识与决策',
    body: '在享受 SubAgent 带来的便利时，我们必须具备成本意识，并建立一套清晰的决策框架，来指导我们如何最优地分配上下文预算，确保在提升效率的同时，实现资源利用的最大化。',
  },
  {
    layout: 'emphasis',
    eyebrow: 'PART 5',
    title: '成本意识：SubAgent不是“免费分身”',
    bullets: [
      '独立上下文 = 独立 Token 消耗：每个 SubAgent 拥有独立的运行上下文，这意味着每一个分身都会产生独立的 Token 消耗，而非共享主 Agent 的资源池。',
      '并行越多，总成本显著增加：主 Agent 同时开启多个 SubAgent 并行工作时，Token 消耗会呈叠加效应上升。我们需要在效率提升与成本增加之间做理性权衡。',
      '预算不是免费的，每一分都要算总账：在决定是否拆分任务给 SubAgent 前，需评估其带来的价值是否覆盖额外的成本消耗，每一次资源分配都要以“投入产出比”为标尺。',
    ],
  },
  {
    layout: 'code',
    eyebrow: 'PART 5',
    title: '主动引导并行',
    body: '我们可以通过明确的指令，主动引导主 Agent 进行并行处理，从而最大化效率。主 Agent 会理解意图，创建独立的 SubAgent 并行工作，最终输出清晰的结论。',
    code: `请用三个独立的 SubAgent，分别调研以下三个模块：
1. auth 模块的鉴权链路；
2. batch 模块的依赖；
3. groovvy 模块的逻辑。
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
      title: 'SubAgent 子智能体',
      bullets: [
        '适用场景：探索性搜索、独立子任务、寻求“第二意见”、并行处理。',
        '预算含义：隔离过程预算，只带回结论以保护主线，实现资源并行利用与效率最大化。',
      ],
    },
    highlight: '核心判断标准：只关心结论，不关心过程？ → SubAgent。过程本身需要留在主线参与迭代？ → 主会话。',
  },
  {
    layout: 'section',
    eyebrow: 'PART 6',
    title: <>Agent Teams：从 <Highlight>SubAgent</Highlight> 到团队协作</>,
    body: 'Agent teams 让你协调多个 Claude Code 实例一起工作。一个会话充当团队负责人，协调工作、分配任务和综合结果。队友独立工作，每个都在自己的 context window 中，并直接相互通信。',
  },
  {
    layout: 'emphasis',
    eyebrow: 'PART 6',
    title: 'Agent Teams 的核心特征',
    bullets: [
      '队友独立工作，每个都在自己的 context window 中。',
      '队友可以直接相互通信，而不是只能向主代理汇报。',
      '与 subagents 不同，subagents 在单个会话中运行，只能向主代理报告。',
    ],
  },
  {
    layout: 'table',
    eyebrow: 'PART 6',
    title: 'Subagents vs Agent Teams',
    table: {
      headers: ['维度', 'Subagents', 'Agent Teams'],
      rows: [
        ['Context', '自己的 context window；结果返回给调用者', '自己的 context window；完全独立'],
        ['通信', '仅向主代理报告结果', '队友直接相互发送消息'],
        ['协调', '主代理管理所有工作', '具有自我协调的共享任务列表'],
        ['最适合', '只有结果重要的专注任务', '需要讨论和协作的复杂工作'],
        ['令牌成本', '较低：结果汇总回主 context', '较高：每个队友是一个独立的 Claude 实例'],
      ],
    },
  },
  {
    layout: 'image',
    eyebrow: 'PART 6',
    title: 'Subagents vs Agent Teams 架构对比',
    image: { src: agentTeamsComparison, alt: 'Subagents vs Agent Teams 架构对比' },
  },
  {
    layout: 'closing',
    eyebrow: 'CLOSING',
    title: '总结：上下文管理的艺术',
    body: '学会使用 SubAgent，将过程与结论分离，是掌控 ClaudeCode 上下文、释放其真正潜力的关键。',
  },
  {
    layout: 'links',
    eyebrow: 'CLOSING',
    title: 'Q&A & 资源',
    bullets: [
      '欢迎提问：大家对今天分享的决策框架、自定义 SubAgent 或任何实战场景有什么问题吗？',
      'labuladong - 上下文管理的艺术：深入探讨 SubAgent 的核心原理与设计模式，详解如何构建高效的上下文管理机制。https://labuladong.online/zh/ai-coding/basics/sub-agent/',
      'ClaudeCode 官方文档：官方技术指南，提供自定义 Agent 的详细接口说明、API 参考及最佳实践案例。https://docs.claude.com/en/docs/claude-code/sub-agents',
    ],
  },
];

