---
title: API & Communication Pattern Trade-offs
shortTitle: APIs & Comms
step: "03"
description: Choose synchronous vs. asynchronous boundaries, transport protocols, auth models, and pagination before locking contracts.
decisionUnlocked: How clients and services talk (REST, gRPC, SSE, WebSockets, Queues), how auth is verified, and how lists paginate at scale.
order: 3
tags: [api, rest, grpc, graphql, websockets, sse, auth, jwt, pagination]
---

### Sync vs. Async Transport Matrix

| Pattern | Best For | Trade-off |
| :--- | :--- | :--- |
| **REST + JSON** | Public APIs, web/mobile CRUD, easy HTTP caching & debugging | Over/under-fetching on deeply nested UIs |
| **gRPC (Protobuf)** | Internal service-to-service RPC, strict schemas, low latency, streaming | Poor browser support without proxy; harder to inspect raw payloads |
| **GraphQL** | Complex multi-client UIs aggregating many entities in one round trip | Harder HTTP caching, N+1 resolver risk, query complexity limits needed |
| **SSE (Server-Sent Events)** | One-way live updates (LLM token streaming, notifications, build logs) | Unidirectional (server → client only) |
| **WebSockets** | Bi-directional low-latency apps (multiplayer collab, chat, live cursors) | Stateful connections complicate load balancing & deploys |
| **Queue / Event Bus** | Work taking `> 500 ms` (emails, webhooks, video/LLM jobs, billing sync) | Eventual consistency; requires idempotent consumers & DLQs |

### High-Leverage Contract Decisions

- **Sessions vs. JWT**: Prefer **opaque HttpOnly session cookies** (instant revocation, smaller payload) for browser apps; use **short-lived JWTs (5–15 min) + refresh tokens** for stateless service-to-service or mobile APIs.
- **Cursor vs. Offset Pagination**: Use **cursor/keyset pagination** (`WHERE id < cursor ORDER BY id DESC LIMIT 20`) for feeds and large tables—`OFFSET 100000` scans and discards 100k rows and skips items on concurrent inserts.
- **API Evolution**: Prefer **additive backwards-compatible changes** (new optional fields) over version bumps; only introduce `/v2` on breaking contract changes.

> **Rule of thumb:** If a user doesn't need the result in the HTTP response *right now*, push it onto a queue and return `202 Accepted`.
