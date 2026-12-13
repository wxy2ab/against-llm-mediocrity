# 聚合失配：Wave34 与跨配置最小探针

原实验汇总截止 2026-08-05，结论复核于 2026-12-13。<br>
English version: [Aggregation Mismatch: Wave34 and Cross-Configuration Probes](./aggregation-mismatch-wave34-and-cross-configuration-probes.md)

## 一句话裁决

已完成的补充实验关闭了若干具体缺口，但没有把 V1–V25 升格成完整跨模型复现。它们提供了三类有效结果：

1. 答案信息外部化与 gated-ledger package 在 MiniMax 上保持同方向正效应；
2. 更难的 V5b oracle-delivery 格在 DeepSeek 和 MiniMax 上仍受 ceiling 限制，无法裁决 Patch 与 Rewrite；
3. 在先封存后漂移且 Exact 无恢复机会的条件下，V13b 四个实验臂出现差异。确认性判据待核，T1 仅作合成配置迁移试验。

写作盲包只对部分配对的节选评分，部分左右输入完全相同。两位独立人类编辑的评价仍未完成。

## 补充实验账本

| 包 | 设计 | 覆盖 | 主要结果 | 证据状态 |
|---|---|---:|---|---|
| V4 MiniMax X1 | A0 无锚点 vs A2 完整 cut-set vs A3 等量随机正确 bits | 162/162 | A2−A0 `+0.852 [0.722,0.963]`；A2−A3 `+0.074 [−0.074,0.241]` | 答案外部化同号；cut-set 特异性未裁决 |
| V5b DeepSeek | Hard oracle Patch vs Rewrite | 96/96 | Patch `48/48`；Rewrite `45/48` | `inconclusive_ceiling` |
| V5b MiniMax X2 | 相同冻结 V5b specs | 96/96 | Patch `48/48`；Rewrite `44/48` | `inconclusive_ceiling`；只能说同号 |
| V3 MiniMax X2 | Infer Patch vs Infer Rewrite，thinking disabled | 96/96 | 16 个 holdout 上差 `0.0 [0,0]` | 仅最小探针；不是完整 V3 复现 |
| V8-A1 MiniMax X1 | Gated ledger vs Static batch | 64/64 | `+0.34375`，与 DeepSeek `+0.59375` 同号；探针门通过 | 对 package 的最小跨配置支持 |
| V12-B1 MiniMax X1 | Sparse Patch vs Sparse Full | 48/48 | 两臂均 `0/24`；Patch precondition 失败，Full transport 失败 | floor 未裁决；不能得出同号迁移 |
| V13b | Disjoint/Compatible × Intent/Exact，先封存再漂移，Exact 无恢复机会 | 96/96 | Compatible Exact `0/24`，其余三臂各 `24/24`，交互 `1.0` | 分析器输出 `supports_positive`，书面判据与实现不一致，确认性裁决待核 |
| T1 transfer pilot | 合成 K8s/feature-flag fixture 上 Intent vs Exact | 48/48 | Intent `24/24`；Exact `0/24` | Exact 无恢复机会，仅作合成迁移试验 |
| Wave34 写作盲包 | 12 对 V25-r1 文本入包，同模型两种评审角色 | 仅部分配对的节选获评，共 20 次评分 | `20/20` 判平，包含相同输入 | 同家族探索性结果，独立人评尚未完成 |

Wave34 主 API 账本共 `432` 条完成运行：V5b DeepSeek 96、V5b MiniMax 96、V13b 96、V3 MiniMax 96、T1 48。20 条写作 panel 评分单独记录。主动中止的 MiniMax thinking-on V3 尝试继续归档，不计正式 coverage。

## 每个探针改变了什么

### 答案信息迁移强于结构位置特异性

MiniMax 复现了 A2−A0 的大幅恢复方向，但没有建立结构 cut-set 位置相对等量随机正确信息的优势。工程含义是外部化足够的决定性信息，不要把脚手架过拟合到尚未确认的图位置机制。

### 更重 payload 没有救出 Patch–Rewrite 对比

