# henrynvn09.github.io

Personal knowledge notes (SWE & PM diagram cheat-sheets organized by SDLC phase) and GitHub projects showcase, built with Astro, Tailwind CSS, and Mermaid, and deployed for free via GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Adding a New Diagram Note

Create a Markdown file inside `src/content/notes/<phase>/`:

```markdown
---
title: My Diagram
description: One-line summary of when this diagram shines.
phase: system-design # discovery | system-design | implementation | testing-ops | retrospective
order: 5
roles: [SWE, PM]
diagramType: Diagram Name
tags: [architecture]
tools: [Mermaid]
---

\`\`\`mermaid
flowchart LR
  A --> B
\`\`\`

## Use Cases
- Bullet 1
```

## Customizing GitHub Projects

Public repositories for `henrynvn09` are fetched automatically at build time (and refreshed weekly via GitHub Actions). To feature a repo, add custom tags, opt in a custom fork, hide a repo, or attach an architecture write-up, create `src/content/projects/<repo-name>.md`:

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

Optional Markdown write-up (supports Mermaid diagrams).
```
