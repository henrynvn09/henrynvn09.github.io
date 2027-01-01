---
title: Data Flow Diagram (DFD)
description: Trace how data enters from external entities, gets transformed by processes, and is read from or written to data stores.
phase: system-design
order: 5
roles: [SWE, PM]
diagramType: Data Flow Diagram (DFD)
tags: [dfd, data-flow, security, threat-modeling, privacy, pii]
tools: [Visual Paradigm, Lucidchart, Excalidraw]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/data-flow-diagram-light.svg" alt="Data Flow Diagram (DFD)" width="1712" height="297" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/data-flow-diagram-dark.svg" alt="Data Flow Diagram (DFD)" width="1712" height="297" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **System input/output clarity (SWE)**: Separate *External Entities* (users, third parties), *Processes* (numbered transforms), and *Data Stores* cleanly.
- **STRIDE threat modeling & security reviews**: Draw trust boundaries across data flows to spot unencrypted PII, injection points, or privilege escalations.
- **Privacy & compliance audits (PM + Legal + SWE)**: Map exactly where user data enters, where it is stored, and what services consume it for GDPR/SOC2.
- **Legacy system modernization**: Document undocumented business data flows before splitting a monolith or migrating databases.

> **Skip when:** You need to show conditional branching (`if/else`) or execution order — use a [Flowchart](#flowchart-decision-tree) or [Sequence Diagram](#sequence-diagram).
