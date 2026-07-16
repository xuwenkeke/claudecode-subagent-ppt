# task-agent-teams-chapter - Task Plan

> Owner: frontend-dev
> Status: in_progress
> Session Plan: `.plans/subagent-ppt/session-1-agent-teams-plan.md`

---

## Goal

在 `deck/slides/subagent-context/` 中新增 PART 6 - Agent Teams 章节，共 4 页幻灯片：

1. 章节标题页（section）
2. 核心特征页（emphasis）
3. Subagents vs Agent Teams 对比表页（table）
4. 架构对比图全屏页（image）

并同步更新目录页与 content-mapping.md。

---

## Acceptance Criteria

- [ ] `types.ts` 支持 `table` 和 `image` 两种 layout。
- [ ] `components.tsx` 新增 `TableLayout` 和 `ImageLayout`。
- [ ] 图片资源已复制到 `deck/slides/subagent-context/assets/agent-teams-comparison.png`。
- [ ] `slides.tsx` 中在 Closing 之前插入 4 页新 slide，内容完整并使用 `<Highlight>` 标注重点。
- [ ] 目录页（Slide 2）新增 `06 - Agent Teams` 条目。
- [ ] `.plans/subagent-ppt/docs/content-mapping.md` 已更新，slide 编号正确。
- [ ] `cd deck && npm run build` 通过，无 TS 错误。
- [ ] 1920×1080 下新章节无内容溢出、无 Footer 重叠。

---

## Key References

- Session Plan: `.plans/subagent-ppt/session-1-agent-teams-plan.md`
- Source image: `/Users/zhangxiong/.claude/image-cache/7c565af5-95cf-429e-b5e6-968212ea8417/4.png`
- Existing slides data: `deck/slides/subagent-context/slides.tsx`
- Layout components: `deck/slides/subagent-context/components.tsx`
- Types: `deck/slides/subagent-context/types.ts`

---

## Notes

- 使用 `npm`，不要使用 `pnpm`。
- 不要修改 `package.json`、`open-slide.config.ts` 或其他 slides。
- 保持现有 Raycast 深色风格、珊瑚红强调色、卡片/表格边框一致。
- 完成后发送审查请求给 reviewer，并抄送 team-lead。
