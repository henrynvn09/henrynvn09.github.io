# henrynvn09.github.io

Personal knowledge notes (SWE & PM diagram cheat-sheets organized by SDLC phase) and GitHub projects showcase, built with Astro and Tailwind CSS, using pure pre-rendered static SVG diagrams for instant zero-JS rendering on GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Adding a New Diagram Note

1. Add your light/dark SVG (or PNG/WebP) diagram images into `public/diagrams/`.
2. Create a Markdown file inside `src/content/notes/<phase>/`:

```markdown
---
title: My Diagram
description: One-line summary of when this diagram shines.
phase: system-design # discovery | system-design | implementation | testing-ops | retrospective
order: 5
roles: [SWE, PM]
diagramType: Diagram Name
tags: [architecture]
tools: [Excalidraw, Mermaid]
---

<figure class="diagram-figure">
  <img class="diagram-img diagram-img-light" src="/diagrams/my-diagram-light.svg" alt="My Diagram" loading="lazy" decoding="async" />
  <img class="diagram-img diagram-img-dark" src="/diagrams/my-diagram-dark.svg" alt="My Diagram" loading="lazy" decoding="async" />
</figure>

## Use Cases
- Bullet 1
```

## Customizing GitHub Projects

Public repositories for `henrynvn09` are fetched automatically at build time (and refreshed weekly via GitHub Actions). To feature a repo, add custom tags, opt in a custom fork, hide a repo, or attach a write-up, create `src/content/projects/<repo-name>.md`:

```markdown
---
repo: exact-repo-name
title: Custom Display Title
summary: Custom concise description.
featured: true
includeFork: false
hidden: false
order: 1
tags: [go, systems]
---

Optional Markdown write-up.
```
