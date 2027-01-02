---
title: ADR & RFC Decision Template
shortTitle: ADR / RFC Template
step: "05"
description: A lightweight, copyable framework for recording architectural trade-offs, reversibility, and rollout plans before writing code.
decisionUnlocked: Whether a decision is a reversible two-way door (ship fast) or an irreversible one-way door (write an ADR and review trade-offs).
order: 5
tags: [adr, rfc, design-doc, tradeoffs, architecture, template]
---

### One-Way vs. Two-Way Doors

- **Two-way door (reversible)**: Internal module refactor, UI library choice, adding a cache TTL → decide fast in a PR, don't over-document.
- **One-way door (expensive to undo)**: Primary database schema, public API contract, auth model, multi-tenant isolation, vendor lock-in → write a 1-page ADR/RFC first.

### Copyable 1-Page ADR / RFC Template

```markdown
# ADR-001: <Short Decision Title>
Status: Proposed | Accepted | Superseded
Date: YYYY-MM-DD

## 1. Context & Constraints
- What problem are we solving and why now?
- Hard constraints: latency budget (p99), peak QPS, data size, compliance, team size.

## 2. Goals & Non-Goals
- Goals: what this design MUST achieve.
- Non-Goals: what we are explicitly NOT solving in this iteration.

## 3. Options Considered
| Option | Pros | Cons / Risks | Reversibility |
| :--- | :--- | :--- | :--- |
| Option A (Chosen) | ... | ... | Medium |
| Option B | ... | ... | Low |
| Do Nothing | Zero effort | Fails at 10× load | High |

## 4. Decision & Architecture
- Chosen option and why its trade-offs fit our constraints best.
- Link to C4 / Sequence / ERD diagram.

## 5. Rollout, Observability & Rollback
- Migration / feature-flag / canary steps.
- Key metrics & alerts that prove it's healthy.
- Exact rollback trigger and recovery path if it breaks.
```

> **Rule of thumb:** The best section of any ADR is **Options Considered + Non-Goals**—future engineers need to know *why* you rejected the obvious alternative.
