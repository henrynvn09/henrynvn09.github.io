import { visit } from 'unist-util-visit';

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Remark plugin that transforms ```mermaid code fences into interactive,
 * theme-aware diagram cards with source toggle and one-click copy.
 */
export default function remarkMermaid() {
  return (tree) => {
    let counter = 0;
    visit(tree, 'code', (node, index, parent) => {
      if (!parent || typeof index !== 'number') return;
      if (node.lang !== 'mermaid') return;

      counter += 1;
      const source = node.value.trim();
      const escaped = escapeHtml(source);
      const id = `diagram-${counter}`;

      parent.children[index] = {
        type: 'html',
        value: `
<figure class="diagram-card" data-diagram-card data-diagram-id="${id}">
  <div class="diagram-toolbar">
    <span class="diagram-badge">Mermaid</span>
    <div class="diagram-actions">
      <button type="button" class="diagram-btn" data-diagram-toggle aria-expanded="false">Source</button>
      <button type="button" class="diagram-btn" data-diagram-copy>Copy</button>
    </div>
  </div>
  <div class="diagram-stage" data-diagram-stage>
    <div class="diagram-loading">Rendering diagram…</div>
  </div>
  <pre class="diagram-source" data-diagram-source hidden><code>${escaped}</code></pre>
</figure>`.trim(),
      };
    });
  };
}
