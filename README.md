# Against LLM Mediocrity

A field guide to the structural ceilings of LLMs and the engineering moves that work around them.

**Models can keep improving while a task still has a theoretical ceiling.** Two questions locate that ceiling. What can the system see when it commits? What can it still change afterward?

Suppose the model must commit to A or B. An external source then independently reveals A or B with equal probability. The first token must match. Even with unlimited reasoning before commitment, success is capped at 50%. The same visible history calls for mutually exclusive choices. Training can teach the odds, but it cannot reveal the outcome of this particular draw.

This distinction matters for aggregation. **The next token that makes the whole answer work may depend on a continuation that is still hidden.** When the model controls the ending, it can plan ahead, search branches, or revise the opening. When an external constraint can only be learned after an irreversible choice, beating the original bound requires changing what is observable or when the choice becomes final.

**Thinking spends a limited number of tokens working through consequences that could change the next choice.** An agent can explore more branches, bringing in both useful evidence and noise. For even a small gain, ask which constraints and counterexamples were found, which survived until commitment, and whether the better decision justified the extra cost.

## What You Will Gain

- **Identify the assumptions behind a bound** and separate them from the limits of the current model.
- **Choose engineering interventions** and test the value of new observations, delayed commitment, verification, or rollback.
- **Design agent workflows** that make state ownership and human involvement explicit.

`against-llm-mediocrity` turns that claim into a shared engineering language: a small set of terms for naming where a structural ceiling appears and deciding whether the fix belongs inside the model, outside the model, or at the human-system boundary.

## Core Vocabulary

Here is the vocabulary the site builds on, with a one-line definition for each:

- **LLM mediocrity** — The regime where the model's easiest output and the task's high-value output point in different directions. Test whether additional samples actually improve the delivered result.
- **Local alignment** — A common case where the model's local moves (compressing, rewriting, comparing) align with *part* of the task value, but the alignment is conditional and does not carry the whole task.
- **LLM excellence** — The regime where fluency and learned representations pull with the task value along the whole chain, so autoregression becomes an advantage.
- **Six primitive mismatches** — A taxonomy of the structural reasons a value-preserving pipeline breaks down: aggregation, support, state, specification, fitting-boundary, and observation-representation.
- **Knowledge governance** — Separating verified, task-specific control knowledge from generation and storing it as reusable objects.
- **Governed Knowledge Object (GKO)** — A verified unit of control knowledge that downstream generation can start from, instead of from the model's default probabilities.
- **Governed Execution Object (GExO)** — A governed execution unit for tasks, plans, actions, and workflow items that must be tracked explicitly.
- **Governed Escalation Object (GEsO)** — A stored rule for when to ask a human, what to ask, and whom to ask.
- **Audit engineering** — Treating auditing as an independent layer that localizes failures and writes fixes back into control objects, rather than as a post-hoc scorer.
- **State-Governed Agent Regime (SGAR)** — Organize local tasks around authoritative state. After failed validation, residual routing selects the next action. Record verified failure facts separately and keep the original task open.
- **Governed human-AI collaboration** — Organizing collaboration around control variables (AI advances the searchable parts; humans govern value, preference, and responsibility) instead of around task splits.

Terminology note: the site now uses `GExO` for `Governed Execution Object` and `GEsO` for `Governed Escalation Object`, to avoid overloading `GEO`.

> **How to Read This Material**
>
> The content grows out of engineering practice and engineering intuition, distilled into theory-like frameworks meant to feed back into practice. The measure of success here is practical engineering payoff, not mathematical completeness. Read the theoretical parts as working scaffolds that can change at any time, rather than as finished theoretical research.

## Core Idea

LLMs are already good at coding, drafting, summarizing, explaining, and rephrasing. But once a task depends on long-horizon coordination, hidden state, rare structure, real-world constraints, explicit value judgment, or responsibility, "try one more time" and "prompt it better" often make outputs smoother without making them fundamentally right.

This project focuses on three questions:

1. Which failures are structural ceilings rather than temporary capability gaps?
2. How do you turn local alignment into engineering fixes that are verifiable, governable, and reusable?
3. How should agent and human collaboration be redesigned once those ceilings are taken seriously?

## Docs

The docs are working drafts, grouped by theme. Each entry ships in English and 中文; the gloss after each link says why you might read it.

### Agent Operating Guidelines

Executable, composable playbooks for Codex and other coding agents:

