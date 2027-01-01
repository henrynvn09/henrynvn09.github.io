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

## Use Cases

- **System design RFCs & interviews (SWE)**: Clearly lay out ingress, TLS termination, gateway routing (`/users`, `/orders`, `/search`), and per-service storage.
- **Security & rate-limit placement**: Decide what runs at the Edge WAF vs. API Gateway vs. individual backend services.
- **Latency budgeting**: Count network hops and caching layers between the client and database.
- **Multi-service API migration**: Plan Strangler Fig routing rules when moving endpoints off a monolith.

> **Skip when:** You need cloud VPC subnets, availability zones, and failover replicas — use a [Deployment & Infra Topology](#deployment-topology).
