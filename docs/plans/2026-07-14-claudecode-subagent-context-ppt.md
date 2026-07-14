# ClaudeCode Subagent 上下文管理 PPT 章节内容 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 生成「ClaudeCode subagent 上下文管理的艺术」30 分钟分享的 PPT 章节内容 -- 每页 slide 的标题、正文要点、案例素材、讲者备注、立意落点。不含 HTML 制作。

**Architecture:** 按 spec 五部分 + 封面/收尾 + 实战案例，分 Markdown 文件组织。先建总览清单（README）锁定 slide 编号与时间分配，再逐部分撰写。每页 slide 用统一模板：标题 / 时长 / 正文要点 / 案例或代码 / 讲者备注 / 立意落点。立意「上下文是预算」在开头(第一部分)、过渡(第二部分)、收口(第五部分)三处呼应。

**Tech Stack:** Markdown（slide 内容载体，供后续 HTML 制作阶段直接消费）

## Global Constraints

- 分享时长 30 分钟，含一个 subagent 实战案例（5 min 演示）
- 核心立意「上下文是预算」，在开头、过渡、收口三处呼应（立意闭环）
- 受众混合水平，内容需原理到进阶的梯度
- 参考 labuladong《Sub Agent：上下文管理的艺术》，增量在前面的单会话场景
- 贯穿案例「重构一个模块」在第一、二部分贯穿
- 本次只生成 PPT 章节内容，不做 HTML（技术选型、结构、样式、交互均不在范围）
- slide 内容文件统一保存到 `slides/` 目录
- 每页 slide 必须标注立意落点（预算立意如何体现），无立意的页标注「过渡页」

## File Structure

- `slides/README.md` - 总览：slide 清单 + 撰写规范 + 立意闭环说明
- `slides/01-cover.md` - 封面 + 开场（Slide 1-2）
- `slides/02-single-session.md` - 第一部分：单会话场景（Slide 3-6）
- `slides/03-comparison.md` - 第二部分：对比过渡（Slide 7-8）
- `slides/04-subagent-deep-dive.md` - 第三部分：subagent 详解（Slide 9-12）
- `slides/05-tools-and-custom.md` - 第四部分：工具与自定义（Slide 13-17）
- `slides/06-cost-decision.md` - 第五部分：成本与决策（Slide 18-20）
- `slides/07-closing.md` - 收尾 + Q&A（Slide 21-22）
- `slides/08-live-demo.md` - subagent 实战案例演示（Slide 23-25）

每个文件用统一的 slide 模板：

```
## Slide N: [标题]

时长: X min  所属部分: 第X部分  立意落点: [具体]

### 正文要点
- ...

### 案例 / 代码
（如有；无则写「无」）

### 讲者备注
- ...
```

---

## Task 1: 建立 slide 总览与撰写规范

**Files:**
- Create: `slides/README.md`

**Interfaces:**
- Produces: slide 编号体系（1-25）、每页标题、时间分配、立意闭环标注。后续所有 task 遵循此编号与规范，不得改动已锁定的编号。

- [ ] **Step 1: 创建 `slides/README.md`，写入以下完整内容**

