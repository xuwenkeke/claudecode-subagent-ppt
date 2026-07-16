# task-agent-teams-chapter - Findings

> Owner: frontend-dev
> Updated: 2026-07-16

---

## 变更摘要

T9 已完成：在 deck 末尾 Closing 之前新增 PART 6 - Agent Teams 章节，共 4 页幻灯片，并同步更新目录与 content mapping。

### 新增/修改文件

| 文件 | 变更内容 | 关键行号 |
|------|----------|----------|
| `deck/slides/subagent-context/types.ts` | layout 联合类型新增 `'table' \| 'image'`；`SlideData` 新增 `image` 与 `table` 可选字段 | L9, L23-24 |
| `deck/slides/subagent-context/components.tsx` | 新增 `TableLayout`（3 列表格）与 `ImageLayout`（全屏居中图片）；在 `Slide` 组件中注册两种布局 | L332-374, L376-395, L456-457 |
| `deck/slides/subagent-context/slides.tsx` | 目录新增 `06 - Agent Teams` 卡片；Closing 前插入 4 页新 slide | L28, L337-374 |
| `deck/slides/subagent-context/index.tsx` | 新增 Page26-Page29 并导出到默认数组 | L40-43, L53 |
| `deck/slides/subagent-context/assets/agent-teams-comparison.png` | 新增图片资源（来源：image-cache/.../4.png） | — |
| `.plans/subagent-ppt/docs/content-mapping.md` | 25 → 29 页；插入 4 行 Agent Teams 映射；Closing/Q&A 编号顺延 | L3, L33-39 |

### 新增 4 页幻灯片内容

1. **Slide 24 / Section** — `Agent Teams：从 SubAgent 到团队协作`
2. **Slide 25 / Emphasis** — `Agent Teams 的核心特征`（3 条核心 bullet）
3. **Slide 26 / Table** — `Subagents vs Agent Teams`（5 行 × 3 列对比表）
4. **Slide 27 / Image** — `Subagents vs Agent Teams 架构对比`（全屏架构图）

原 Closing 与 Q&A 资源页顺延为 Slide 28、Slide 29。

---

## 验证结果

- [x] `cd deck && npm run build` 通过，无 TypeScript/构建错误。
- [x] 预览服务器 1920×1080 下逐页检查新章节：
  - Slide 24：标题居中，无溢出，Footer 不重叠。
  - Slide 25：3 条 bullet 卡片完整显示，无溢出。
  - Slide 26：5 行 3 列表格完整显示，列宽均匀，无溢出。
  - Slide 27：架构图居中加载正常，保持比例，底部留足 Footer 空间。
  - Slide 2（目录）：新增 `06 - Agent Teams` 卡片显示正常，高亮关键词生效。
  - Slide 28/29（原 Closing/Q&A）：编号顺延正确，内容无变化。
- [x] 总页数从 25 更新为 29，页脚计数器正确显示 `XX / 29`。

---

## 实现说明

- 图片资源通过 `import agentTeamsComparison from './assets/agent-teams-comparison.png'` 引入，确保 Vite 构建时正确复制到 `dist/assets/` 并处理缓存哈希。
- `components.tsx` 当前约 460 行，未超过 800 行拆分阈值，新布局保留在同一文件。
- 所有数据更新遵循不可变模式：使用新对象/数组，未修改现有 slidesData 项。
