# subagent-ppt - Main Plan

> Status: COMPLETE
> Created: 2026-07-14
> Updated: 2026-07-15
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
| Content Mapping | docs/content-mapping.md | 25 页 PDF 到 deck 页面的映射清单 |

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

已完成：reviewer 正式复核 verdict 为 [OK]。存在 2 个 LOW 级可维护性建议，后续按需处理。

## 6. Review Result

- reviewer verdict: **[OK]**
- 报告位置：`.plans/subagent-ppt/reviewer/review-deck-revisions/findings.md`
- LOW 问题已修复：
  1. `.plans/subagent-ppt/docs/content-mapping.md` 已从 25 页更新为 21 页
  2. `deck/slides/subagent-context/index.tsx` 已新增 `SlideData` / `SlideProps` interface，移除 `data: any`

## 7. Change Request

| # | Requirement | Detail |
|---|-------------|--------|
| R1 | 背景光斑随机不重复 | 参考 `ref/raycast-api/raycast-api.html` 官方 demo，确保每一页 slide 的背景光斑位置/形态随机且不重复 |
| R2 | 首页讲师信息 | 第 1 页增加：上海万达 - 张雄 |
| R3 | 删除指定页 | 删除第 15、23、24、25 页 |

## 8. Updated Task Summary

| # | Task | Owner | Status | Plan File |
|---|------|-------|--------|-----------|
| T1 | 调研 open-slide + Raycast 风格 | researcher | complete | .plans/subagent-ppt/researcher/research-open-slide-raycast/task_plan.md |
| T2 | 实现 HTML slide deck | frontend-dev | complete | .plans/subagent-ppt/frontend-dev/task-implement-deck/task_plan.md |
| T3 | 审查 deck 输出 | reviewer | complete | .plans/subagent-ppt/reviewer/review-deck/task_plan.md |
| T4 | deck 修订（光斑、讲师、删页） | frontend-dev | complete | .plans/subagent-ppt/frontend-dev/task-deck-revisions/task_plan.md |
| T5 | 审查 deck 修订输出 | reviewer | complete | .plans/subagent-ppt/reviewer/review-deck-revisions/task_plan.md |
| T6 | 提取 PDF 内容结构 | researcher | complete | .plans/subagent-ppt/researcher/extract-pdf-content/task_plan.md |
| T7 | 基于 PDF 重新制作 deck | frontend-dev | complete | .plans/subagent-ppt/frontend-dev/task-remake-from-pdf/task_plan.md |
| T8 | 审查新 deck | reviewer | complete | .plans/subagent-ppt/reviewer/review-deck-from-pdf/task_plan.md |
| T9 | 新增 Agent Teams 章节 | frontend-dev | complete | .plans/subagent-ppt/frontend-dev/task-agent-teams-chapter/task_plan.md |
| T10 | 审查 Agent Teams 章节 | reviewer | complete | .plans/subagent-ppt/reviewer/review-agent-teams-chapter/task_plan.md |

| T11 | 代码审查 Agent Teams 章节 | reviewer-2 | in_progress | .plans/subagent-ppt/reviewer/review-agent-teams-code/task_plan.md |
| T12 | 修复代码审查发现的问题 | frontend-dev | pending | .plans/subagent-ppt/frontend-dev/task-agent-teams-code-fix/task_plan.md |

## 9. Agent Teams 章节变更

- 插入位置：Slide 23 之后、Closing 之前
- 新增页数：4 页（章节页 / 核心特征 / 对比表 / 架构图）
- 新增布局：`table`、`image`
- 会话计划：`.plans/subagent-ppt/session-1-agent-teams-plan.md`
