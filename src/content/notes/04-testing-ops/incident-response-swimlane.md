---
title: Incident Response Swimlane
description: Clarify who does what — On-Call SWE, Incident Commander, and PM/Comms — during a live production outage.
phase: testing-ops
order: 3
roles: [SWE, PM]
diagramType: Swimlane Runbook
tags: [incident, on-call, sev1, runbook, sre, comms]
tools: [Mermaid, PagerDuty, Notion]
---

```mermaid
flowchart TB
    subgraph OnCall["On-Call SWE"]
        direction LR
        A1["Alert Fires"] --> A2["Ack & Assess"] --> A3["Rollback / Flag Off"] --> A4["Verify Recovery"]
    end

    subgraph IC["Incident Commander"]
        direction LR
        B1["Declare SEV-1"] --> B2["Coordinate Bridge"] --> B3["All-Clear & Postmortem"]
    end

    subgraph Comms["PM / Comms Lead"]
        direction LR
        C1["Post Status Page"] --> C2["Update Customers"] --> C3["Publish Resolution"]
    end

    A2 --> B1
    B1 --> C1
    A3 -. Status .-> B2
    A4 --> B3
    B3 --> C3
```

## Use Cases

- **SEV-1 / SEV-2 playbooks (SWE + PM)**: Eliminate confusion at 3 AM by separating technical mitigation from customer communication.
- **Cross-team handoffs**: Visualize ownership boundaries between Support, SRE, Backend, and Product during escalations.
- **Game days & onboarding**: Walk new on-call engineers through escalation paths before their first rotation.
- **Postmortem reviews**: Spot handoff delays (e.g., 40 minutes between detection and status-page update).

> **Skip when:** Only one person or service executes the steps with no role handoffs — use a plain [Flowchart](/notes/03-implementation/flowchart-decision-tree).
