---
key: case-study
lang: en
path: /case-study
title: Case Studies
navTitle: Cases
kicker: Distinguish task limits from avoidable errors in practice
summary: "This page is not here to show that a system is impressive. It shows what a system does when a problem can no longer be fixed by polishing outputs: it rewrites the structural bottleneck into control objects, validation loops, hard state, and governance moves."
order: 3
heroPoints:
  - "The case library answers an engineering question: which failures cannot be solved by \"try again\" and require task redesign."
  - "Each case answers the same questions: where the structural bottleneck sits, which intermediate objects become explicit, and how evaluation and revision close the loop."
  - V4 is the control-space case, V6 is the layered-governance case, Stock Rec V3 is the financial production-authority case, and FW-Insight V3 is the hard-experience regeneration case.
---

## How to Read the Cases

The home page examines limits that follow from the rules of a task. These cases show how real systems handle missing information, mistaken beliefs, and global constraints, and what the evidence in each case supports.

The purpose of a case study is not to show that a particular system is impressive. It is to test this site's framework inside a real task. A useful case must explain:

- why the raw task cannot be solved by fluent output alone;
- which intermediate objects the system creates;
- how evaluators detect failure;
- how revision routing decides which layer to change;
- which governance limits the final result exposes.

The case page is therefore an index, not a pile of top-level navigation entries. The top navigation keeps a single "Cases" entry, and each concrete case lives on its own detail page. With this structure, even as future cases expand into writing, research, code, investment, collaboration, or learning tasks, readers first see a clear classification and then decide which system to open.

## Current Cases

:::cards
### Story Insight V4: Control-Space Governance
Tag: Start here

V4 represents characters, events, emotion, theme, rhythm, reader understanding, and conflict in an inspectable `LogicSpace` before rendering prose. In the reported run, every scoring dimension passed, but the draft fell short of final acceptance.

[Read the V4 case](/case-study-v4)

### Story Insight V6: Layered Governance and Plateau Detection
Tag: Advanced case

V6 separates MetaSpace, LogicSpace, text, continuity, and evaluation contracts. In a high-threshold run it stopped at a score plateau and retained the first draft to reach the highest displayed score.

[Read the V6 case](/case-study-v6)

### Stock Rec V3: Financial Producer Governance
Tag: Finance / state dependence

Stock Rec V3 depends heavily on market and position state, creating a risk of state mismatch. Four producers manage factors, base scores, excitation, and holdings. The LLM can offer candidates, hints, or explanations. New candidates require shadow observation, promotion, and activation before affecting production.

[Read the Stock Rec V3 case](/case-study-stock-rec-v3)

### FW-Insight V3: Factor-Framework Regeneration and Hard Experience
Tag: Finance / support mismatch

FW-Insight V3 compares historical factor frameworks, groups repeated claims, and checks their direction. It proposes constraints to test in the next generation cycle.

[Read the FW-Insight V3 case](/case-study-fwinsight-v3)
:::

## How the Cases Relate

The cases are not parallel system demos. They expand the governance argument step by step:

::::cards
### What V4 Solves

V4 builds a control space before rendering prose so that reviewers can trace problems in character development, causality, and theme to editable objects.

### What V6 Solves

V6 solves the layer-attribution problem. Once a control space exists, the system still has to decide whether a failure belongs to MetaSpace, LogicSpace, text, continuity, or the evaluation contract.

### What Stock Rec V3 Solves

Stock Rec V3 limits production authority for new candidates. Phase B uses the active spec when available and a predefined baseline otherwise.

### What FW-Insight V3 Solves

FW-Insight V3 groups repeated claims into candidate rules. Historical differences motivate testing those rules. Whether they improve future output requires an independent comparison.

### Why They Are Not Top-Level Peers

If every case enters the top navigation, the reader path fragments as the library grows. Cases should form an extensible library, not a row of peer pages beside "Home," "Why It Matters," "Mechanism," and "Governance" in the main argument chain. Those pages build the framework for judgment. The cases show that, once those judgments enter a real system, they directly change object design, evaluation routing, state commits, and production authority.

### Why Read Mechanism After the Cases

After the cases, the "Mechanism" page abstracts these engineering observations into more stable explanatory axes: three alignment regimes, six primitive mismatches, and control-space governance. Those axes explain why some tasks keep stalling at the same kind of plateau, why repeated sampling and multi-agent discussion do not automatically cross the bottleneck, and what intervention each primitive mismatch requires.
::::

## What Future Cases Should Add

The current cases now cover narrative generation, financial strategy production, and factor-framework regeneration. Future cases should continue adding other task types:

- Research synthesis: evidence selection, counterexample coverage, citation boundaries, and conclusion strength.
- Code implementation: module dependencies, test feedback, state migration, and interface contracts.
- Human-AI collaboration: when to ask a human, what to ask, and how to write the answer back into governance objects.

Future cases do not need to repeat the full theory. Each should add one new mismatch shape or governance move, so the case library gradually covers a wider task space.
