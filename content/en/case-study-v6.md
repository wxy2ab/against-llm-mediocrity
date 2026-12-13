---
key: case-study-v6
lang: en
path: /case-study-v6
title: "Case Study: Story Insight V6"
navTitle: V6 Case
kicker: Layered governance and plateau detection under a high acceptance threshold
summary: Story Insight V6 separates MetaSpace, LogicSpace, text, continuity and evaluation contracts. In one run, the process completed but the draft fell short of its quality target. The system stopped when scores plateaued and retained the second draft.
order: 2.5
showInNav: false
heroPoints:
  - V4 makes story structure inspectable. V6 adds layered review, routing, and rollback.
  - A high-threshold run used final_pass_score=9.2 and ended with score_plateau rather than acceptance.
  - Iteration 2 first reached the highest displayed average of 9.00 and was retained. Iteration 3 showed the same score.
---

This case study follows a single annotated run of Story Insight V6, a layered story-generation system. It makes one argument concrete: even once generation is governed through a control space, governance is not finished.

The system still has to decide which layer owns a problem, when to keep revising, and when to stop. This page walks through one high-threshold run and maps what it shows back to the six primitive mismatches.

## Why a Second Case Is Needed

[Story Insight V4](/case-study-v4) organized characters, events, emotion, theme, rhythm, and reader understanding into an inspectable control space. In that run, all scoring dimensions passed but the story fell short of final acceptance.

Story Insight V6 considers whether the control space itself needs revision. A text-level flaw can be mistaken for a world-building problem. A high average can hide continuity issues. When scores stay below the target, the system must decide whether to continue revising, restore a previous draft or stop.

V6 is therefore not best understood as another story generator. It is a **layered governance case**: the same story task is split across distinct layers — MetaSpace, LogicSpace, section plans, text, ledger, continuity, attack, revision, and pairwise comparison — and each layer carries a different responsibility.

## Why This Run Is Useful

This case used a deliberately high acceptance threshold:

:::cards
### Task Setup

The genre was `xianxia`, the target length was `short` (resolved to roughly 9000 Chinese characters), and the complexity was `high`. The run used the `balanced` execution profile with Chinese prompts and Chinese story output.

### High Threshold

The target `final_pass_score=9.2` was slightly above the previous V6 run’s best average of 9.16. The threshold served as a stress test. The attainable ceiling remains unknown.

### Run Result

The run returned `success` and stopped at `score_plateau` before exhausting the iteration limit. The draft fell short of the 9.2 acceptance threshold.

### Retained Draft

Iteration 2 first reached the highest displayed average of 9.00, and the system retained that draft. Iteration 3 also showed 9.00. Without unrounded scores and the tie-breaking rule, the displayed scores cannot establish that iteration 2 was better.
:::

The result is useful because it turns "iterate more" into an object of governance. The real question is no longer whether to keep revising. It is which layer to revise, why that layer is implicated, how the revision is judged, and whether the system can roll back when later versions degrade.

## The Layered Governance Chain

The V6 run can be simplified into four phases:

<div class="process-flow" aria-label="Story Insight V6 layered governance chain">
  <section class="process-phase">
    <span>Task modeling</span>
    <ol>
      <li>Raw story task</li>
      <li>MetaSpace</li>
      <li>MetaSpace Critic</li>
      <li>MetaSpace Modify</li>
    </ol>
  </section>
  <section class="process-phase">
    <span>Structure build</span>
    <ol>
      <li>LogicSpace</li>
      <li>Outline</li>
      <li>Section Plan</li>
      <li>Story Render</li>
    </ol>
  </section>
  <section class="process-phase">
    <span>State memory</span>
    <ol>
      <li>Ledger</li>
      <li>Continuation Capsule</li>
    </ol>
  </section>
  <section class="process-phase">
    <span>Evaluation and revision</span>
    <ol>
      <li>Story Critic</li>
      <li>Continuity Audit</li>
      <li>Defect Attack</li>
      <li>Revision Router</li>
      <li>Pairwise Critic</li>
      <li>Plateau detection / selected draft retention</li>
    </ol>
  </section>
</div>

The key shift is that V6 does not only ask "what is wrong with the story text?" It also asks "which layer owns this problem?" The same symptom can come from different layers:

::::cards
### MetaSpace

Defines the task's evaluation and governance space: which modules, dynamic dimensions, and constraints matter for this kind of story. It answers what counts as a good result for this task.

### LogicSpace

Carries the story structure: how characters, conflicts, events, rhythm, themes, and symbols constrain one another. It answers why the story must happen this way.

### Text

Renders the reader experience: atmosphere, bodily perception, pacing, metaphor, sentence craft, and scene movement. It answers how the reader experiences the structure.

### Continuity

Preserves cross-scene state: injuries, abilities, object positions, world rules, and unresolved threads. It answers whether earlier commitments still hold later.

### Evaluation Contract

Defines acceptance: a good-story score, a high threshold, pairwise comparison, and plateau detection are not the same contract. It answers when to stop and when to continue.
::::

## A Real Run

The observable run metrics were:

:::cards
### Runtime Scale

The run took about 25 minutes and 19 seconds, made 41 LLM calls, and used about 425,932 tokens. The runtime engine was `deepstack_v3`, with 108 runtime events.

### Iteration Trace

Iteration 1 averaged 8.84 with about 10018 characters. Iterations 2 and 3 both showed 9.00. The third draft had about 7529 characters. No later score exceeded the displayed maximum.

