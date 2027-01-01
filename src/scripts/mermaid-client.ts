import mermaid from 'mermaid';

function getResolvedTheme(): 'light' | 'dark' {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const content = meta?.content?.trim();
  if (content === 'dark') return 'dark';
  if (content === 'light') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getMermaidConfig(theme: 'light' | 'dark') {
  const isDark = theme === 'dark';
  return {
    startOnLoad: false,
    securityLevel: 'loose' as const,
    theme: 'base' as const,
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    themeVariables: isDark
      ? {
          darkMode: true,
          background: '#121214',
          primaryColor: '#1e2433',
          primaryTextColor: '#ececeb',
          primaryBorderColor: '#3b82f6',
          secondaryColor: '#1a1a1f',
          secondaryTextColor: '#d4d4d8',
          secondaryBorderColor: '#3f3f46',
          tertiaryColor: '#17171a',
          tertiaryTextColor: '#d4d4d8',
          tertiaryBorderColor: '#3f3f46',
          lineColor: '#71717a',
          textColor: '#ececeb',
          mainBkg: '#18181b',
          nodeBorder: '#3f3f46',
          clusterBkg: '#141417',
          clusterBorder: '#2e2e34',
          titleColor: '#ececeb',
          edgeLabelBackground: '#121214',
          actorBkg: '#18181b',
          actorBorder: '#3f3f46',
          actorTextColor: '#ececeb',
          actorLineColor: '#52525b',
          signalColor: '#a1a1aa',
          signalTextColor: '#ececeb',
          labelBoxBkgColor: '#18181b',
          labelBoxBorderColor: '#3f3f46',
          labelTextColor: '#ececeb',
          noteBkgColor: '#1e2433',
          noteBorderColor: '#3b82f6',
          noteTextColor: '#ececeb',
          activationBorderColor: '#60a5fa',
          activationBkgColor: '#1e293b',
          gridColor: '#27272a',
          doneTaskBkgColor: '#2563eb',
          doneTaskBorderColor: '#60a5fa',
          activeTaskBkgColor: '#1d4ed8',
          activeTaskBorderColor: '#93c5fd',
          taskBkgColor: '#27272a',
          taskBorderColor: '#52525b',
          taskTextColor: '#ececeb',
          taskTextDarkColor: '#ececeb',
          taskTextOutsideColor: '#d4d4d8',
          sectionBkgColor: '#161619',
          sectionBkgColor2: '#1b1b1f',
          altSectionBkgColor: '#121214',
          todayLineColor: '#f59e0b',
          pie1: '#3b82f6',
          pie2: '#8b5cf6',
          pie3: '#10b981',
          pie4: '#f59e0b',
          pie5: '#ef4444',
          pie6: '#06b6d4',
          pieTitleTextColor: '#ececeb',
          pieSectionTextColor: '#ffffff',
          pieLegendTextColor: '#d4d4d8',
          quadrant1Fill: '#182436',
          quadrant2Fill: '#1a1e24',
          quadrant3Fill: '#151518',
          quadrant4Fill: '#241b17',
          quadrant1TextFill: '#93c5fd',
          quadrant2TextFill: '#d4d4d8',
          quadrant3TextFill: '#a1a1aa',
          quadrant4TextFill: '#fdba74',
          quadrantPointFill: '#60a5fa',
          quadrantPointTextFill: '#ececeb',
          quadrantXAxisTextFill: '#a1a1aa',
          quadrantYAxisTextFill: '#a1a1aa',
          quadrantTitleFill: '#ececeb',
          git0: '#3b82f6',
          git1: '#10b981',
          git2: '#f59e0b',
          git3: '#a855f7',
          gitBranchLabel0: '#ffffff',
          gitBranchLabel1: '#ffffff',
          gitBranchLabel2: '#111110',
          commitLabelColor: '#d4d4d8',
          commitLabelBackground: '#18181b',
        }
      : {
          darkMode: false,
          background: '#ffffff',
          primaryColor: '#eff6ff',
          primaryTextColor: '#141413',
          primaryBorderColor: '#2563eb',
          secondaryColor: '#f5f5f4',
          secondaryTextColor: '#292524',
          secondaryBorderColor: '#d6d3d1',
          tertiaryColor: '#fafaf9',
          tertiaryTextColor: '#292524',
          tertiaryBorderColor: '#d6d3d1',
          lineColor: '#78716c',
          textColor: '#141413',
          mainBkg: '#ffffff',
          nodeBorder: '#d6d3d1',
          clusterBkg: '#fafaf9',
          clusterBorder: '#e7e5e4',
          titleColor: '#141413',
          edgeLabelBackground: '#ffffff',
          actorBkg: '#ffffff',
          actorBorder: '#d6d3d1',
          actorTextColor: '#141413',
          actorLineColor: '#a8a29e',
          signalColor: '#57534e',
          signalTextColor: '#141413',
          labelBoxBkgColor: '#fafaf9',
          labelBoxBorderColor: '#d6d3d1',
          labelTextColor: '#141413',
          noteBkgColor: '#eff6ff',
          noteBorderColor: '#93c5fd',
          noteTextColor: '#1e3a8a',
          activationBorderColor: '#2563eb',
          activationBkgColor: '#dbeafe',
          gridColor: '#e7e5e4',
          doneTaskBkgColor: '#2563eb',
          doneTaskBorderColor: '#1d4ed8',
          activeTaskBkgColor: '#3b82f6',
          activeTaskBorderColor: '#2563eb',
          taskBkgColor: '#f5f5f4',
          taskBorderColor: '#a8a29e',
          taskTextColor: '#141413',
          taskTextDarkColor: '#141413',
          taskTextOutsideColor: '#44403c',
          sectionBkgColor: '#fafaf9',
          sectionBkgColor2: '#f5f5f4',
          altSectionBkgColor: '#ffffff',
          todayLineColor: '#d97706',
          pie1: '#2563eb',
          pie2: '#7c3aed',
          pie3: '#059669',
          pie4: '#d97706',
          pie5: '#dc2626',
          pie6: '#0891b2',
          pieTitleTextColor: '#141413',
          pieSectionTextColor: '#ffffff',
          pieLegendTextColor: '#44403c',
          quadrant1Fill: '#eff6ff',
          quadrant2Fill: '#f5f5f4',
          quadrant3Fill: '#fafaf9',
          quadrant4Fill: '#fff7ed',
          quadrant1TextFill: '#1d4ed8',
          quadrant2TextFill: '#44403c',
          quadrant3TextFill: '#78716c',
          quadrant4TextFill: '#c2410c',
          quadrantPointFill: '#2563eb',
          quadrantPointTextFill: '#141413',
          quadrantXAxisTextFill: '#57534e',
          quadrantYAxisTextFill: '#57534e',
          quadrantTitleFill: '#141413',
          git0: '#2563eb',
          git1: '#059669',
          git2: '#d97706',
          git3: '#7c3aed',
          gitBranchLabel0: '#ffffff',
          gitBranchLabel1: '#ffffff',
          gitBranchLabel2: '#ffffff',
          commitLabelColor: '#44403c',
          commitLabelBackground: '#f5f5f4',
        },
  };
}

let renderRun = 0;

function isElementVisible(el: HTMLElement): boolean {
  return el.offsetParent !== null;
}

async function renderCard(card: HTMLElement, runId: number, idx: number, theme: 'light' | 'dark') {
  const stage = card.querySelector<HTMLElement>('[data-diagram-stage]');
  const sourceCode = card.querySelector<HTMLElement>('[data-diagram-source] code');
  if (!stage || !sourceCode) return;

  const source = sourceCode.textContent?.trim() ?? '';
  if (!source) return;

  if (!isElementVisible(card)) {
    card.dataset.staleTheme = 'true';
    return;
  }

  try {
    const uniqueId = `mmd-${runId}-${idx}`;
    const { svg, bindFunctions } = await mermaid.render(uniqueId, source);
    if (runId !== renderRun) return;
    stage.innerHTML = svg;
    bindFunctions?.(stage);
    card.dataset.renderedTheme = theme;
    delete card.dataset.staleTheme;
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to render Mermaid diagram';
    stage.innerHTML = `<div class="diagram-error">Diagram error: ${msg.replaceAll('<', '&lt;')}</div>`;
  }
}

async function renderAllDiagrams(onlyStale = false) {
  const cards = document.querySelectorAll<HTMLElement>('[data-diagram-card]');
  if (!cards.length) return;

  const theme = getResolvedTheme();
  mermaid.initialize(getMermaidConfig(theme));

  if (!onlyStale) {
    renderRun += 1;
  }
  const runId = renderRun;

  for (let i = 0; i < cards.length; i += 1) {
    const card = cards[i];
    if (onlyStale && card.dataset.renderedTheme === theme && !card.dataset.staleTheme) {
      continue;
    }
    await renderCard(card, runId, i, theme);
  }
}

function bindCardControls() {
  const cards = document.querySelectorAll<HTMLElement>('[data-diagram-card]');
  cards.forEach((card) => {
    if (card.dataset.bound === 'true') return;
    card.dataset.bound = 'true';

    const toggleBtn = card.querySelector<HTMLButtonElement>('[data-diagram-toggle]');
    const copyBtn = card.querySelector<HTMLButtonElement>('[data-diagram-copy]');
    const sourceEl = card.querySelector<HTMLElement>('[data-diagram-source]');
    const codeEl = sourceEl?.querySelector('code');

    toggleBtn?.addEventListener('click', () => {
      if (!sourceEl) return;
      const isHidden = sourceEl.hasAttribute('hidden');
      if (isHidden) {
        sourceEl.removeAttribute('hidden');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.textContent = 'Hide source';
      } else {
        sourceEl.setAttribute('hidden', '');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = 'Source';
      }
    });

    copyBtn?.addEventListener('click', async () => {
      const text = codeEl?.textContent ?? '';
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const prev = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBtn.textContent = prev ?? 'Copy';
        }, 1500);
      } catch {
        copyBtn.textContent = 'Failed';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 1500);
      }
    });
  });
}

let hasSyncedInitialHash = false;

async function initDiagrams() {
  bindCardControls();
  await renderAllDiagrams(false);
  if (!hasSyncedInitialHash && window.location.hash) {
    hasSyncedInitialHash = true;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDiagrams);
} else {
  initDiagrams();
}

window.addEventListener('theme-change', () => {
  void renderAllDiagrams(false);
});

window.addEventListener('diagrams-visibility-change', () => {
  void renderAllDiagrams(true);
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta || meta.content === 'light dark') {
    void renderAllDiagrams(false);
  }
});
