---
key: framework
lang: en
path: /framework
title: Mechanism
navTitle: Mechanism
kicker: Explaining why structural ceilings appear
summary: Derive the limits of a task from what is visible, which actions are allowed, and when choices become final. Test where model probability diverges from task value.
order: 2
heroPoints:
  - "LLM mediocrity: fluent, plausible outputs remain concentrated away from high-value regions."
  - "Local alignment: the model performs useful local operations, but local value does not automatically compose into global value."
  - "Positive probability-value alignment (LLM excellence): model probability and task value reinforce each other."
---

## The Core Question: Does Probability Track Value?

A crucial error survives several revisions. Would a better model help? Hold the task rules fixed and list what the system can know and do before commitment. If two indistinguishable cases demand mutually exclusive choices, no system can guarantee success in both. A plateau over a few rewrites does not establish such a bound.

To see why, return to how the model actually works. An LLM generates through probability: at each step it selects the next token, reasoning step, structural move, or tool call based on the current context. Training, reinforcement learning from human feedback (RLHF), preference optimization, and inference-time reasoning all reshape this probability distribution. **None of them, however, give the model direct access to the real utility function of the current task.**

The mechanism question is therefore:

```text
Is the model's easiest direction of continuation also the direction in which task value rises?
```

When the answer is yes, autoregressive generation can be extremely effective. When it is no, fluency can make the wrong direction more convincing. That is why "the model got better" and "the task still fails at the critical point" can both be true: training expands the locally aligned region, but it does not guarantee that every structural mismatch is removed.

## Three Alignment Regimes

:::cards
### [LLM mediocrity](/glossary#llm-mediocrity)
Tag: probability peak misses value peak

Under the available budget, reachable candidates remain concentrated in outputs that are fluent, plausible, and locally improvable but far from high-value solutions. More sampling or polishing may improve average quality without exposing the decisive structure.

“Autoregressive mediocrity” is no longer used as a mechanism term. Autoregressive chain factorization can encode global constraints exactly. When a local proxy, finite search, or irreversible commitment diverges from global completion value, the diagnosis is aggregation mismatch. When the current model and decoder concentrate probability mass on common, low-value regions, the diagnosis is primarily support mismatch, which may be nicknamed “autoregressive gravity.”

### [Local alignment](/glossary#local-alignment)
Tag: a common practical state

The model's local continuation tendencies align with part of the task value. It can compress, rewrite, enumerate, compare, outline, and produce useful fragments. But global success may still depend on hidden state, long-range dependency, the true objective, or validation.

### [LLM excellence](/glossary#llm-excellence)
Tag: probability and value rise together

High-value outputs are no longer tail events; they are easy to reach. Context compression, semantic decompression, register transfer, surface polish, structured transformation, query formulation, and edge-case generation often live in this regime.
:::

## Policy-Value Compression

Modern aligned models are not simply following raw word frequencies. Pretraining equips them with language and world patterns. Then supervised fine-tuning (SFT), RLHF, direct preference optimization (DPO), process supervision, and related methods compress certain proxy values into the policy—making helpful, preferred, apparently correct, or safe trajectories more probable.

This is **policy-value compression**: the model does not read value directly; value is compressed into probability and expressed at inference time through more likely tokens, steps, and output trajectories.

This explains two facts:

- Models keep getting more useful because a growing number of valuable behaviors are moved into high-probability regions.
- Mismatch remains because proxy value is not the same as the real value of the current task, especially in open-ended, dynamic, high-stakes, or underspecified situations.

Inference-time reasoning works similarly. Chain-of-thought, search, reflection, and tool use create intermediate states that can decompose the original task into more locally aligned subtasks. But if the intermediate representation is wrong, longer reasoning can simply become a longer rationalization of the same wrong abstraction.

The consequence is not pessimism. It is calibration. Training and inference-time reasoning expand the region where probability and value are locally aligned, but they do not remove the need to ask whether the current representation actually contains the task's decisive variables.

## How far ahead can thinking and agents look?

**Thinking uses a limited number of tokens to explore consequences that could change a choice.** Should the opening of a mystery say that the witness “saw” or “heard” something? A quick check of sight lines, testimony, and possible endings may reveal a wall between the witness and the suspect. That constraint helps the model choose an opening. Fully drafting every ending may be both unnecessary and out of budget.

Even without a new observation, reasoning over a draft can reveal a contradiction missed on the first pass. This makes better use of existing material. If an external outcome is hidden until after commitment, exploring the possibilities still cannot reveal which one will occur.