[V5 原轮和同协议复验](./aggregation-mismatch-v5-stable-editing-agent.zh-CN.md)与 V5b 分开读取。同协议复验保留完整事件，未再通过原生 Patch 优势门。V5b 两个部署上的 Patch 和 Rewrite 都保持在 90% 以上。这是识别失败，不是实质等价证据。未来 crossover 需要避开 ceiling 与 floor，并分别记录计划质量、transport、payload size、edit density 与 exact commit。

### 跨配置结果必须按机制读取

Gated-ledger package 通过小型 MiniMax 探针。V12 sparse Patch/Full 没有迁移，因为两臂失败原因不同：Patch 生成了无效 new value，Full 则在 transport 上中断且 token=0。把共同零成功写成「两种方法一样失败」会丢掉 failure layer 的因果信息。

### V13b 的观察结果与裁决分开记录

先封存再漂移，且 Exact 没有恢复机会时，Compatible Exact 为 `0/24`。Compatible Intent、Disjoint Exact 和 Disjoint Intent 各为 `24/24`。交互为 `1.0`，只描述这组时序和策略。T1 中 Exact 同样无法恢复，结果限于合成配置。V13 继续归档，V14 保留原判。

分析器给出 `supports_positive`。冻结文字要求任一侧触及地板或天花板时不裁决，实现却要求所有实验臂同时触及同一边界。应核对冻结版本，明确“一侧”的统计单位，分别用单臂极端、全零、全满和缺失数据验证分析器。在两种判据对齐前，暂缓确认性结论。

### 写作盲包评的是节选

入包 12 对，来自 V25-r1。实际送评只覆盖其中部分配对，两种角色重复评价同一批节选，共 20 次评分，全部判平。材料版本还需与原设计核对。部分配对的全文相同，另有全文不同但差异在截取范围之外的配对。

复核时先按配对 ID 去重，分别报告送评对数、全文不同对数和节选不同对数，再列每对的角色评分次数。公开汇总尚缺这些分项计数。相同输入只能检查评分一致性。评者未见完整结局，无法据此裁决全文质量、结局闭合或两种方法等效。V22-r6、V23S 和 V25 保留各自的证据等级。

## 工程意义

- 跨 provider 启用应落在**机制**层，而不是整个 Agent 层；
- 为 provider 保存 reasoning mode、transport reliability、payload limit 与 schema adherence 元数据；
- 不要对 floor 盲目重试：`precondition` 送回 plan/value repair，`transport` 送到 client/payload 处理；
- comparative research 遇到 ceiling 应视为设计分辨率失败，先移动难度窗口再谈相等；
- 在完整匹配矩阵通过前，跨配置探针与生产默认保持分离；
- 自然写作质量 claim 在升格前必须补独立人类评价。

## Claim 上限

部分探针提供同方向的最小跨配置证据。以下主张仍缺乏支持：

- MiniMax 对 V3 或 V5–V12 的完整复现；
- 普遍 Patch/Rewrite crossover；
- T1 fixture 的生产可靠性；
- 从 V5b ceiling 或 V12-B1 floor 推出等价；
- 写作结论已获得独立人类确认。

## 来源

- [V1–V25 完整总览](./aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md)
- [`llmdealer` Wave34 报告](https://github.com/wxy2ab/llmdealer/blob/main/exp/aggregation_mismatch_experiment/docs/WAVE34_GAP_CLOSURE_REPORT.md)
- [`llmdealer` MiniMax V8/V12 探针报告](https://github.com/wxy2ab/llmdealer/blob/main/exp/aggregation_mismatch_experiment/docs/MINIMAX_NECESSARY_PROBE_V8_V12_REPORT.md)
- [`llmdealer` V4 MiniMax 报告](https://github.com/wxy2ab/llmdealer/blob/main/exp/aggregation_mismatch_experiment/docs/V4_MINIMAX_X1_CROSS_CONFIG_REPORT.md)
- [`llmdealer` V13b 报告](https://github.com/wxy2ab/llmdealer/blob/main/exp/aggregation_mismatch_experiment/docs/V13B_TOCTOU_INTENT_REPORT.md)
- [`llmdealer` T1 报告](https://github.com/wxy2ab/llmdealer/blob/main/exp/aggregation_mismatch_experiment/docs/T1_CONFIG_TRANSFER_PILOT_REPORT.md)
