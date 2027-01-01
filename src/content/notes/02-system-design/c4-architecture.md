---
title: C4 Architecture Diagram
description: Communicate system boundaries, core containers (apps, APIs, databases), and external dependencies at the right zoom level.
phase: system-design
order: 1
roles: [SWE, PM]
diagramType: System Architecture (C4)
tags: [architecture, c4, system-design, microservices, containers]
tools: [Mermaid, Structurizr, Excalidraw]
---

```mermaid
flowchart TB
    User["User<br/>(Browser / Mobile)"]

    subgraph Platform["Product Platform Boundary"]
        Web["Web App<br/>(Next.js / Astro)"]
        API["Core API<br/>(Go / REST)"]
        Worker["Async Worker<br/>(Queue Consumer)"]
        DB[("Primary DB<br/>(PostgreSQL)")]
        Queue[["Job Queue<br/>(Redis / SQS)"]]
    end

    Stripe["Stripe API<br/>(Billing)"]
    S3[("Object Storage<br/>(S3 / R2)")]

    User -->|HTTPS| Web
    Web -->|JSON / REST| API
    API -->|Reads & Writes| DB
    API -->|Enqueue jobs| Queue
    Worker -->|Consume| Queue
    Worker -->|Write artifacts| S3
    API -->|Webhooks & Checkout| Stripe
```

## Use Cases

- **Design docs & RFCs (SWE)**: Establish a shared mental model of every service, data store, and third-party integration in one frame.
- **Onboarding new engineers**: Answer "where does this code live and what talks to what?" in 60 seconds.
- **PM / Engineering kickoff**: Clarify which external dependencies (Stripe, Auth0, LLMs) introduce cost, latency, or vendor risk.
- **Zooming by audience**: Show **Context** (boxes = systems) to PMs/leadership, and **Container/Component** level to engineers.

> **Skip when:** You need to show the exact step-by-step timing or order of calls across services — use a [Sequence Diagram](/notes/02-system-design/sequence-diagram).