- Scenario, prompt, and evidence router: [English](docs/guidelines/guidelines.md) · [中文](docs/guidelines/guidelines.zh-CN.md) — Selects which guide to use as the operating prompt and identifies its theoretical or experimental basis.
- [Guidelines index](docs/guidelines/README.md) · [中文索引](docs/guidelines/README.zh-CN.md) — Route a request by authority, state transition, verifier, and delivery boundary.
- [Task intake and guideline routing](docs/guidelines/task-intake-and-guideline-routing.md) · [中文](docs/guidelines/task-intake-and-guideline-routing.zh-CN.md)
- [Codebase reconnaissance and impact analysis](docs/guidelines/codebase-reconnaissance-and-impact-analysis.md) · [中文](docs/guidelines/codebase-reconnaissance-and-impact-analysis.zh-CN.md)
- [Failure diagnosis and root-cause localization](docs/guidelines/failure-diagnosis-and-root-cause-localization.md) · [中文](docs/guidelines/failure-diagnosis-and-root-cause-localization.zh-CN.md)
- [Bounded repair and bug fix](docs/guidelines/bounded-repair-and-bug-fix.md) · [中文](docs/guidelines/bounded-repair-and-bug-fix.zh-CN.md)
- [Feature, refactor, and migration delivery](docs/guidelines/feature-refactor-and-migration-delivery.md) · [中文](docs/guidelines/feature-refactor-and-migration-delivery.zh-CN.md)
- [Agent diagnosis and improvement](docs/guidelines/agent-diagnosis-and-improvement.md) · [中文](docs/guidelines/agent-diagnosis-and-improvement.zh-CN.md)

### Knowledge Governance

The core framework: how structural failures arise and how governance turns them into verifiable, reusable fixes.

