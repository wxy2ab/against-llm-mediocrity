---
key: engineering
lang: en
path: /engineering
title: Governance
navTitle: Governance
kicker: Concrete engineering practice based on the mechanism
summary: The engineering move is not to force the model to solve every hard task in final-answer space. It is to first build intermediate control objects and hard-state objects that make the task easier to generate, verify, reuse, recover, and revoke.
order: 4
heroPoints:
  - Do not blindly add more final-answer sampling before asking whether the bottleneck is support, search, or validation.
  - Governance works by building a control space first, then searching, projecting, validating, and writing experience back.
  - The control space itself should be searched rather than designed once and treated as fixed.
---

## What Governance Is Actually Doing

Governance is not about making the model behave more strictly, and it is not about writing longer prompts. What it really does is take a problem that is hard to solve directly in final-output space and rewrite it as a workflow that is easier to search, verify, and roll back.

Many failed tasks originally look like this:

```text
input -> direct final-answer sampling -> repeated polishing -> still wrong
```

After governance, the shape is closer to this:

```text
input -> build a control space -> search in control space -> project back into output space -> validate -> write experience back
```

In one line: **do not let the model keep struggling inside final-answer space; first give it an intermediate layer that is easier to search.**

This page follows directly from the mechanism page. When local fluency no longer predicts global value, the question is not "how many more versions should we sample?" but "what must be made explicit before generation?" Governance translates the six mismatches into engineering moves: construct control spaces, add measurement or raw evidence, separate evaluators, preserve experience, govern agent state, and pass any remaining variables to collaboration protocols when needed.

For full engineering examples, return to "Cases." Story Insight V4 applies this workflow through a narrative logic space, evaluator, and defect attacker. V6 then shows the next layer: once a control space exists, the system must route problems across MetaSpace, LogicSpace, text, continuity, and evaluation contracts.

### What happens after a failed step?

Separate task requirements, execution authority, and the decision that needs human input. See the [object model and interface specification](/docs/governed-llm-object-model-interface-specification.md) and [structural theory of value preservation](/docs/structural-theory-value-preservation-llm-systems.md).

