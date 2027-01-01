---
title: Request Lifecycle & Observability
description: Trace how a single request propagates trace IDs, logs, metrics, and spans across services so latency bottlenecks stand out.
phase: testing-ops
order: 2
roles: [SWE]
diagramType: Observability Trace Flow
tags: [observability, tracing, opentelemetry, latency, monitoring]
tools: [Mermaid, OpenTelemetry, Grafana, Honeycomb]
---

```mermaid
sequenceDiagram
    participant Client
    participant Gateway as Edge Gateway
    participant Service as Order Service
    participant DB as Postgres
    participant OTel as OTel Collector

    Client->>Gateway: POST /orders
    Note over Gateway: Inject traceparent ID
    Gateway->>Service: Forward + traceparent (12ms)
    Service->>DB: INSERT order (38ms)
    DB-->>Service: 201 Created
    Service-->>Gateway: 201 JSON (54ms)
    Gateway-->>Client: 201 Response (68ms)

    Gateway--)OTel: Span: gateway.http
    Service--)OTel: Span: order.create + structured log
    DB--)OTel: Span: sql.insert
```

## Use Cases

- **Latency & p99 debugging (SWE)**: Clarify where time is spent (TLS, gateway, app serialization, DB locks) across distributed hops.
- **Telemetry design**: Standardize `traceparent` header propagation and span naming before instrumenting microservices.
- **SLI / SLO definition (SWE + PM)**: Anchor availability and latency budgets to exact measurement points (client vs. edge vs. origin).
- **Load testing reviews**: Compare expected span timings against staging stress-test traces.

> **Skip when:** You only need static infrastructure wiring without per-request timing — use a [Deployment Topology](/notes/04-testing-ops/deployment-topology).
