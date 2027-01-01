---
title: Data Pipeline & DAG
description: Show how raw events or files flow through ingestion, transformation, fan-out jobs, and downstream sinks without cycles.
phase: implementation
order: 4
roles: [SWE]
diagramType: Directed Acyclic Graph (DAG)
tags: [etl, data, streaming, dag, analytics, batch]
tools: [Mermaid, dbt, Airflow, Dagster]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/data-pipeline-dag-light.svg" alt="Data Pipeline & DAG diagram" width="1317" height="236" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/data-pipeline-dag-dark.svg" alt="Data Pipeline & DAG diagram" width="1317" height="236" loading="lazy" decoding="async" />
</figure>

## Use Cases

- **ETL & analytics pipelines (SWE / Data)**: Trace lineage from raw source tables to business dashboards and ML features.
- **Build & CI job orchestration**: Visualize parallel stages, artifact caching, and fan-in gates in GitHub Actions or Bazel.
- **Media / LLM processing workflows**: Document multi-stage async jobs (upload → transcode/transcribe → embed → index).
- **Backfill & failure impact analysis**: Immediately see which downstream datasets go stale if an upstream job fails.

> **Skip when:** Steps loop back on themselves or rely on interactive human decisions — use a [State Machine](#state-machine) or [Flowchart](#flowchart-decision-tree).
