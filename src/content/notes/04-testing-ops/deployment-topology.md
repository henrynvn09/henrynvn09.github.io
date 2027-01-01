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

```mermaid
flowchart TB
    Users(["Global Users"]) --> CDN["Edge CDN + WAF<br/>(Cloudflare)"]
    CDN --> LB["Application Load Balancer"]

    subgraph VPC["Private VPC (us-west-2)"]
        subgraph AppTier["Stateless Compute (Auto-Scaling)"]
            Pod1["API Instance A"]
            Pod2["API Instance B"]
        end
        subgraph DataTier["Private Data Subnet"]
            Cache[("Redis Cache")]
            Primary[("Postgres Primary")]
            Replica[("Read Replica")]
        end
    end

    LB --> Pod1 & Pod2
    Pod1 & Pod2 --> Cache
    Pod1 & Pod2 --> Primary
    Pod1 & Pod2 -. Read-only .-> Replica
    Primary ==>|WAL Replication| Replica
```

## Use Cases

- **Production readiness & security reviews (SWE)**: Verify network boundaries (what is public vs. private VPC) and TLS termination points.
- **High-availability planning**: Spot single points of failure before traffic spikes or regional outages happen.
- **Cost & scaling discussions**: Map where compute, egress, and managed database spend live across tiers.
- **Disaster recovery drills**: Document primary-to-replica promotion and DNS failover paths.

> **Skip when:** You're explaining application-level feature responsibilities rather than physical/cloud hosting — use a [C4 Architecture Diagram](/notes/02-system-design/c4-architecture).
