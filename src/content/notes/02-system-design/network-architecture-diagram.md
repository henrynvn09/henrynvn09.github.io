---
title: API & Network Request Architecture
description: Map the edge-to-origin path — DNS, CDN/WAF, API Gateway, auth/rate-limiting, service routing, and backing data stores.
phase: system-design
order: 8
roles: [SWE]
diagramType: Network Architecture
tags: [api-gateway, networking, cdn, routing, system-design, microservices]
tools: [Excalidraw, Eraser.io, Lucidchart]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/network-architecture-diagram-light.svg" alt="API & Network Request Architecture diagram" width="1302" height="320" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/network-architecture-diagram-dark.svg" alt="API & Network Request Architecture diagram" width="1302" height="320" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this in system design RFCs to map DNS, CDN/WAF, API gateway auth/rate-limiting, service routing, and backing stores.

> **Skip when:** You need cloud VPC subnets, availability zones, and failover replicas — use a [Deployment & Infra Topology](#deployment-topology).
