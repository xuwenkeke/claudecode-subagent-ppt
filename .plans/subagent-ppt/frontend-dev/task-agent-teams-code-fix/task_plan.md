# task-agent-teams-code-fix - Task Plan

> Owner: frontend-dev
> Status: in_progress
> Review Report: `.plans/subagent-ppt/reviewer/review-agent-teams-code/findings.md`

---

## Goal

根据 code-reviewer 的审查报告，修复 Agent Teams 章节的 4 个问题（2 MEDIUM + 2 LOW）。

---

## Fixes

### F1. [LOW] `'Agent teams'` → `'Agent Teams'`（~1 分钟）
- File: `deck/slides/subagent-context/slides.tsx:359`
- `headers: ['维度', 'Subagents', 'Agent teams']` → `headers: ['维度', 'Subagents', 'Agent Teams']`

### F2. [MEDIUM] TableLayout index-as-key 加注释
- File: `deck/slides/subagent-context/components.tsx:349`
- 在双层 `.map()` 前加注释：`// 当前为静态展示数据，不会在运行期增删行；如改为动态数据请替换为业务 key`

### F3. [MEDIUM] 列数一致性校验
- File: `deck/slides/subagent-context/components.tsx:334`
- 在 `TableLayout` 顶部加开发期告警：
```tsx
if (process.env.NODE_ENV !== 'production') {
  table.rows.forEach((r, i) => {
    if (r.length !== colCount) console.warn(`[TableLayout] row ${i} has ${r.length} cells, expected ${colCount}`);
  });
}
```

### F4. [LOW] 表格单元格横内边距对齐（可选）
- File: `deck/slides/subagent-context/components.tsx:345,354`
- `padding: '22px 28px'` → `padding: '22px 32px'`（与既有卡片 32px 对齐）

---

## Acceptance Criteria

- [ ] 4 个问题全部修复
- [ ] `cd deck && npm run build` 通过
- [ ] 1920×1080 预览无溢出、无 Footer 重叠
- [ ] 更新 findings.md 与 progress.md
- [ ] SendMessage(to: "team-lead") 汇报修复结果

---

## Notes

- 使用 `npm`，不要用 `pnpm`。
- 不要修改 `package.json`、`open-slide.config.ts` 或其他 slides。
- 保持现有代码风格。