```
# ClaudeCode Subagent 上下文管理的艺术 -- PPT 内容总览

## 基本信息
- 分享时长：30 分钟
- 产出形式：HTML 形式 PPT + 一个 subagent 实战案例（本次只生成内容）
- 核心立意：上下文是预算
- 受众：混合水平（原理到进阶梯度）
- 参考：labuladong《Sub Agent：上下文管理的艺术》

## Slide 清单（共 25 页）

| # | 标题 | 部分 | 时长 | 立意落点 |
|---|---|---|---|---|
| 1 | 封面 | 开场 | 0.5 | 过渡页 |
| 2 | 开场钩子 + 立意预告 | 开场 | 1 | 预算立意预告 |
| 3 | 单会话的用武之地 | 一 | 1.5 | 落点1：简单任务不值得分配预算 |
| 4 | 一个会话一个主题 | 一 | 1 | 过渡页 |
| 5 | 单会话的痛点（重构模块案例） | 一 | 1.5 | 预算被过程耗尽 |
| 6 | 痛点小结：引出隔离 | 一 | 1 | 过渡页 |
| 7 | 案例对照：两条路径 | 二 | 1.5 | 过程隔离 vs 堆积 |
| 8 | 核心差异 + 预算立意 | 二 | 1.5 | 落点2：主代理持结论不持过程 |
| 9 | subagent 本质 + 外包类比 | 三 | 1.5 | 过渡页 |
| 10 | 四类适配任务 | 三 | 1.5 | 过渡页 |
| 11 | 两类不适配 | 三 | 1 | 过渡页 |
| 12 | 不是越多越好 | 三 | 1.5 | 过渡页 |
| 13 | 大多数自动 | 四 | 1 | 过渡页 |
| 14 | ClaudeCode 内置类型 | 四 | 1.5 | 过渡页 |
| 15 | Codex 对照 | 四 | 1 | 过渡页 |
| 16 | 自定义 subagent | 四 | 1.5 | 过渡页 |
| 17 | 何时自定义 | 四 | 1 | 过渡页 |
| 18 | 成本意识 | 五 | 1 | 预算有成本 |
| 19 | 主动引导并行 | 五 | 1 | 过渡页 |
| 20 | 决策框架 | 五 | 1.5 | 落点3：预算该不该分配 |
| 21 | 立意闭环回顾 | 收尾 | 1 | 三处呼应收束 |
| 22 | Q&A + 资源 | 收尾 | 1 | 过渡页 |
| 23 | 实战案例介绍 | 实战 | 1 | 过渡页 |
| 24 | 演示过程 | 实战 | 3 | 过渡页 |
| 25 | 演示复盘 | 实战 | 1 | 落地决策框架 |

## 立意闭环

「上下文是预算」三处呼应：
1. 开头正面（Slide 3）-- 简单/连贯任务不值得分配预算，直接主会话最划算
2. 中段过渡（Slide 8）-- 过程预算隔离到 subagent，主账本只记结论
3. 收口决策（Slide 20）-- 决策框架 = 预算该不该分配

## 撰写规范

- 每页 slide 用统一模板：标题 / 时长 / 所属部分 / 立意落点 / 正文要点 / 案例或代码 / 讲者备注
- 正文要点用 bullet，每条一句话，单页不超过 6 条
- 案例/代码块用 fenced code block
- 讲者备注写口播要点，帮助讲者展开
- 混合受众：前半（一、二部分）重原理全员可懂，后半（四部分）重实战进阶
```

- [ ] **Step 2: 对照清单自检**

逐项核对：25 页齐全、时间合计 = 30 min、立意闭环三处标注（Slide 3 / 8 / 20）、实战案例 5 min（Slide 23-25）。

- [ ] **Step 3: Commit**

```bash
git add slides/README.md
git commit -m "docs: 添加 PPT slide 总览清单与撰写规范"
```

---

## Task 2: 撰写封面 + 第一部分（单会话场景）

**Files:**
- Create: `slides/01-cover.md`
- Create: `slides/02-single-session.md`

**Interfaces:**
- Consumes: Task 1 的 slide 编号（1-6）与模板
- Produces: 封面 + 第一部分完整内容；贯穿案例「重构一个模块」在此首次登场（Slide 5），供 Task 3 对照引用

- [ ] **Step 1: 创建 `slides/01-cover.md`，写入 Slide 1-2**

Slide 1 封面（0.5 min，过渡页）：
- 正文要点：主标题「ClaudeCode Subagent 上下文管理的艺术」；副标题「上下文是预算」；分享信息（讲者 / 日期 / 30 min）
- 讲者备注：一句话开场引入，点出今天讲 subagent 与上下文管理

Slide 2 开场钩子（1 min，预算立意预告）：
- 正文要点：
  - 痛点钩子：你有没有遇到过 ClaudeCode 改着改着，前面查的资料堆满对话，后面就开始乱？
  - 核心立意预告：上下文窗口是稀缺资源 -- 「上下文是预算」
  - 今日地图：单会话 -> 对比 -> subagent -> 工具 -> 决策 -> 实战
- 讲者备注：用痛点引共鸣，先埋「预算」这根线，结尾会收

- [ ] **Step 2: 创建 `slides/02-single-session.md`，写入 Slide 3-6**

Slide 3 单会话的用武之地（1.5 min，落点1：简单任务不值得分配预算）：
- 正文要点：
  - 单会话也有最佳适用区，不一味推崇 subagent
  - 四类适合：简单任务（一次工具调用）、线性连贯任务（写函数/修 bug）、多轮迭代（边写边改）、探索性对话（头脑风暴）
  - 落点：这些场景主上下文累积是优势，不值得开 subagent（创建新上下文本身有开销）
