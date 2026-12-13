---
key: case-study-stock-rec-v3
lang: zh
path: /zh/case-study-stock-rec-v3
title: 案例：Stock Rec V3
navTitle: Stock Rec V3
kicker: 金融策略系统中的状态依赖与生产者治理
summary: Stock Rec V3 是一个日频股票策略系统案例。它的核心不是让 LLM 直接判断股票，而是把因子、基本分、兴奋度和持仓处理拆成可治理的生产者；任何新内容都必须先经过 shadow、promotion 和 active 生命周期，才能影响最终策略。
order: 2.6
showInNav: false
heroPoints:
  - 金融策略是典型的高状态依赖任务，容易出现状态失配：市场状态、数据覆盖、持仓状态和验证窗口变化都会改变正确动作。
  - 系统的关键原则是绝不直接相信 LLM 分析；LLM 只能提供候选、提示、解释或旁路观察。
  - 新候选须经过 nightly cycle、shadow 观察、champion-challenger 晋升和 active 激活，才能影响生产。
---

`stock_rec_v3` 是一个日频股票策略系统，它先立了一条硬规则：绝不让 LLM 直接选股，也默认不相信它的金融判断。模型只能向一个从设计上就不信任它的生产过程提供候选、提示、解释和旁路观察。这篇案例主要讲三件事：为什么这里必须这么设计，四个生产者和夜间生命周期怎么把这条规则落下来，以及整个系统怎样映射回本站的六类失配框架。

## 为什么这个案例值得研究

当前案例库已经有 [Story Insight V4](/zh/case-study-v4) 和 [Story Insight V6](/zh/case-study-v6)。这两个案例把叙事任务里的控制空间、分层治理、连续性审计和平台期判断讲得很清楚，但它们都还在创作系统里。

`stock_rec_v3` 把问题换到高度依赖状态的日频策略。市场环境、数据覆盖、因子有效性、持仓成本和盈亏（PnL）都会变化，前一交易日的操作还会影响今天的决策。要核查一条建议，需要知道系统采用了哪一版数据、持仓和规则，单凭一段市场叙事很难追溯。

因此，这个案例的核心句应该是：

**不要相信 LLM 的金融判断；只允许它参与受治理的生产过程。**

## 这类任务有哪些失配风险

股票推荐表面上很适合 LLM。LLM 可以读新闻、解释题材、总结市场情绪，也能写出很像研究员的段落。但这些局部能力，并不会自动变成可靠策略。

::::cards
### 状态失配风险

同一套信号在牛市、熊市和震荡市下含义不同。持仓中的股票、成本、已实现盈亏、条件动作和上一日的治理 carryover，也会改变今天的正确动作。

### 规格失配

“解释得合理”不是目标函数。真正的目标涉及信息系数（IC）、spread、top-N 表现、样本外验证、交易成本、回撤、行业集中度和持仓动作后果。

### 聚合失配

一个因子、一个规则或一段叙事局部成立，不代表最终推荐组合成立。基本分、兴奋度、风险惩罚、持仓动作和盈亏（PnL）必须放在一起治理。

### 支持失配

有价值的策略改动往往不是默认金融话术。它可能是一个低覆盖但需要观察的 shadow 因子、一个跨市场状态表现更稳的规则组合，或一个不该立即上线的旁路（sidecar）增强。
::::

这就是 `stock_rec_v3` 值得做案例的原因：它没有把 LLM 包装成“会炒股的模型”，而是把 LLM 放进一个从设计上就不信任它的生产系统里。

## 核心结构：四个生产者

`stock_rec_v3` 的主体不是单个 prompt，也不是一次性推荐结果，而是四个持续迭代的生产者。

::::cards
### 因子生产者

负责发现、测试和维护原子因子。LLM 可以参与因子诊断和因子定义提案，但提案必须通过安全检查、字段白名单、覆盖率、IC 和相关性门控，才能进入 shadow。

### 基本分生产者

负责演进基本分（base score）spec：因子组、组权重、因子启用状态和按市场状态配置的权重。它通过控制空间搜索和 champion-challenger 回放决定候选是否优于当前 champion。

### 兴奋度生产者