- Attention governance: [English](docs/attention-governance.md) · [中文](docs/attention-governance.zh-CN.md) — Generalizes evidence organization, four-view audit, and controlled commit from long-document review into an inference-time control scheme for complex tasks, with explicit conditional guarantees and empirical boundaries.
- Structural theory of value preservation: [English](docs/structural-theory-value-preservation-llm-systems.md) · [中文](docs/structural-theory-value-preservation-llm-systems.zh-CN.md) — Start here for the overall theory of when value survives a pipeline and when it does not.
- Six primitive mismatches pipeline-derived taxonomy: [English](docs/six-primitive-mismatches-pipeline-derived-taxonomy-llm-systems.md) · [中文](docs/six-primitive-mismatches-pipeline-derived-taxonomy-llm-systems.zh-CN.md) — The diagnostic taxonomy that names the six structural reasons a task breaks down.
- Engineering origins of the six primitive mismatches: [English](docs/engineering-origins-of-six-primitive-mismatches.md) · [中文](docs/engineering-origins-of-six-primitive-mismatches.zh-CN.md) — A practice-first account of how the six mismatches emerged from failed sampling, story generation, finance, and repeated engineering friction.
- Latent-Conditioned Aggregation mismatch: [English](docs/latent-conditioned-aggregation-mismatch.md) · [中文](docs/latent-conditioned-aggregation-mismatch.zh-CN.md) — An advanced aggregation-mismatch subtype where multiple surface choices are jointly constrained by one complete latent structure that must remain complete at the control layer but not fully explicit in delivery.
- Formal Mechanism Layer for Governed LLM Systems: [English](docs/formal-mechanism-layer-for-governed-llm-systems.md) · [中文](docs/formal-mechanism-layer-for-governed-llm-systems.zh-CN.md) — Connects the mismatches to eight intervenable mechanism axes.
- Diagnostic-Mechanism Bridge for Governed LLM Systems: [English](docs/diagnostic-mechanism-bridge-for-governed-llm-systems.md) · [中文](docs/diagnostic-mechanism-bridge-for-governed-llm-systems.zh-CN.md) — Translates a diagnosed mismatch into where the repair belongs and which layer to fix.
- Mechanism-Driven Training for Governed LLM Systems: [English](docs/mechanism-driven-training-for-governed-llm-systems.md) · [中文](docs/mechanism-driven-training-for-governed-llm-systems.zh-CN.md) — When to promote a recurring component failure into an amortizable training signal.
- Governed LLM object model and interface specification: [English](docs/governed-llm-object-model-interface-specification.md) · [中文](docs/governed-llm-object-model-interface-specification.zh-CN.md) — The implementation spec: the objects and interfaces the theory relies on.
- Audit Engineering for governed LLM systems: [English](docs/audit-engineering-failure-localization-control-space-writeback.md) · [中文](docs/audit-engineering-failure-localization-control-space-writeback.zh-CN.md) — How to localize failures and write fixes back into the control space.
- Oracle classification, audit agent, and SGAR engine routing: [English](docs/oracle-classification-audit-agent-sgar-engine-routing.md) · [中文](docs/oracle-classification-audit-agent-sgar-engine-routing.zh-CN.md) — Unifies oracle classification, auditing, and SGAR into one engine-routing decision chain.
- An Agent Is Not a Longer Chat: [English](docs/agent-is-not-a-longer-chat.md) · [中文](docs/agent-is-not-a-longer-chat.zh-CN.md) — A practitioner-oriented explanation of why persistent delegation requires explicit task state, evidence, gates, commitment, and risk-proportional audit rather than a longer model loop.
- State-Governed Agent Regime for governed LLM systems: [English](docs/state-governed-agent-regime-for-governed-llm-systems.md) · [中文](docs/state-governed-agent-regime-for-governed-llm-systems.zh-CN.md) — Globally conditioned local solving, public protocols, hard-state authority, and verified commitment.
- Agent Harness Framework: [English](docs/agent-harness-framework.md) · [中文](docs/agent-harness-framework.zh-CN.md) — A runtime-science draft that separates model-conditioned capability frontier, runtime bridge, and Action-Space Optimization into quantifiable components.
- Why Agent Engineering must take controlled experiments seriously: [English](docs/why-agent-engineering-needs-controlled-experiments.md) · [中文](docs/why-agent-engineering-needs-controlled-experiments.zh-CN.md) — A frontier evidence review, critique, and six-mismatch experimental program for turning harness work into cumulative causal knowledge.
- Aggregation mismatch across scales: from single-call reasoning to agent trajectories: [English](docs/aggregation-mismatch-across-scales-from-single-call-reasoning-to-agent-trajectories.md) · [中文](docs/aggregation-mismatch-across-scales-from-single-call-reasoning-to-agent-trajectories.zh-CN.md) — A bridge manuscript that separates semantic prefix lock-in from causal path lock-in and explains when persistent Plan and Candidate provide real agent-level value.
- From fixed workflows to governed delegation: [English](docs/from-fixed-workflows-to-governed-delegation.md) · [中文](docs/from-fixed-workflows-to-governed-delegation.zh-CN.md) — The software-design bridge from predefined execution paths to runtime decisions constrained by capabilities, authority, evidence, gates, and commit rules.
- Observation-representation mismatch and channel governance: [English](docs/observation-representation-mismatch-channel-governance-llm-systems.md) · [中文](docs/observation-representation-mismatch-channel-governance-llm-systems.zh-CN.md) — How decisive variables enter the model, and how to govern the channel that carries them.
- State mismatch and state governance: [English](docs/state-mismatch-state-governance-llm-systems.md) · [中文](docs/state-mismatch-state-governance-llm-systems.zh-CN.md) — Handling latent state, state discrimination, and state-conditioned control.
- Fitting-boundary mismatch and capability routing: [English](docs/fitting-boundary-mismatch-capability-routing-llm-systems.md) · [中文](docs/fitting-boundary-mismatch-capability-routing-llm-systems.zh-CN.md) — Aligning a capability's trigger boundary with where it actually works, via routing.
- Fitting-boundary case — why models “rescue” a fish in water: [English](docs/fitting-boundary-mismatch-fish-in-water-case.md) · [中文](docs/fitting-boundary-mismatch-fish-in-water-case.zh-CN.md) — A qualitative case, competing explanations, and a falsifiable paired design for explicit-frame dominance over derived world state.
- Support mismatch and control-space search: [English](docs/support-mismatch-control-space-search-llm-systems.md) · [中文](docs/support-mismatch-control-space-search-llm-systems.zh-CN.md) — Reaching high-value structures that sit in low-probability regions.
- Aggregation mismatch and compositional governance: [English](docs/aggregation-mismatch-compositional-governance-llm-systems.md) · [中文](docs/aggregation-mismatch-compositional-governance-llm-systems.zh-CN.md) — Why good local pieces fail to compose, and how to govern the composition.
- Aggregation mismatch and generation–verification asymmetry: [中文研究证据](docs/aggregation-mismatch-generation-verification-asymmetry-evidence.zh-CN.md) — Controlled evidence that local rule execution does not automatically become globally consistent construction.
- Aggregation mismatch artifact-v4 verdict: [English](docs/aggregation-mismatch-v4-claims-theory-gap.md) · [中文](docs/aggregation-mismatch-v4-claims-theory-gap.zh-CN.md) — What the completed 756-run boundary, candidate/interface, budget, and order matrix establishes; where its empirical results stop short of the theory; and what agent builders should change.
- Aggregation mismatch artifact-v5 stable editing Agent: [English](docs/aggregation-mismatch-v5-stable-editing-agent.md) · [中文](docs/aggregation-mismatch-v5-stable-editing-agent.zh-CN.md) — The reconstructed verified-plan Patch advantage is historical. A full-event rerun of the same protocol missed the superiority gate. V5b changed the difficulty and ran near ceiling. Neither establishes equivalence. Planning remained difficult and the crossover remains unresolved.
- Aggregation mismatch artifact-v7 mechanism recovery: [English](docs/aggregation-mismatch-v7-mechanism-recovery.md) · [中文](docs/aggregation-mismatch-v7-mechanism-recovery.zh-CN.md) — The completed 240-call plus 48-case compiler study: order and localized-receipt signals fail their confirmatory gates, while deterministic plan compilation passes its adoption gate.
- Aggregation mismatch artifact-v8 runtime ownership and semantic routing: [English](docs/aggregation-mismatch-v8-runtime-ownership-routing.md) · [中文](docs/aggregation-mismatch-v8-runtime-ownership-routing.zh-CN.md) — The completed 288-episode plus 64-case study: runtime readiness/ledger and semantic-ID interfaces pass their gates, while local verification is ceiling-limited, the density crossover fails, and scaffold cost remains material.
- Aggregation mismatch artifact-v9 minimal scaffold and verifier receipt: [English](docs/aggregation-mismatch-v9-minimal-scaffold-recovery.md) · [中文](docs/aggregation-mismatch-v9-minimal-scaffold-recovery.zh-CN.md) — The completed 192-episode effort-matched study: ready/ledger main effects remain unadjudicated under a strict-order floor, while located/causal receipt estimates are positive but fail their confirmatory gates.
- Aggregation mismatch artifact-v10 semantic contracts and runtime canonicalization: [English](docs/aggregation-mismatch-v10-semantic-contract-canonicalization.md) · [中文](docs/aggregation-mismatch-v10-semantic-contract-canonicalization.zh-CN.md) — The completed 64-episode plus 1,024-case study: semantic-set canonicalization passes its implementation gate, while the preregistered ≥20-point end-to-end gain fails; the result separates sound interface design from an unconfirmed performance promise.
- Aggregation mismatch artifact-v11 address drift and configuration delivery: [English](docs/aggregation-mismatch-v11-config-delivery-transfer.md) · [中文](docs/aggregation-mismatch-v11-config-delivery-transfer.zh-CN.md) — The completed 256-episode plus 1,024-case study: relocation amplifies semantic-ID over model-authored index by 21.875 points in the larger tested configs; Patch–Rewrite reliability is ceiling-limited, while Patch is substantially cheaper.
- Aggregation mismatch artifact-v12 drift dose and delivery-scale routing: [English](docs/aggregation-mismatch-v12-scale-routing-transfer.md) · [中文](docs/aggregation-mismatch-v12-scale-routing-transfer.zh-CN.md) — The completed 240-episode plus 768-case study: the drift-dose interaction fails, while sparse verified-plan Patch improves 300-second strict success over Full Rewrite by 29.17 points; Regional Rewrite remains exploratory and heterogeneous.
- Aggregation mismatch artifact-v13 state drift and Intent rebase (archived): [English](docs/aggregation-mismatch-v13-state-drift-intent-rebase.md) · [中文](docs/aggregation-mismatch-v13-state-drift-intent-rebase.zh-CN.md) — The completed 96-episode plus 768 offline method-development study: all four arms hit 24/24, so V13-A1 is not adjudicated and is excluded from the V1–V12 + V14–V17 synthesis.
- Aggregation mismatch artifact-v14 post-compile drift and Exact recovery: [English](docs/aggregation-mismatch-v14-post-compile-drift-recovery.md) · [中文](docs/aggregation-mismatch-v14-post-compile-drift-recovery.zh-CN.md) — The completed 96-episode plus 768-case study: compatible Exact is safely rejected stale and recovered 24/24; its +19.3% token-cost interaction is positive but misses the preregistered +20% gate.
- Aggregation mismatch artifact-v15 Intent conflict governance: [English](docs/aggregation-mismatch-v15-intent-conflict-governance.md) · [中文](docs/aggregation-mismatch-v15-intent-conflict-governance.zh-CN.md) — The completed 96-episode plus 768-case study: conflict first commits are rejected 0/72, governed Intent/Exact Rebase recover 48/48, and Naive terminates 0/24. The machine primary passes, but the frozen Pilot Gate differs from the executable gate, so the evidence is shared with caveats.
- Aggregation mismatch artifact-v16 matched conflict recovery: [English](docs/aggregation-mismatch-v16-matched-conflict-recovery.md) · [中文](docs/aggregation-mismatch-v16-matched-conflict-recovery.zh-CN.md) — The completed 96-episode plus 768-case study: with second-turn opportunities matched, Generic/Reread remain locked at 0/24 while runtime Unlock + Rebase reaches 24/24. The machine primary passes; bundled authority/state/information and a frozen-manifest metadata deviation require caveats.
- Aggregation mismatch artifact-v17 unlock information and escalation: [English](docs/aggregation-mismatch-v17-unlock-info-escalate.md) · [中文](docs/aggregation-mismatch-v17-unlock-info-escalate.zh-CN.md) — The completed 192-episode plus 1,536-case study: four post-unlock information arms all reach 24/24, so superiority is not established; old-state context costs 74.9% more median tokens. Typed Escalate reaches 24/24 accepted non-commit outcomes under an unresolvable lock, with the different-endpoint caveat.
- Aggregation mismatch artifacts v18/v19 Step versus Stage: [English](docs/aggregation-mismatch-v18-v19-step-vs-stage-iteration.md) · [中文](docs/aggregation-mismatch-v18-v19-step-vs-stage-iteration.zh-CN.md) — Under both revision-matched and call-matched synthetic DAG protocols, Stage strongly outperformed Step; the preregistered primary claims predicted the opposite direction, so the result remains repeated secondary evidence.
- Aggregation mismatch V20–V25 writing and Stage repair: [English](docs/aggregation-mismatch-v20-v25-writing-and-stage-repair.md) · [中文](docs/aggregation-mismatch-v20-v25-writing-and-stage-repair.zh-CN.md) — Low-load Ladder overhead, a post hoc single-judge high-load signal in V22-r6, V23S/V24 repair capacity, and the V25 inconclusive quality verdict with Phase 2 treatment-variance evidence.
- Aggregation mismatch Wave34 and cross-configuration probes: [English](docs/aggregation-mismatch-wave34-and-cross-configuration-probes.md) · [中文](docs/aggregation-mismatch-wave34-and-cross-configuration-probes.zh-CN.md) — Completed V5b/V13b/T1 and MiniMax minimum probes, with the written V13b rule under review and independent human evaluation of the writing comparison pending.
- Aggregation mismatch V1–V25 and supplementary experiments: [English](docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.md) · [中文](docs/aggregation-mismatch-v1-v25-and-supplementary-experiments.zh-CN.md) — A bilingual synthesis of the evidence through 2026-08-05. Later review notes flag changes to the original verdicts.
- Aggregation mismatch V1–V12 + V14–V17 experiment synthesis (historical detail entry): [English](docs/aggregation-mismatch-v1-v12-v14-v17-experiment-summary.md) · [中文](docs/aggregation-mismatch-v1-v12-v14-v17-experiment-summary.zh-CN.md) — A claim-bounded map of the earlier artifacts and why archived V13 is excluded; superseded as the latest overview by the V1–V25 synthesis.
- Aggregation mismatch V1–V12 + V14–V17 agent engineering lessons (historical baseline): [English](docs/aggregation-mismatch-agent-engineering-lessons-v1-v12-v14-v17.md) · [中文](docs/aggregation-mismatch-agent-engineering-lessons-v1-v12-v14-v17.zh-CN.md) — The earlier architecture, conflict-governance, telemetry, commit, recovery, and rollout guide; the V1–V25 synthesis carries the current additions.
- Patch vs. full rewrite controlled experiment: [English](docs/patch-vs-full-rewrite-controlled-experiment.md) · [中文](docs/patch-vs-full-rewrite-controlled-experiment.zh-CN.md) — DeepSeek artifact-v3 evidence that patch plus deterministic execution improves budgeted exact reliability for sparse repair, with oracle-plan, copy, and independent 900-second controls.
- Aggregation mismatch theoretical claims and agent engineering: [English](docs/aggregation-mismatch-theoretical-claims-agent-engineering.md) · [中文](docs/aggregation-mismatch-theoretical-claims-agent-engineering.zh-CN.md) — Which conclusions follow from information, dependency, and program semantics, which still require experiments, and how they change agent architecture.
- Specification mismatch and objective governance: [English](docs/specification-mismatch-objective-governance-llm-systems.md) · [中文](docs/specification-mismatch-objective-governance-llm-systems.zh-CN.md) — Closing the gap between the proxy objective and the real one, driven by counterexamples.

