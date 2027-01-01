---
title: Entity-Relationship Diagram (ERD)
description: Define database tables, primary/foreign keys, and cardinality (1-to-1, 1-to-many, many-to-many) before writing migrations.
phase: system-design
order: 3
roles: [SWE]
diagramType: Entity-Relationship Diagram
tags: [database, sql, schema, data-modeling, postgres]
tools: [Mermaid, dbdiagram.io, Drizzle Studio]
---

```mermaid
erDiagram
    USER ||--o{ WORKSPACE_MEMBER : belongs_to
    WORKSPACE ||--o{ WORKSPACE_MEMBER : has
    WORKSPACE ||--o{ PROJECT : owns
    PROJECT ||--o{ ISSUE : contains
    USER ||--o{ ISSUE : assigned_to

    USER {
        uuid id PK
        string email UK
        string name
        timestamp created_at
    }
    WORKSPACE {
        uuid id PK
        string slug UK
        string plan
    }
    PROJECT {
        uuid id PK
        uuid workspace_id FK
        string key
    }
    ISSUE {
        uuid id PK
        uuid project_id FK
        uuid assignee_id FK
        string status
    }
```

## Use Cases

- **Schema design reviews (SWE)**: Catch missing join tables, bad foreign keys, or accidental N+1 query shapes before migrating production.
- **Multi-tenant modeling**: Make ownership boundaries (`workspace_id` / `org_id`) explicit so row-level isolation is airtight.
- **Shared domain vocabulary (SWE + PM)**: Clarify whether a user can belong to multiple workspaces or an issue can have multiple assignees.
- **Analytics & warehousing**: Document fact/dimension table joins for downstream BI queries.

> **Skip when:** You're modeling in-memory object methods and interfaces rather than persisted tables — use a [Class & Domain Model](/notes/03-implementation/class-domain-diagram).
