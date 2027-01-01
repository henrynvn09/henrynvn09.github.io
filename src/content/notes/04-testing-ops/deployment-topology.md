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
  <img class="diagram-img diagram-img-light" src="/diagrams/deployment-topology-light.svg" alt="Deployment & Infra Topology diagram" width="554" height="1030" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/deployment-topology-dark.svg" alt="Deployment & Infra Topology diagram" width="554" height="1030" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Production readiness & security reviews (SWE)**: Verify network boundaries (what is public vs. private VPC) and TLS termination points.
- **High-availability planning**: Spot single points of failure before traffic spikes or regional outages happen.
- **Cost & scaling discussions**: Map where compute, egress, and managed database spend live across tiers.
- **Disaster recovery drills**: Document primary-to-replica promotion and DNS failover paths.

> **Skip when:** You're explaining application-level feature responsibilities rather than physical/cloud hosting — use a [C4 Architecture Diagram](#c4-architecture).
