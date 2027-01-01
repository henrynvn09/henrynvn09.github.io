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

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/incident-response-swimlane-light.svg" alt="Incident Response Swimlane diagram" width="490" height="1397" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/incident-response-swimlane-dark.svg" alt="Incident Response Swimlane diagram" width="490" height="1397" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **SEV-1 / SEV-2 playbooks (SWE + PM)**: Eliminate confusion at 3 AM by separating technical mitigation from customer communication.
- **Cross-team handoffs**: Visualize ownership boundaries between Support, SRE, Backend, and Product during escalations.
- **Game days & onboarding**: Walk new on-call engineers through escalation paths before their first rotation.
- **Postmortem reviews**: Spot handoff delays (e.g., 40 minutes between detection and status-page update).

> **Skip when:** Only one person or service executes the steps with no role handoffs — use a plain [Flowchart](#flowchart-decision-tree).
