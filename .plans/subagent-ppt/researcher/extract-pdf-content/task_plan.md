# extract-pdf-content — 提取 PDF 内容为 deck 幻灯片结构

> Owner: researcher
> Status: complete
> Created: 2026-07-15

---

## Goal

读取 `ref/ClaudeCode Subagent 使用经验分享.pdf`（共 25 页），将完整内容提取并整理成适合当前 open-slide deck 的幻灯片结构。

## Input

- `ref/ClaudeCode Subagent 使用经验分享.pdf`
- 当前 deck 风格参考：`ref/raycast-api/raycast-api.html`
- 现有 deck 实现：`deck/slides/subagent-context/index.tsx`

## Output

- 本任务 `findings.md`：25 页 slide 的详细结构
- 格式要求：每页包含页码、推荐布局、标题、要点/正文、特殊元素说明

## Acceptance Criteria

- [x] 完整覆盖 PDF 25 页内容，无遗漏
- [x] 保持 PDF 原本的 5 个 Part 结构
- [x] 为每页选择合适的 open-slide 布局
- [x] 封面页保留讲师信息：上海万达 - 张雄
- [x] 完成后 SendMessage(to: "team-lead") 报告
