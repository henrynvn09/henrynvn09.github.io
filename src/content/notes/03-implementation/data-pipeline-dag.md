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

```mermaid
flowchart LR
    App["App Events<br/>(SDK / API)"] --> Kafka[["Kafka Topic<br/>raw_events"]]
    DB[("Postgres CDC")] --> Kafka
    Kafka --> Clean["Stream Normalizer<br/>(Dedup + Validate)"]
    Clean --> Lake[("Raw Lake<br/>Parquet / S3")]
    Clean --> Realtime["Metrics Aggregator"]
    Lake --> DBT["Nightly Warehouse<br/>Transforms (dbt)"]
    DBT --> BI["Product Dashboards"]
    Realtime --> Alerts["Anomaly Alerts"]
```

## Use Cases

- **ETL & analytics pipelines (SWE / Data)**: Trace lineage from raw source tables to business dashboards and ML features.
- **Build & CI job orchestration**: Visualize parallel stages, artifact caching, and fan-in gates in GitHub Actions or Bazel.
- **Media / LLM processing workflows**: Document multi-stage async jobs (upload → transcode/transcribe → embed → index).
- **Backfill & failure impact analysis**: Immediately see which downstream datasets go stale if an upstream job fails.

> **Skip when:** Steps loop back on themselves or rely on interactive human decisions — use a [State Machine](/notes/02-system-design/state-machine) or [Flowchart](/notes/03-implementation/flowchart-decision-tree).