- 讲者备注：强调「不是越多越好」的第一层 -- 简单/连贯任务直接花在主账本最划算

Slide 4 一个会话一个主题（1 min，过渡页）：
- 正文要点：
  - 原则：一个会话只聊一个主题
  - 为什么：对话越长、无关信息越多，模型回答质量越差
  - 实践：换主题就开会话，保持主上下文干净
- 讲者备注：这是单会话的正确用法，但复杂任务做不到 -- 引出下一页痛点

Slide 5 单会话的痛点（1.5 min，预算被过程耗尽）：
- 正文要点（贯穿案例「重构一个模块」首次登场）：
  - 任务步骤：搜索相关文件 -> 逐个阅读理解依赖 -> 规划方案 -> 执行修改 -> 跑测试
  - 痛点：前几步搜索/阅读产生的大量中间结果全部堆进 messages 数组，到真正改代码时上下文已被中间过程塞满
  - 后果：上下文越长 -> 注意力衰减（lost in the middle）-> 质量下降；触及上限被压缩/截断丢关键信息
  - 立意落点：主账本被「过程」占满，留给「正事」的预算不够了
- 案例/代码：可配一个伪 messages 数组堆积的示意（搜索结果 + 10 个文件内容 + ... 挤掉正事）
- 讲者备注：把「预算被过程耗尽」讲具体，自然引出「能不能把过程隔离出去」

Slide 6 痛点小结（1 min，过渡页）：
- 正文要点：
  - 单会话的问题：过程和结论都挤在主上下文
  - 关键提问：能不能让 Agent「分身」去做探索，自己只接收最终结论？
  - 过渡：这就是 Sub Agent 要解决的问题
- 讲者备注：一句话收束，引出第二部分对比

- [ ] **Step 3: 对照验收清单自检**

- 贯穿案例「重构模块」在 Slide 5 完整登场（步骤 + 痛点 + 后果）
- 落点1（Slide 3）体现「简单任务不值得分配预算」
- 痛点（Slide 5）体现「预算被过程耗尽」
- 四类正面场景、一个主题原则、痛点三页齐全
- 时长合计 6 min（0.5+1+1.5+1+1.5+1）

- [ ] **Step 4: Commit**

```bash
git add slides/01-cover.md slides/02-single-session.md
git commit -m "docs: 撰写封面与第一部分单会话场景内容"
```

---

## Task 3: 撰写第二部分（对比过渡）

**Files:**
- Create: `slides/03-comparison.md`

**Interfaces:**
- Consumes: Task 2 的贯穿案例「重构模块」（Slide 5），在此分两条路径对照
- Produces: 第二部分完整内容；落点2「主代理持结论不持过程」确立，供后续第三部分展开 subagent 本质

- [ ] **Step 1: 创建 `slides/03-comparison.md`，写入 Slide 7-8**

Slide 7 案例对照：两条路径（1.5 min，过程隔离 vs 堆积）：
- 正文要点（沿用 Slide 5 的重构模块案例，分两栏对照）：
  - 单会话路径：主 Agent 自己搜索，读了 10 个文件，确定其中 3 个相关；但这 10 个文件内容全堆进上下文，到写代码时堆满无关搜索结果
  - subagent 路径：主 Agent 开一个 subagent 搜索分析，subagent 在自己上下文完成，最后返回摘要
- 案例/代码（subagent 返回的摘要样例）：
  ```
  认证模块涉及 auth.ts、middleware.ts、session.ts 三个文件，
  auth.ts 是入口，session.ts 依赖 Redis 连接
  ```
- 讲者备注：强调主 Agent 上下文里只有这段摘要，干干净净

Slide 8 核心差异 + 预算立意（1.5 min，落点2：主代理持结论不持过程）：
- 正文要点：
  - 核心差异：单会话 = 过程堆积在主上下文；subagent = 过程隔离在独立上下文，只回结论
  - 一句话收口：把探索过程隔离在独立的上下文里，只把结论带回主线
  - 预算立意（落点2）：单会话 = 过程预算 + 结论预算全花在主账本（易爆）；subagent = 把「过程预算」花在隔离工作内存，主账本只记「结论预算」（主线始终干净）
  - 核心分配原则：主代理持结论，不持过程
- 讲者备注：这是全场立意的核心一句 -- 主代理持结论不持过程，后面都围绕它

- [ ] **Step 2: 对照验收清单自检**

