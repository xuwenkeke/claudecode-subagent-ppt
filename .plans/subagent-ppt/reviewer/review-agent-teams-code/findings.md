# review-agent-teams-code - Findings

> 审查范围：Agent Teams 章节 4 个核心文件（Slide 24-27）。
> 标准：CRITICAL / HIGH / MEDIUM / LOW · Verdict: [OK] / [WARN] / [BLOCK]

## 审查概要

| 维度 | 结论 |
|------|------|
| 类型安全 | PASS — 无 `any`、无 `@ts-ignore`、无 `as` 滥用；`image`/`table` 类型精确 |
| 代码风格 / 一致性 | PASS（1 项 MEDIUM 见下）— 命名、palette/font/Style、动画节奏沿用既有 |
| 性能 | WARN — TableLayout 用 rowIndex 拼 key 是 index-as-key 反模式，新增/删除行时整段重渲 |
| 健壮性 | WARN（1 项 MEDIUM 见下）— 表格 headers/rows 列数不对齐时无校验 |
| 可维护性 | PASS — 组件 461 行、单组件 <50 行、无 mutation、layout 注册与既有模式一致 |
| 项目规范 | PASS — 未改 package.json / open-slide.config.ts，未引入新依赖，未动其他 slides |

## 通过项（无需改动）

- `types.ts` 第 9/23/24 行：`image?: { src: string; alt?: string }` 与 `table?: { headers: string[]; rows: string[][] }` 均为精确类型，未用 `any`。
- `components.tsx` 第 333 行 / 第 383 行：`data.table || { headers: [], rows: [] }` 与 `data.image && (...)` 兜底充分。
- `components.tsx` 第 352 行：`key={\`${rowIndex}-${cellIndex}\`}` 在单一表格内唯一且稳定（header 用 `key={i}`，键空间与 row 层不冲突）。
- `components.tsx` 第 387 行：`alt={data.image.alt || ''}` 保证 `alt` 始终为 string。
- `slides.tsx` 第 4 行：Vite 静态 `import` 图片方式正确；文件 `agent-teams-comparison.png` 已落到 `assets/`。
- `index.tsx` 第 38-43 行：Page24-29 与 `slidesData[23..28]` 一一对应，无错位。
- 动画节奏沿用既有 200ms + n·80ms（TableLayout 第 342 行，ImageLayout 第 384 行）。
- 所有样式用 `palette` / `fonts` / `fill` / `Style` 与 CSS 变量，无硬编码色值。
- `index.tsx` 第 45-48 行：`meta.title / createdAt` 与封面一致。
- deck/CLAUDE.md hard rules 全部遵守：未改 `package.json` / `open-slide.config.ts` / 其他 slides。

---

## 问题清单

### [MEDIUM] TableLayout 使用 rowIndex 拼 key，index-as-key 反模式
File: `deck/slides/subagent-context/components.tsx:349-367`
Issue: 双层 `.map()` 用 `key={\`${rowIndex}-${cellIndex}\`}` 生成 React key。当幻灯片数据出现"在表头后插入 / 删除一行"的操作（例如编辑时把 5 行改成 4 行），rowIndex 整体位移，导致 React 把第 N 行之后的所有 `<div>` 视为新节点 → 全部重建而非复用，表格行数越多、DOM/样式重算成本越高。虽然当前 5 行 × 2 列（10 个 cell）规模下肉眼感知不到，但这是 React 官方明确反对的反模式（参见 docs "Why Keys Are Necessary" / "Don't Use Indexes As Key"）。
Fix: 若未来要求行可增删/可拖拽排序，改用与业务绑定的稳定标识。当前数据静态、展示期不会变更，作为"Presentation-only"可接受，但建议加一行注释：`// 当前为静态展示数据，不会在运行期增删行；如改为动态数据请替换为业务 key`，避免后人踩坑。

### [MEDIUM] TableLayout 未校验 headers/rows 列数一致性
File: `deck/slides/subagent-context/components.tsx:334,344,349`
Issue: `colCount = table.headers.length || 1` 决定 `gridTemplateColumns`，但 row 的实际列数未做校验。若某 row 长度 > headers 长度，多出的一列会撑开 grid（出现意外额外列，视觉错位）；若某 row 长度 < headers 长度，末尾会出现空格子（`undefined` 单元格）。TypeScript 在 `slides.tsx` 写数据时无法捕获这种"各 row 长度不一致"的错误（`string[][]` 只管二维，不保证对齐）。
Fix（二选一，按成本排序）：
- 低成本：在 `TableLayout` 顶部加一行防御（仅调试期告警、生产不抛）：`if (process.env.NODE_ENV !== 'production') { table.rows.forEach((r, i) => { if (r.length !== colCount) console.warn(...) }); }`；
- 长期：改用 `type Row = { id: string; cells: string[] }` 并在 slides 常量里用 satisfies 约束列数。

### [LOW] "Agent teams" 大小写混用
File: `deck/slides/subagent-context/slides.tsx:359`
Issue: `headers: ['维度', 'Subagents', 'Agent teams']` 中 "teams" 小写，与通篇 "Agent Teams" 大写 T 不一致（slides 11/341/372 行均为 `Agent Teams`）。属于内容一致性问题，不影响编译与运行。
Fix: 将 `'Agent teams'` 改为 `'Agent Teams'`，与全文术语统一。

### [LOW] TableLayout 单元格横内边距与既有组件有 4px 偏差
File: `deck/slides/subagent-context/components.tsx:345,354`
Issue: 表格 header / cell 横内边距为 `padding: '22px 28px'`，而既有 `Card`（第 100 行）、`Col`（第 132 行）、`ComparisonLayout / PrincipleLayout` 内卡片的横内边距为 `32px` 或 `36px`。4px 差异在大画布上肉眼几乎不可辨，但说明 TableLayout 未直接复用现有单元格 wrapper。
Fix: 若追求像素级一致，可直接把 `28px` 调成 `32px`（与卡片对齐）；或保持现状（表格需要更高密度，28px 是合理设计判断，无需强制对齐）。

---

## 无需修复的边界 case（已确认安全）

- 空表格兜底：`data.table || { headers: [], rows: [] }` + `colCount || 1` → 只会渲染一个空容器，无崩溃。
- 空 image 兜底：`data.image && (...)` → 整块不渲染，周围布局正常。
- Footer 重叠：`Footer` 底边定位 `bottom: 56px`；TableLayout 内容在 `padding: '140px 160px 0'` 下、标题+表头+5 行 ≈ 560px，距底部 520px，远未触底；ImageLayout 通过 `paddingBottom: 140px` 把内容区顶端压到 footer 上方。
- 1920×1080 画布：`<img>` `maxWidth: 1600, maxHeight: 720` + `object-fit: contain`，含上下 eyebrow/title 后仍不越界。
- 文件规模：`components.tsx` 461 行（远低于 800 行阈值）；`TableLayout` 42 行、`ImageLayout` 20 行，均未触 50 行阈值。

---

## Verdict: [OK]

无 CRITICAL 或 HIGH 项；共 2 项 MEDIUM + 2 项 LOW，均可合入后择机处理（唯一有实际风险的 MEDIUM 是 index-as-key，但当前为静态展示数据、不会被运行期增删行）。

建议执行顺序：
1. 立即修：LOW 项（`Agent teams` → `Agent Teams`，~1 分钟）。
2. 合入前补一行注释说明 index-as-key 为"静态数据下可接受"，避免后人复制到动态场景。
3. MEDIUM 列对齐校验可作为后续重构 Todo（推荐用 `satisfies` 在 `slides.tsx` 侧做列数约束，比组件内告警更稳定）。
