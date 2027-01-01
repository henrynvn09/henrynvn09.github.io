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

## Use Cases

- **Test strategy alignment (SWE + QA)**: Prevent the "ice-cream cone" anti-pattern (too many flaky, slow E2E tests and too few fast unit/integration tests).
- **Release confidence planning (PM + SWE)**: Agree on which critical user journeys (signup, checkout, billing) warrant full browser E2E coverage.
- **CI flake triage**: Decide which slow browser checks can be pushed down into deterministic API integration or unit tests.
- **Engineering standards**: Set clear expectations in RFCs for what test layers every new feature requires.

> **Skip when:** You're mapping the exact steps of a CI workflow execution — use a [CI/CD Release Pipeline](#ci-cd-pipeline).
