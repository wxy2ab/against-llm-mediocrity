---
key: collaboration
lang: en
path: /collaboration
title: "Human-AI Collaboration: Govern the Missing Variable"
navTitle: Collaboration
kicker: From chat-style use to governed collaboration
summary: "The best collaboration is not a mechanical split between what AI does and what humans do. It is variable governance: let AI process, search, simulate, and verify, while humans set values, supply preferences, authorize risk, and own responsibility."
order: 5
heroPoints:
  - AI should move the task forward until a human-governed variable blocks reliable continuation.
  - The human should answer the minimal sufficient question, not take the whole task back.
  - Reusable judgments should become Governed Knowledge Objects (GKOs) or Governed Escalation Objects (GEsOs).
---

## Collaboration Is Variable Governance

Most advice on human-AI collaboration starts by splitting tasks. This page argues for a finer unit. Instead of asking which whole tasks belong to AI and which belong to humans, govern the individual **control variables** inside a task — the specific facts, weights, and authorizations that decide where the work goes.

The usual question is: which work should AI do, and which work should humans do? That is too coarse. The better unit is the **control variable**.

AI should advance the parts that can be processed, searched, structured, simulated, retrieved, and validated. Humans should govern value functions, preference weights, authorization boundaries, taste, budget, identity, and responsibility.

Good collaboration is neither front-loading a long questionnaire nor letting the agent act without boundaries. It looks like:

```text
AI: Process → Search → Structure → Simulate → Verify
Human: Govern → Set values → Authorize → Judge taste → Own responsibility
System: turn reusable judgments into GKOs / GEsOs and hard-state transitions
```

**In one sentence: AI should move the task to the point where only human-governed variables remain; humans should resolve variables that cannot be reliably obtained from environment, feedback, tools, or simulation; the system should commit the resolved variable into hard state rather than leave it as chat history.**

This page picks up where the governance page leaves off. Control spaces and validation loops solve many structural problems, but value, authorization, responsibility, taste, and real-world state can still block autonomy. The collaboration question is not how to involve humans more. It is how to make human input small, precise, and sufficient for AI to resume autonomous progress.

## Three-Layer Diagnostic Stack

Governed collaboration sits on top of the mechanism layer. It does not add new primitive mismatches; it asks where autonomous execution is blocked. Reading the three cards top to bottom takes you from why a failure happens, to what is missing right now, to the smallest way a human can unblock it.

::::cards
### Primitive Mismatch

Why might ordinary generation diverge from value? The main axes are aggregation, support, state, specification, fitting-boundary, and observation-representation.

### Operational Blocker

Which missing control variable prevents reliable continuation? The blocker may be a fact, value weight, authority boundary, validation signal, resource, or representation choice.

### Escalation Protocol

