---
title: Database & Storage Decision Matrix
shortTitle: Storage Matrix
step: "02"
description: Pick the right datastore, consistency model, and indexing strategy based on access patterns rather than hype.
decisionUnlocked: Which database or storage engine to pick, when to stay on Postgres, and what isolation level your writes require.
order: 2
tags: [database, postgres, redis, s3, kafka, clickhouse, opensearch, acid]
---

### Datastore Selection Matrix

| Store | Best For | Avoid For |
| :--- | :--- | :--- |
| **PostgreSQL** | Default primary DB: relational data, ACID transactions, JSONB, moderate full-text & vector (`pgvector`) | High-ingest time-series/analytics (100k+ events/s), multi-region active-active writes |
| **Redis / Valkey** | Hot caches, rate limiters, distributed locks, short-lived sessions, leaderboards | Durable source of truth, large datasets exceeding RAM budget |
| **S3 / R2 (Object Store)** | Blobs, images, video, backups, Parquet data lake files (cheap, 11×9s durability) | Low-latency random small updates, relational queries |
| **Kafka / SQS / PubSub** | Decoupling async workers, buffering traffic spikes, replayable event streams | Synchronous request/response APIs, ad-hoc querying |
| **OpenSearch / Meilisearch** | Typo-tolerant full-text search, faceted filtering, log search | Primary system of record (always treat as a derived index) |
| **ClickHouse / BigQuery** | Billions of append-only analytics rows, fast `GROUP BY` aggregations & funnels | Frequent single-row `UPDATE`/`DELETE` OLTP workloads |

### SQL Isolation Levels (Quick Decision Guide)

| Level | Prevents | When to Use |
| :--- | :--- | :--- |
| **Read Committed** *(Postgres default)* | Dirty reads | 90% of CRUD endpoints |
| **Repeatable Read** | Non-repeatable reads, snapshot inconsistency | Multi-query reports, consistent exports |
| **Serializable** *(or `SELECT ... FOR UPDATE`)* | Write skew, double-spend races | Balances, inventory reservation, seat booking |

> **Default stance:** Start with **PostgreSQL + S3/R2**. Add Redis only when p95 latency or DB CPU proves a hot read/rate-limit bottleneck; add ClickHouse/OpenSearch only as derived read stores.