- Slide 7 两条路径对照清晰，subagent 返回摘要样例完整
- Slide 8 落点2「主代理持结论不持过程」明确，与 Slide 3 落点1、Slide 20 落点3 形成闭环
- 时长合计 3 min

- [ ] **Step 3: Commit**

```bash
git add slides/03-comparison.md
git commit -m "docs: 撰写第二部分对比过渡内容"
```

---

## Task 4: 撰写第三部分（subagent 详解）

**Files:**
- Create: `slides/04-subagent-deep-dive.md`

**Interfaces:**
- Consumes: Task 3 的「过程隔离只回结论」概念
- Produces: 第三部分完整内容；四类适配/两类不适配/默认行为演化为后续第四部分工具用法铺垫

- [ ] **Step 1: 创建 `slides/04-subagent-deep-dive.md`，写入 Slide 9-12**

Slide 9 subagent 本质 + 外包类比（1.5 min，过渡页）：
- 正文要点：
  - 技术本质：新开一个 messages 数组（独立上下文），完成任务后返回一段摘要
  - 主 Agent 把任务描述作为 prompt 发给 subagent，subagent 在全新上下文独立工作（搜文件、读代码、调工具），做完返回摘要
  - 外包类比：写论文写到一半要查资料，自己查会塞满中间信息搅乱思路；请外包独立查完只给一段简洁结论，思路始终在正事上
- 讲者备注：类比是理解的关键，重点讲「思路始终在正事上」

Slide 10 四类适配任务（1.5 min，过渡页）：
- 正文要点（判断标准：只关心结论、不关心过程 -> 适合 subagent）：
  - 探索性搜索：如「找出项目里所有跟鉴权相关的代码在哪」，subagent 可能读几十个文件，主 Agent 只需清单和关系梳理
  - 独立性强的子任务：如「给这个函数写单元测试」，不依赖父级对话
  - 需要「第二意见」的审查：当局者迷旁观者清，subagent 在独立上下文检查能跳出思维定势
  - 并行处理多个互不依赖任务：同时调研三个模块，开三个 subagent 并行比串行快得多
- 讲者备注：每类一句话举例，重点是「只关心结论不关心过程」的判断标准

Slide 11 两类不适配（1 min，过渡页）：
- 正文要点：
  - 太简单：一个工具调用就能搞定，开 subagent 多此一举，创建新上下文本身有开销
  - 强依赖父级上下文：subagent 从空白上下文开始，要在 prompt 里复述相关信息，复述太多则隔离好处被抵消
- 讲者备注：呼应落点1 -- 简单任务不值得开 subagent

Slide 12 不是越多越好（1.5 min，过渡页）：
- 正文要点：
  - 并非 subagent 用得越多越好
  - Opus 4.6 默认倾向多开 subagent，然后直接根据 subagent 分析干活
  - Opus 4.7 调整为默认少开，更多依赖主 Agent 自己推理
  - 推荐搭配：subagent 收窄问题边界 -> 主 Agent 亲自深入分析 -> 干活
- 讲者备注：用模型默认行为的演化佐证「不是越多越好」，强调主 Agent 仍要亲自深入

- [ ] **Step 2: 对照验收清单自检**

- 四类适配 + 两类不适配齐全（与 spec 3.2/3.3 对应）
- Opus 4.6 vs 4.7 对照清晰
- 判断标准「只关心结论不关心过程」点出
- 时长合计 5.5 min（1.5+1.5+1+1.5）

- [ ] **Step 3: Commit**

```bash
git add slides/04-subagent-deep-dive.md
git commit -m "docs: 撰写第三部分 subagent 详解内容"
```

---

## Task 5: 撰写第四部分（工具用法与自定义）

**Files:**
- Create: `slides/05-tools-and-custom.md`

**Interfaces:**
- Consumes: Task 4 的 subagent 概念
- Produces: 第四部分完整内容；内置类型与自定义 agent 写法为 Task 7 实战案例铺垫（实战案例可选用自定义 agent 演示）

- [ ] **Step 1: 创建 `slides/05-tools-and-custom.md`，写入 Slide 13-17**

Slide 13 大多数自动（1 min，过渡页）：
- 正文要点：
  - 大多数情况不需要手动创建 subagent
  - 主 Agent 自主判断何时开 subagent、自己写 prompt
  - 看到工具弹出子任务面板 = 主 Agent 在自动「分身」
  - 套路：主 Agent 自主决策 -> 自己写 prompt -> subagent 独立工作 -> 返回摘要
