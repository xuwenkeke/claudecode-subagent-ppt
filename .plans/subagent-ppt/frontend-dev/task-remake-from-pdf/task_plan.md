# task-remake-from-pdf — 基于 PDF 重新制作 deck

> Owner: frontend-dev
> Status: pending
> Created: 2026-07-15

---

## Goal

基于 researcher 从 PDF 提取的幻灯片结构，使用当前 deck 的 Raycast 风格重新制作 deck，替换现有 `deck/slides/subagent-context/index.tsx` 内容。

## Requirements

1. **替换现有 deck**
   - 重写 `deck/slides/subagent-context/index.tsx`
   - 移除旧 21 页内容，改为 PDF 的 25 页内容

2. **保留当前视觉风格**
   - 深色背景 `#0E0E0E`
   - 珊瑚红强调色 `#FF6363`
   - 大字号、卡片式数据展示
   - 背景光斑随机不重复（沿用 `getGlowParams`）

3. **封面信息**
   - 标题：ClaudeCode Subagent 使用经验分享
   - 副标题：上下文管理的艺术
   - 讲师信息：上海万达 - 张雄

4. **严格按 PDF 25 页制作**
   - 保持 5 个 Part 结构
   - 每页内容尽量还原 PDF 原文

## Input

- researcher 输出：`.plans/subagent-ppt/researcher/extract-pdf-content/findings.md`
- 当前 deck：`deck/slides/subagent-context/index.tsx`
- 视觉规范：`.plans/subagent-ppt/docs/design.md`

## Output

- 新的 `deck/slides/subagent-context/index.tsx`
- 本任务 `findings.md` 记录实现要点
- `npm run build` 通过

## Acceptance Criteria

- [ ] 25 页连续编号，导出数组为 `export default [Page1, ..., Page25]`
- [ ] 首页显示标题、副标题、讲师信息
- [ ] 每页背景光斑随机不重复
- [ ] 内容与 PDF 25 页 1:1 对应
- [ ] `npm run build` 通过
- [ ] 无 console error
- [ ] 完成后请求 reviewer 审查
