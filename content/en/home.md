---
key: home
lang: en
path: /
title: Against LLM Mediocrity
navTitle: Home
kicker: Start with the structural ceiling
summary: "Models can keep improving while some limits follow from what a task lets the system observe and when it must commit. Learn to identify those limits and test when changing the workflow helps."
order: 0
heroVisual: alignment
heroPoints:
  - "Stronger models can improve many tasks while local gains still fall short of global constraints."
  - "Check whether the evidence available at commitment distinguishes situations requiring mutually exclusive choices."
  - "Method: identify the ceiling first, then move the repair into control objects, validation, tools, hard state, and human governance."
alignmentLabels:
  probability: statistical probability
  value: task value
  extraordinary: Positive probability-value alignment
  mediocre: LLM mediocrity
  local: Local alignment
  aligned: probability and value rise together
  misaligned: probability peak misses value peak
  partial: some regions align, others diverge
---

## How Can There Be a Ceiling If Models Keep Improving?

Suppose you have to choose the opening token. **The most probable next token may differ from the one that best serves the completed work.** The latter can depend on the ending. Can you know or choose that ending before you commit?

Take a task with explicit rules. Write A or B and make the choice final. An external source then reveals an independent, equally likely A or B. Only a match counts. Success is capped at **50%** for every model generation. The same input calls for two mutually exclusive answers, with no signal to distinguish them.

This bound follows from the rules of the task. Allowing the system to wait for the reveal or revise its first token changes those rules.

Consider a story whose ending must pay off a clue in the opening. A fluent first sentence may make the ending much harder to write. Compare direct continuation, planning the ending first, and letting the writer revise the opening. Measure how much each helps.

**Thinking uses a limited number of tokens to explore consequences before choosing.** An agent can spend more on additional branches, which can bring back duplicates and conflicting assumptions. Preserve decisive constraints and counterexamples until commitment, then check whether the result justified the extra cost.