### Legacy Versions

Earlier drafts kept for reference; superseded by the entries above but still cited.

- A Formal Mechanism Layer for LLM Failure: [English](docs/formal-mechanism-layer.md) · [中文](docs/formal-mechanism-layer.zh-CN.md) — The original mechanism-layer write-up.
- Knowledge Governance for Large Language Model Systems: [English](docs/knowledge-governance-llm-systems-local-alignment.md) · [中文](docs/knowledge-governance-llm-systems-local-alignment.zh-CN.md) — The first full statement of knowledge governance and local alignment.
- Observation-representation mismatch supplement: [English](docs/observation-representation-mismatch.md) · [中文](docs/observation-representation-mismatch.zh-CN.md) — The standalone supplement on observation-representation mismatch.
- Fitting-boundary mismatch supplement: [English](docs/fitting-boundary-mismatch.md) · [中文](docs/fitting-boundary-mismatch.zh-CN.md) — The standalone supplement on fitting-boundary mismatch.
- Audit–write-back–governance engineering: [English](docs/audit-engineering.md) · [中文](docs/audit-engineering.zh-CN.md) — The earlier audit-and-write-back engineering note.
- State-Governed Agent Regime: [English](docs/state-governed-agent-regime.md) · [中文](docs/state-governed-agent-regime.zh-CN.md) — The earlier SGAR draft.

