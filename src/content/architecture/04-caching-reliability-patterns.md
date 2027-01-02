---
title: Caching, Consistency & Reliability Patterns
shortTitle: Caching & Reliability
step: "04"
description: Keep latency predictable and prevent cascading outages when dependencies slow down, time out, or fail.
decisionUnlocked: How to cache safely without stale-data bugs, retry without DDoSing yourself, and survive downstream outages.
order: 4
tags: [caching, consistency, idempotency, retries, circuit-breaker, rate-limiting, cap]
---

### Caching Patterns

| Pattern | How It Works | Watch Out For |
| :--- | :--- | :--- |
| **Cache-Aside** *(default)* | App checks cache → on miss reads DB & populates cache with TTL | **Cache stampede** on popular key expiry (fix with singleflight/mutex or jittered TTL) |
| **Write-Through** | App writes cache + DB synchronously | Higher write latency; caches cold data nobody reads |
| **Write-Behind (Write-Back)** | Write to cache, flush to DB async | Risk of data loss if cache node crashes before flush |
| **CDN / HTTP `Cache-Control`** | Cache at edge (`s-maxage`, `stale-while-revalidate`) | Never cache personalized responses without `Vary` or private scope |

### Reliability Primitives (Must-Haves on External Calls)

- **Timeouts everywhere**: Always set explicit connect + read timeouts. A missing timeout turns a slow dependency into thread/connection exhaustion.
- **Idempotency keys**: Require a client-generated `Idempotency-Key` header on every mutating payment/order/webhook endpoint so retries never double-charge.
- **Retries with exponential backoff + jitter**: Retry only transient errors (`429`, `502`, `503`, `504`, network resets)—never `400`/`401`/`404`. Add random jitter to avoid thundering herds.
- **Circuit breaker**: Trip open when downstream error rate spikes so callers fail fast with a fallback instead of piling up timeouts.
- **Rate limiting**: Use **Token Bucket** (allows short bursts) or **Sliding Window** at the API gateway keyed by user/API key + IP.
- **CAP / PACELC lens**: During a network partition, choose **CP** (reject writes to preserve correctness, e.g. ledger/inventory) or **AP** (serve slightly stale data, e.g. feeds/profiles). In normal operation, decide the **Latency vs. Consistency** trade-off explicitly.

> **Rule of thumb:** Assume every network call can fail, hang, or execute twice—design for timeouts, idempotency, and graceful degradation from day one.