- 讲者备注：日常使用是自动的，这一页先打消「要不要手动」的顾虑

Slide 14 ClaudeCode 内置类型（1.5 min，过渡页）：
- 正文要点（主 Agent 根据任务性质自动选择）：
  - Explore：只读快速搜索，用 Haiku 模型（最小最快，适合简单任务），不做修改
  - Plan：规划阶段调研，只读，收集信息辅助制定方案（模型参考原文未明确）
  - general-purpose：能读能写，处理多步操作的复杂子任务（模型参考原文未明确）
- 讲者备注：举例 -- 复杂任务时主 Agent 可能先开 Explore 搜一遍代码，拿结论后再自己改

Slide 15 Codex 对照（1 min，过渡页）：
- 正文要点：
  - Codex 内置 default / worker / explorer 三种类型
  - 默认最多同时开 6 个并行
  - subagent 不能再开自己的 subagent（只允许一层委派，防止无限套娃）
- 讲者备注：横向对比，体现不同工具都遵循同样的「自主决策 -> 写 prompt -> 独立工作 -> 返回摘要」套路

Slide 16 自定义 subagent（1.5 min，过渡页）：
- 正文要点：
  - ClaudeCode：`.claude/agents/` 目录下的 markdown 文件
  - frontmatter：name / description（何时用）/ tools（限制工具）/ model（Haiku/Sonnet/Opus）
  - 正文 = system prompt
  - Codex 用 TOML：`.codex/agents/`（name / description / developer_instructions）
  - 思路一致：用自然语言定义「什么时候用」和「怎么干活」
- 案例/代码（自定义 code-reviewer agent 示例）：
  ```
  ---
  name: code-reviewer
  description: 代码审查专家，改完代码后自动触发
  tools: Read, Grep, Glob, Bash
  model: sonnet
  ---
  你是一个代码审查专家，审查时重点关注代码质量、安全性和最佳实践。
  ```
- 讲者备注：tools 去掉 Write/Edit = 审查者能搜代码跑命令但不能改文件，体现「职责隔离」

Slide 17 何时自定义（1 min，过渡页）：
- 正文要点：
  - 开发代码大多不需要 -- Claude Code 默认几种类型够用
  - 固定工作流才值得 -- 如邮件整理 email-summary agent，需求定制化且不频繁变化
  - 小技巧：明确指定 agent 名字，避免主 Agent 没调到正确的 agent
- 讲者备注：给听众一个判断 -- 什么时候值得花精力做自定义 agent

- [ ] **Step 2: 对照验收清单自检**

- 内置三类型、Codex 对照、自定义两种格式（md/TOML）、何时自定义齐全
- code-reviewer agent 示例 frontmatter 完整（与 spec 4.4 对应）
- 时长合计 6 min（1+1.5+1+1.5+1）

- [ ] **Step 3: Commit**

```bash
git add slides/05-tools-and-custom.md
git commit -m "docs: 撰写第四部分工具用法与自定义内容"
```

---

## Task 6: 撰写第五部分（成本与决策）+ 收尾

**Files:**
- Create: `slides/06-cost-decision.md`
- Create: `slides/07-closing.md`

**Interfaces:**
- Consumes: Task 1-5 的立意铺垫（落点1 在 Slide 3，落点2 在 Slide 8）
- Produces: 落点3「预算该不该分配」（Slide 20）+ 立意闭环回顾（Slide 21），形成闭环收束

- [ ] **Step 1: 创建 `slides/06-cost-decision.md`，写入 Slide 18-20**

Slide 18 成本意识（1 min，预算有成本）：
- 正文要点：
  - 每个 subagent 都有独立上下文 = 独立 token 消耗
  - 主 Agent 一口气开很多 subagent，token 消耗会明显变多
  - 理解这点能判断什么时候值得开、什么时候直接在主对话里做更划算
- 讲者备注：呼应立意 -- 预算不是免费的，开 subagent 要算总账

Slide 19 主动引导并行（1 min，过渡页）：
- 正文要点：
  - 主动指令示例：「用 subagent 分别调研这三个模块，然后汇总结果」
  - 虽然工具自己也可能会这么做，但明确指令能减少工具的判断成本，直接按意图行动
- 讲者备注：给听众一个可操作技巧 -- 主动指定并行

