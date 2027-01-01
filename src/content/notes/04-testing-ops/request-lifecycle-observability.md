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

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/request-lifecycle-observability-light.svg" alt="Request Lifecycle & Observability diagram" width="1209" height="671" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/request-lifecycle-observability-dark.svg" alt="Request Lifecycle & Observability diagram" width="1209" height="671" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **Latency & p99 debugging (SWE)**: Clarify where time is spent (TLS, gateway, app serialization, DB locks) across distributed hops.
- **Telemetry design**: Standardize `traceparent` header propagation and span naming before instrumenting microservices.
- **SLI / SLO definition (SWE + PM)**: Anchor availability and latency budgets to exact measurement points (client vs. edge vs. origin).
- **Load testing reviews**: Compare expected span timings against staging stress-test traces.

> **Skip when:** You only need static infrastructure wiring without per-request timing — use a [Deployment Topology](#deployment-topology).
