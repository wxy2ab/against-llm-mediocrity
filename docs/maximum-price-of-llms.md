# The Maximum Price of Models

**A Mathematical Model of LLM Willingness to Pay, Task Commoditization, and Token Value Extraction**  
Revised 2026-12-13 | Summer market snapshot retained from the 2026-08-17 edition

---

## Contents

Chapters 1–4 derive willingness to pay and an upper bound on the price a vendor can capture. Chapter 5 explores eight industry scenarios. Chapters 6–7 examine the costs of search, routing and iteration. Chapters 8–9 give implications and conclusions.

- [Core Conclusion](#core-conclusion)
- [Argument Map](#argument-map)
- [1. Why Model Capability Does Not Equal Maximum Price](#1-why-model-capability-does-not-equal-maximum-price)
- [2. Single-Task Pricing Model](#2-single-task-pricing-model)
- [3. Market Dynamics: Commoditization and the Hump Curve](#3-market-dynamics-commoditization-and-the-hump-curve)
- [4. The Maximum-Price Envelope](#4-the-maximum-price-envelope)
- [5. Industry Estimates](#5-industry-estimates)
- [6. Tokens Are Search Budget, Not Value](#6-tokens-are-search-budget-not-value)
- [7. State Oscillation in Self-Improving Agents](#7-state-oscillation-in-self-improving-agents)
- [8. Implications](#8-implications)
- [9. Conclusion](#9-conclusion)

---

## Core Conclusion

For the same task, compare the AI workflow before the proposed fee with the best feasible alternative. The positive part of the difference in expected net utility is the buyer’s **maximum willingness to pay** `W_i`. The **capturable price** `P_i` assumes a vendor share `theta_i` between 0 and 1. A nonnegative outside option gives the following upper bound.

```text
W_i = max(0, EU_i^AI - EU_i^alt)
P_i = theta_i * W_i
P_i <= max(0, theta_i * [r_i(C,G,B) * S_i(C,m_i) * V_i^0 - K_i])    (EU_i^alt >= 0)
```

| Constraint | Symbol | Meaning |
|---|---|---|
| Reliability ceiling | `r_i` | Whether the model plus engineering governance can reliably reach an acceptable result |
| Scarcity ceiling | `S_i` | Whether the capability remains scarce after market diffusion |
| Capture-share ceiling | `theta_i` | Whether value is captured by the tool or by IP, data, organization, or distribution |
| Cost ceiling | `K_i` | Whether token, integration, supervision, verification, and risk costs eat the gain |

Tasks that are easy to verify may also be easy for competitors to supply. When failure is costly, even small reliability gaps can materially affect willingness to pay. These mechanisms can be tested separately.

---

## Argument Map

```text
Chapter 1  Why capability != price
Chapter 2  Single-task pricing: success rate, mismatch, willingness to pay, saturation
Chapter 3  Market dynamics, changes in the baseline and conditions for a hump
Chapter 4  Maximum-price envelope: the four-ceiling formula
Chapter 5  Illustrative estimates for eight sectors
Chapter 6  Tokens are search budget, not value; router arbitrage
Chapter 7  State oscillation in self-improving agents
Chapter 8  Implications for model companies and buyers
Chapter 9  Conclusion
```

Chapter 2 holds the alternative fixed. Chapter 3 allows both the alternative and the task value to change. Chapter 4 derives the bound. The later chapters separate sector scenarios from published prices.

---

## 1. Why Model Capability Does Not Equal Maximum Price

A capability gain raises willingness to pay only if net utility improves relative to the alternatives. The price a vendor can capture also depends on bargaining power. Two pressures matter.

1. **Commoditization**. More supply can erode scarcity rents. A wider choice of tools can also raise the value of the buyer’s best alternative.
2. **Reachability**. Hidden state, nonlocal structure and hard-to-verify judgments may limit reliability. Supervision and expected failure losses can absorb much of the benefit of a valuable outcome.

| Task type | Model performance | Pricing hypothesis to test |
|---|---|---|
| Positive probability-value alignment | Direct output is already near-optimal | Rivals with similar results may compress the premium |
| Local alignment | Locally correct but globally drifting | Governance may pay for itself |
| LLM mediocrity | Near-optimal results are rare within budget | If reliability lags, higher failure costs weaken the vendor’s position |

A newly reachable task with limited diffusion and verifiable delivery may command a premium. Chapter 3 describes when a peak can arise.

---

## 2. Single-Task Pricing Model

### 2.1 Basic Quantities

```text
V_i = value of successfully completing task i
F_i = loss from failure, rework, or risk
H_i = total cost of the best feasible alternative, including switching
r_i^H = success probability of that alternative
```

Supply-side inputs:

```text
C = base model capability
G = prompt / workflow / tool / governance quality
B = test-time compute / sampling / search budget
```

Unified cost term:

```text
K_i = K_token + K_integration + K_supervision + K_verification + K_risk
```

Use one task or one billing period throughout. `K_i` is the buyer’s expected cost excluding the fee being priced. When pricing a bundle, omit token charges covered by that fee. Count in `K_risk` only costs outside the failure loss `F_i`.

### 2.2 Success Probability and Mismatch

Success is jointly determined by `C`, `G`, `B`, and the task's mismatch load:

```text
L_i = w_A * A_i + w_U * U_i + w_D * D_i + w_M * M_i + w_B * B_i + w_R * R_i + sum_{j<k} w_jk * m_ij * m_ik
```

where:

- `A_i`: aggregation mismatch
- `U_i`: support mismatch
- `D_i`: state mismatch
- `M_i`: specification mismatch
- `B_i`: fitting-boundary mismatch
- `R_i`: observation-representation mismatch

The interaction terms allow one mismatch to amplify or attenuate another. Hold other components fixed and increase both from zero to positive values. Positive, zero, and negative `w_jk` give superadditive, additive, and subadditive effects on the difficulty score `L_i`, respectively. Estimate the sign from data. The nonlinear mappings below can change the direction of interaction on success, expected loss, or price. Test compound losses in a four-cell comparison on a prespecified scale. See [Structural Theory, Section 6](./structural-theory-value-preservation-llm-systems.md).

Success probability is capped by effective mismatch:

```text
r_i(C,G,B) = r_min + [r_max(G,B,L_i) - r_min] * C^eta / (kappa_i^eta + C^eta)

r_max = sigmoid( a_i + beta_G * G + beta_B * log(1+B) - lambda_i * L_i^eff(G) )
L_i^eff(G) = L_irreducible + L_transformable * exp(-phi_i * G)
```

Three implications follow:

1. `r_max` is not 1; under a finite budget, pure direct generation is capped by effective mismatch. This is an assumption of the model rather than a derived result: it takes `L_irreducible` to be independent of model capability `C`. For mismatches that move with the model (support, fitting-boundary, aggregation), the assumption holds only approximately, within one model generation.
2. Governance `G` works by **moving transformable mismatch out of the model**, not by magically making the model smarter.
3. Assume `kappa_i, eta > 0` and `0 <= r_min <= r_max <= 1`. At fixed mismatch and governance, `B` enters through `log(1+B)`. The repeated-sampling analysis in Chapter 6 requires separate assumptions.

### 2.3 Willingness to Pay

Assume a buyer who maximizes expected net utility, with the same nonnegative success value `V_i` and failure loss `F_i` across options. Before the proposed fee,

```text
EU_i^AI = r_i * V_i - (1-r_i) * F_i - K_i
EU_i^H  = r_i^H * V_i - (1-r_i^H) * F_i - H_i
W_i     = max(0, EU_i^AI - EU_i^alt)
P_i     = theta_i * W_i
```

For a required task use `EU_i^alt = EU_i^H`. If doing nothing yields zero, use `EU_i^alt = max(0, EU_i^H)`. A negative difference rules out a positive price and may rule out adoption even at zero. When H is the active outside option, the expression expands to

```text
W_i = max(0, H_i - K_i + (r_i - r_i^H) * (V_i + F_i))
```

The first term measures cost savings. The reliability premium is zero at parity and negative below the baseline. Holding other inputs fixed, an increase of **one percentage point** adds `0.01 × (V_i + F_i)` to the difference before clipping at zero.

For example, set `V=900, F=100, H=80, K=30, r_H=0.90`. Raising `r` from 0.90 to 0.91 raises the reliability premium from 0 to 10 and `W` from 50 to 60. At `theta=0.20`, the capturable price rises from 10 to 12.

### 2.4 Price Saturation

If pure autoregressive performance is capped:

```text
lim_{C->inf} r_i(C, 0, B) = r_bar_i < 1
```

then holding `B`, costs, payoffs, the active baseline H and the capture share fixed gives

```text
lim_{C->inf} W_i = max(0, H_i - K_i + (r_bar_i - r_i^H) * (V_i + F_i))
lim_{C->inf} P_i = theta_i * lim_{C->inf} W_i
```

This limit depends on the assumed response curve. Any reliability gain from governance must be weighed against its cost. Re-estimate mismatch, costs and alternatives across model generations.

---

## 3. Market Dynamics: Commoditization and the Hump Curve

### 3.1 Scarcity decay

Let `a_i(C)` measure reachability, `m_i` market penetration and `lambda_i` the scarcity decay coefficient in this chapter, all nonnegative. Estimate this coefficient separately from the mismatch coefficient in Chapter 2. For output valued for its relative scarcity, assume exponential decay. With H as the active alternative,

```text
S_i(C, m_i) = exp[-lambda_i * a_i(C) * m_i]
V_i(C, m_i) = V_i^0 * S_i(C, m_i)
W_i = max(0, H_i - K_i + (r_i - r_i^H) * (V_i^0 * S_i + F_i))
P_i = theta_i * W_i
```

Only success value is scaled by `S_i`. For internal savings, `lambda_i ≈ 0` may be appropriate. Competition can still affect the outside option.

### 3.2 Baseline drift

Include purchase, switching, operating and supervision costs in `H_ij` for each feasible alternative j.

```text
EU_ij = r_ij * V_i - (1-r_ij) * F_i - H_ij
EU_i^H = max_j EU_ij
```

Use the cost and success rate of the **same utility-maximizing alternative** for `H_i` and `r_i^H`. Comparing total costs alone works when success probabilities and payoffs are equal. Include zero if the task is optional. With `V=900, F=100`, an alternative costing 80 at 90% reliability has expected net utility 720, beating one costing 30 at 80% reliability (670).

### 3.3 Conditions for a hump

Drop the task subscript and fix `V^0` and `F`. On a differentiable interval with `W > 0` and the same alternative H active, take derivatives with respect to `C`. Include any induced change in penetration in `S'`.

```text
W' = H' - K' + (r' - r_H') * (V^0 * S + F) + (r - r_H) * V^0 * S'
P' = theta' * W + theta * W'
```

If abstention is active and `W > 0`, differentiate `EU^AI` directly. Wherever the raw difference is negative, `W = P = 0`. At clipping points and baseline switches, compare values and one-sided changes. A rising then falling price requires checking for a change from positive to negative slope in `P`. With constant positive `theta`, the sign of `W'` suffices.

Higher reliability than the baseline and falling scarcity alone do not imply a hump. For `C > 0` take

```text
t = C/(1+C),  r_H = 0.3,  r = r_H + 0.5t,  S = exp(-0.1t)
V^0 = 1,  F = H = K = 0
W = 0.5t * exp(-0.1t)
dW/dt = 0.5 * exp(-0.1t) * (1 - 0.1t) > 0
```

Since `0 < t < 1` increases with `C`, willingness to pay keeps rising. Price does too for a constant positive capture share.

---

## 4. The Maximum-Price Envelope

When `EU_i^alt >= 0`, first drop the nonnegative outside option and then the nonnegative expected failure loss to obtain two bounds.

```text
P_i = theta_i * max(0, EU_i^AI - EU_i^alt)
    <= max(0, theta_i * [r_i * V_i^0 * S_i - (1-r_i) * F_i - K_i])
    <= max(0, theta_i * [r_i * V_i^0 * S_i - K_i])
```

The first step can fail for a mandatory task whose best alternative has negative expected utility. A zero-value option to abstain guarantees the premise. Apply `theta_i` to the full positive difference, deducting `K_i` once inside the brackets.

In the Chapter 2 example, `EU^AI = 780` and `EU^alt = 720`, giving `P = 12`. The bounds are 156 and 157.8 respectively. Using the bound as a price estimate would substantially overstate capture.

Reliability, scarcity and cost affect the buyer’s gain. Proprietary data, customer workflows and validation capacity may affect bargaining shares. Estimating the size and direction of that effect requires separate evidence.

---

## 5. Industry Estimates

### 5.0 Scope and assumptions

These eight **hypothetical scenarios** use US dollars. Apart from the explicit software calculation, the price ranges are illustrative inputs for sensitivity analysis. They have no transaction-level calibration. Different billing units preclude direct ranking, and the scenarios cannot locate sectors on a price curve.

For a seat that substitutes for human labor, let `H_month` be monthly fully loaded labor cost and `rho` the realizable capacity share after rework. If saved capacity converts to equivalent savings and residual costs and reliability differences are negligible,

```text
W_seat ≈ rho * H_month
P_seat ≈ theta * rho * H_month
```

Use Chapter 2 when supervision, verification or failure risks matter. Avoid deducting costs already reflected in `rho`.

### 5.1 Software Development

| Parameter | Assumed range | What to check |
|---|---|---|
| `H_month` | $12,000–25,000 | Fully loaded cost of replaceable labor |
| `rho` | 20%–50% | Time saved after tests and review can be reallocated |
| `theta` | 5%–15% | In-house options, competition and bargaining power |

If the endpoints can occur together, monthly `W_seat` ranges from $2,400 to $12,500 and `P_seat` from $120 to $1,875. The earlier $100–1,500 range was a rough scenario. Compilers and tests may help both the vendor and its rivals. Rapid catch-up could erode the premium on completion tools. Testing for a second peak in multi-file agents would require time series of product prices and outcomes.

**Commercial games.** Approximate output by the weakest of seven normalized inputs. Express incremental benefits as non-overlapping expected amounts against the same alternative.

```text
Q ≈ min(engineering, art, design, story, IP, distribution, live_ops)
W_tool = max(0, ΔC_code_saving + ΔR_speed + ΔR_quality
                - ΔR_crowding - K_integration - K_governance - K_risk)
P_tool = theta * W_tool
```

Once engineering capacity exceeds the weakest other input, further improvements leave `Q` unchanged in this approximation. They may still reduce cost or time to release. Deduct only crowding losses outside the scarcity discount in `ΔR_crowding`. Where specification and state mismatch affect design and live operations, verify the tool’s contribution separately.

### 5.2 Legal Services

Assume a human alternative at $300–1,000 per hour. Price readily checked documents separately from litigation strategy if hidden state and hard-to-measure persuasion matter.

- Document review, due diligence or contract screening at $10–100 per batch.
- Workflow assistant at $100–1,000 per lawyer per month.
- A share `theta` near zero for litigation strategy if professionals retain judgment and responsibility.

Estimate review time and error costs. High `F_i` acts through the reliability gap and cannot determine bargaining share alone.

### 5.3 Healthcare

Assume fully loaded labor cost of $15,000–40,000 per month. Evaluate documentation and diagnosis separately. Missing observations may impair the latter, and the costs of errors differ.

- Documentation tools at $100–600 per clinician per month.
- Assistance embedded in devices or workflows at $1–20 per case.
- A share `theta` near zero for independent decisions if the tool’s contribution is difficult to attribute.

These assumptions let us vary oversight and accountability. Actual estimates need workflow-specific validation.

### 5.4 Finance

Assume analyst or risk-management labor at $15,000–50,000 per month. Compare three monthly per-seat scenarios to study reliability, data and scarcity.

- Compliance and risk at $200–1,000.
- Investment research assistant at $50–300.
- Systems bundled with proprietary data at $1,000–3,000.

If a signal’s excess return depends on limited use, assume faster scarcity decay. In Chapter 3, `V^0` stays fixed. As `m → 1` with finite `lambda * a(C)`, `S → exp(-lambda * a(C)) > 0`. Complete disappearance of the return requires an additional assumption.

### 5.5 Customer Support

Assume $3–15 per human-handled ticket and $0.30–2 per successful resolution. If payment requires resolution without reopening, multiply the outcome fee by the billable probability and add expected escalation, reopening and review costs to compare cost per incoming ticket.

Reliable low-cost rivals could compress the premium for common issues. Convergence to marginal token cost does not follow from this scenario.

### 5.6 Content and Marketing

Assume $50–2,000 for a human-produced piece. Consider three billing units.

- General writing tools at $10–50 per seat per month.
- Brand and distribution data systems at $500–5,000 per team per month.
- Individual pieces at $5–50 each.

If increased supply dilutes attention, reflect that effect in `S_i` once. Keep `V_i^0` fixed for the same shock. Measure production cost, reach and brand outcomes separately.

### 5.7 Education

Assume tutoring at $30–100 per hour and separately vary the value of replaceable services over $500–2,000 per month. Estimate the actual hours displaced independently.

- Consumer tutoring at $10–40 per student per month.
- Institutional purchases at $5–20 per student per month.

When long-run effects are hard to attribute, buyers may pay primarily for near-term measurable gains. Track learning outcomes and renewals to test this.

### 5.8 Research and Drug Discovery

Suppose shortening development by one year is worth `$10^7–10^8` on success, with long validation cycles and a high opportunity cost of error. Compare two contracts.

- Literature and hypothesis tools at $10,000–100,000 per lab per year.
- Collaboration tied to experimental validation with milestones and revenue sharing, assuming `$10^7–10^8` in nominal payouts on success.

Weight each milestone by its probability and discount for timing before comparing expected present values. Even at high `V_i`, the premium depends on a measurable `Δr`.

### 5.9 Cross-Industry Hypotheses

| Hypothesis | Evidence to collect |
|---|---|
| Common validators may improve reliability and accelerate rival catch-up | Success-rate gaps on matched tasks before and after adoption |
| High failure losses may amplify the value of reliability and increase review costs | Failure rates, realized losses, review time and liability allocation by option |
| Longer validation cycles may favor milestone payments | Validation times, contract terms, payments and renewals on comparable projects |
| Proprietary data, IP and delivery workflows may sustain a premium | Transaction prices, retention and total costs for standalone and bundled tools at matched quality and usage |

The ranges reflect assumptions. Test the hypotheses with independent data and report contrary findings too.

---

## 6. Tokens Are Search Budget, Not Value

### 6.1 Marginal net benefit

To decide whether a larger budget pays off, compare incremental benefits and costs under a common acceptance test. Approximate search budget by token count `T`, assume a constant unit price `c_T` and fix the success value and failure loss. `Value` is expected buyer utility after paying the given rates. Here `MROI` denotes marginal net benefit in currency per token.

```text
Value(T) = r_i(T) * V_i - [1-r_i(T)] * F_i
         - c_T * T - K_latency(T) - K_governance(T) - K_oscillation(T)

MROI(T) = (V_i + F_i) * dr_i/dT
        - c_T - dK_latency/dT - dK_governance/dT - dK_oscillation/dT
```

If `c_T > 0`, other marginal costs are nonnegative and `dr_i/dT → 0`, then `MROI` is eventually negative. A continuous curve that starts positive must pass through zero. One that starts negative may never cross. Bounded success probability alone does not imply a vanishing derivative.

For differentiable concave `Value(T)`, a nonpositive marginal benefit rules out gains from a larger budget. A discrete or nonconcave search may pay off only after a threshold. Compare expected net gains across feasible batch sizes in that case.

### 6.2 Repeated sampling

For task j, let `p_j` be the total probability of generating **any acceptable answer**. One specific answer can be rare even if many others qualify. Fix the model, prompt and decoding distribution and assume independent, identically distributed draws. The chance of at least one hit and its task average are

```text
hit_j(n) = 1 - (1-p_j)^n
hit(n)   = E_j[hit_j(n)]  ->  1 - pi_0    (n -> inf)
pi_0     = Pr_j(p_j = 0)
```

A fixed prompt alone does not guarantee independence. Shared randomness or adaptive sampling requires a separate estimate. At `p_j = 0.01`, the hit rates for 10 and 100 draws are about 9.56% and 63.40%. A tiny positive probability may yield few hits within budget. Only exact zeros contribute to `pi_0`.

Log whether any candidate passes, whether a passing one is selected conditional on a hit, and whether delivery succeeds. When candidates are missing, compare more draws with changing the candidate distribution. When good candidates are routinely overlooked, test whether a better validator improves ranking enough to justify its cost.

### 6.3 Measuring token yield

Useful token-yield metrics are therefore things like:

- `Delta r / 1M tokens`
- validated candidates per 1M tokens
- new rubrics, edge cases, state variables, or Governed Knowledge Objects (GKOs) found per 1M tokens
- human review time or rework reduced per 1M tokens

The common feature is that the numerator is a **verifiable state change**, not more text.

### 6.4 Router Arbitrage and Token Leverage

Consider a two-model workflow to compare with a single-model alternative.

```text
premium model:      compress intent, write architecture, produce specifications
low-price agent:    expand the specification into code, tests, edits, and retries
```

For each stage, convert input, output and caching charges to a blended per-token rate based on its actual call mix.

```text
T_I = intent tokens: planning, architecture, constraints, review standards
T_E = execution tokens: file reads, patches, tests, retries, logs
L   = T_E / T_I       token leverage ratio
p_I = price per intent token
p_E = price per execution token
```

The routed cost is:

```text
K_route = p_I * T_I + p_E * T_E + K_handoff + K_verification
        = T_I * (p_I + L * p_E) + K_handoff + K_verification
```

Let `G_route` be the expected net gain over the best alternative before the four costs above, with all other costs deducted. For a fixed route and usage with `T_I > 0`, the buyer’s total willingness to pay for planning, implied unit ceiling and vendor’s capturable unit price are

```text
W_I = max(0, G_route - L * p_E * T_I - K_handoff - K_verification)
p_I_max = W_I / T_I
p_I_capture = theta_I * p_I_max
```

For example, at `L = 100`, execution accounts for `100/101` of tokens. If `p_I = 100 p_E`, the two stages cost the same in token charges. Savings from cheaper execution depend on how reliability, retries and handoff costs change.

A planning model used for a few decisions may struggle to cover fixed costs. Execution sold per seat may face margin pressure as retries increase. Portable plans and acceptance tests may also change bargaining shares. Test bundling validation and delivery, caching, and shorter tool loops separately. Token leverage alone cannot predict migration or market equilibrium.

---

### 6.5 Summer 2026 pricing snapshot and subsequent updates

API figures below are US dollars per million tokens, with base input first and output second. Caching, special service tiers and tools are separate.

**Summer snapshot (2026-08-17 edition).** [OpenAI’s July 30, 2026 announcement](https://openai.com/index/advancing-the-price-performance-frontier-with-gpt-5-6/) reported GPT-5.6 Luna down 80% from `1 / 6` to `0.20 / 1.20` and Terra down 20% from `2.50 / 15` to `2 / 12`. Sol prices were unchanged in that update. ChatGPT and Codex subscription prices and quota budgets stayed the same while Terra and Luna consumed fewer credits.

The table separates Claude models in the summer draft from later releases, checked against [Anthropic’s standard API rates](https://platform.claude.com/docs/en/about-claude/pricing) on 2026-12-13. Comparing different versions does not identify a price change for a single model.

| Snapshot | Model | Base input | Output |
|---|---|---:|---:|
| Summer | Fable 5 | 10 | 50 |
| Summer | Opus 4.8, Opus 5 | 5 | 25 |
| Summer | Sonnet 5 | 2 | 10 |
| Later | Fable 5.1 | 10 | 50 |
| Later | Fable 5.2 | 8 | 40 |
| Later | Opus 5.5 | 4 | 20 |
| Later | Sonnet 5.5 | 2 | 10 |

**Plan terms.** [Anthropic’s November 9, 2026 guidance](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan) says the summer promotion applied only to Fable 5 and ended July 19 Pacific time. Under the standard terms described there, Max, Ultra, Team premium seats and legacy seat-based Enterprise premium seats included Fable 5, 5.1 and 5.2. Together they could consume up to 50% of the regular weekly allowance shared with other models. Pro and Team standard seats used metered usage credits. Standard seats on legacy seat-based Enterprise plans required the organization to enable credits. Usage-based Enterprise plans paid standard API rates. Temporary promotions are separate. Recheck plan terms at purchase.

**From rates to task cost.** Compare bills on the same task set, acceptance criteria and time horizon. For metered use, apply the rates for each call.

```text
K_usage = sum_calls[(p_in * x + p_out * y + p_read * c + sum_k p_write_k * w_k) / 10^6
                    + tool_fees]
cost_per_accepted_task = (K_usage + K_other) / N_accepted    (N_accepted > 0)
```

Count uncached input `x`, output `y`, cache reads `c` and cache writes `w_k` at each write rate k separately. Include every call, including retries, tool loops and failed tasks. Add tool fees only once. Include integration, handoffs, supervision and verification in `K_other`. For a subscription, use allocated fees plus actual overages without pricing included usage again at API rates. The formula allocates costs across accepted tasks. For `K_i` in Chapter 2, estimate expected cost per task started and exclude the fee being priced. If nothing passes, report total cost and zero deliveries.

These observations show that models can follow different pricing paths. They cannot establish reasons for customer migration, marginal costs by layer or the long-run order of price cuts. Evaluate open-weight alternatives by Chapter 3’s net-utility test after deployment and running costs.

---

## 7. State Oscillation in Self-Improving Agents

Thinking spends a finite budget on consequences that could change the next decision. An agent can explore more branches at substantial cost for a small gain. Even a fresh calculation over an existing draft can correct a mistake. Carrying duplicates, stale conclusions, and unverified guesses forward can also undo good decisions.

```text
z_{t+1} = A(z_t, critique_t, prompt_t) + epsilon_t
U_t = U(y_t; z_t, s)
```

An agent may cycle among plausible states. Check whether changes bring verifiable progress before counting them as waste.

```text
z_1 -> z_2 -> z_3 -> z_1 -> ...
```

With fixed tasks and evaluation criteria, one possible proxy for repeated rework is

```text
K_oscillation(T) = omega * Var(z_t | recent window)
                 + chi * ReversalRate(t)
                 + psi * UnvalidatedClaimGrowth(t)
```

Use variance only for a prespecified numerical state measure. Reversal rate tracks retractions of accepted decisions. Growth in unverified claims tracks extra review work. Calibrate weights against incremental losses, excluding token, latency, and governance costs already counted. Productive exploration can have high variance too.

**Whether to spend another round depends on its expected net contribution to delivery.** Compare a batch of exploration, filtering, and review with delivery now. Count corrections, regressions, and all incremental costs. Preserve constraints, counterexamples, provenance, and unresolved disagreements that can affect the choice. New observations and reusable control objects may help, but counting objects created per round does not measure task value.

---

## 8. Implications

### For Model Companies

- Report changes in delivery success per million tokens, validation rates and cost per accepted task.
- Test whether state matrices, external validators and revocable knowledge objects improve net utility on matched tasks.
- Compare standalone and bundled offerings to see whether the premium covers additional data, validation and delivery costs.
- Test outcome, seat or milestone fees against acceptance cycles and accountability.

### For Buyers

- Use your acceptance criteria to measure the reliability gap against the best alternative. Estimate failure losses, oversight and verification costs separately.
- Clarify who bears failure and rework costs. Compare cost per accepted task including failed attempts.
- Compare single-model and routed workflows on the same tasks, tracking handoffs, retries and escalations.

---

## 9. Conclusion

**Buyer willingness to pay depends on expected net gains over the best alternative.** When H is active, these split into cost savings and a reliability premium. The price a vendor can capture also depends on bargaining share.

```text
W_i = max(0, EU_i^AI - EU_i^alt)
    = max(0, H_i - K_i + (r_i - r_i^H) * (V_i^0 * S_i + F_i))    (EU_i^alt = EU_i^H)
P_i = theta_i * W_i
```

If buyers can abstain, the outside option is worth at least zero. The scarcity discount applies only to success value. Higher reliability, cheaper supervision or fewer retries can increase willingness to pay. Faster progress by competitors may narrow the advantage.

A price hump, durable premiums for proprietary data and the order of token price cuts each require independent evidence. The eight sector scenarios identify variables to measure. The historical snapshot records specific prices and plans. For procurement, compare the net utility of complete workflows under the same acceptance criteria.
