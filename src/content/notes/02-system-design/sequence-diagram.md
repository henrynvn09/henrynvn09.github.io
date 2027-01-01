---
title: Sequence Diagram
description: Trace time-ordered messages, sync/async handoffs, and error paths between clients, services, and external APIs.
phase: system-design
order: 2
roles: [SWE, PM]
diagramType: Sequence Diagram
tags: [api, auth, webhooks, concurrency, protocol]
tools: [Mermaid, PlantUML, Sequencediagram.org]
---

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Web as Web Client
    participant API as Auth API
    participant Provider as OAuth Provider
    participant DB as PostgreSQL

    User->>Web: Click "Continue with GitHub"
    Web->>Provider: Redirect with state + PKCE
    Provider-->>Web: Callback with auth code
    Web->>API: POST /auth/callback (code)
    API->>Provider: Exchange code for access token
    Provider-->>API: User profile + token
    API->>DB: Upsert user & create session
    DB-->>API: Session ID
    API-->>Web: Set HttpOnly session cookie
```

## Use Cases

- **API & auth flows (SWE)**: Document OAuth handshakes, webhook retries, idempotency keys, and token refresh loops clearly.
- **Race condition hunting**: Expose timing gaps between async workers, cache invalidations, and database commits.
- **Frontend–backend contracts (SWE + PM)**: Align on loading states, optimistic updates, and failure responses before coding.
- **Third-party integrations**: Verify exact callback order and timeout expectations with payment or messaging providers.

> **Skip when:** There are 8+ services and no strict ordering — use a [C4 Architecture Diagram](/notes/02-system-design/c4-architecture) to avoid spaghetti lifelines.