Slide 20 决策框架（1.5 min，落点3：预算该不该分配）：
- 正文要点：
  - 单会话 vs subagent 的选择 = 预算该不该分配
  - 简单/连贯/多轮迭代/探索对话 -> 主会话（不分配，直接花在主账本最划算）
  - 探索/独立子任务/第二意见审查/并行多任务 -> subagent（分配到隔离工作内存，保护主线）
  - 判断标准：只关心结论、不关心过程 -> 适合 subagent
- 案例/代码（决策对照表）：
  ```
  场景特征              -> 选择      -> 预算含义
  简单/连贯/迭代/探索   -> 主会话    -> 不分配
  探索/独立/审查/并行   -> subagent  -> 分配到隔离内存
  ```
- 讲者备注：这是全场落点3，把「上下文是预算」收束为可操作的决策框架

- [ ] **Step 2: 创建 `slides/07-closing.md`，写入 Slide 21-22**

Slide 21 立意闭环回顾（1 min，三处呼应收束）：
- 正文要点：
  - 「上下文是预算」三处呼应：
    - 开头（Slide 3）：简单/连贯任务不值得分配预算
    - 过渡（Slide 8）：过程预算隔离到 subagent，主账本只记结论
    - 收口（Slide 20）：决策框架 = 预算该不该分配
  - 一句话总结：主代理持结论，不持过程 -- 这就是上下文管理的艺术
- 讲者备注：把三处落点串起来收束，点题「艺术」

Slide 22 Q&A + 资源（1 min，过渡页）：
- 正文要点：
  - Q&A
  - 资源：labuladong《Sub Agent：上下文管理的艺术》https://labuladong.online/zh/ai-coding/basics/sub-agent/
  - ClaudeCode 文档：`.claude/agents/` 自定义 agent
- 讲者备注：留时间答疑

- [ ] **Step 3: 对照验收清单自检**

- 落点3（Slide 20）与落点1（Slide 3）、落点2（Slide 8）形成闭环，Slide 21 显式回顾三处
- 决策对照表完整
- 时长合计 5.5 min（1+1+1.5+1+1）

- [ ] **Step 4: Commit**

```bash
git add slides/06-cost-decision.md slides/07-closing.md
git commit -m "docs: 撰写第五部分成本决策与收尾内容"
```

---

## Task 7: 撰写 subagent 实战案例演示

**Files:**
- Create: `slides/08-live-demo.md`
- Create: `slides/materials/demo-assets.md`（演示物料清单与脚本，标注哪些需现场准备）

**Interfaces:**
- Consumes: Task 5 的自定义 agent 写法（code-reviewer 示例）与 Task 4 的「第二意见审查」适配场景
- Produces: 5 min 实战演示内容；演示需与贯穿案例呼应，优先可现场演示的真实 subagent 调用

- [ ] **Step 1: 选定演示案例（推荐默认，可替换）**

推荐案例：**自定义 code-reviewer agent 审查一段代码**。理由：
- 串联第四部分（自定义 `.claude/agents/`）与第三部分（第二意见审查）
- 可演示完整链路：主 Agent 调用 -> 子 Agent 独立上下文工作 -> 返回审查摘要
- 与贯穿案例同源（都是「过程隔离、只回结论」）

备选案例（若推荐不适用）：Explore subagent 调查代码库部署方式（labuladong 文章有截图可参考）。

- [ ] **Step 2: 创建 `slides/08-live-demo.md`，写入 Slide 23-25**

Slide 23 实战案例介绍（1 min，过渡页）：
- 正文要点：
  - 演示目标：用一个自定义 code-reviewer agent 审查一段代码
  - 场景映射：第二意见审查（Slide 10）+ 自定义 agent（Slide 16）
  - 预期看点：主 Agent 调用 -> 子 Agent 在独立上下文读代码/跑检查 -> 返回审查结论，主上下文只多一段摘要
- 讲者备注：先讲要演示什么、为什么选这个案例

Slide 24 演示过程（3 min，过渡页）：
- 正文要点（演示步骤，按现场或录屏走）：
  - Step A：展示 `.claude/agents/code-reviewer.md` 文件（frontmatter + system prompt）
  - Step B：主 Agent 接收「审查这段代码」指令，自动调用 code-reviewer subagent
  - Step C：子任务面板弹出，子 Agent 在独立上下文读代码、跑 grep/bash 检查
  - Step D：子 Agent 返回审查摘要（问题清单 + 建议），主上下文只多这段摘要