An agent can explore timelines, spatial relationships, and testimony in separate branches, retrieve documents, or run tests. Wider exploration makes it important to separate evidence from hypotheses. Three roles citing one statement still supply one source. A single timestamp can overturn an assumption shared by ten branches.

**How should noise be filtered?** List the available actions. Merge duplicates, remove obsolete versions, and keep assumptions tied to the branches in which they apply. A counterexample that rules out a choice can matter even if it appears only once. When two cases demand different decisions, a summary must preserve enough evidence to distinguish them.

Measure what exploration discovered, what survived until commitment, and how the decision changed. First compare filters on the same candidate pool. Then compare direct reasoning and an agent under equal total budgets, charging for reading, filtering, and verification. The cost of a bad decision determines how much a small improvement is worth.

## The Six Primitive Mismatches

The [six primitive mismatches](/glossary#six-primitive-mismatches) are not an attempt to name every surface failure. They are diagnostic axes for predicting when ordinary output-space search is likely to plateau. Each one describes a different reason the easiest direction of continuation stops tracking value. This section is the site-side overview of [Six Primitive Mismatches](/docs/six-primitive-mismatches-pipeline-derived-taxonomy-llm-systems.md); the structural derivation is in the [Structural Theory of Value Preservation](/docs/structural-theory-value-preservation-llm-systems.md).

:::cards
### Aggregation

Deployed local proxies, finite search, or irreversible commitments do not reliably recover global completion value. Stories, code architecture, strategy, customer communication, and complex reasoning often depend on long-range coordination, delayed payoff, or coupled constraints. The mismatch is architecture-independent; autoregression is only one possible sequential implementation.

This distinction matters for aggregation. **The next token that makes the whole answer work may depend on a continuation that is still hidden.** When the model controls the ending, it can plan ahead, search branches, or revise the opening. When an external constraint can only be learned after an irreversible choice, beating the original bound requires changing what is observable or when the choice becomes final.

### Support

Under the given model, search method, and budget, candidate sets rarely contain any acceptable solution. Measure the chance of at least one hit separately from success at delivery. If good candidates regularly appear and then get rejected, examine the selection criteria and ranking procedure.

### State

At a fixed accessible representation, the system's formed or updated state belief diverges from the belief warranted by the evidence and thereby changes answer or action ranking. Uncertainty alone is not mismatch: a correctly maintained broad posterior with a belief-conditioned policy reaches the attainable benchmark for that information structure.

### Specification

The accessible proxy objective diverges from the true objective. An answer may satisfy the prompt, rubric, style, or test while missing the user's real success criterion.

### Fitting-Boundary

The activation boundary of a learned capability does not match its true applicability boundary. When it over-triggers, the system treats a local evidence chain, metric, scene default, role template, or feedback signal as a general rule, so the answer is locally reasonable but does not survive neighboring contexts; when it under-triggers, the model can perform the needed operation but does not activate it when it is needed.

### Observation-Representation

Decision-relevant information that a feasible intervention could have acquired or preserved never reaches the model. The system may need measurement, raw logs, tool feedback, richer modality, sensor data, or a structured control representation before reasoning can close. Partial observability that no feasible channel can remove is not counted as system mismatch.
:::

A task rarely contains only one mismatch. A useful diagnosis asks for the **mismatch profile**: which mismatch dominates, which ones are secondary, and which intervention follows from that profile. The cards below pair each dominant mismatch with the move that tends to address it.

::::cards
### Aggregation-Dominant

Make the global structure locally visible before final rendering: dependency graphs, long-range constraints, promise-payoff maps, system boundaries, or validation checklists.

### Support-Dominant

Pull tail structures into context: retrieve low-salience evidence, generate counterexamples, perturb assumptions, search unusual frames, and seed rare options explicitly.

### State-Dominant

Represent state as a first-class object: enumerate cases, conditions of application, revocation triggers, and conditional policies.

### Specification-Dominant

Externalize the value function: write rubrics, acceptance criteria, rejected examples, stakeholder priorities, and evidence requirements.

### Fitting-Boundary-Dominant

Test local explanations against neighboring contexts: perturb metrics, audit protocols, assumptions, role templates, and feedback sources before treating a claim as invariant.

### Observation-Representation-Dominant

Repair the channel before reasoning harder: add measurements, inspect raw evidence, run tests, query the environment, or encode physical, social, temporal, and verification variables explicitly.
::::

## Why Derivative Patterns Should Not Multiply the Taxonomy

Order-sensitive trajectories, noisy-context construal failures, corpus-prior dominance, emergent specification, structure-signal gaps, and control-capacity collapse are all important. But they are usually not new primitive mismatches. They are surface patterns produced by the six mismatches interacting with representation choice, inference budget, and control policy.

This taxonomic discipline matters because each diagnosis should imply a different intervention:

- Aggregation mismatch: make global structure explicit first.
- Support mismatch: pull tail structures into context.
- State mismatch: hold the available evidence fixed and repair belief formation, updating, memory, and conditional policy.
- Specification mismatch: externalize the value function through rubrics, counterexamples, and acceptance criteria.
- Fitting-boundary mismatch: perturb nearby scenes and mark the boundary of each local claim.
- Observation-representation mismatch: acquire or encode decision-relevant information that a feasible channel could provide but the current channel dropped.

The same discipline also prevents taxonomy inflation. If a proposed new failure label does not predict a different intervention, it is usually better treated as a derivative pattern rather than a primitive mismatch.

## The Governance Object System: From Diagnosis to Control

After diagnosis, establish which evidence is usable, who has authority to act, and when a person needs to decide. The following records serve different parts of that process.

- **[Governed Knowledge Object (GKO)](/glossary#gko)**: stores task-specific control knowledge, including verified claims, conditions, priorities, strength, lifecycle, conflicts, and revocation rules. The GKO is the smallest storage unit of [Knowledge Governance](/glossary#knowledge-governance) and corresponds to the object model in the [Governed LLM Object Model and Interface Specification](/docs/governed-llm-object-model-interface-specification.md).
- **[Governed Execution Object (GExO)](/glossary#gexo)** records a task, its dependencies, permissions, and acceptance criteria.
- **[Governed Escalation Object (GEsO)](/glossary#geso)**: defines when the agent should ask a human, whom to ask, what to ask, and what it can do while waiting. It turns "escalate to a human" from a slogan into a reusable protocol object.
- **[Minimal Sufficient Human Query (MSHQ)](/glossary#mshq)** is the concrete question that asks for just what is needed to unblock the current decision.

**[The State-Governed Agent Regime (SGAR)](/glossary#sgar)** describes how these records guide execution. If a step fails validation, reject its proposed business change. Use the residual between the target and the evidence to select evidence gathering, repair, compensation, or escalation. Verified failure facts and blockers can be committed under their own conditions. The original task remains open. See the [SGAR working draft](/docs/state-governed-agent-regime-for-governed-llm-systems.md).

## Where Autoregression Is Extraordinary

The framework is not anti-generation. It identifies where generation is already positively aligned with value.

::::cards
### Compression and Semantic Mapping

Summaries, taxonomies, concept maps, and decision matrices often work well because the model's learned semantic structure helps preserve many relations in compact form.

### Semantic Decompression

Once a strong outline, rubric, or control object exists, expanding it into prose can be a high-alignment operation.

### Register Transfer

Meaning-preserving shifts in tone, audience, or format often benefit from the model's fluency, as long as legal, relational, or reputational boundaries are governed.

### Structured Transformation

Converting material into tables, checklists, JSON, SOPs, queries, or edge-case lists is often easier to verify than open-ended final-answer generation.
::::

## From Theory to Method

The mechanism leads to a practical principle: do not always ask the model to solve the high-mismatch final-output task directly. Preserve the operations that are already locally aligned, transform the misaligned parts into lower-mismatch intermediate tasks, and then verify that those intermediate objects compose into real global value.

A local-to-global transformation has four moves:

1. Exploit local alignment: use the model for compression, outline expansion, candidate enumeration, query formulation, and surface rendering where those operations are valuable.
2. Locate the alignment boundary: find where fluency stops predicting success, such as hidden state, tacit objective, rare invariant, nonlocal dependency, or misleading prior.
3. Govern the boundary: turn the boundary into state matrices, rubrics, constraints, counterexamples, failure modes, or GKOs.
4. Render after stabilization: let the model produce the final fluent artifact from governed intermediate objects, then check that the control objects survived rendering.

**That is the path from LLM mediocrity toward positive probability-value alignment, and it is what Knowledge Governance formalizes.**

If you want the runtime-side quantitative version of that path, continue with the [Agent Harness Framework](/docs/agent-harness-framework.md). It puts state commitment, failure write-back, interface design, and Action-Space Optimization inside one experimentally decomposable frame.

The transition from mechanism to governance is therefore direct. The mechanism page explains why direct generation gets stuck; the governance page explains how to rewrite stuck tasks into searchable, verifiable, reusable engineering objects. Without the governance layer, the six mismatches are only diagnostic labels. With it, they become interventions.

## Four Ways to Resist Autoregressive Gravity

These methods share one core move: **do not let the model slide through the raw token sequence toward familiar patterns; instead, create an intermediate layer that is searchable, evaluable, and reversible.** Once that layer exists, the task is no longer just "keep writing." It becomes "search, validate, reject, and recombine inside a control space, then render back into output."

:::cards
### Dense Sampling, Decomposition, Recombination, Then Validation
Tag: support mismatch / escaping local optima

When direct generation rarely reaches an acceptable answer, compare two strategies on equal budgets. One draws more samples. The other recombines fragments, structures, or turning points from different candidates. Track the chance of at least one acceptable candidate, delivered success, and total cost for each.

The value of this step is not merely better collage. It is a way to extract hard high-sigma experience that usually remains implicit: rare but effective structures, hidden constraints, non-obvious transitions, unusual failure modes, or high-value expressive moves. Once extracted, those patterns should be validated back against the sample pool and against fresh generations to see whether they actually raise value in a stable way.

This is fundamentally a way to fight support mismatch: pull low-probability but high-value local structure out of the tail, then turn it into a reusable control resource. Every time a new local optimum is reached, the same loop can be repeated.

### Write the Control Space First, Then Generate the Output
Tag: rewrite a mediocre task into extraordinary subtasks

Tasks such as stories, long-form writing, course design, or complex proposals often become mediocre when the model is asked to generate the final artifact directly. But if the elements of excellence are written down first—such as required components, pacing, constraints, tonal boundaries, emotional arcs, character relations, foreshadowing payoffs, or acceptance criteria—then the model often becomes strong on those subtasks.

In practice, this means constructing a control space first: character arcs, conflict gradients, thematic constraints, scene beats, reveal order, forbidden cliches, and evaluation rubrics. Then the model generates the story or artifact under that control space, and a relatively more reliable evaluation task checks whether the result drifts, becomes generic, violates setup, or collapses into cliche.

If candidates improve while the delivered result stalls, check whether the evaluator can identify good candidates and whether recombination breaks dependencies. Expand the search or recombine more material only when the gain at delivery warrants the extra cost.

### Search in Control Space, Not Only in Output Space
Tag: the most general method

This is the most general strategy. For many high-mismatch tasks, the first move is to break the default path from raw semantics to direct output and construct a control space that is easier to search: a state matrix, rubric, candidate frame set, dependency graph, query plan, failure-mode list, role configuration, or decision table.

The search then happens inside that control space, not just through repeated sampling of final answers. You perturb, expand, prune, and compare control objects, then project them back into output space for validation. If validation fails, do not merely patch the final prose. Return to the control space and keep searching.

The point is not bureaucracy. It is a change in search geometry. In raw output space, local token fluency often fails to track task value. In control space, the search is redirected toward the variables, structures, and constraints that actually determine value.

### Use Hierarchical Control Spaces to Contain Search Complexity
Tag: coarse-to-fine search

Control space is not valuable merely because it exists. If every variable, style choice, constraint, branch, and exception is dumped into one enormous search space, the result may be no better than blind repeated sampling in output space, and can easily become worse.

That is why complex tasks often need hierarchical control spaces. Search first at a coarse level to determine the main direction, global structure, and governing constraints. Then search at the next level for local strategies, substructures, and concrete realizations. Only after that should the system render the final artifact. Each layer can also have its own validator, rollback point, and escalation condition.

The benefit of hierarchy is that it cuts the combinatorial explosion into stages. The goal is not to find the complete answer in one shot, but to lock onto a high-value region first and refine it layer by layer. That preserves the advantages of control-space search without letting the control layer itself turn into another source of mediocrity.
:::

Taken together, the four methods suggest a more general path:

```text
raw task
-> construct a control space
-> sample / search / recombine inside the control space
-> project back into output space
-> evaluate and validate
-> if rejected, roll back to the control space and iterate again
```

Dense sampling and recombination are especially useful for fishing rare high-value structures out of low-support regions. Writing the control space first is especially useful for stories, proposals, and other open-ended artifacts. Control-space search is the most general operational skeleton. Hierarchical control spaces keep the search tractable so the control layer does not collapse into a new form of mediocrity.

By this point the mechanism page has covered the "why" and the "what to do." The [Governance page](/engineering) takes it from there and grounds it in [SGAR](/glossary#sgar), Audit Engineering, and Governed Human-AI Collaboration.
