# Session Plan - 新增 Agent Teams 章节

> Created: 2026-07-16
> Goal: 在现有 deck 末尾 Closing 之前新增 PART 6 - Agent Teams，共 4 页幻灯片，并同步更新目录与 content mapping。

---

## 1. Goal

在 `deck/slides/subagent-context/slides.tsx` 中新增一个章节，升华引入 Agent teams 概念：

- 说明 Agent teams 的定义与协作方式。
- 通过表格对比 Subagents vs Agent teams（5 个维度）。
- 用用户提供的 [Image #4] 展示 Subagents / Agent teams 架构对比。
- 保持现有 Raycast 风格与 Highlight 高亮一致性。

---

## 2. Solution Outline

1. **扩展类型**（`types.ts`）
   - 新增 `layout: 'table' | 'image'`。
   - `SlideData` 新增可选字段 `image?: { src: string; alt?: string }` 或复用现有字段组合，用于 `image` 布局。

2. **新增布局组件**（`components.tsx`）
   - `TableLayout`：表头 3 列（维度 / Subagents / Agent teams），5 行内容，使用现有 palette 变量，字体大小适配 1920×1080。
   - `ImageLayout`：全屏居中展示图片，保持原始比例，最大宽度不超过 1600px，底部留足 Footer 空间。

3. **图片资源**
   - 源文件：`/Users/zhangxiong/.claude/image-cache/7c565af5-95cf-429e-b5e6-968212ea8417/4.png`
   - 目标路径：`deck/slides/subagent-context/assets/agent-teams-comparison.png`
   - 若 `assets/` 目录不存在则创建。

4. **新增 4 页幻灯片**（插入到 Closing「总结：上下文管理的艺术」之前）
   - Slide A: `layout: section`
     - eyebrow: `PART 6`
     - title: `Agent Teams：从 SubAgent 到团队协作`
     - body: Agent teams 让你协调多个 Claude Code 实例一起工作。一个会话充当团队负责人，协调工作、分配任务和综合结果。队友独立工作，每个都在自己的 context window 中，并直接相互通信。
   - Slide B: `layout: emphasis`
     - eyebrow: `PART 6`
     - title: `Agent Teams 的核心特征`
     - bullets:
       - 队友独立工作，每个都在自己的 context window 中。
       - 队友可以直接相互通信，而不是只能向主代理汇报。
       - 与 subagents 不同，subagents 在单个会话中运行，只能向主代理报告。
   - Slide C: `layout: table`
     - eyebrow: `PART 6`
     - title: `Subagents vs Agent Teams`
     - table rows:
       - Context / 自己的 context window；结果返回给调用者 / 自己的 context window；完全独立
       - 通信 / 仅向主代理报告结果 / 队友直接相互发送消息
       - 协调 / 主代理管理所有工作 / 具有自我协调的共享任务列表
       - 最适合 / 只有结果重要的专注任务 / 需要讨论和协作的复杂工作
       - 令牌成本 / 较低：结果汇总回主 context / 较高：每个队友是一个独立的 Claude 实例
   - Slide D: `layout: image`
     - eyebrow: `PART 6`
     - title: `Subagents vs Agent Teams 架构对比`
     - image: `./assets/agent-teams-comparison.png`

5. **更新目录页（Slide 2）**
   - 在 cards 列表末尾新增：
     - title: `06 - Agent Teams`
     - body: 从 SubAgent 到多智能体协作，理解 Agent Teams 与 Subagents 的差异与适用场景。
   - 高亮关键词：`Agent Teams`、`<Highlight>Subagents</Highlight>`。

6. **更新 content-mapping.md**
   - 在 Slide 23 之后、Slide 24（原 Closing）之前插入 4 行新 slide 映射。
   - 原 Slide 24/25 编号顺延为 28/29。

7. **构建与验证**
   - 在 `deck/` 目录运行 `npm run build`，确保无 TS/构建错误。
   - 可选运行 `npm run dev` 并截取 1920×1080 下新章节的截图，确认无溢出、Footer 不重叠。

---

## 3. Parameters & Constraints

- 使用 `npm` 而非 `pnpm`。
- 不要修改 `package.json`、`open-slide.config.ts` 或其他 slides。
- 仅使用 `react` 和标准 web API，不添加依赖。
- 保持现有代码风格：CSS 变量、palette、动画延迟、不可变更新。
- 函数 <50 行，文件若超过 800 行需拆分（目前 `components.tsx` 393 行，新增后若接近 800 需拆分布局组件）。

---

## 4. Task Split & Owners

| # | Task | Owner | Output |
|---|------|-------|--------|
| T9 | 实现 Agent Teams 章节（类型、组件、slides、资源、文档同步） | frontend-dev | 可构建通过的代码 + 更新后的 content-mapping.md |
| T10 | 审查新增章节（内容、视觉、构建、无重叠） | reviewer | findings.md + Verdict |

---

## 5. Dispatch Order

1. **frontend-dev** 先收到完整需求与计划，开始 T9。
2. frontend-dev 完成后：
   - 更新自己的 `task-agent-teams-chapter/findings.md`
   - `SendMessage(to: "reviewer", ...)` 请求审查
   - `SendMessage(to: "team-lead", ...)` 汇报完成
3. **reviewer** 收到审查请求后开始 T10，完成后 `SendMessage(to: "team-lead", ...)` 报告 Verdict。

---

## 6. Rollback

- 若构建失败且 15 分钟内无法定位，回退到最近一次成功 commit：`git checkout -- deck/slides/subagent-context/`（保留 `.plans/` 文档更新）。
- 若图片路径导致 404，检查 `assets/` 目录相对路径或改用 `import` 方式引用。
