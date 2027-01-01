---
title: CI/CD Release Pipeline
description: Document automated build, test, staging, canary rollout, and rollback gates from Git push to production.
phase: testing-ops
order: 4
roles: [SWE, PM]
diagramType: CI/CD Pipeline
tags: [ci-cd, devops, github-actions, canary, deployment, rollback]
tools: [GitHub Actions, Buildkite, ArgoCD]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/ci-cd-pipeline-light.svg" alt="CI/CD Release Pipeline diagram" width="1421" height="220" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/ci-cd-pipeline-dark.svg" alt="CI/CD Release Pipeline diagram" width="1421" height="220" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this to map automated lint, test, staging, canary rollout, and rollback gates from Git push to production.

> **Skip when:** You're documenting Git branching conventions (feature/hotfix merges) rather than build/deploy stages — use a [Git Branching Strategy](#git-branching-graph).
