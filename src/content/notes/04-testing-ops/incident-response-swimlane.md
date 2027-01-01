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

**When to use:** Use this in on-call runbooks to clarify exact handoffs between mitigation, incident command, and status-page updates during an outage.

> **Skip when:** Only one person or service executes the steps with no role handoffs — use a plain [Flowchart](#flowchart-decision-tree).
