# task-deck-revisions — Findings

> 记录 deck 三项修订的改动点、验证结果与待办状态。

---

## Summary

已完成用户提出的三项 deck 调整：背景光斑随机化、封面讲师信息、删除指定页。`npm run build` 通过，本地浏览与导航正常。

---

## Changes

### 1. 背景光斑随机不重复

**文件**: `deck/slides/subagent-context/index.tsx:53-70`

- 新增 `getGlowParams(title, layout)`，使用确定性哈希从每页 slide 的标题与布局生成唯一的光斑参数。
- 参数范围：
  - 位置 `x`: 10% - 89%
  - 位置 `y`: 10% - 89%
  - 大小 `size`: 850px - 1999px
  - 透明度 `opacity`: 0.12 - 0.20
- 所有布局分支（cover、emphasis、question、code、links、steps、default）均使用 `<Glow {...glow} />` 渲染背景光斑。
- 保持深色背景 `#0E0E0E` 与珊瑚红强调色 `#FF6363` 不变。

### 2. 首页讲师信息

**文件**: `deck/slides/subagent-context/index.tsx`（cover 布局）

- 在第 1 页封面标题下方增加讲师信息块：
  - 内容："上海万达 - 张雄"
  - 使用等宽字体 `fonts.mono`，字号 26px，颜色 `palette.muted`
  - 左侧以 40px 细线装饰，与封面整体视觉协调
  - 应用 `rc-fadeup` 动画，延迟 320ms

### 3. 删除指定页

**文件**: `deck/slides/subagent-context/index.tsx`（页面定义与导出数组）

- 删除原第 15 页（"Codex 对照"）。
- 删除原第 23-25 页（DEMO 实战案例相关）。
- 重命名后续页面变量，确保 `Page1` 到 `Page21` 连续。
- 更新 `export default [Page1, ..., Page21]`。
- 同步更新内容中残留的 slide 编号引用：
  - 原 "Slide 16" → "Slide 15"
  - 原 "Slide 20" → "Slide 19"
  - 移除 "Slide 23+" 相关引用

---

## Verification

| Check | Result | Evidence |
|-------|--------|----------|
| `npm run build` | 通过 | 控制台无错误，生成 `deck/dist/` |
| 本地 dev server 打开 | 正常 | `slide-dev-home.png`、`slide-dev-end.png` |
| 首页显示讲师信息 | 正常 | `slide-dev-home.png` |
| 第 2、15、21 页背景光斑不同 | 正常 | 截图中 blob 位置/大小明显不同 |
| 导航 Home / End / ArrowRight | 正常 | 可从第 1 页跳至第 21 页 |
| Console errors | 无 slide 代码导致错误 | 仅存 open-slide 框架内部 `ContextMenuTrigger` warning |

截图文件路径：
- `.plans/subagent-ppt/frontend-dev/task-deck-revisions/slide-dev-home.png`
- `.plans/subagent-ppt/frontend-dev/task-deck-revisions/slide-dev-end.png`
- `.plans/subagent-ppt/frontend-dev/task-deck-revisions/slide-dev-rail-bottom.png`
- `.plans/subagent-ppt/frontend-dev/task-deck-revisions/slide-dev-present-end.png`

---

## Review Status

- reviewer 已完成 `review-deck-revisions` 审查，Verdict: **[OK]**，无 CRITICAL/HIGH 问题。
- 已按 reviewer 建议修复 LOW 问题：
  - 更新 `.plans/subagent-ppt/docs/content-mapping.md` 为 21 页，移除已删除的 Page15「Codex 对照」与 Page23-25「实战案例」，并重新编号。
  - 在 `deck/slides/subagent-context/index.tsx` 中定义 `SlideData` 与 `SlideProps` interface，替换 `Slide` 组件 props 中的 `data: any`。
- 修复后 `npm run build` 仍通过。

---

## Files Modified

- `deck/slides/subagent-context/index.tsx`
- `.plans/subagent-ppt/frontend-dev/task-deck-revisions/progress.md`
- `.plans/subagent-ppt/frontend-dev/task-deck-revisions/findings.md`（本文件）