- 案例/代码（子 Agent 返回的审查摘要样例）：
  ```
  审查结果：
  1. auth.ts:42 密码比较未用恒定时间，有计时攻击风险
  2. session.ts 缺少 Redis 连接超时设置
  3. middleware.ts 的错误处理会泄露堆栈信息
  建议：修复上述 3 项后再合并。
  ```
- 讲者备注：边演示边强调「主上下文始终干净，只接收结论」

Slide 25 演示复盘（1 min，落地决策框架）：
- 正文要点：
  - 对照决策框架（Slide 20）：审查 = 只关心结论不关心过程 -> 适合 subagent
  - 收益：主上下文未被代码细节污染，审查者独立上下文能跳出思维定势
  - 成本：一次 subagent 调用的 token 开销，但换来主上下文干净 + 更客观的审查
  - 落地建议：把反复出现的审查流程沉淀成自定义 agent（呼应 Slide 17）
- 讲者备注：用决策框架解释「为什么这里值得用 subagent」，把演示收回到立意

- [ ] **Step 3: 创建 `slides/materials/demo-assets.md`，写入演示物料清单**

内容：
- 必备物料：
  - `.claude/agents/code-reviewer.md` 自定义 agent 文件（可基于 Slide 16 示例）
  - 待审查的代码片段（建议 auth.ts / session.ts / middleware.ts 三个小文件，呼应贯穿案例）
  - 演示截图或录屏：子任务面板弹出 + 子 Agent 返回摘要（若做现场 demo 则无需截图）
- 现场演示备选：
  - 方案 A（推荐，可控）：录屏 + 截图，按 Slide 24 步骤讲解
  - 方案 B（live，有风险）：现场跑 ClaudeCode 调用 code-reviewer agent
- 风险提示：现场 demo 依赖环境与网络，建议准备录屏兜底

- [ ] **Step 4: 对照验收清单自检**

- 演示案例与贯穿案例呼应（同一套 auth/session/middleware 代码）
- 演示链路完整：调用 -> 独立工作 -> 返回摘要
- Slide 25 用决策框架解释「为什么值得用」，回到立意
- 物料清单明确标注哪些需现场准备、有兜底方案
- 时长合计 5 min（1+3+1）

- [ ] **Step 5: Commit**

```bash
git add slides/08-live-demo.md slides/materials/demo-assets.md
git commit -m "docs: 撰写 subagent 实战案例演示内容与物料清单"
```

---

## Task 8: 整体校验与立意闭环确认

**Files:**
- Review: `slides/` 全部文件

**Interfaces:**
- Consumes: Task 1-7 全部产出
- Produces: 25 页 slide 内容一致、立意闭环完整、时间合计 30 min 的最终确认

- [ ] **Step 1: 逐项校验**

- slide 编号 1-25 连续无缺、无重复
- 时间合计 = 30 min（对照 README 清单逐页加总）
- 立意闭环三处落点齐全且一致：
  - 落点1（Slide 3）：简单任务不值得分配预算
  - 落点2（Slide 8）：主代理持结论不持过程
  - 落点3（Slide 20）：预算该不该分配
  - Slide 21 显式回顾三处
- 贯穿案例「重构一个模块」在 Slide 5 首次登场、Slide 7 对照、Slide 25 实战呼应（auth/session/middleware）
- 实战案例 5 min（Slide 23-25），物料清单完整
- 每页 slide 模板字段齐全（标题/时长/立意落点/正文要点/案例/讲者备注）

- [ ] **Step 2: 修复发现的问题**

若有缺页、时间偏差、立意落点不一致，直接在对应文件修正。

- [ ] **Step 3: Commit**

```bash
git add slides/
git commit -m "docs: 校验 PPT 全部 slide 内容与立意闭环"
```

---

## Self-Review（plan 作者已执行）

- **Spec 覆盖**：spec 五部分 + 实战案例 + 立意闭环均映射到 Task 1-8；单会话场景增量在 Task 2，对比过渡在 Task 3，落点3 在 Task 6。
- **占位符扫描**：每页 slide 给出具体正文要点、案例样例、讲者备注，无 TBD/TODO。
- **一致性**：slide 编号 1-25 在 README 与各 Task 一致；贯穿案例 auth.ts/middleware.ts/session.ts 在 Slide 5/7/25 一致；落点 1/2/3 编号一致。
- **范围**：仅 PPT 章节内容生成，HTML 制作明确排除。