### Governed Human-AI Collaboration

How AI and humans should divide work once structural ceilings are taken seriously.

- Human-assist operational mismatches, MSHQs, and GEsOs: [English](docs/human-assist-operational-mismatches.md) · [中文](docs/human-assist-operational-mismatches.zh-CN.md) — The technical supplement on when an agent should escalate and how it restores autonomy afterward, using Minimal Sufficient Human Queries (MSHQ) and Governed Escalation Objects (GEsO).
- Practical governed-collaboration framework: [English](docs/governed-human-ai-collaboration.md) · [中文](docs/governed-human-ai-collaboration.zh-CN.md) — The practice framework: AI first queries the environment and builds options and proving grounds, then asks humans only for genuinely human-governed variables.
- Codex collaboration operating playbook: [English](docs/codex-collaboration-operating-playbook.md) · [中文](docs/codex-collaboration-operating-playbook.zh-CN.md) — Reusable modes for adversarial audit, executable planning, frozen evaluation, governed execution, minimal escalation, handoff, and delivery closure.
- Cognitive discipline for AI: [English](docs/cognitive-discipline-for-ai.md) · [中文](docs/cognitive-discipline-for-ai.zh-CN.md) — The cognitive framework for the human side of using AI.
- AI collaborative posture: calibrated friction and constructive firmness: [English](docs/ai-collaborative-posture-calibrated-friction-constructive-firmness.md) · [中文](docs/ai-collaborative-posture-calibrated-friction-constructive-firmness.zh-CN.md) — How an assistant should push back with calibrated friction instead of agreeing by default.

### AI Economics and Pricing

- The maximum price of models: [English](docs/maximum-price-of-llms.md) · [中文](docs/maximum-price-of-llms.zh-CN.md) — The math behind LLM pricing and commoditization.

Taken together, these drafts make one case in detail: the SGAR draft explains why long-horizon agents need an external hard-state layer so that plans, actions, verification, escalation, and audit findings become governed state transitions rather than loose context narrative.

## Site

- <https://wxy2ab.github.io/against-llm-mediocrity/>

## Authors

- Xinyun Wang: [GitHub](https://github.com/wxy2ab)
- Shuliang Liu: [GitHub](https://github.com/MichaelLyo)

## Local Development

```bash
npm install
npm run dev
```

Build the static site:

```bash
npm run build
```

## Publishing

The repository is configured for GitHub Pages through `.github/workflows/pages.yml`. Pushes to `main` build the Vite site and deploy the generated `dist` directory.
