---
title: Testing Pyramid & Strategy
description: Balance fast unit tests, service integration/contract tests, and high-confidence end-to-end tests across your suite.
phase: testing-ops
order: 5
roles: [SWE, PM]
diagramType: Testing Pyramid
tags: [testing, qa, unit-tests, integration, e2e, quality]
tools: [Vitest, Playwright, Excalidraw]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/testing-pyramid-light.svg" alt="Testing Pyramid diagram" width="680" height="340" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/testing-pyramid-dark.svg" alt="Testing Pyramid diagram" width="680" height="340" loading="lazy" decoding="async" />
</figure>

**When to use:** Use this when setting team test standards to keep suites fast and reliable (heavy unit/integration base, lean critical-path E2E).

> **Skip when:** You're mapping the exact steps of a CI workflow execution — use a [CI/CD Release Pipeline](#ci-cd-pipeline).
