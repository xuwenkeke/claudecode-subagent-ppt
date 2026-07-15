# subagent-ppt - Architecture Decisions

> Record each decision with rationale.

---

## D1: 使用 open-slide.dev 作为 slide deck 框架

- Date: 2026-07-14
- Decision: 采用 open-slide.dev 实现 HTML PPT
- Rationale: 用户明确要求使用该框架；它以 Markdown/JS API 驱动，适合把现有内容映射为幻灯片
- Alternatives considered: reveal.js, Slidev — 未采用，因为用户指定 open-slide

## D2: 视觉风格参考 Raycast Developer API demo

- Date: 2026-07-14
- Decision: 深色背景 + 珊瑚红强调 + 大字号 + 卡片式数据展示
- Rationale: 用户提供了参考图片与 URL；Raycast 风格兼具科技感与可读性