What is the smallest human contribution that restores autonomy? This is where [Minimal Sufficient Human Queries (MSHQs)](/glossary#mshq) and [Governed Escalation Objects (GEsOs)](/glossary#geso) belong.
::::

## First Ask Where the Variable Comes From

Here, an agent is an AI system that can autonomously call tools, run steps, and move a task forward within set boundaries. Not every uncertainty should be escalated to a human. The agent should first ask whether the missing variable can be obtained from the environment, learned through feedback, or stress-tested through a constructed scenario.

:::cards
### Environment-Observable
Tag: ask the environment first

If the variable lives in files, logs, databases, tests, webpages, policies, runtime behavior, or current state, the agent should read, retrieve, run, verify, and cross-check before asking the human what the fact is.

### Feedback-Learnable
Tag: reveal preference through contrast

Some preferences cannot be fully stated in advance. The agent should generate options, style axes, positive and negative examples, and pairwise comparisons so the human can choose, reject, and rank.

### Scenario-Constructible
Tag: build a proving ground

When direct reality feedback is unavailable, the agent can simulate competitors, regulators, impatient users, critics, attackers, failure worlds, or market states to expose fragile assumptions.

### Human-Governed
Tag: only then ask the human

When only a person can provide a critical variable, distinguish required approvals from optional questions. Narrow the request to a fact, weight, boundary, authorization, validation signal, resource, accountable owner or stopping criterion.
:::

Within existing permissions, try relevant, affordable steps such as checking files, running tests, or constructing comparable options. Pause any action that requires approval. Other authorized, reversible work can continue while waiting.

## Five Operational Domains

The collaboration supplement, [Human-Assist Operational Mismatches](/docs/human-assist-operational-mismatches.md), consolidates execution blockers into five domains:

::::cards
### Information and Evidence

The agent lacks a fact, fresh state, validator, source, runtime result, file, permission, or reliable evidence.

### Value and Specification

Several actions are feasible, but their ranking depends on objectives, taste, budget, risk tolerance, sufficiency criteria, or stakeholder priority.

### Authority and Responsibility

The agent may know what to do but lacks legitimate authority to send, publish, delete, pay, sign, disclose, deploy, or accept consequence.

### Boundary and Timing

The agent does not know when a rule applies, when it expires, whether to wait, whether to commit, or whether progress is still reversible.

### Coordination and Control Representation

The current decomposition, workflow, handoff, or task model may omit a decisive dependency or responsible role.
::::

## Escalation Gates

For external commitments, sensitive disclosures, deletion, payment, signing, publication or deployment, check the applicable rules and existing permissions. If a required approval is missing, pause that action and escalate to an authorized person. A reply alone cannot override a prohibition.

Apply mandatory gates first. For **optional questions**, ask only if the expected loss under the best feasible autonomous plan exceeds the expected loss after asking by more than the cost of interruption and delay. Include missing, mistaken, and ambiguous replies when estimating the residual loss.

Suppose proceeding autonomously has an expected loss of 10. Asking reduces the loss to 9 but adds 3 in interruption and delay. The total rises to 12, so continuing autonomously is preferable. This calculation cannot substitute for required approval.

## [Minimal Sufficient Human Query](/glossary#mshq)

A good agent should not ask:

```text
What should I do?
```

It should ask:

```text
What is the smallest human-answerable question whose answer restores autonomous progress?
```

A good Minimal Sufficient Human Query has five properties:

- It names the blocking variable.
- It offers a small set of options when possible, which lowers the cost of answering.
- It explains what each answer changes.
- It states a safe default.
- It does not hand the entire task back to the human.

A reusable template is:

```text
I can continue autonomously with ______.
The only blocking variable is ______.
Please choose or confirm: A ______ / B ______ / C ______.
This changes ______.
If you do not specify, I will ______ because it is the safest or most reversible path.
```

:::cards
### Fact or State

"Please confirm one fact: is the customer still inside the refund window? If yes, I will prepare refund options; if no, I will prepare an escalation explanation."

### Preference Weight

"These three plans mainly trade off speed, cost, and risk. Which objective should dominate? If you do not specify, I will default to lowest risk."

### Authorization

"I can send this email, but it includes a delivery-date commitment. Do you authorize sending this exact wording? Options: send, revise first, do not send."

### Validation Signal

"The main unresolved risk is temporal leakage. Please confirm that all features are available before prediction time, or provide an example or test result."
:::

## [Governed Escalation Objects](/glossary#geso): Governing When to Ask

A [Governed Knowledge Object (GKO)](/glossary#gko) governs what the AI should know or obey. A [GEsO](/glossary#geso) governs the asking itself: when the AI should ask a human, what it should ask, whom it should ask, and what to do safely if no answer arrives.

A GEsO should specify at least:

- Trigger condition: when must the agent escalate?
- Minimal question: what exact variable is needed?
- Options and default: what happens if no one answers?
- Risk level: what goes wrong if the agent guesses?
- Human role: user, expert, approver, data owner, reviewer, or risk owner?
- Autonomous work while waiting: what drafts, tests, or analysis can continue?
- Revocation trigger: when does this escalation rule stop applying?

When a human answer turns out to be durable, it can graduate into a GKO — for example, "Any external commitment for this client requires explicit approval before sending." The reverse also holds: a GKO may trigger a GEsO when its condition reappears in a future task.

For long-horizon agents, the answer should also update the agent's hard state: which fact was confirmed, which boundary now applies, which authorization was granted or denied, and which transition is now allowed. This is the collaboration-side link to the [State-Governed Agent Regime (SGAR)](/glossary#sgar).

## Collaboration Workflow

Putting the pieces together, a single governed collaboration loop runs in roughly these steps:

1. Route low-mismatch work directly.
2. Diagnose the primitive mismatch and current operational blocker.
3. Construct a task model and option space.
4. Query the environment and available tools.
5. Build proving grounds: scenarios, counterfactuals, stakeholder views, red-team cases, and edge cases.
6. Identify the remaining human-governed variable.
7. Ask an MSHQ about the missing variable. Follow the relevant GEsO when one applies.
8. Continue safe reversible work while waiting.
9. Validate the answer, resume autonomous work, and verify the result.
10. Commit resolved variables into hard state.
11. Preserve reusable judgment as GKOs or GEsOs, and revoke stale ones when conditions change.

## What Humans Should Govern

:::cards
### Values and Weights

Speed, quality, cost, risk, relationship, reputation, and long-term direction cannot all dominate. AI can model tradeoffs, but it should not choose the final value function.

### Taste and Identity

What counts as premium, restrained, sharp, credible, brave, or appropriate? These judgments carry identity and long-term narrative; they cannot be fully reduced to objective metrics.

### Authorization and Responsibility

External actions such as sending, publishing, promising, deleting, buying, signing, or deploying require explicit authorization. AI can prepare evidence and options, but it cannot own consequences.

### Boundaries and Stopping Criteria

When does a rule apply? When should it be revoked? Is the current output an internal draft, an external final, an executable plan, or something that still needs validation?
:::

## What Good Collaboration Measures

Good human-AI collaboration is not measured by minimizing all human involvement. It is measured by precise involvement:

- Does escalation correspond to a real blocker?
- Is the question minimal, specific, and answerable?
- After the human answers, can the AI resume autonomous work?
- Does the AI avoid unauthorized external actions?
- Are reusable judgments stored as [GKOs](/glossary#gko) or [GEsOs](/glossary#geso) instead of disappearing into the chat?
- Can the agent recover the recognized state after interruption?

That is the move from chat-style use to governed collaboration: AI handles processing, search, and expression; humans govern the variables that probability alone cannot replace.
