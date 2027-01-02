---
title: Back-of-the-Envelope Numbers & Latency
shortTitle: Capacity & Latency
step: "01"
description: Order-of-magnitude latency, throughput, and storage ceilings to test whether you actually need caching, queues, or distributed systems.
decisionUnlocked: Whether a single Postgres + API box handles your load effortlessly, or where you genuinely need caching, async queues, or sharding.
order: 1
tags: [latency, capacity, qps, estimation, scaling, performance]
---

### Latency Ladder (Orders of Magnitude)

| Operation | Typical Latency | Takeaway |
| :--- | :--- | :--- |
| L1 / L2 CPU cache | `0.5 – 7 ns` | Free |
| Main memory (RAM) read | `~100 ns` | In-process caches beat every network hop |
| Local NVMe SSD random read | `~100 µs` | Fast, durable local storage |
| Redis / Memcached (same AZ) | `0.3 – 1 ms` | 10–50× faster than complex SQL joins |
| Postgres indexed query (same AZ) | `1 – 10 ms` | Watch out for N+1 queries (100 × 3ms = 300ms) |
| Same-region service-to-service RPC | `1 – 5 ms` | Chatty microservices destroy p99 latency |
| Cross-region RTT (US West ↔ US East) | `65 – 85 ms` | Never make sequential cross-region DB calls |
| Cross-continent RTT (US ↔ Europe) | `120 – 160 ms` | Push static assets & reads to Edge CDN |

### Single-Box Rules of Thumb (Before Over-Engineering)

- **1 day** = `86,400 s ≈ 10⁵ s` · **1 month** ≈ `2.5 × 10⁶ s` · **1M req/day** ≈ `12 QPS` average (`~35–60 QPS` peak).
- **Single well-indexed Postgres instance**: comfortably handles `1,000 – 10,000+ QPS` reads and `1,000 – 3,000 QPS` writes, plus multi-TB tables with partitioning.
- **Single Redis node**: `50,000 – 100,000+ ops/sec`, memory-bound (`10M` small keys ≈ `1–2 GB` RAM).
- **1 KB JSON payload × 1M records** = `1 GB` (10× smaller with gzip/zstd).

> **Rule of thumb:** Always calculate peak QPS (`3–5×` average) and data size over 3 years first. Most products never outgrow one Postgres + Redis + object storage + CDN.