负责演进兴奋度（excitation）规则：题材、资金流、动量、风险和叙事相关 atom 如何组合。LLM 的规则提示（rule hints）和通配提示（wildcard hints）只生成候选，不直接激活规则。

### 持仓处理生产者

负责把推荐转成持仓动作：持仓台账（position ledger）、持仓分析、盈亏（PnL）、验证反馈、持仓治理和 carryover。它处理的是“当前该怎么做”，而不是重新相信一段市场叙事。
::::

这四个生产者一起构成了策略主体。系统每天做的，不是让 LLM 重新写一份观点，而是在 nightly cycle 里让生产者产出新的可检查对象，再由治理链路决定这些对象有没有资格进入生产。

## 生命周期：从候选到 active

`stock_rec_v3` 的关键机制是生命周期，不是生成能力本身。

<div class="process-flow" aria-label="Stock Rec V3 producer lifecycle">
  <section class="process-phase">
    <span>产生</span>
    <ol>
      <li>LLM hints</li>
      <li>control-space search</li>
      <li>factor graph proposal</li>
      <li>producer emit</li>
    </ol>
  </section>
  <section class="process-phase">
    <span>隔离</span>
    <ol>
      <li>candidate</li>
      <li>shadow</li>
      <li>observation-only</li>
      <li>audit artifact</li>
    </ol>
  </section>
  <section class="process-phase">
    <span>评估</span>
    <ol>
      <li>coverage gate</li>
      <li>IC / spread</li>
      <li>train / val split</li>
      <li>champion-challenger</li>
    </ol>
  </section>
  <section class="process-phase">
    <span>生产</span>
    <ol>
      <li>promote</li>
      <li>apply mode</li>
      <li>active spec</li>
      <li>Phase B consumption</li>
    </ol>
  </section>
</div>

这条链路有一个很重要的含义：**LLM 产出的内容默认没有生产权。**

模型可以提议因子或兴奋度规则，却不能直接激活因子或改写 `effective_excitement`。时空增强可以输出 sidecar，默认不替换主评分。前日持仓动作通过 carryover profile 和持仓侧规则延续。Phase B 有已激活的配置时使用该配置，缺失时走预定义的基线回退路径。

## Nightly Cycle 不只是批处理，而是治理循环

日频策略系统每天都会碰到新的市场状态和新的反馈，所以 nightly cycle 是治理循环，不只是 ETL。

它大致可以分成四段：

::::cards
### 数据与状态

交易日发现、Tushare 数据采集、股票池、行情因子、市场状态、叙事主题和未来收益（future returns）准备。这里的目标是把“今天是什么状态”先落成可计算对象。

### 生产者产出

FactorCalculator 生成横截面因子矩阵；LLM 只在因子诊断、叙事归并、规则提示等局部环节提供候选或上下文；shadow 因子每日更新 IC 轨迹。

### 治理评估

基本分和兴奋度进入 champion-challenger 评估。候选必须通过覆盖率、样本量、train/val、IC、spread 和稳定性门控，不能靠解释好听晋升。

### 生产消费

Phase B 按 active spec 或预定义的回退基线生成推荐。推荐结果再进入持仓闭环，形成持仓台账、持仓分析、PnL、验证反馈、持仓治理和执行报表。
::::

这条链路真正做的，是把“今天模型觉得什么有道理”改写成“今天哪些对象经过验证后可以影响策略”。这正是金融系统和普通文本任务最不一样的地方。

## LLM 在系统里的正确位置

`stock_rec_v3` 不是不用 LLM。相反，它给了 LLM 很多入口：叙事归并、新闻假设、因子诊断、因子提案、规则提示、通配变异、治理解释和报表叙事。

但这些入口全都被压在低权力角色上：

- LLM 可以提出因子，但不能跳过 `FactorTestEngine`。
- LLM 可以解释 champion-challenger 决策，但不能替代 promotion gate。
- LLM 可以生成规则提示，但候选仍须通过回放和门控。
- LLM 可以写报表叙事，但报表叙事不反向覆盖 active spec。
- LLM 不可用、输出坏 JSON 或调用异常时，系统会 fallback，不阻断 nightly cycle。

