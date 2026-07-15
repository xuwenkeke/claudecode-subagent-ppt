# task-deck-revisions — Deck 修订

> Owner: frontend-dev
> Status: complete_pending_review
> Created: 2026-07-15

---

## Goal

基于用户最新要求，对已有 deck 进行三项修订。

## Requirements

1. **背景光斑随机不重复**
   - 参考 `ref/raycast-api/raycast-api.html` 官方 demo 的背景效果
   - 每一页 slide 的背景光斑（gradient/blob）必须是随机的
   - 任意两页之间的光斑位置、大小、形态不应完全相同
   - 保持深色背景 + 珊瑚红强调色一致

2. **首页讲师信息**
   - 在第 1 页（封面）增加讲师信息：上海万达 - 张雄
   - 位置、字号需与封面整体视觉协调，不破坏现有布局

3. **删除指定页**
   - 删除第 15 页
   - 删除第 23、24、25 页
   - 删除后重新确认 slide 编号与导航逻辑正确

## Input

- `deck/` 当前完整实现
- `ref/raycast-api/raycast-api.html` 官方 demo
- `.plans/subagent-ppt/docs/design.md` 视觉规范
- `.plans/subagent-ppt/docs/content-mapping.md` 内容映射

## Output

- 修改后的 `deck/` 目录
- 本任务 `findings.md` 记录改动点与验证结果
- build 通过，本地可正常打开浏览

## Acceptance Criteria

- [x] 每一页背景光斑视觉上不重复
- [x] 首页显示"上海万达 - 张雄"
- [x] 第 15、23、24、25 页已移除，剩余页编号连续
- [x] `npm run build`（或项目对应 build 命令）通过
- [x] 无 slide 代码导致的 console error（仅存 open-slide 框架内部 ContextMenuTrigger warning）
- [x] 完成后请求 review（reviewer agent 当前不可达，已转 team-lead 协调）
