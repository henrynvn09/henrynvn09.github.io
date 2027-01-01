---
title: Deployment & Infra Topology
description: Map cloud regions, edge CDNs, load balancers, compute nodes, private subnets, and failover paths.
phase: testing-ops
order: 1
roles: [SWE]
diagramType: Deployment Topology
tags: [infrastructure, cloud, networking, devops, security]
tools: [Mermaid, Eraser.io, Cloudcraft]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/deployment-topology-light.svg" alt="Deployment & Infra Topology diagram" width="1472" height="316" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/deployment-topology-dark.svg" alt="Deployment & Infra Topology diagram" width="1472" height="316" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this in production readiness reviews to document public vs. private VPC subnets, load balancers, auto-scaling, and DB failover.

> **Skip when:** You're explaining application-level feature responsibilities rather than physical/cloud hosting — use a [C4 Architecture Diagram](#c4-architecture).
