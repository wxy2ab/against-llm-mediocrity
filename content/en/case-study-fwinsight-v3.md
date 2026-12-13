---
key: case-study-fwinsight-v3
lang: en
path: /case-study-fwinsight-v3
title: "Case Study: FW-Insight V3"
navTitle: FW-Insight V3
kicker: Screening candidate rules for factor frameworks with historical backtests
summary: FW-Insight V3 compares historical backtests and consolidates recurring claims into candidate rules for the next generation experiment. Their effect on future output quality remains untested.
order: 2.7
showInNav: false
heroPoints:
  - Closely related versions can repeat the same claim.
  - V3 reports screening 77 V2 claims against over 1,400 backtested samples, using φ_c to group samples by how closely they match each claim.
  - Deduplication, direction checks and maturity filtering yield candidate rules for controlled tests on new tasks.
---

## Overview

FW-Insight V3 (`fwinsight_v3`) is a factor-framework regeneration case. A factor framework here is a generated piece of quantitative-trading logic; "regeneration" means producing the next, improved version of it. The system has already produced many such versions and recorded how each one backtested. The question this case answers is which experiences (lessons drawn from that history) actually deserve to shape the next version — and how to tell a genuinely useful experience apart from one that merely sounds good. Throughout, "V2" and "V3" refer to successive generations of the framework's experience layer, and a "claim" is a candidate experience carried forward from V2 that still has to be tested.

## Why This Case Is Worth Studying

This case examines a step before regeneration. **How can a large collection of past versions yield constraints to test in the next round?**

`fwinsight_v3` starts with existing frameworks and their backtests. Even as fresh samples produce new versions, familiar structures can recur.

**Which properties correlate with past performance? Do the associations point in the expected direction?**

An LLM can explain a successful example convincingly. `fwinsight_v3` turns the explanation into a property that can be checked in other samples, then compares historical versions with and without that property.

## Why the Task Is High Mismatch

Factor-framework regeneration looks like a code-generation task: give the model samples, performance metrics, and a few experiences, then ask it to write the next framework. But the hard part is not syntax or component assembly.

::::cards
### Support Mismatch

High-value frameworks may sit in low-probability regions of the old sampling distribution. Reusing the same sampling method can produce familiar structures and combinations.

### Specification Mismatch

A proposed lesson needs a testable prediction, such as a difference between groups in the mean, variance or tails.

### Aggregation Mismatch

Similar versions can generate duplicate claims. Consolidation reduces double counting, though the resulting groups may still be correlated.

### State Mismatch

Experiences have lifecycle state. Claims that were once useful but later decayed, or that have already been refuted, cannot be mixed with current live claims when guiding regeneration.
::::

The case is therefore not about whether an LLM can write a factor framework. It is about how the system decides which experiences deserve to guide the next generation step.

## Comparing Historical Samples by Realization

`fwinsight_v3` analyzes existing samples retrospectively.

For each V2 claim, the system builds a predicate `φ_c` to check whether a historical version exhibits the specified property. It groups versions by realization of that property and compares Sharpe ratios, quantiles and distribution shapes.

A version can incorporate several design choices. Differences between groups may reflect other features or shared ancestry.

The workflow uses the Mann–Whitney U (MWU), Kolmogorov–Smirnov (KS) and Levene tests. It also compares the 90th percentile (q90).

<div class="process-flow" aria-label="FW-Insight V3 hard-experience pipeline">
  <section class="process-phase">
    <h3>Sample pool</h3>
    <p>Collect generated framework versions with backtest results.</p>
  </section>
  <section class="process-phase">
    <h3>Realization</h3>
    <p>Rewrite candidate experiences into abstract-syntax-tree (AST) or structural predicates φ_c and map them onto each sample.</p>
  </section>
  <section class="process-phase">
    <h3>Distribution tests</h3>
    <p>Compare high- and low-realization groups using MWU, KS, Levene and q90.</p>
  </section>
  <section class="process-phase">
    <h3>Experience folding</h3>
    <p>Merge duplicate claims and apply the labels CONFIRMED, REVERSED, SOFT or UNCLEAR.</p>
  </section>
  <section class="process-phase">
    <h3>Regeneration interface</h3>
    <p>Prepare candidate constraints, anti-patterns and directions for the next experiment.</p>
  </section>
