# 核心结论复核与更新清单

复核与修订日期 2026-12-13 · [复核基线 3b40e89](https://github.com/wxy2ab/against-llm-mediocrity/tree/3b40e89692bfb249ead7a15192edac59ee0a7e26)

## 本轮处理结果

**26 项中，20 项已修订，6 项已限定公开结论、仍待补证。** 勾选表示文字、公式或交付物已更正。实验类修订沿用既有记录，没有重跑模型。证据不足的地方保留了历史结果和适用条件。

**结构性上限可以由任务定义直接推出。** 若同一可见历史对应互斥的最优下一步，决定对错的外部约束要到不可撤回的提交后才揭示，单靠训练无法保证逐例最优。若后文由模型自己安排，规划、搜索和回改仍可提高表现。见[中文入口](../README.zh.md)、[聚合失配第 4 节](./aggregation-mismatch-compositional-governance-llm-systems.zh-CN.md)和[交互版管线](../src/interactive/content.ts)。

| 已修订 | 本轮结果 | 查阅入口 |
|---|---|---|
| 01、07、11 | 区分 V5 两次复验与历史重建，修正 Patch 不等式、实际写集上界和退出条件 | [实验总览](./aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md) · [理论稿](./aggregation-mismatch-theoretical-claims-agent-engineering.zh-CN.md) |
| 04–06、09 | 写清信息上限、信念偏差和通道可行性，分开候选命中与最终达标。同步首页、交互图、四张中英文图、两份 Word 和一份 PDF | [结构理论](./structural-theory-value-preservation-llm-systems.zh-CN.md) · [六类图](./images/six_mismatch.zh.png) · [状态图](./images/state_mismatch.zh.png) · [短版](./assets/briefs/knowledge-governance-llm-systems-short.zh-CN.pdf) |
| 08、22、23 | 修正百分点、截零、厂商捕获额、驼峰条件与边际停止条件，区分当期套餐和历史报价 | [定价稿](./maximum-price-of-llms.zh-CN.md) |
| 15、17、18 | 预留选择成本，分清训练评估与实际训练，按提问可减少的损失决定是否打断人 | [工作集实验](./commit-time-working-set-from-thinking-to-agents.zh-CN.md) · [桥接稿](./diagnostic-mechanism-bridge-for-governed-llm-systems.zh-CN.md) · [人工升级](./human-assist-operational-mismatches.zh-CN.md) |
| 19–21、24 | 限定案例能证明的范围，更正总体下界、样本结构、调查归因与引用版本 | [案例入口](../content/zh/case-study.md) · [受控实验综述](./why-agent-engineering-needs-controlled-experiments.zh-CN.md) · [双语 Word](./assets/agent-engineering-controlled-experiments-bilingual.docx) |

### 需要补证或人工复核的六项

| 编号 | 已处理 | 仍需要的材料或操作 |
|---|---|---|
| 02 | [V13b](./aggregation-mismatch-wave34-and-cross-configuration-probes.zh-CN.md)保留四格计数，暂停采用无条件通过的裁决 | 实验负责人确认冻结版本与地板、天花板规则，再用边界样例复核分析器 |
| 03 | [Wave34](./aggregation-mismatch-wave34-and-cross-configuration-probes.zh-CN.md)区分入包配对与角色评分，披露评分覆盖和相同截文 | 核对实际送评版本与各层分母，补完整结局和独立人评 |
| 10 | [V3](./patch-vs-full-rewrite-controlled-experiment.zh-CN.md)分列给定计划、自推计划和中止记录，分开接口、保真与功能端点 | 确认跨配置哪些数据可以公开，补足各端点分母和异常分层 |
| 12 | [V22](./aggregation-mismatch-v20-v25-writing-and-stage-repair.zh-CN.md)限定为事后单评者信号，撤回低负荷等效推断 | 核准可公开的分层样本和区间，直接估计组间差值及区间 |
| 13 | [单路由](./single-route-decision-frozen-evidence-synthesis.zh-CN.md)分开停止、恢复、总体诊断与超时 | 需事件级的超时与正常响应交叉统计，另做同预算任务收益对照 |
| 26 | 入口已标资料截点、语言例外和[协议测试](./attention-governance.zh-CN.md)的复核边界 | 证据持有人提供允许分发的版本、最小证据表、实施包、运行命令及测试结果 |

### 根据作者反馈完成的三项

- **14　Thinking、Agent 与迭代收益。** 提交前，先展开可能改变下一步选择的后果。探索带回的内容既有证据也有噪声。分开测发现率、保留率、决策质量和成本。[工作集草稿第 6、8 节](./commit-time-working-set-from-thinking-to-agents.zh-CN.md)新增过滤对照，不再要求每轮都有新观测。同步[机制页](../content/zh/framework.md)与[价格稿第 7 节](./maximum-price-of-llms.zh-CN.md)。
- **16　修复耦合与复合损失。** [结构理论第 6 节](./structural-theory-value-preservation-llm-systems.zh-CN.md)和[六类失配](./six-primitive-mismatches-pipeline-derived-taxonomy-llm-systems.zh-CN.md)补充反例，将超加性列为按预定尺度、任务分布与 2×2 对照检验的假设。同步[受控实验稿](./why-agent-engineering-needs-controlled-experiments.zh-CN.md)、双语 Word 与定价模型。
- **25　通过残差路由处理验证失败。** [SGAR 第 10 节](./state-governed-agent-regime-for-governed-llm-systems.zh-CN.md)以报表写入超时为例，分开未获接受的业务变更、已核实的失败事实和待确认的外部效果。路由只决定下一步，记录须各自验证。[接口规范](./governed-llm-object-model-interface-specification.zh-CN.md)与[审计稿](./audit-engineering-failure-localization-control-space-writeback.zh-CN.md)按当前版本统一提议入口。GEsO 保存升级规则，MSHQ 表示当次提问。暂不要求跨版本兼容。

## 基线问题与修订依据

以下保留复核当时发现的问题与建议，便于回查。带行号的链接固定到基线，文中的“仍写作”“应改为”等判断针对修订前版本。当前修订见上表。

| 优先级 | 范围 | 完成标准 |
|---|---|---|
| P0 · 01–08 | 会改变裁决、诊断、停止条件或定价计算 | 同步更正公开入口与主文，历史数据保留原日期和原判 |
| P1 · 09–22 | 会改变默认策略、证据强度或实验设计 | 补作用条件、反例、对照和分母，区分已经观察到的现象与预测 |
| P2 · 23–26 | 易随时间失效的事实、接口和引用 | 版本可查，示例可对应规范，读者能判断证据可复核到哪一步 |

**范围与读法**　盘点基线下 191 份 Markdown（含中英文、旧稿、评审稿和工具说明）及 1 份原始记录。重点核对 README、站点正文、现行论文、实务指南、未上架草稿与实验汇总，抽查两份 Word、一份 PDF 和相关信息图。按主张合并重复项。行号以基线为准，未单列英文位置的项目需同步同名英文稿。实验证据经报告对照和选定记录复算，未重跑模型或逐篇复现全部论文。01–03、10、12、13 的复核涉及受限材料，原始记录定位和复算表保存在本地证据附录中。

## P0　优先纠正

- [x] **01　V5 的原生 Patch 优势已不能作为稳定结论引用。**　**复验改判**

  [V5 补注](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v5-stable-editing-agent.zh-CN.md#L10)和[总览第 35 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L35)已提示降级。[论文索引（中）](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/papers.md#L344)和[英文索引](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/en/papers.md#L380)仍把 `delivery_only` 写成最终裁决，[五旋钮指南 173、372 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/guidelines/agent-five-knob-operating-guidelines.zh-CN.md#L173)仍把它用作建议依据。

  **改法**　原重建数据 46/48 对 26/48（+41.7 个百分点）只作历史对照。分列同协议、保留完整事件的复验与另改难度的 [V5b](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-wave34-and-cross-configuration-probes.zh-CN.md#L21)。前者未再通过优势门，后者接近满分，均不支持判等。保留自推计划困难的观察。给[补丁实验 33–36、566 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/patch-vs-full-rewrite-controlled-experiment.zh-CN.md#L33)、[V4 后记](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v4-claims-theory-gap.zh-CN.md#L33)、[不对称证据](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-generation-verification-asymmetry-evidence.zh-CN.md#L228)、[理论稿 45、232、703、738、843、907 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-theoretical-claims-agent-engineering.zh-CN.md#L703)加同一条后续注记。两份 README 已标历史，补清两次复验的区别即可。

- [ ] **02　V13b 暂停使用无保留的“通过”。**　**裁决待核**

  [Wave34 第 26、46–48 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-wave34-and-cross-configuration-probes.zh-CN.md#L26)和[总览第 80–81、94 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L80)给出三臂 24/24、一臂 0/24，交互 1.0。上游冻结文字与分析器对何时触发地板或天花板的条件不一致，机器标签不能单独证明符合预注册。

  **改法**　保留四格计数，分别标明机器结果、书面判据和待澄清项。对照组 Exact 没有恢复机会，结论限于该时序和策略组合。T1 仍为合成试验，V13 仍归档。发布更正前核对冻结版本，并用单臂极端、全零、全满和缺失数据测试分析器。

- [ ] **03　Wave34 的 20 次平局不能当成 20 次对不同成稿的比较。**　**分母纠正**

  [Wave34 第 14、28、50–52 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-wave34-and-cross-configuration-probes.zh-CN.md#L28)与[总览第 82 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L82)给出 12 对、两种角色、20 次判平。复核上游送评记录发现，评分只覆盖部分配对，截取后多组左右输入相同。原统计可保留，解释范围须缩小。

  **改法**　分列入包数、实际送评对数、全文不同对数、送评文本不同对数和角色重复数。相同输入单列为一致性检查。核对材料版本，补全结局可见性和独立人评前，不能据此判断整篇质量、结局闭合或两种方法等效。

- [x] **04　把“算法和架构卡住上限”改成带条件的判断。**　**主张过强**

  [英文 README 第 7–15 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/README.md#L7)比[中文版](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/README.zh.md#L7)更绝对。[首页第 30、36 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/home.md#L30)从“训练无法保证解决所有问题”跳到了具体失败的架构归因。[结构理论第 70、323 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/structural-theory-value-preservation-llm-systems.zh-CN.md#L323)已经排除了这个跳步。自回归链式分解可以表达全局约束，当前配置下出现平台期不能识别永久上限。

  **建议替换**　“固定可见信息和权限后，系统无法可靠地区分输入相同、却要求互斥决策的情形。支持不足、路由错误和组合失败是否持续，要随模型、训练、工具和预算重新测量。” [六类框架](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/structural-theory-value-preservation-llm-systems.zh-CN.md#L391)的完备性只在声明的前馈管线内讨论，不能据此声称六分类优于其他诊断法。[“最常见的区间”](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/glossary.md#L50)缺任务总体和分母，改为“常见情形”，同步 [README](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/README.zh.md#L62) 和首页。

- [x] **05　统一状态失配的必要条件，修正仍在分发的旧版。**　**定义已替换**

  [状态稿第 219–249 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/state-mismatch-state-governance-llm-systems.zh-CN.md#L219)把多个可信状态间无共同最优动作列为条件 2，[附录 D](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/state-mismatch-state-governance-llm-systems.zh-CN.md#L2084)则只要求错误信念改变决策。新证据已唯一确定版本 B，系统仍按旧版本 A 操作，就是前者漏掉的例子。保留合理的不确定性并按证据行动，也不应被判错。

  **改法**　把条件 2 标为“剩余歧义可能影响决策”的特例。主定义统一为“固定可用证据，系统信念偏离证据所支持的信念，并改变行动排序或选择”。同步[中文索引](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/papers.md#L237)、[英文索引](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/en/papers.md#L247)、[六类图中](./images/six_mismatch.zh.png)／[英](./images/six_mismatch.en.png)与[状态图中](./images/state_mismatch.zh.png)／[英](./images/state_mismatch.en.png)。图中“过早塌缩”只是一个子型。

  **交互版**　[中文管线第 147–157 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/src/interactive/content.ts#L147)和[英文第 396–406 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/src/interactive/content.ts#L396)把观测和表征各算一站，漏掉[现行管线](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/structural-theory-value-preservation-llm-systems.zh-CN.md#L23)的信念更新。应合并前两者的诊断标签，补上 `Z → b`，与同文件第 225、474 行的状态卡一致。第 231、480 行补上第 06 项的可行性限制，第 367 行同步第 04 项的训练边界。

  **导出版**　[短版生成脚本第 167 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/scripts/generate_knowledge_governance_brief.py#L167)仍以潜在状态不可识别为判据。修源后更新[短版 PDF 第 2 页](./assets/briefs/knowledge-governance-llm-systems-short.zh-CN.pdf#page=2)和[短版 Word 图 2](./assets/briefs/knowledge-governance-llm-systems-short.zh-CN.docx)。[双语受控实验 Word §5.1](./assets/agent-engineering-controlled-experiments-bilingual.docx)也保留“多个潜在状态仍成立，主诊断应转向状态失配”，应按[已更正的正文](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/why-agent-engineering-needs-controlled-experiments.zh-CN.md#L213)重建。验收时分别测试“合理不确定”和“已确定但沿用旧信念”。

- [x] **06　观测混叠应看决策损失，补上可行通道条件。**　**判据有反例**

  [结构理论第 152–166 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/structural-theory-value-preservation-llm-systems.zh-CN.md#L152)和[六类稿第 256–268 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/six-primitive-mismatches-pipeline-derived-taxonomy-llm-systems.zh-CN.md#L256)写 `U*(S1) ≠ U*(S2)`。若指最优值，同一输入下两个等概率状态的动作收益分别为 `(2,0)` 和 `(1,0)`，始终选第一项就无损。换成 `(1,0)` 和 `(0,1)`，最优值都为 1，却损失 0.5。即使最优动作集合不同，`{a,b}` 和 `{b,c}` 仍可共选 b。

  **改法**　在有限动作、正概率且可见历史相同的情形，要求没有共同最优动作，或明确唯一最优且不同。由此只能推出全信息比当前表征有价值。按[通道治理第 189–206 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/observation-representation-mismatch-channel-governance-llm-systems.zh-CN.md#L189)，还须 `V_feas > V_Z` 才诊断可修复失配。同步该稿第 213–230、486–524 行、[桥接稿第 1022–1044 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/diagnostic-mechanism-bridge-for-governed-llm-systems.zh-CN.md#L1022)与[首页第 111 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/home.md#L111)。不可获得的新信息应计作信息边界。

- [x] **07　严格下降只能限制接受步数，不能保证修复循环终止。**　**定理错误**

  [中文理论稿第 420、699、880 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-theoretical-claims-agent-engineering.zh-CN.md#L420)和[英文第 436、723、905 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-theoretical-claims-agent-engineering.md#L436)与[本稿摘要第 26 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-theoretical-claims-agent-engineering.zh-CN.md#L26)矛盾。违例数始终是 1，每次提案都被拒，循环仍能无限重试。

  **改法**　自然数度量下最多接受 `V₀` 次。保证循环退出还需有限尝试预算或可保证触发的停滞退出条件。若词典序末项是连续软损失，`1, 1/2, 1/4, …` 可无限下降，须离散化或设下界与最小改善量。总分改善也不保证每项约束无回退。

- [x] **08　修正价格文的百分点错误，并统一支付意愿与可捕获价格。**　**计算错误**

  [中文第 146–161 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L146)把成功率增加 1 个百分点写成增加 `V+F`，高估 100 倍。截零前的增量为 `0.01 × (V+F)`，例如 `V+F=1000` 时增加 10。与基线持平时可靠性溢价为零。另见[英文第 164 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.md#L164)。

  **改法**　沿用[第 4 节](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L231)的假设，写 `W=max(0,H−K+(r−r_H)(V₀S+F))`，`P=θW`。前者是相对给定替代方案的支付意愿，后者是模型假定的厂商捕获额。若允许放弃任务，外部选项用 `max(0,EU_H)`。修正[中文结尾](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L682)与[英文结尾](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.md#L511)中把 K 移到 θ 外、对全部增量乘 S、漏掉截零的问题。保留摘要上界的不等号与适用前提。

## P1　补齐会改变决策的条件

### 实验结果与工程默认值

- [x] **09　分开“单个答案罕见”“达标候选难命中”和“选不出来”。**　**判据与极限纠正**

  [机制层第 789–799、949–959 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/formal-mechanism-layer-for-governed-llm-systems.zh-CN.md#L789)用某个 `y*` 的概率或是否选中它诊断失败。若有一百万个等价正确答案，均匀采样下单点概率仅百万分之一，达标率却是 100%。按[支持稿第 149–178 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/support-mismatch-control-space-search-llm-systems.zh-CN.md#L149)定义达标集合 `Y*τ`，将[六类稿第 492–509 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/six-primitive-mismatches-pipeline-derived-taxonomy-llm-systems.zh-CN.md#L492)改为报告预算内命中 `P(K_B ∩ Y*τ ≠ ∅)` 与最终交付 `P(D ∈ Y*τ)`。

  [工程页第 119–138、189 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/engineering.md#L119)和[价格文第 475–487 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L475)混淆了小概率和零概率。在独立同分布假设下，单次命中率 1% 时，10 次和 100 次至少命中一次的概率分别为 9.56% 和 63.40%。`1−π₀` 的极限要求 `π₀=P(p=0)`。固定提示词本身不保证独立随机采样。未命中时先估计预算内覆盖，增强验证器的收益还取决于候选质量和排序误差。同步[框架第 209、222 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/framework.md#L209)，把海量采样与控制空间重组列作可测试的策略，说明何时值得增加成本。

- [ ] **10　更新 V3 跨配置进展，分开三种成功标准。**　**证据截点已过**

  [原 V3 第 475–492 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/patch-vs-full-rewrite-controlled-experiment.zh-CN.md#L475)的中止记录与[总览第 77 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L77)的自推计划探针各自成立。上游另有正确计划已给定的跨配置对照，需分开列入，不能称整套矩阵已复现。将[总览第 92、103 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L92)的稀疏编辑建议加上接口可用性和验收端点。

  **改法**　至少分别报接口接受率、精确目标或范围外字节保真率、功能测试通过率。区分“模型分别生成 Patch 与全文”和“对同一响应只采纳授权范围”。少改无关字节有工程价值，其收益不能直接换算为功能正确率。另按模型、超时和协议失败分层。

- [x] **11　把 Patch 的弱不等式与增量复验上界写准。**　**推导纠正**

  [理论稿第 80–86、186–197 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-theoretical-claims-agent-engineering.zh-CN.md#L186)由交付成功率随脆弱承诺数单调不增，只能推出 `≥`。严格优势还要在两点之间严格下降，并保证承诺类型可比。该稿[第 514–520 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-theoretical-claims-agent-engineering.zh-CN.md#L514)的 V8 同时出现 Full 64/64、ID 63/64、INDEX 43/64，已经提示地址责任的影响。

  [第 106–108、526–545、713 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-theoretical-claims-agent-engineering.zh-CN.md#L526)把真实目标差异数 `k` 当成候选实际写入数。目标只差 1 位，候选误写 3 位，每位各影响一条约束，就会出现 3 > 1。改为 `|A(Δp)| ≤ |Δp| × d`。只有实际写集受 k 限制时才能代入 k。由约束数推运行成本还需反向依赖索引和单次检查代价上界。

- [ ] **12　V22 低负荷的均值接近零，效应大小仍不确定。**　**证据降级**

  [总览第 11、63、96、106 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L63)和[写作组第 35–38 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v20-v25-writing-and-stage-repair.zh-CN.md#L35)应同时报两个分层的样本量、区间和评者来源。高负荷 +9.74/100、低负荷 +0.03 是事后单评者结果。要判断负荷是否改变收益，还需直接估计组间效应差。默认 Direct 可以是成本决策，不能解释成已证明低负荷等效。V25 的 +0.69、区间 [0, 1.62] 维持未裁决。

- [ ] **13　把 Runtime 的守约、回退与任务收益分开。**　**归因纠正**

  [单路由第 47–51、354–376、478 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/single-route-decision-frozen-evidence-synthesis.zh-CN.md#L354)已披露 47/60 次基础设施超时。把 C4 正确停止率明确写为 **19/20 个应停事件**，另报可恢复事件 **11/40** 和总体诊断 **17/60**。按超时回退和正常响应拆贡献，保留全部运行作为主结果，避免把回退策略的表现记为模型判断。

  [总览第 93、104 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L93)与[动态编排稿](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/from-agent-loop-to-dynamic-agent-graph-cognitive-budget-perspective.zh-CN.md#L398)应明确两层收益。程序维护版本、拒绝陈旧写入可检查。强制分层是否提高完成率，需要在同预算、同权限和同信息下另测，并报告耗尽预算和技术中止。保留治理建议，并沿用动态编排稿已写明的“效应大小待测”限制。

### 理论、训练和人机协作

- [x] **14　未上架工作集草稿应撤回“每轮必须获得三者之一”。**　**有反例**

  [摘要第 21–24 行、§6 和证据表第 324 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/commit-time-working-set-from-thinking-to-agents.zh-CN.md#L205)把新观测、独立裁决或验证后持久对象列为迭代有益的必要条件，正文同时承认未直接检验。沿用草稿再计算时，下一次输出已受草稿条件化。[SCoRe §3、表 2](https://arxiv.org/html/2409.12917v2)在测试时不给正误反馈，MATH 上训练后模型从首答 60.0% 到二答 64.4%，基础模型却从 52.6% 降到 41.4%。这组结果足以反驳普遍必要性，无法证明等预算多轮总占优。

  **改法**　保留固定模型、采样随机性与世界条件独立且无侧信道时的信息上限。把三类资源改为提高迭代收益的候选机制。[第 225–232 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/commit-time-working-set-from-thinking-to-agents.zh-CN.md#L225)“聚合最难”也降为假设，V4/V5 没有横向比较六类瓶颈。同步[价格文第 644 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L644)。

- [x] **15　工作集实验 B、C 在冻结前需修正预算和归因。**　**设计缺口**

  [第 256–310 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/commit-time-working-set-from-thinking-to-agents.zh-CN.md#L256)中 k 个上下文各用 B 再做选择，计费通常超过 kB。预留选择预算 s，候选各用 `(kB−s)/k`，计入重复输入和综合成本。外部判据选优单列为可达参照。P2 不成立也可能源于选择器差或重复候选，不能反推单次有效容量等于名义容量。人的方案也可能更差，`R_h−R_m` 混合了信息、策略质量和成本，不是信息量估计。

- [x] **16　把复合失配“常常超加”列为待测假设。**　**证据不足**

  [结构理论第 516–541、964 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/structural-theory-value-preservation-llm-systems.zh-CN.md#L516)和[六类稿第 41、951–967 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/six-primitive-mismatches-pipeline-derived-taxonomy-llm-systems.zh-CN.md#L951)已区分尺度，但修复耦合不推出超加性。令 `c_i=a_i+(1−a_i)c_jR_i`、成功率 `c_i c_j`。当 `c_j→0` 时修复的边际效果趋零，未修复时却仍严格符合乘法模型。

  **改法**　保留“一个瓶颈可能妨碍另一个瓶颈的修复”。以两个失配开关做 2×2 对照，令 1 表示存在失配。在成功率均为正时，对数成功率损失超加要求 `p11 × p00 < p10 × p01`。报告交互区间和任务分布，再判断出现频率。修复成本要另定义尺度。

- [x] **17　反复发生只触发训练评估。**　**路由冲突**

  [桥接稿第 347–362 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/diagnostic-mechanism-bridge-for-governed-llm-systems.zh-CN.md#L347)的“或”会让反复缺少接口的故障同时进入 Agent 修复与训练。按[训练稿第 699–730、1160–1176 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/mechanism-driven-training-for-governed-llm-systems.zh-CN.md#L699)统一，先排除缺观测、接口和运行时配置问题。学习组件存在可复现的跨任务失效、运行时修补成本高、留出评测和边界回归可用，才建议进入训练。

- [x] **18　可选的人工升级应比较能减少多少损失。**　**决策式有反例**

  [人类协助稿第 93–103、244–248 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/human-assist-operational-mismatches.zh-CN.md#L93)及[协作页第 112 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/collaboration.md#L112)忽略问人后的残余损失。自治预期损失 10，问后仍损失 9，打断和延迟成本 3，按原式会问，总损失反升至 12。

  **改法**　先执行授权等强制门。在可选情形下，比较 `最佳可行自治的预期损失 − 提问后策略的预期损失 > 打断成本 + 延迟成本`，计入未答、误答和含糊回答。与[注意力治理第 592–598 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/attention-governance.zh-CN.md#L592)的增量口径一致。

### 案例与定价

- [x] **19　Story Insight 的验收未过，不能单凭分数诊断规格失配。**　**案例限缩**

  [V6 第 44–48、131、200、215–217 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/case-study-v6.md#L215)中 9.00 低于 9.2，拒收符合预设规则。按[词汇表](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/glossary.md#L156)，要证明规格失配需展示评分代理与独立验收或真实目标冲突。第 2、3 轮显示同为 9.00，写“第 2 轮最早达到最高显示分并被保留”，或补未舍入分数及并列规则。保留流程成功、质量未过关、平台期停止三种状态。[V4 第 164–184 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/case-study-v4.md#L164)支持分层验收，缺等预算纯文本对照时，把回到控制空间写作本次选择。

- [x] **20　FW-Insight 的历史分组差异不能直接证明未来采样改善。**　**因果证据不足**

  [第 46、101–118、137–150、159、167 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/case-study-fwinsight-v3.md#L118)报告 1,400+ 样本、77 条主张，并承认再生成闭环尚未验证。将“真正独立的强信号”改为“去重后的候选规则”，将“证明能改变未来采样方向”改为“提出了可用于下轮再生的约束”。说明“几万”是总池还是分析子集，补分组数量、效应区间、版本相关性和多重检验处理。独立留出任务上比较是否施加规则，再判断分布和质量如何改变。

- [x] **21　Stock Rec 补齐生产回退分支和诊断依据。**　**同页矛盾**

  [第 122、145 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/case-study-stock-rec-v3.md#L122)称只加载 active spec，[第 173 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/case-study-stock-rec-v3.md#L173)却有默认值或 registry 回退。写清“新候选须经治理才能生效。已激活时采用 active spec，无 active 时走已定义的基线回退”，并给出回退来源和记录方式。[结尾](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/case-study-stock-rec-v3.md#L234)与[案例索引](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/case-study.md#L50)的“高状态失配”改为“高度依赖状态，存在失配风险”，或补一条错误信念改变动作的轨迹。

- [x] **22　驼峰、行业价格和停止规则属于条件预测。**　**推导不足**

  [价格文第 194–225 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L194)中，令 `t=C/(1+C)`、`r=r_H+0.5t`、`r_H=0.3`、`S=exp(−0.1t)`、`V₀=1`、`F=H=K=0`。对 C>0，可靠性更高且稀缺性衰减，但支付意愿 `0.5t exp(−0.1t)` 始终递增。需要证明导数先正后负，且考虑截零、基线质量和成本变化。替代方案质量不同时应比较净效用，不能只取最低报价。

  [第 263、446–451、687 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L446)已把数字标为量级估算，勿再以同一组假设验证行业规律。[第 471 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L471)只在单位成本为正、其他边际成本非负且边际收益趋零时能推得最终为负。若一开始就为负，没有下穿过程。将局部停止规则作为充分决策条件还需凹性等假设。同步[英文 §3、§6、结尾](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.md#L206)和[科普页](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/science.md#L156)。

## P2　更新外部事实、接口和复核入口

- [x] **23　将夏季价格战标为历史快照，删去“永久内含”。**　**时效更新**

  [价格文中文第 564–621 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.zh-CN.md#L564)和[英文第 407–458 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/maximum-price-of-llms.md#L407)的 2026 年夏季价格可留。[OpenAI 7 月 30 日公告](https://openai.com/index/advancing-the-price-performance-frontier-with-gpt-5-6/)确认 Luna 和 Terra 当次降价，Sol 当次不变。该事件不能单独证明用户迁移原因、各层成本或长期价格顺序。

  [Anthropic 11 月 9 日说明](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)已覆盖 Fable 5、5.1、5.2，标准包含范围还包括 Ultra。50% 是共享周额度内的使用上限，临时促销另计。改“永久”为“按当时套餐规则”。若要写现状，按[官方标准价](https://platform.claude.com/docs/en/about-claude/pricing)另列 Fable 5.2、Opus 5.5、Sonnet 5.5 的每百万输入／输出 token 美元价 8/40、4/20、2/10，保留各代型号。实际任务成本要分别累加输入、输出、缓存、工具和重试费用。

- [x] **24　校正 Harness 下界、样本描述与调查归因。**　**统计与引用纠正**

  [Harness §5.2](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/agent-harness-framework.zh-CN.md#L288)已注明忽略估计误差，[命题 2](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/agent-harness-framework.zh-CN.md#L1257)应同步。两个配置真实成功率都为 50%，各测一次一成一败，样本差可达 100 个百分点，真实差仍为 0。在同预算下，以已测子集的最大**总体期望**减去基准配置的总体期望，可得真实缺口的下界。用独立留出集评估选出的配置，并给出不确定性。

  [受控实验综述第 76、82、84 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/why-agent-engineering-needs-controlled-experiments.zh-CN.md#L76)与双语 Word 表格同步更新。[METR](https://metr.org/time-horizons/)页面最后更新于 2026-09-08，已停止主动更新。说明是软件任务上按人类专家耗时拟合的 50% 或 80% 成功阈值。[HEAT-24 原文表 2](https://arxiv.org/html/2605.26731v1#S3.T2)列出四层各 1、1、1、3 个模型，与该文摘要“每层一个”冲突。保留 432 次和小样本限制。按 [UniACE v3](https://arxiv.org/abs/2605.27898v3)更新题名，或明确引用历史版本。

  [协作姿态第 116 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/ai-collaborative-posture-calibrated-friction-constructive-firmness.zh-CN.md#L116)的“因 AI 出错”改为“56% 的受访员工自报曾因使用 AI 而在工作中出错”。[墨尔本大学与 KPMG 报告第 75–76 页、图 44](https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2025/05/trust-attitudes-and-use-of-ai-global-report.pdf#page=77)也包括人的误读。66% 未评估即使用可保留。

- [x] **25　统一治理对象、接口和失败写回。**　**规范冲突**

  按[首页第 88–89 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/home.md#L88)修[框架第 153–160 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/framework.md#L153)、[工程第 38–47 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/engineering.md#L38)及首页第 191 行。列出知识 GKO、执行 GExO、升级 GEsO 和提问实例 MSHQ，把 SGAR 单列为运行范式。[审计稿第 334、1501 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/audit-engineering-failure-localization-control-space-writeback.zh-CN.md#L334)允许 `geso`，[对象规范第 242、1069、1673–1686 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/governed-llm-object-model-interface-specification.zh-CN.md#L1069)缺该类型，创建入口还漏 `defect_ledger_entry`。补枚举与示例，或说明扩展如何映射、哪些对象只能由系统内部创建。

  [SGAR 第 213 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/state-governed-agent-regime-for-governed-llm-systems.zh-CN.md#L213)称验证失败不更新硬状态，[第 752 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/state-governed-agent-regime-for-governed-llm-systems.zh-CN.md#L752)却提交阻塞状态。改为“拒绝原候选的业务增量。失败事实、阻塞和补偿可以另经验证提交”。

- [ ] **26　给“当前总览”和验证材料加可检查的版本边界。**　**复核缺口**

  [总览日期](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L3)为 2026-08-05，[README 中](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/README.zh.md#L193)／[英](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/README.md#L112)和[工作稿索引](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/content/zh/papers.md#L210)应显示证据截止日。基线中有 38 份 Markdown 指向需要权限的上游仓库。优先给 01–03 补可公开的最小证据表，包含冻结判据、每臂分母、异常处置、结果区间和固定版本。缺访问权只限制独立复核。

  [注意力治理第 755–767 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/attention-governance.zh-CN.md#L755)所述 19 项协议测试，在本仓库未找到文中列出的三个 Python 文件或可直接取得的实施包。补版本、运行命令和测试结果，继续标清协议测试与真实长文质量的差别。[README 第 155 行](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/README.zh.md#L155)的“每篇提供中英双语”应标例外，至少[不对称证据稿](./aggregation-mismatch-generation-verification-asymmetry-evidence.zh-CN.md)和[五旋钮指南](./guidelines/agent-five-knob-operating-guidelines.zh-CN.md)没有同名英文版。

## 核对后应保留的结论

| 结论 | 适用范围 |
|---|---|
| [V3 的稀疏修改结果](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L33) | 在该 DeepSeek 冻结协议内，300 秒自推计划 +21.7 个百分点、给定计划 +40.8 个百分点。V5 的改判不撤销这两项。 |
| [V4 的正确信息干预](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md#L34) | 从 13/54 到 53/54，等量随机位置的正确位为 54/54。支持补足正确信息，尚未识别结构位置的额外收益。 |
| [V17 的合法升级](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v17-unlock-info-escalate.zh-CN.md#L36) | 不可解除冲突时 24/24 合法升级，0/24 提交。保留两种终点。 |
| [V18/V19 的方向](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/aggregation-mismatch-v18-v19-step-vs-stage-iteration.zh-CN.md#L23) | 合成任务中 Stage 优于 Step。V19 为 33/48 对 5/48，沿用同种子实例族并更改预算口径。保留与预注册方向相反的次级证据标签。 |
| [受控提交的条件保证](https://github.com/wxy2ab/against-llm-mediocrity/blob/3b40e89692bfb249ead7a15192edac59ee0a7e26/docs/attention-governance.zh-CN.md#L186) | 依赖登记完整、复验可靠、修改不越界、提交与验证对象一致时，可保护已登记的硬约束。软目标和未发现的要求另评。 |