- **[Governed Knowledge Object (GKO)](/glossary#gko)**: stores task-specific control knowledge (verified claims, conditions, priorities, lifecycle, revocation rules).
- **[Governed Execution Objects (GExOs)](/glossary#gexo)** track tasks, dependencies, action permissions, and completion criteria.
- **[Governed Escalation Object (GEsO)](/glossary#geso)**: stores when to escalate, to whom, what to ask, and what can be done while waiting.
- **[A Minimal Sufficient Human Query (MSHQ)](/glossary#mshq)** asks for the specific input needed to unblock the current decision. It can reference an existing escalation rule.

**[SGAR](/glossary#sgar) uses residual routing to select the next step.** Suppose a request to write a report times out. The timeout can be verified and recorded separately. The write might still have taken effect. Keep the report open and check before retrying.

Use the request identifier to inspect the actual result. If the report exists, check its contents against the original acceptance criteria. If the write is confirmed absent, apply permissions and retry rules. For a partial write, verify the effects before choosing repair, compensation, or escalation. Each new action needs its own authorization and verification. The original criteria still govern completion.

### Going Further: Audit Engineering, SGAR, and the Collaboration Drafts

This verification and write-back mechanism can be developed into an independent discipline: **[Audit Engineering](/glossary#audit-engineering)**. It treats audit not as post-generation scoring but as a structured process that turns findings into defect evidence, repair routes, control deltas, and regression tests — allowing underspecified user value to become explicit through iteration.

[Read "Audit Engineering for Governed LLM Systems"](/docs/audit-engineering-failure-localization-control-space-writeback.md)

For long-horizon agents, these control objects also need a hard-state layer. **[SGAR](/glossary#sgar)** preserves global goals, constraints, dependencies, and accepted facts, then renders a minimally sufficient projection for the current LLM solve. Stages connect through public protocols, while private reasoning and implementation remain decoupled. Plans, tool calls, observations, verification results, human answers, audit findings, and rollback decisions enter state through governed transitions. This avoids asking one context to carry the entire long-horizon problem or to serve as the sole authority on whether the task advanced.

[Read "State-Governed Agent Regime for Governed LLM Systems"](/docs/state-governed-agent-regime-for-governed-llm-systems.md)

If you want to place "Audit Engineering + SGAR + control space" inside a quantifiable, attributable runtime framework, continue with the [Agent Harness Framework](/docs/agent-harness-framework.md). That working draft defines Bridge and Action-Space Optimization separately and makes component main effects, interaction terms, and cross-model transfer explicit experimental targets.

Escalation protocols and human boundaries rest on **[Governed Human-AI Collaboration](/glossary#governed-human-ai-collaboration)** and **Human-Assist Operational Mismatches** (the five operational domains): ask the environment before asking the human; ask with an [MSHQ](/glossary#mshq); store recurring rules in a [GEsO](/glossary#geso); and let long-horizon agents regain autonomy in hard state.

[Read "Governed Human-AI Collaboration"](/docs/governed-human-ai-collaboration.md) · [Read "Human-Assist Operational Mismatches"](/docs/human-assist-operational-mismatches.md)

## A More Useful Governance Workflow

The workflow can be described in seven steps:

1. **Output-space sampling**: Explore broadly in the original autoregressive space and collect rare but high-quality samples.
2. **Experience extraction**: Pull transferable control variables, generation operators, and failure boundaries out of those samples.
3. **Control-space construction**: Rewrite the original task into a lower-dimensional, composable, and verifiable intermediate representation.
4. **Control-space search**: Stop sampling only final answers; search the control space with beam search, tree search, evolutionary search, or local repair.
5. **Output-space projection**: Render the control plan back into final text, code, strategy, or artifact.
6. **Layered validation**: Apply hard constraints, soft scoring, reverse attacks, and external tools.
7. **Experience write-back**: Write both successes and failures into the experience base for the next round.

The loop looks like this:

```text
output-space sampling
-> experience extraction
-> control-space construction
-> control-space search
-> output-space projection
-> layered validation
-> experience write-back
```

:::takeaway
Test this seven-step workflow against direct generation under the same budget. Compare how often each method finds a qualifying candidate, how often it delivers one, and what it costs.
:::

## The Control Space Should Also Be Searched

It is tempting to think of a control space as something you design once and then keep fixed. In practice, the safer view is that **the control space itself should be searched**.

There are at least two layers here:

:::cards
### Inner Search
Tag: given a control space C

Given a fixed control space, search for the best output inside it. For example, under one story scaffold, one rubric, or one dependency graph, which concrete candidate is best?

### Outer Search
Tag: compare different control spaces

Do not assume one control space is already right. Compare C1, C2, C3 and ask which one more reliably produces high-quality outputs. Many breakthroughs come from changing the control space rather than searching harder inside the same one.
:::

So governance is not "design a control space and stop." It is "search the outputs and the control spaces together."

## First Ask What Is Actually Missing

Define the **set of all acceptable answers** from the acceptance criteria. If a million equivalent answers all qualify, a uniform draw gives each a one-in-a-million chance and succeeds 100% of the time. Under a fixed budget, independently check **how often the candidate pool contains at least one acceptable answer** and **how often the delivered answer qualifies**.

::::cards
### Support Deficit
Tag: no qualifying candidate within budget

A finite run of misses cannot establish zero probability. Check whether the necessary evidence, tools, and candidate types are available. If the generator excludes every acceptable answer, repeated draws cannot help. Change the representation, add evidence, or expand the generator’s options.

### Search Deficit
Tag: good samples appear, but not reliably

If acceptable candidates appear occasionally, compare additional samples, control-space search, and recombination of existing candidates. Measure the gain in hit rate at equal cost.

### Validation Deficit
Tag: good and bad candidates are mixed together

If pools often contain good candidates but delivery fails, check for ranking errors first. Then check whether editing or committing the selected candidate damaged it.
::::

Let `q` be the probability that one draw qualifies. For **independent, identically distributed** draws, the chance of at least one hit in `n` draws is `1 − (1 − q)^n`. At `q = 1%`, the chance rises from about 9.56% in 10 draws to 63.40% in 100. A fixed prompt alone does not guarantee independent draws.

Even with more hits, the selector can miss good answers. If delivery quality stays flat, compare selectors on the same candidate pools before increasing the sampling budget.

## What Goes Into a Control Space

A control space does not need to resemble the final answer. It is better understood as a set of intermediate objects that expose the variables that actually determine quality.

Typical control objects include:

- state matrices
- [hard-state ledgers](/glossary#sgar) (first-class objects in SGAR)
- rubrics
- candidate frames
- failure-mode lists
- dependency graphs
- query plans
- constraint lists
- role configurations
- promise-payoff chains
- transition records
- verified knowledge (GKO), execution tasks (GExO), escalation rules (GEsO), and the current question (MSHQ)

A good control space usually has three properties:

- **Lower-dimensional**: easier to search than the final answer
- **Composable**: local structures can be recombined rather than regenerated from scratch
- **Verifiable**: constraints, evidence, and failure boundaries can be checked directly instead of inferred from surface plausibility

## Separate the Generator From the Evaluator

Do not let the same model in the same context generate, evaluate, and revise. That setup easily creates path dependence, because the model tends to defend its earlier choices rather than seriously challenge them.

A more stable arrangement separates roles:

:::cards
### Generator

Produces candidates and does not defend them.

### Critic

Attacks candidates and looks for hidden failures, contradictions, pseudo-depth, and weak structure.

### Editor

Repairs locally instead of reinventing the whole artifact.

### Judge

Makes the final selection using a different context, different prompt, and ideally a different evaluation criterion.
:::

Separate contexts using the same model can still share blind spots. When acceptance criteria are explicit, try a dedicated verifier or an external tool. Better ranking can improve delivery when qualifying candidates are present but often overlooked. Reranking cannot rescue a pool with no qualifying candidate.

## Do Not Store Only Positive Experience

Extracting positive experience from strong samples is valuable, but it is not enough on its own. If you store only success patterns, the system can still repeat the same family of mistakes in slightly different surface forms.

A better experience base has two parts:

::::cards
### Positive Library
Tag: patterns that reliably improve quality

Store structures, control variables, generation operators, validation moves, and search strategies that repeatedly raise quality.

### Negative Library
Tag: patterns that look impressive but often fail

Store recurring pseudo-quality patterns. Negative experience is often more transferable because it cuts off large regions of low-value search.
::::

In a story task, negative experience might include:

- using setting complexity as a substitute for depth
- using twists as a substitute for character choice
- using quotable lines as a substitute for emotional accumulation
- using tragic events as a substitute for tragic structure
- using grand themes as a substitute for concrete conflict
- using "he suddenly understood" as a substitute for behavioral change

These are not minor notes. They are search-pruning tools.

## Search for Novelty, Not Only Quality

If each round keeps only the current top-scoring samples, you can still get trapped in a larger local optimum. High score is not the same as high coverage, and it is not the same as recombination value.

A better approach keeps multiple terms in the scoring function:

```text
total score = quality score + novelty score + constraint satisfaction score - risk score
```

Novelty here is not about being strange for its own sake. It is about expanding the coverage of material available for recombination. A genuinely valuable sample may not be the current best overall sample; it may be the one with an unusually strong local structure that is not yet globally mature.

So sample selection should keep at least three kinds of candidates:

1. **Highest total-score samples**
2. **Samples that are exceptionally strong on one local dimension**
3. **Samples most different from the current strong set**

The third group is especially important because it often supplies the material needed to escape the current local optimum.

## Derive Control Space Backward From Failure

A control space does not have to be derived only from good samples. It can also be derived backward from failure modes — a useful move we call **reverse control-space construction**.

Common story failure modes include:

- flat
- cliche
- shallow characters
- weak ending
- vague theme

Those labels are not useful while they stay at the adjective level. The productive question is which control variable is missing underneath each failure.

::::cards
### Flat

Usually not a prose problem, but a lack of mutually incompatible choices.

### Cliche

Usually not a wording problem, but an overused conflict structure.

### Shallow Characters

Usually not a lack of description, but a lack of genuine tension among desire, fear, shame, and action.

### Weak Ending

Usually not a pacing problem, but a lack of earlier promises or a failure to pay them off.

### Vague Theme

Usually not an unimpressive theme, but a failure to make characters pay a cost for the theme through choice.
::::

If you push those failures backward, the control space should explicitly include variables such as:

- mutually incompatible constraints
- internal contradiction in the character
- cost functions
- promise-payoff chains
- escalating scene pressure
- irreversible choice points

That is far more useful than an instruction such as "make the story deeper," because it turns a vague desire into searchable and verifiable control variables.

## Treat Validation as Engineering: The Audit Engineering View

[Audit Engineering](/docs/audit-engineering-failure-localization-control-space-writeback.md) treats "finding the failure" and "repairing the failure" as two different kinds of engineering work, and requires audit findings to be rewritten as executable control deltas:

- **Defect evidence**: which primitive mismatch dominates? Which counterexample or perturbation was used?
- **Repair routing**: change a GKO? The rubric? The dependency graph? A hard-state transition?
- **Regression tests**: the failure mode is recorded as a replayable check instead of staying only in a log.
- **Control delta**: the audit result changes the shape of the next control space instead of only commenting on the previous answer.

Under SGAR, these control deltas are written into hard state through governed state transitions, so an agent can continue from them even after an interruption.

## Five Operational Domains: When to Escalate to a Human

[Human-Assist Operational Mismatches](/docs/human-assist-operational-mismatches.md) breaks "what AI cannot reliably decide" into five operational domains, each with its own escalation threshold:

1. **Information and evidence**: can the environment, a tool, retrieval, or a test supply the factual state? If so, the agent should not ask a human too early.
2. **Value and specification**: has the real objective been externalized as a rubric, acceptance criteria, or counterexamples?
3. **Authority and responsibility**: does an external or irreversible action need approval? Such actions must be escalated.
4. **Boundary and timing**: does the rule still apply? Has a revocation condition been triggered?
5. **Coordination and control representation**: does the current task representation, decomposition, workflow, or handoff omit a decisive dependency? The agent should first build a task model, dependency graph, or workflow by itself, and escalate only when the controlling representation or organizational process cannot be inferred or verified.

These five domains map onto the MSHQ, the GEsO, and the hard-state update in [Governed Human-AI Collaboration](/docs/governed-human-ai-collaboration.md). When it escalates, the agent follows the GEsO and asks only an MSHQ instead of handing the whole task back to the human. While waiting, it does reversible preparation: candidate matrices, low-cost experiments, rollback paths. When the answer arrives, the answer is committed to hard state and the agent resumes autonomy.

## A More Practical Engineering Judgment

Governance should not be maximized on every task. The tasks that really justify it usually show a few signals:

- Repeated sampling rarely produces stable good results
- Strong outputs appear occasionally, but cannot be reproduced
- Good candidates exist, but the system cannot reliably choose them
- The cost of error is high enough that surface plausibility is not acceptable
- Similar tasks will recur often enough that an experience base is worth building

By contrast, if the task is mostly compression, rewriting, format conversion, or routine candidate generation, direct generation is often already enough and heavy governance is unnecessary.

The point of governance is never to make the process feel more elaborate. It is to make search more effective, validation more reliable, and experience more cumulative. A good governed system does not make the model generate less; it makes the model generate in the right task shape.