这正好体现了对抗 LLM 平庸的一条工程原则：不要禁止模型生成，而是限制生成物的权力。

## 新候选如何获得生产权

`stock_rec_v3` 的设计不变量里有一个核心约束：治理是 active spec 参数的唯一所有者。任何新增机制都不能绕过治理，直接覆盖 active spec、基本分权重、兴奋度规则或持仓动作。

这个约束让系统具备了可归因性：

::::cards
### 知道谁在生效

Phase B 读取已激活的基本分与兴奋度配置。缺少 active spec 时，使用默认值或由 registry 构建的基线，禁止用未验证的候选填补。为便于回放，每次运行应记录实际采用的配置来源、版本或哈希，以及触发回退的原因。

### 知道为什么生效

晋升必须留下 champion-challenger 评估、门控结果、blocker、metadata 和治理解释。推荐变化可以追溯到具体 spec，而不是追溯到一段 prompt。

### 知道何时不生效

dry run 不移动 active 指针；observation-only 增强只记录观察；默认关闭的能力在未开启时，必须与旧路径保持数值等价。

### 知道如何回退

当候选不通过或保存失败时，系统保留原 champion 或回滚 shadow 状态。生产链路不会因为某次 LLM 提案看起来合理就被永久污染。
::::

这也是金融案例最能补足本站论证的地方：在创作系统里，错误可能表现为故事不好；在金融系统里，错误会直接变成真实仓位、交易成本和风险暴露。所以治理权必须比生成权更重要。

## 映射回六类失配

`stock_rec_v3` 也把本站框架里的原始失配解释得更具体。下面的卡片覆盖六类失配中的五类。

::::cards
### 聚合失配

单个因子 IC 好、单条规则命中、单段叙事合理，都不等于组合策略好。系统用非线性最终分、行业集中度、PnL、验证和持仓治理来治理聚合。

### 支持失配

真正有用的新信号可能不在默认 active 集合里。系统允许 LLM 和控制空间搜索提出低支持候选，但先放入 shadow、sidecar 或 observation-only，而不是直接上线。

### 状态失配

夜间制品和持仓台账记录市场、交易日、覆盖率和持仓成本。只有在可用证据支持另一种状态判断，错误信念又改变了操作时，才能诊断状态失配。例如，台账已确认平仓，系统仍按持仓给出减仓动作，就符合这个条件。这是假设示例。

### 规格失配

LLM 的自然语言解释不是策略规格。系统把规格落到覆盖率、IC、spread、train/val、交易成本、回撤、PnL veto 和 promotion gate 上。

### 拟合边界失配

局部合理的 alpha 叙事、过滤器、benchmark 结果或审计路径，都可能绑定得太死并挤掉相邻机制。shadow 状态、promotion gate、train/val 和 PnL veto 要求局部断言先通过相邻市场、指标和部署检查，才能获得生产权。
::::

## 与 Story Insight 案例的关系

V4 和 V6 展示了故事生成中的控制空间与分层治理。`stock_rec_v3` 把治理用于管理新规则何时能影响生产。

三者可以这样读：

1. **V4**：先把最终生成问题改写成控制空间问题。
2. **V6**：控制空间存在以后，还要判断问题属于哪一层，并能识别平台期与版本退化。
3. **Stock Rec V3**：新候选只有经过 shadow、promotion 和 active 才能生效。缺少 active spec 时使用预定义基线。

如果说 V4 的关键词是控制空间，V6 的关键词是分层路由，那么 Stock Rec V3 的关键词就是：

**生产权治理。**

## 案例结论

`stock_rec_v3` 值得作为案例研究，而且很适合成为当前案例库里的第三类样本：金融策略系统。

金融策略高度依赖状态，错误代价高，存在状态失配风险。本例展示了系统怎样通过门控、回放、持仓反馈和 active 指针管理新候选。要评估这些措施是否降低了失配率，还需要对照实际决策记录。

这也让本站的论证更完整。对抗 LLM 平庸，不是把所有任务都变成多轮 prompt，而是把生成能力关进正确的工程边界里。对于金融策略，那个边界就是：LLM 可以参与发现，但不能拥有生产权。