We use **[LLM mediocrity](/glossary#llm-mediocrity)** for the gap between what the model readily generates and what the task rewards. Some limits follow from the task definition. Other gaps need to be measured again as models, tools, and budgets change.

So resisting LLM mediocrity does not mean optimizing prompts forever. It starts with a diagnosis: which parts of the task are already aligned with the model's generative strengths, which parts are only [locally aligned](/glossary#local-alignment), and which parts must be repaired through control spaces, validation, tools, human decisions, or hard-state governance?

The whole site follows one chain. It first explains why some problems cannot be solved just by waiting for stronger models, then why probability and value diverge, and then uses the [six primitive mismatches](/glossary#six-primitive-mismatches) to locate the part that is actually stuck. Next come the governance objects — governed knowledge, execution, and escalation objects ([GKO](/glossary#gko) / [GExO](/glossary#gexo) / [GEsO](/glossary#geso)) and the Minimal Sufficient Human Query ([MSHQ](/glossary#mshq)) — together with the State-Governed Agent Regime ([SGAR](/glossary#sgar)). They turn the problem into engineering objects that can be searched, verified, and reused. Finally, [audit engineering](/glossary#audit-engineering) and experience write-back make the next round more stable than this one. These pages are not a loose set of essays; they trace one path from structural judgment to engineering delivery.

> **Note on scope**
>
> This framework began as a summary of engineering practice and engineering intuition. What matters most is whether it helps people reorganize tasks and get better engineering results, not whether it forms a mathematically complete final theory. Read the theory sections as thinking scaffolds that will keep changing as practice feeds back.

## The One-Page Map

The project distinguishes three regimes:

:::cards
### LLM Mediocrity
Tag: probability-value mismatch

The answers that are easy to generate are not the answers that carry the most task value. Iteration may improve surface quality without touching the bottleneck.

### Local Alignment
Tag: a common real-world regime

The model can perform many local operations well, such as compression, rewriting, enumeration, comparison, and structuring. But those local successes do not automatically compose into global success.

### Positive Probability-Value Alignment
Tag: probability and value align

When local continuation reliably points toward task value, autoregression is not the problem; it is the advantage. Context compression, semantic expansion, structured transformation, and register transfer often live here. The glossary lists this regime as [LLM excellence](/glossary#llm-excellence).
:::

Local alignment is common in practice. A product memo, code review, customer reply, or research synthesis usually contains parts the model handles easily alongside parts that depend on hidden state, global coordination, rare evidence, or a value choice. The real question is not whether to use AI. It is where the alignment boundary lies, and how to turn the misaligned parts into intermediate tasks with lower mismatch.

## From a Fluent Draft to a Valuable Answer

Suppose you ask for a strategic recommendation. The model quickly produces a polished memo, but the right recommendation depends on a budget limit that was never stated. Asking the model to "make the memo better" will mostly improve the prose. It will not reveal the missing budget.

The useful move is to leave the final text alone for now and answer a sequence of narrower questions:

1. **What regime are we in?** The model is locally aligned: it can write and compare options well, but direct generation cannot guarantee the right recommendation.
2. **Why does local quality stop predicting success?** Overlooking an accessible budget sheet is an observation-representation mismatch if reading it would improve the decision. If nobody has set a budget yet, the owner has a choice to make. Check whether the scoring rule reflects that choice.
3. **What structure must be made explicit before writing again?** Build an option matrix covering cost, speed, risk, and expected return.
4. **Which variables can the model still not supply by itself?** Verify the factual estimates in the matrix first, then ask the human to confirm the budget limit and the dominant objective.
5. **What should the model do once those variables are settled?** Write the final memo from the verified option matrix and the confirmed tradeoff.

Spelled out in full, these questions are the project's chain from diagnosis to delivery:

```text
identify the probability-value regime
-> diagnose the stuck part with the six primitive mismatches
-> record knowledge and execution conditions (GKO / GExO) and ask for human input when needed (GEsO / MSHQ)
-> verify and commit progress under SGAR or route unresolved residuals
-> verify failure records separately and use audits to propose repairs
-> generate the final answer from the governed state
```

Each arrow changes the task the model is actually solving. The chain is not a fixed procedure that every request must walk through. It is a reminder: when the real bottleneck is still upstream, stop spending time polishing the final answer.

### The Six Primitive Mismatches (From the Structural Theory of Value Preservation)

The six primitive mismatches serve the second step of the chain: diagnosing why ordinary output-space search gets stuck. For full definitions see [Six Primitive Mismatches](/docs/six-primitive-mismatches-pipeline-derived-taxonomy-llm-systems.md); for the structural derivation see [A Structural Theory of Value Preservation](/docs/structural-theory-value-preservation-llm-systems.md).

::::cards
### Aggregation

Local improvements do not reliably add up to global value. A strategy can read well while missing the governing tradeoff; code modules can look correct while violating dependency order.

### Support

With the current model, search method, and budget, candidate sets rarely contain any acceptable solution. If good candidates often appear but rarely get selected, also examine scoring and selection.

### State

The system forms or updates a belief that departs from what the available evidence warrants and changes the ranking or choice of actions. For example, it still deploys for an old version after an upgrade is confirmed. Preserving uncertainty supported by the evidence is appropriate.

### Specification

The proxy objective the system can optimize diverges from the real objective. The output satisfies the prompt, style, or rubric while missing the user's true success condition.

### Fitting Boundary

The activation boundary of a learned capability does not match where that capability truly applies. The model may treat a local evidence chain, proxy metric, role template, or feedback signal as a general rule and keep applying it once the scenario, audit protocol, mechanism, or preference shifts to a neighboring one (over-triggering); or it can do something when asked explicitly yet fail to do it unprompted when it is needed (under-triggering).

### Observation-Representation

A feasible channel could have supplied or preserved information that would improve a decision. Test the effect of adding raw logs, measurements, or tool feedback. Any remaining gap beyond all feasible channels is an information limit of the task.
::::

If you would rather see how these concepts were first forced out of real engineering failures than how they are defined, read [Engineering Origins of the Six Primitive Mismatches](/docs/engineering-origins-of-six-primitive-mismatches.md). It reads like a discovery log: from large-scale quant sampling and the fight against autoregressive gravity to the corrections made along the way in story generation, financial tasks, and everyday hard problems.

## Who This Project Is For

This project is for people who already use LLMs frequently and have started to feel that "being good at prompting" is not enough.

It may be useful if you have run into patterns like these:

- The model can produce fluent answers, but the key judgment remains unreliable.
- Writing, research, code, investing, product, or collaboration tasks repeatedly produce outputs that look right but are not good enough.
- Prompt tricks no longer satisfy you; you want to understand *why* a task diverges from the model's generation tendency.
- You are building agents, workflows, evaluators, knowledge bases, or automation systems and need to put LLMs inside verifiable, reversible, governable processes.
- You care about human-AI collaboration: what should be delegated to the model, and which variables must remain human-governed.

The project does not assume the reader is an AI researcher. It cares more about engineering experience from real tasks: how to recognize mismatch, construct intermediate objects, design validation steps, and turn the model's local capabilities into actual task value.

## How to Read the Site

:::cards
### Start With Intuition
Tag: Why It Matters

If you want to understand why "the model is useful" and "the model fails on consequential tasks" can both be true, start with "Why It Matters." It explains common forms of mediocrity in real tasks and maps the everyday sense that "something is off" onto the six primitive mismatches.

### Read the Cases
Tag: V4 / V6 / Stock Rec / FW-Insight

If you want to see complete systems, start with "Cases." The case index gives the reading order: V4 for control-space governance, V6 for layered governance and plateau detection, Stock Rec V3 for financial production authority, and FW-Insight V3 for hard experiences that guide factor-framework regeneration.

### Then Read the Mechanism
Tag: Mechanism

If you care about the theory, read "Mechanism." It abstracts what the cases show into the three regimes, policy-value compression, and the six primitive mismatches (aggregation, support, state, specification, fitting-boundary, and observation-representation), and gives four ways to resist autoregressive gravity.

### Finally Move to Practice
Tag: Governance and collaboration

If you want to use the framework, read "Governance" and "Collaboration." The core method is to break hard tasks into intermediate objects that suit the model better (GKO / GExO / GEsO / MSHQ), commit the progress of long-horizon agents into hard state (SGAR), write failure signals back as control deltas through audit engineering, and let humans supply only the key variables AI cannot reliably obtain.
:::

## How to Resist LLM Mediocrity

The core principle is: **preserve the parts where the model is already strong, and transform the misaligned parts into task forms that are easier to generate, verify, and govern.**

:::cards
### Do Not Search Only in Final-Answer Space

For hard tasks, do not immediately ask for the final answer. First produce a state matrix, rubric, dependency graph, failure-mode list, candidate set, query plan, or structured outline so the model faces lower-mismatch subtasks.

### Externalize Control Knowledge

Important assumptions, constraints, boundaries, preferences, and revocation conditions should not be buried inside fluent prose. They should become checkable, reusable, weakenable, and revocable Governed Knowledge Objects (GKOs).

### Let Humans Govern Missing Variables

Humans should not merely proofread AI drafts. Their role is to set values, choose weights, authorize risk, provide real state, judge taste, and own responsibility. A good AI agent asks a Minimal Sufficient Human Query (MSHQ) instead of handing the whole task back to the human.

### Ground Long-Horizon Action in Hard State

For agents that must keep working over a long horizon, plans, tool calls, observations, validation results, human answers, and audit findings should all go into external hard state instead of living only in the chat context. Under the State-Governed Agent Regime (SGAR), "done" has to pass through evidence and validation; the agent's own narrative cannot declare it.
:::

In practice, a hard task should usually pass through a set of intermediate objects before it becomes final prose:

```text
input -> task model -> knowledge and execution conditions (GKO / GExO) -> human input as needed (GEsO / MSHQ) -> SGAR verification and commit -> final answer
```

Intermediate material may include rubrics, dependency graphs, failure records, and checklists. A [Governed Execution Object (GExO)](/glossary#gexo) tracks the task. [Audit engineering](/docs/audit-engineering-failure-localization-control-space-writeback.md) helps locate unmet conditions. Verified failure facts can enter hard state separately. The task still has to meet its own acceptance criteria. See the [Agent Harness Framework](/docs/agent-harness-framework.md) for measurement methods.

## Where This Is Going

- **The public layer** explains LLM mediocrity, local alignment, and positive probability-value alignment to readers who have not read the papers.
- **The theory layer** develops the [six primitive mismatches](/glossary#six-primitive-mismatches), [Knowledge Governance](/glossary#knowledge-governance), [GKO](/glossary#gko) / [GExO](/glossary#gexo) / [GEsO](/glossary#geso) / [MSHQ](/glossary#mshq), the [State-Governed Agent Regime (SGAR)](/glossary#sgar), audit engineering, and the quantifiable relations among them at runtime. See [A Structural Theory of Value Preservation](/docs/structural-theory-value-preservation-llm-systems.md), the [Governed LLM Object Model and Interface Specification](/docs/governed-llm-object-model-interface-specification.md), and the [Agent Harness Framework](/docs/agent-harness-framework.md).
- **The engineering layer** builds up tools and templates that bring control objects, hard-state ledgers, validation loops, and minimal human intervention points into real tasks.
- **The collaboration layer** moves the human up from processing every task to governing value, authority, taste, budget, evidence, and responsibility. See [Governed Human-AI Collaboration](/docs/governed-human-ai-collaboration.md) and [Human-Assist Operational Mismatches](/docs/human-assist-operational-mismatches.md).

## Contributions Welcome

This project welcomes cases, criticism, and improvements.

The most useful contributions include:

- **Real task cases**: where LLMs look strong on the surface but final value remains unstable.
- **Engineering patterns**: how you split a task into control objects, validation objects, rubrics, or human decision points.
- **Failure samples**: prompts, agents, or workflows that looked reasonable but proved uncontrollable.
- **Conceptual corrections**: counterexamples, extensions, or clearer wording for LLM mediocrity, local alignment, mismatch, control space, GKO / GExO / GEsO / MSHQ, SGAR, audit engineering, and related concepts.
- **Tool implementations**: small components that turn these governance moves into code, templates, evaluators, or workflows.

A contribution does not need to be complete at first. A concrete failure case, a reproducible process, a sharper term, or an evidence-backed objection is worth more than general commentary.
