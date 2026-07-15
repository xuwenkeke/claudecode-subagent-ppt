# Research: open-slide + Raycast style - Report

> Agent: researcher
> Status: complete
> Created: 2026-07-14

---

## Summary

open-slide.dev 是一个基于 **React + Vite** 的幻灯片框架。每个 deck 是一个 open-slide workspace，slide 以 `slides/<id>/index.tsx` 形式存在，每页是一个零 prop 的 React 组件，渲染到固定的 **1920×1080** 画布中。

Raycast Developer API demo 的源码在 open-slide 官方仓库 `apps/demo/slides/raycast-api/index.tsx` 中可直接复用。其核心是：深色背景 `#0E0E0E`、强调色 `#FF6363`、卡片 `#1A1A1A`、大标题 76–112px、Eyebrow/Footer/Glow 三个通用组件。

## 1. open-slide.dev 基础用法

### 初始化工作区

```bash
npx @open-slide/cli init deck --name subagent-context --use-npm --no-git
cd deck
npm run dev
```

已在本项目执行，生成目录 `deck/`。

### 文件约定

- 入口：`slides/<kebab-case-id>/index.tsx`
- 资源：`slides/<id>/assets/`
- 每个 slide 导出：
  - `export const design: DesignSystem = { ... }`（主题 token）
  - `export const meta: SlideMeta = { title, createdAt }`
  - `export default [Page1, Page2, ...] satisfies Page[]`

### 核心类型示例

```tsx
import { type DesignSystem, type Page, type SlideMeta, useSlidePageNumber } from '@open-slide/core';

export const design: DesignSystem = {
  palette: { bg: '#0E0E0E', text: '#F5F5F5', accent: '#FF6363' },
  fonts: {
    display: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
    body: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
  },
  typeScale: { hero: 112, body: 24 },
  radius: 14,
};

export const meta: SlideMeta = {
  title: 'ClaudeCode Subagent 上下文管理的艺术',
  createdAt: '2026-07-15T00:00:00Z',
};

export default [Cover, Body] satisfies Page[];
```

### 画布与排版

- 固定画布 1920×1080，使用绝对像素值。
- 内容边距 120–160px。
- 字号建议：Hero 140–200px，Section 80–120px，Page 56–80px，Body 32–44px，Caption 22–28px。
- 禁止 `overflow: auto/scroll`；超出 1080px 的内容会被裁切，需拆分页面。
- 页码使用 `useSlidePageNumber()`，不要硬编码。

### 渐变/动画

- 用 CSS `@keyframes` + `<style>` 注入动画类。
- 推荐入场动画 `rcFadeUp`：`translateY(16px) → 0`，`opacity 0 → 1`。
- 页间动画可选；默认 snap 也可以。

## 2. Raycast 视觉风格拆解

源码路径（官方仓库）：`apps/demo/slides/raycast-api/index.tsx`
可直接移植的常量：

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

const fonts = {
  sans: '-apple-system, BlinkMacSystemFont, "Inter", "SF Pro Display", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
};
```

通用组件模式：

- **Glow**：绝对定位的径向渐变光斑，`blur(40px)`，用于背景氛围。
- **Eyebrow**：胶囊形标签，背景 `surface`，边框 `border`，文字大写、字距宽、muted 色，左侧带三个同心圆 accent 标记。
- **Footer**：左下角固定文字 + 右下角 `current / total` 页码，mono 字体。
- **Card**：`surface` 背景 + `border` 边框 + `borderRadius: var(--osd-radius)`。
- **代码块**：`surface` 背景 + mono 字体，关键字用紫/绿/蓝/红高亮（参考 Raycast AIApi 页）。

## 3. 可直接使用的最小骨架

已验证来源：官方 Raycast demo。建议 frontend-dev 直接基于该文件改写，保留 `design`、`palette`、`fonts`、`fill`、`Glow`、`Eyebrow`、`Footer`、`Style`、`keyframes` 等基础设施，把内容替换为 25 页中文 slide。

骨架入口：`deck/slides/subagent-context/index.tsx`。

## 4. 25 页内容映射建议

全部 25 页放到一个 slide 文件：`deck/slides/subagent-context/index.tsx`。
每页对应 `slides/` 中的 1 个 Markdown slide。

| open-slide 页 | 标题 | 来源文件 | 建议布局 |
|---|---|---|---|
| 1 | 封面 | slides/01-cover.md | Cover 居中/左对齐 + 大标题 |
| 2 | 开场钩子 + 立意预告 | slides/01-cover.md | 左文右图/要点 |
| 3 | 单会话的用武之地 | slides/02-single-session.md |  Eyebrow + 4 个 card |
| 4 | 一个会话一个主题 | slides/02-single-session.md | 居中原则页 |
| 5 | 单会话的痛点 | slides/02-single-session.md | 左文 + 代码 messages 示意 |
| 6 | 痛点小结 | slides/02-single-session.md | 居中提问页 |
| 7 | 案例对照：两条路径 | slides/03-comparison.md | 双栏对照 |
| 8 | 核心差异 + 预算立意 | slides/03-comparison.md | 大标题 + 差异卡片 |
| 9 | subagent 本质 + 外包类比 | slides/04-subagent-deep-dive.md | 左文右图/流程 |
| 10 | 四类适配任务 | slides/04-subagent-deep-dive.md | 2×2 卡片 |
| 11 | 两类不适配 | slides/04-subagent-deep-dive.md | 两个对比卡片 |
| 12 | 不是越多越好 | slides/04-subagent-deep-dive.md | 要点 + 推荐搭配 |
| 13 | 大多数自动 | slides/05-tools-and-custom.md | 流程条 |
| 14 | ClaudeCode 内置类型 | slides/05-tools-and-custom.md | 三列卡片 |
| 15 | Codex 对照 | slides/05-tools-and-custom.md | 三列对比 |
| 16 | 自定义 subagent | slides/05-tools-and-custom.md | 左文右代码 |
| 17 | 何时自定义 | slides/05-tools-and-custom.md | 判断标准卡片 |
| 18 | 成本意识 | slides/06-cost-decision.md | 居中强调 |
| 19 | 主动引导并行 | slides/06-cost-decision.md | 指令示例代码块 |
| 20 | 决策框架 | slides/06-cost-decision.md | 对照表 |
| 21 | 立意闭环回顾 | slides/07-closing.md | 三处呼应 |
| 22 | Q&A + 资源 | slides/07-closing.md | 链接列表 |
| 23 | 实战案例介绍 | slides/08-live-demo.md | 介绍页 |
| 24 | 演示过程 | slides/08-live-demo.md | Step A-D |
| 25 | 演示复盘 | slides/08-live-demo.md | 收益/成本/建议卡片 |

## 5. 限制与注意事项

- open-slide 官方暂未发现 speaker notes 功能；讲者备注可暂不作为可视内容。
- 中文字号可比英文略小 10–15%，但 body 不要低于 28px。
- 每个页面必须校验垂直高度 ≤ 1080px；Bullet 过多时拆页或合并。
- 不要新增依赖，只使用 `react` 和标准 web API。
