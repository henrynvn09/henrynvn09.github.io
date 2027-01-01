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

**When to use:** Use this for ETL, streaming, or multi-stage async jobs to trace data lineage and see what breaks downstream when a stage fails.

> **Skip when:** Steps loop back on themselves or rely on interactive human decisions — use a [State Machine](#state-machine) or [Flowchart](#flowchart-decision-tree).
