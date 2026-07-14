# 第四部分：工具用法与自定义（Slide 13-17）

## Slide 13: 大多数自动

时长: 1 min  所属部分: 第四部分  立意落点: 过渡页

### 正文要点
- 大多数情况不需要手动创建 subagent
- 主 Agent 自主判断何时开 subagent，自己写 prompt
- 看到工具弹出子任务面板 = 主 Agent 在自动「分身」
- 套路：主 Agent 自主决策 -> 自己写 prompt -> subagent 独立工作 -> 返回摘要

### 案例 / 代码
无

### 讲者备注
- 日常使用是自动的，这一页先打消「要不要手动」的顾虑
- 先给观众吃定心丸：你不需要学一套命令，大多数时候主 Agent 自己搞定
- 前面讲的是 subagent 的原理和适用场景，从这里开始进入「实际怎么用」

---

## Slide 14: ClaudeCode 内置类型

时长: 1 min  所属部分: 第四部分  立意落点: 过渡页

### 正文要点
- 主 Agent 根据任务性质自动选择类型，无需手动指定
- Explore：只读快速搜索，用 Haiku 模型（最小最快，适合简单任务），不做修改
- Plan：规划阶段调研，只读，收集信息辅助制定方案
- general-purpose：能读能写，处理多步操作的复杂子任务

### 案例 / 代码
无

### 讲者备注
- 举例：复杂任务时主 Agent 可能先开 Explore 搜一遍代码，拿结论后再自己改
- 三种类型对应不同「预算档位」：Explore 最省、Plan 中等、general-purpose 最重
- 主 Agent 自己判断该用哪个，用户不需要操心选型

---

## Slide 15: Codex 对照

时长: 1 min  所属部分: 第四部分  立意落点: 过渡页

### 正文要点
- Codex 内置 default / worker / explorer 三种类型
- 默认最多同时开 6 个并行 subagent
- subagent 不能再开自己的 subagent -- 只允许一层委派，防止无限套娃

### 案例 / 代码
无

### 讲者备注
- 横向对比，体现不同工具都遵循同样的套路：自主决策 -> 写 prompt -> 独立工作 -> 返回摘要
- 一层委派限制是共识：防止上下文开销失控、调用链不可追踪
- 6 个并行上限 = 预算分仓的实践护栏，不是越多越好
- ClaudeCode 同样有并行与委派护栏，具体数值随版本而定

---

## Slide 16: 自定义 subagent

时长: 1.5 min  所属部分: 第四部分  立意落点: 过渡页

### 正文要点
- ClaudeCode：`.claude/agents/` 目录下的 markdown 文件
- frontmatter 字段：name / description（何时用）/ tools（限制工具）/ model（Haiku/Sonnet/Opus）
- 正文 = system prompt，用自然语言定义 agent 怎么干活
- Codex 用 TOML：`.codex/agents/`（name / description / developer_instructions）
- 思路一致：用自然语言定义「什么时候用」和「怎么干活」

### 案例 / 代码

```text
---
name: code-reviewer
description: 代码审查专家，改完代码后自动触发
tools: Read, Grep, Glob, Bash
model: sonnet
---
你是一个代码审查专家，审查时重点关注代码质量、安全性和最佳实践。
```

### 讲者备注
- tools 去掉 Write/Edit = 审查者能搜代码跑命令但不能改文件，体现「职责隔离」
- description 写清楚「何时用」，主 Agent 据此判断要不要调用这个 agent
- 两种格式（md / TOML）只是载体不同，核心思路完全一致

---

## Slide 17: 何时自定义

时长: 1 min  所属部分: 第四部分  立意落点: 过渡页

### 正文要点
- 开发代码大多不需要 -- Claude Code 默认几种类型够用
- 固定工作流才值得 -- 如邮件整理 email-summary agent，需求定制化且不频繁变化
- 小技巧：明确指定 agent 名字，避免主 Agent 没调到正确的 agent

### 案例 / 代码
无

### 讲者备注
- 给听众一个判断标准：什么时候值得花精力做自定义 agent
- YAGNI 原则：不要为了用而用，默认类型够用就别自定义
- 下一部分进入决策框架，把前面所有内容收口
