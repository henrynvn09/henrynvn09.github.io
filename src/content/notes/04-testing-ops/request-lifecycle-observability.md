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

**When to use:** Use this when debugging p99 latency or adding OpenTelemetry to trace `traceparent` spans and logs across every service hop.

> **Skip when:** You only need static infrastructure wiring without per-request timing — use a [Deployment Topology](#deployment-topology).
