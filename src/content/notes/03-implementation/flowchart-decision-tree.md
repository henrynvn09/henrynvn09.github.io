---
title: Flowchart & Decision Tree
description: Map branching conditionals, validation checks, retries, and fallback paths step by step.
phase: implementation
order: 1
roles: [SWE, PM]
diagramType: Flowchart
tags: [logic, branching, rules, permissions, algorithm]
tools: [Mermaid, Excalidraw, Lucidchart]
---

```mermaid
flowchart TD
    Start(["Incoming API Request"]) --> Auth{"Valid JWT?"}
    Auth -- No --> R401["Return 401 Unauthorized"]
    Auth -- Yes --> Rate{"Under Rate Limit?"}
    Rate -- No --> R429["Return 429 + Retry-After"]
    Rate -- Yes --> Cache{"Cache Hit?"}
    Cache -- Yes --> Fast["Return Cached Payload"]
    Cache -- No --> Query["Query DB & Hydrate Cache"] --> OK["Return 200 OK"]
```

## Use Cases

- **Complex business rules (PM + SWE)**: Document pricing tiers, eligibility checks, permission guards, or feature-flag rollouts unambiguously.
- **Debugging & edge-case checks (SWE)**: Trace every branch of middleware, auth validation, or retry backoff before implementing.
- **Support escalation trees**: Give support or on-call responders a clear yes/no path to diagnose user issues.
- **PR explanations**: Attach a small flowchart in a pull request description when refactoring tangled `if/else` logic.

> **Skip when:** Multiple services exchange messages back and forth over time — use a [Sequence Diagram](/notes/02-system-design/sequence-diagram).