### Tool Layers

The run used `metaspace_creator`, `metaspace_critic`, `metaspace_modify`, `logicspace_designer`, `story_renderer`, `ledger_updater`, `continuation_capsule_compressor`, `story_critic`, `continuity_auditor`, `defect_attacker`, `revision_router`, and `pairwise_critic`.

### Routing Result

This run did not trigger `route_was_upgraded`. That matters: the case should not be described as automatic escalation to MetaSpace. The more accurate description is that, after layered diagnosis, the system judged that the main bottleneck had shifted toward text realization and the plateau.
:::

## A Plateau Is Not a Failure

`score_plateau` does not mean the system failed. It means the system did not pretend that continued iteration was progress.

Ordinary multi-round generation often creates a misleading impression: if the model keeps revising, the result must be improving. In high-mismatch tasks, later revision can instead do three different things:

- Fix one local issue while breaking another cross-scene state.
- Improve prose while weakening structural density.
- Add explanation and setup while loosening rhythm.

The third draft differed substantially in length from the first, but its displayed average did not exceed the second’s. The system stopped at `score_plateau` and kept iteration 2. The score stopped rising. Reader preference would require an independent comparison.

## What Pairwise Critic Adds

The most important additional path in this run was `pairwise_critic`. It does not just produce another total score. It compares variants and writes routable insights about why one version carries value better than another.

Its findings were mostly text-layer findings, but they were not merely style comments:

::::cards
### Genre Atmosphere

The stronger version quickly established the otherworldly atmosphere of a xianxia world with details like the purple spirit flower seeming to breathe and demonic qi probing the environment. The weaker version stayed closer to ordinary visual description and lost xianxia texture.

### Bodily Reaction

The stronger version expressed trauma and restraint through a scar heating up, a frozen step, and a hand hovering over an object instead of directly telling the reader that the character was in pain.

### Suspense Chain

The stronger version linked root powder, numbness, a black mark in the sky, and demonic qi into a progressive chain. The weaker version allowed clues such as a box noise to appear with weaker setup.

### Symbolic Objects

The token, broken sword, scar, and bloodstain were not decorations. They became pressure devices for the character's past and current choice. The pairwise review checks whether they keep producing meaning.

### Rhythm Control

The stronger version connected morning labor, an old acquaintance arriving, demonic traces, and the night-time token into an action chain. The weaker version let daily-life details dilute the central conflict.
::::

This shows that layered governance does not push every issue back into structure. It can recognize that once structure mostly works, the bottleneck may shift to how the text realizes structural value.

## What Continuity Audit Found

Across iterations, the continuity audit found problems at several layers: character state, world setting, and unresolved goals.

Representative findings included:

- After Su Chen cut his wrist for blood, the story at one point lacked bodily reaction and wound handling, leaving the character's action chain incomplete.
- The degree of Xiaoji's recovery from demonic poisoning was stated vaguely, so the character's later state was not stable enough.
- The wooden box opening and knocking by itself created a suspense thread that needed explanation or deliberate preservation as a hook.
- In some variants, Xiaoji's right-foot gait was described inconsistently.
- Su Chen used spiritual power while sealing the demonic artifact, but the earlier setup of residual spiritual power was not strong enough.

These are not copyediting issues. The continuity audit checks whether story state persists across scenes, whether abilities have sources, whether objects and clues carry later responsibility, and whether readers can trust the rules of the world to stay fixed.

## Mapping Back to the Six Mismatches

Five diagnostic questions apply to this run. Each points to a risk. A diagnosis requires evidence that the risk affected the outcome.

::::cards
### Aggregation Mismatch

An improved passage may leave the whole story unchanged. Compare local edits with independent reviews of the complete drafts. A tie alone cannot identify the cause.

### State Mismatch

Injuries, ability sources, object positions, poison state, and foreshadowing must persist across scenes. The ledger and continuity audit are state-governance tools.

### Support Mismatch

High-value narrative details are often not the default template. Bodily reaction, object pressure, environmental anomaly, and symbolic chains have to be pulled explicitly into pairwise evaluation and revision targets.

### Specification Mismatch

The highest displayed average of 9.00 fell below `final_pass_score=9.2`, so withholding acceptance followed the rule. Diagnosing specification mismatch requires evidence that the scoring proxy conflicts with the creative goal, such as consistently giving lower scores to drafts independent reviewers prefer under that goal.

### Fitting-Boundary Mismatch

Later revisions may give too much weight to a retained draft, a local criticism or a scoring pattern. Comparisons with earlier versions and continuity audits can help check whether the system treats a locally successful choice as a fixed requirement.
::::

## Relation to V4

V4 and V6 should not be presented as two competing story systems. They are two levels of the same argument:

1. V4 shows how to represent a story as inspectable control objects.
2. V6 illustrates layered review, revision routing, continuity audits, pairwise comparisons and draft retention.

If the core sentence for V4 is "govern the control space before rendering text," then the core sentence for V6 is:

**distinguish the governance layer before deciding whether to revise again.**

## Conclusion

This run had three distinct outcomes. The process returned `success`, the quality target of 9.2 remained unmet, and revisions stopped at `score_plateau`. The system retained iteration 2 and did not automatically escalate to MetaSpace. Recording process status, quality acceptance, and the stopping reason separately makes clear what was delivered and what remained unresolved.