</div>

## From Soft Knowledge to Hard Experience

`fwinsight_v3` reassesses claims using historical comparisons. A high-scoring V2 claim can be downgraded to `SOFT` or `UNCLEAR`, while an initially low-scoring claim may qualify as a candidate if its groups differ markedly.

Screening takes four steps.

::::cards
### Cutting

Every experience must split the sample pool into high-realization and low-realization groups. An experience whose realization cannot be detected cannot directly guide regeneration.

### Recombination

Claims describing the same property in different words are grouped together.

### Direction Correction

If the high-realization group performs worse and meets the reversal criterion, the system marks the claim `PENETRATING_REVERSED` for review.

### Maturity Filtering

The system separates live, decayed and refuted claims. Only live claims are considered for the next experiment.
::::

The project calls candidate rules that pass these historical screens “hard experience.” The label describes their screening status.

## The Most Valuable Finding

After deduplication, many apparently distinct claims fell into the same group.

The project reports that Stage 01 compared groups across over 1,400 backtested samples for 77 V2 claims. Stage 02 merged duplicates, leaving a small set of candidate rules. The historical difference for market-state awareness had the expected direction, while claims about AdaptiveThresholdManager showed the opposite direction. Stage 03 applied the maturity filter.

The steps below trace the screening process from past versions to candidate rules.

```text
many generated versions
-> candidate experiences and claims
-> realization cuts
-> distribution tests
-> merge duplicate claims
-> direction correction
-> maturity filter
-> a small set of candidate rules
```

The sample count here refers to the reported Stage 01 analysis. Public materials do not give per-claim group sizes, effect sizes or intervals, or explain how correlations between versions and multiple comparisons were handled. Deduplication alone cannot establish statistical independence.

## Evidence Limits and the Next Test

`fwinsight_v3` covers screening and evidence preparation before regeneration. The available record leaves the full generate–backtest–regenerate cycle untested.

The documented workflow covers these operations.

- Extract testable claims from historical samples.
- Compare past performance across realization groups.
- Merge duplicates and label them confirmed, reversed, soft or unclear.
- Filter by maturity and prepare anti-patterns and directions for a later generator.

**V3 proposes constraints for the next generation run. Whether they shift the sampling distribution and whether they improve output quality are separate open questions.**

Freeze the rules and metrics, then use held-out tasks excluded from screening. Randomly assign runs to use or omit the constraints with the same model and budget. Report between-group differences and intervals for structural coverage, quality and cost separately.

## Mapping to This Site's Framework

`fwinsight_v3` maps cleanly onto the primitive mismatch framework.

::::cards
### Support Mismatch and Candidate Coverage

A generator can revisit familiar structures. Test whether using a rule improves coverage of rare structures.

### Specification: Reject Pretty Explanations

Use LLM explanations and V2 utility scores as leads, then examine historical group differences.

### Aggregation: Fold Repeated Experience

Merge equivalent claims to avoid counting several descriptions of one property as separate evidence.

### State: Separate Live From Historical

Experience is not permanent truth. V3 uses a maturity filter to separate ObservedFact, Decayed, and Refuted claims before they affect regeneration.

### Fitting Boundary: Do Not Bind to One Explanation

A rule may overfit historical samples. Its transfer to independent held-out tasks needs testing.
::::

## Relation to the Other Cases

This case adds an important new type to the case library.

1. **Story Insight V4**: rewrites story generation from final-text sampling into control-space governance.
2. **Story Insight V6**: handles layered attribution, continuity audit, plateau detection, and rollback above that control space.
3. **Stock Rec V3** limits LLM production authority. It prefers active specifications and falls back to defaults or the registry when none are available.
4. **FW-Insight V3** screens candidate rules from historical samples for the next regeneration experiment.

## Case Conclusion

Stock Rec V3 asks which configurations can reach production. FW-Insight V3 asks an earlier question about which lessons deserve a trial. Historical comparisons narrow the candidate set. Adoption depends on controlled results on new tasks.
