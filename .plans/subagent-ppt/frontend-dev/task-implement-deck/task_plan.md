# Implement Deck - Task Plan

> Agent: frontend-dev
> Status: pending
> Created: 2026-07-14

## Goal

用 open-slide.dev 把仓库 `slides/` 中的 25 页 Markdown 内容实现成一份可运行的 HTML 幻灯片，视觉风格参考 Raycast Developer API demo。

## Detailed Steps

- [ ] 1. Read researcher findings and docs/ (architecture, design, content-mapping)
- [ ] 2. Read all `slides/*.md` source files
- [ ] 3. Create HTML entry and open-slide configuration
- [ ] 4. Implement custom Raycast theme CSS
- [ ] 5. Map slides 1-25 to deck pages with content, code blocks, and speaker notes
- [ ] 6. Verify local open/keyboard navigation works
- [ ] 7. Update own findings.md with implementation summary
- [ ] 8. Request reviewer review

## Files Involved

- `slides/*.md` — source content
- `.plans/subagent-ppt/docs/design.md` — visual style spec
- `.plans/subagent-ppt/docs/content-mapping.md` — slide mapping
- New deck files at project root or `deck/` directory (to be decided)

## Dependencies

- Depends on T1 researcher findings (`.plans/subagent-ppt/researcher/research-open-slide-raycast/findings.md`)
