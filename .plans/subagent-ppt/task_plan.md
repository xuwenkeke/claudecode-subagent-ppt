# subagent-ppt - Main Plan

> Status: PLANNING
> Created: 2026-07-14
> Updated: 2026-07-14
> Team: subagent-ppt (researcher, frontend-dev, reviewer)
> Decision Log: .plans/subagent-ppt/decisions.md

---

## 1. Project Overview

用 [open-slide.dev](https://open-slide.dev/docs) 把仓库 `slides/` 中已有的 25 页 Markdown 内容渲染成一份 HTML 幻灯片，视觉风格参考 [Raycast Developer API](https://demo.open-slide.dev/s/raycast-api?p=2)：深色背景、珊瑚红强调色、大字号、卡片式数据展示。

本次交付物是可本地打开/可部署的 HTML slide deck，内容必须完整映射 `slides/README.md` 锁定的 1-25 页。

---

## 2. Docs Index

| Document | Location | Content |
|----------|----------|---------|
| Architecture | docs/architecture.md | open-slide 页面结构、主题配置、slide 组织方式 |
| Design | docs/design.md | Raycast 风格定义：调色板、字体、布局、动画、组件规范 |
| Content Mapping | docs/content-mapping.md | 25 页 Markdown 到 deck 页面的映射清单 |

---

## 3. Phases Overview

Task dispatch is managed via native TaskCreate/TaskList (dependencies auto-unblock).

### Phases

- Phase 0: Requirements Alignment — 已确认：用 open-slide 渲染现有 25 页内容，Raycast 风格
- Phase 1: Research — researcher 调研 open-slide API 与 Raycast 风格实现细节
- Phase 2: Core Development — frontend-dev 实现 HTML deck
- Phase 3: Review — reviewer 检查内容完整性、视觉一致性、代码可运行性
- Phase 4: Delivery — team-lead 汇总最终文件与使用说明

---

## 4. Task Summary

| # | Task | Owner | Status | Plan File |
|---|------|-------|--------|-----------|
| T1 | 调研 open-slide + Raycast 风格 | researcher | pending | .plans/subagent-ppt/researcher/research-open-slide-raycast/task_plan.md |
| T2 | 实现 HTML slide deck | frontend-dev | pending | .plans/subagent-ppt/frontend-dev/task-implement-deck/task_plan.md |
| T3 | 审查 deck 输出 | reviewer | pending | .plans/subagent-ppt/reviewer/review-deck/task_plan.md |

---

## 5. Current Phase

Phase 3：deck 已实现并通过 build，等待 reviewer 审查。
