---
title: Class & Domain Model
description: Sketch module interfaces, domain entities, composition, and dependency direction before writing core abstractions.
phase: implementation
order: 2
roles: [SWE]
diagramType: Class Diagram
tags: [oop, interfaces, domain-model, architecture, typescript]
tools: [Mermaid, PlantUML]
---

```mermaid
classDiagram
    class NotificationService {
        -Channel[] channels
        +notify(userId, payload) Promise~void~
    }
    class Channel {
        <<interface>>
        +send(recipient, message) Promise~Result~
    }
    class EmailChannel {
        -SmtpClient client
        +send(recipient, message) Promise~Result~
    }
    class PushChannel {
        -FcmClient client
        +send(recipient, message) Promise~Result~
    }

    NotificationService --> Channel : dispatches via
    Channel <|.. EmailChannel : implements
    Channel <|.. PushChannel : implements
```

## Use Cases

- **Interface & plugin design (SWE)**: Validate dependency inversion (e.g., `NotificationService` depending on `Channel`, not concrete providers).
- **Refactoring tightly coupled modules**: Spot circular dependencies or "god classes" before moving files around.
- **SDK & public API design**: Review method signatures, return types, and composition hierarchy with reviewers early.
- **DDD / bounded contexts**: Show aggregate roots and value objects without tying them to SQL column details.

> **Skip when:** You're designing physical database tables and foreign keys — use an [Entity-Relationship Diagram](/notes/02-system-design/entity-relationship-diagram).
