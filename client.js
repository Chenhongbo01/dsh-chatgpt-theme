/**
 * dsh-ChatGPT-theme — browser half.
 *
 * Two layers, both owned by Cordis effects so disabling or reloading the
 * plugin restores the host appearance:
 *
 *   1. Theme tokens via the official `ctx.theme.overrideTokens()` extension
 *      point. The presenter writes them on <body>, so they cover light and
 *      dark mode and every component that consumes --dsw-* aliases.
 *   2. A small stylesheet for presentation choices the token layer cannot
 *      express: sidebar density, message bubbles, the composer capsule, code
 *      block chrome, menus and dialogs.
 *
 * The stylesheet is scoped under `html[data-dsh-chatgpt-theme]`; selectors
 * that name host CSS-module classes are intentionally paired with stable
 * data attributes wherever the host provides one.
 */
window.__ModuleLoader__.load({
  id: 'dsh-chatgpt-theme',
  factory() {
    const SOURCE = 'dsh-chatgpt-theme';
    const ATTR = 'data-dsh-chatgpt-theme';
    const STYLE_ID = 'dsh-chatgpt-theme-css';

    /** @type {Record<string, { light: string, dark: string }>} */
    const TOKENS = {};
    /** Set a token to one value in both schemes. */
    const same = (name, value) => {
      TOKENS[name] = { light: value, dark: value };
    };
    /** Set a token with a light value and a dark value. */
    const pair = (name, light, dark) => {
      TOKENS[name] = { light, dark };
    };

    /* ------------------------------------------------------------------ *
     * 1. Static palette
     *
     * The host ships a cool bluish neutral ramp. Replace it with ChatGPT's
     * warm-neutral grays and its green success accent. Declared values are
     * identical in both schemes, as the host's raw palette is.
     * ------------------------------------------------------------------ */
    const NEUTRALS = {
      '--dsw-static-neutral-00': '#ffffff',
      '--dsw-static-neutral-50': '#f9f9f9',
      '--dsw-static-neutral-100': '#f4f4f4',
      '--dsw-static-neutral-150': '#ececec',
      '--dsw-static-neutral-200': '#e5e5e5',
      '--dsw-static-neutral-250': '#dcdcdc',
      '--dsw-static-neutral-300': '#d4d4d4',
      '--dsw-static-neutral-400': '#a3a3a3',
      '--dsw-static-neutral-500': '#8a8a8a',
      '--dsw-static-neutral-550': '#7a7a7a',
      '--dsw-static-neutral-600': '#6b6b6b',
      '--dsw-static-neutral-700': '#525252',
      '--dsw-static-neutral-800': '#3a3a3a',
      '--dsw-static-neutral-850': '#303030',
      '--dsw-static-neutral-900': '#171717',
      '--dsw-static-neutral-1000': '#0d0d0d',

      '--dsw-static-neutral-bluish-00': '#ffffff',
      '--dsw-static-neutral-bluish-50': '#f9f9f9',
      '--dsw-static-neutral-bluish-55': '#f7f7f7',
      '--dsw-static-neutral-bluish-60': '#f4f4f4',
      '--dsw-static-neutral-bluish-75': '#f1f1f1',
      '--dsw-static-neutral-bluish-90': '#ededed',
      '--dsw-static-neutral-bluish-100': '#e8e8e8',
      '--dsw-static-neutral-bluish-150': '#e3e3e3',
      '--dsw-static-neutral-bluish-200': '#dcdcdc',
      '--dsw-static-neutral-bluish-300': '#cfcfcf',
      '--dsw-static-neutral-bluish-310': '#c7c7c7',
      '--dsw-static-neutral-bluish-400': '#a3a3a3',
      '--dsw-static-neutral-bluish-500': '#8a8a8a',
      '--dsw-static-neutral-bluish-600': '#737373',
      '--dsw-static-neutral-bluish-700': '#5d5d5d',
      '--dsw-static-neutral-bluish-750': '#4a4a4a',
      '--dsw-static-neutral-bluish-800': '#3a3a3a',
      '--dsw-static-neutral-bluish-850': '#303030',
      '--dsw-static-neutral-bluish-875': '#292929',
      '--dsw-static-neutral-bluish-900': '#1f1f1f',
      '--dsw-static-neutral-bluish-950': '#141414',
      '--dsw-static-neutral-bluish-1000': '#0d0d0d',

      '--dsw-static-green-100': '#e6f6f1',
      '--dsw-static-green-400': '#27b58f',
      '--dsw-static-green-500': '#10a37f',
      '--dsw-static-green-900': '#123d32',
      '--dsw-static-green-500-a08': 'rgb(16 163 127 / 8%)',
      '--dsw-static-green-500-a12': 'rgb(16 163 127 / 12%)',
    };
    for (const [name, value] of Object.entries(NEUTRALS)) same(name, value);

    /* ------------------------------------------------------------------ *
     * 2. Alias tokens
     * ------------------------------------------------------------------ */

    // Surfaces and masks.
    pair('--dsw-alias-bg-base', '#ffffff', '#212121');
    pair('--dsw-alias-bg-layer-1', '#ffffff', '#2f2f2f');
    pair('--dsw-alias-bg-layer-2', '#ffffff', '#303030');
    pair('--dsw-alias-bg-layer-3', '#ffffff', '#383838');
    pair('--dsw-alias-bg-overlay', '#f4f4f4', '#303030');
    pair('--dsw-alias-bg-module-platform', '#f4f4f4', '#2f2f2f');
    pair('--dsw-alias-bg-multi-select', '#f4f4f4', '#2f2f2f');
    pair('--dsw-alias-bg-skeleton', 'rgb(0 0 0 / 6%)', 'rgb(255 255 255 / 8%)');
    pair('--dsw-alias-bg-mask-1', 'rgb(0 0 0 / 40%)', 'rgb(0 0 0 / 55%)');
    pair('--dsw-alias-bg-mask-2', 'rgb(0 0 0 / 12%)', 'rgb(0 0 0 / 24%)');
    pair('--dsw-alias-bg-mask-3', 'rgb(0 0 0 / 50%)', 'rgb(0 0 0 / 65%)');
    same('--dsw-alias-bg-mask-photo', 'rgb(0 0 0 / 88%)');
    pair('--dsw-alias-bg-mask-drop', 'rgb(255 255 255 / 75%)', 'rgb(48 48 48 / 70%)');
    pair('--dsw-alias-bg-document-preview', '#f9f9f9', '#1a1a1a');
    pair('--dsw-alias-label-document-preview', '#5d5d5d', '#b4b4b4');
    same('--dsw-alias-bg-presentation-stage', '#000000');
    pair('--dsw-alias-appearance-selected-fill', '#ececec', '#2f2f2f');
    pair('--dsw-alias-appearance-selected-border', '#0d0d0d', '#ffffff');

    // Borders.
    pair('--dsw-alias-border-inverted2', 'rgb(0 0 0 / 0%)', 'rgb(255 255 255 / 8%)');
    pair('--dsw-alias-border-inverted', 'rgb(0 0 0 / 0%)', 'rgb(255 255 255 / 6%)');
    pair('--dsw-alias-border-l1', 'rgb(0 0 0 / 6%)', 'rgb(255 255 255 / 7%)');
    pair('--dsw-alias-border-l2-darkmode-thin', 'rgb(0 0 0 / 10%)', 'rgb(255 255 255 / 6%)');
    pair('--dsw-alias-border-l2', '#e5e5e5', '#3f3f3f');
    pair('--dsw-alias-border-l3', '#d9d9d9', '#4a4a4a');
    pair('--dsw-alias-border-l4', '#c7c7c7', '#5a5a5a');
    pair('--dsw-alias-border-selected', '#0d0d0d', '#ffffff');

    // Brand, buttons, and interactive fills.
    pair('--dsw-alias-brand-primary-invert', '#ffffff', '#0d0d0d');
    pair('--dsw-alias-brand-primary-new-colorprimary-new-color', '#0d0d0d', '#ffffff');
    pair('--dsw-alias-brand-primary', '#0d0d0d', '#ffffff');
    pair('--dsw-alias-brand-text', '#0d0d0d', '#ffffff');
    pair('--dsw-alias-button-contrast-fill', '#0d0d0d', '#ffffff');
    pair('--dsw-alias-button-elevated-fill', '#ffffff', '#303030');
    pair('--dsw-alias-button-floating-fill', '#ffffff', '#303030');
    pair('--dsw-alias-button-floating-hover', '#f4f4f4', '#3a3a3a');
    pair('--dsw-alias-button-ghost-active-border', '#c7c7c7', '#5a5a5a');
    pair('--dsw-alias-button-ghost-active-fill', '#ececec', '#2f2f2f');
    pair('--dsw-alias-button-ghost-active-hover', '#e3e3e3', '#3a3a3a');
    pair('--dsw-alias-button-info-fill', '#0d0d0d', '#ffffff');
    pair('--dsw-alias-button-info-hover', '#2f2f2f', '#e5e5e5');
    pair('--dsw-alias-button-primary-dimmed', '#e5e5e5', '#3f3f3f');
    pair('--dsw-alias-button-primary-fill', '#0d0d0d', '#ffffff');
    pair('--dsw-alias-button-primary-hover', '#2f2f2f', '#e5e5e5');
    pair('--dsw-alias-interactive-bg-active', 'rgb(0 0 0 / 8%)', 'rgb(255 255 255 / 12%)');
    pair('--dsw-alias-interactive-bg-hover-accent', 'rgb(0 0 0 / 10%)', 'rgb(255 255 255 / 16%)');
    pair('--dsw-alias-interactive-bg-hover-danger', 'rgb(220 38 38 / 7%)', 'rgb(248 113 113 / 15%)');
    pair('--dsw-alias-interactive-bg-hover-solid', '#f4f4f4', '#2f2f2f');
    pair('--dsw-alias-interactive-bg-hover', 'rgb(0 0 0 / 6%)', 'rgb(255 255 255 / 7%)');

    // Cards, charts, and illustrations.
    pair('--dsw-alias-card-fill', '#f9f9f9', '#2f2f2f');
    pair('--dsw-alias-card-fill-hover', '#f4f4f4', '#383838');
    pair('--dsw-alias-card-tile-fill', 'rgb(255 255 255 / 55%)', 'rgb(255 255 255 / 5%)');
    pair('--dsw-alias-chart-messages', '#2964aa', '#8ab4ff');
    pair('--dsw-alias-chart-system', '#a3a3a3', '#8a8a8a');
    pair('--dsw-alias-chart-tools', '#8b5cf6', '#b39dff');
    pair('--dsw-alias-hovercard-bg', '#171717', '#303030');
    same('--dsw-alias-hovercard-label-primary', '#ffffff');
    same('--dsw-alias-hovercard-label-secondary', '#d4d4d4');
    same('--dsw-alias-hovercard-label-tertiary', '#a3a3a3');
    pair('--dsw-alias-hovercard-state-done', '#8ab4ff', '#8ab4ff');
    pair('--dsw-alias-hovercard-state-error', '#f87171', '#f87171');
    pair('--dsw-alias-illustration-background', '#f4f4f4', '#2f2f2f');
    pair('--dsw-alias-illustration-backing', '#d9d9d9', '#4a4a4a');
    pair('--dsw-alias-illustration-detail', '#cfcfcf', '#5a5a5a');
    pair('--dsw-alias-illustration-inset', '#ececec', '#3a3a3a');
    pair('--dsw-alias-illustration-shadow', '#ececec', '#3a3a3a');
    pair('--dsw-alias-illustration-surface', '#ececec', '#3a3a3a');

    // Labels and links.
    pair('--dsw-alias-label-caption', '#9a9a9a', '#858585');
    pair('--dsw-alias-label-deep-diving', '#5d5d5d', '#d4d4d4');
    pair('--dsw-alias-label-deep-diving-shimmer', '#8a8a8a', '#ffffff');
    pair('--dsw-alias-label-dimmed', '#c7c7c7', '#4a4a4a');
    pair('--dsw-alias-label-on-color', '#ffffff', '#0d0d0d');
    pair('--dsw-alias-label-primary-bluish', '#0d0d0d', '#ececec');
    pair('--dsw-alias-label-primary-dimmed', '#0d0d0d', '#e8e8e8');
    pair('--dsw-alias-label-primary-foreground', '#ffffff', '#0d0d0d');
    pair('--dsw-alias-label-primary-inverted', '#ffffff', '#171717');
    pair('--dsw-alias-label-primary', '#0d0d0d', '#ececec');
    pair('--dsw-alias-label-secondary', '#5d5d5d', '#b4b4b4');
    pair('--dsw-alias-label-shimmer', 'rgb(0 0 0 / 25%)', 'rgb(255 255 255 / 40%)');
    pair('--dsw-alias-label-tertiary', '#757575', '#9f9f9f');
    pair('--dsw-alias-menu-icon', '#0d0d0d', '#ececec');
    pair('--dsw-alias-link', '#2964aa', '#8ab4ff');

    // Markdown.
    pair('--dsw-alias-markdown-citation', '#f4f4f4', '#303030');
    pair('--dsw-alias-markdown-code-block-banner', '#f4f4f4', '#2a2a2a');
    pair('--dsw-alias-markdown-code-block', '#f9f9f9', '#171717');
    pair('--dsw-alias-markdown-code-segment-selected', '#ffffff', '#383838');
    pair('--dsw-alias-markdown-code-segment-unselected', '#f4f4f4', '#2a2a2a');
    pair('--dsw-alias-markdown-inline-code', '#f4f4f4', '#2f2f2f');
    pair('--dsw-alias-markdown-placeholder', '#f4f4f4', '#2f2f2f');
    pair('--dsw-alias-markdown-tag', '#f0f0f0', '#333333');

    // Scrollbars.
    pair('--dsw-alias-scrollbar-bg-l1', '#d4d4d4', '#4f4f4f');
    pair('--dsw-alias-scrollbar-bg-l2', '#c7c7c7', '#5a5a5a');
    pair('--dsw-alias-scrollbar-hover-l1', '#b0b0b0', '#666666');
    pair('--dsw-alias-scrollbar-hover-l2', '#a3a3a3', '#707070');

    // Semantic states.
    pair('--dsw-alias-state-business-primary', '#0d0d0d', '#ffffff');
    pair('--dsw-alias-state-business-tertiary', '#f4f4f4', '#2f2f2f');
    pair('--dsw-alias-state-done-primary', '#2964aa', '#8ab4ff');
    pair('--dsw-alias-state-error-primary', '#dc2626', '#f87171');
    pair('--dsw-alias-state-error-secondary', '#f87171', '#fca5a5');
    pair('--dsw-alias-state-idle-primary', '#d4d4d4', '#5a5a5a');
    pair('--dsw-alias-state-success-primary', '#10a37f', '#34d399');
    pair('--dsw-alias-state-success-secondary', '#34d399', '#6ee7b7');
    pair('--dsw-alias-state-success-tertiary', '#e6f6f1', '#123d32');
    pair('--dsw-alias-state-warn-label', '#b45309', '#fbbf24');
    pair('--dsw-alias-state-warn-primary', '#f59e0b', '#fbbf24');
    pair('--dsw-alias-state-warn-secondary', '#fbbf24', '#fcd34d');
    pair('--dsw-alias-state-warn-tertiary', '#fef3c7', '#3a2e1a');

    // Tooltips, toasts, and feature-specific surfaces.
    pair('--dsw-alias-switch-thumb', '#ffffff', '#ececec');
    pair('--dsw-alias-toast-action', '#b9d8ff', '#2964aa');
    pair('--dsw-alias-toast-bg', '#0d0d0d', '#f5f5f5');
    pair('--dsw-alias-toast-label', '#ffffff', '#0d0d0d');
    pair('--dsw-alias-tooltip-bg', '#0d0d0d', '#2f2f2f');
    pair('--dsw-alias-tooltip-key-bg', '#3a3a3a', '#4a4a4a');
    pair('--dsw-alias-tooltip-label', '#ffffff', '#ffffff');
    pair('--dsw-alias-trajectory-accent', '#0d0d0d', '#ffffff');
    pair('--dsw-alias-turn-trigger-bg', '#f4f4f4', '#2f2f2f');
    pair('--dsw-alias-turn-trigger-bg-hover', 'rgb(0 0 0 / 6%)', 'rgb(255 255 255 / 8%)');
    pair('--dsw-specific-bubble-highlight', '#e8e8e8', '#3d3d3d');
    pair('--dsw-specific-bubble', '#f4f4f4', '#303030');
    pair('--dsw-specific-guide-hero', '#e5e5e5', '#3d3d3d');
    pair('--dsw-specific-sidebar-right-flash', '#0d0d0d', '#ffffff');
    pair('--dsw-specific-input-major', '#ffffff', '#303030');
    pair('--dsw-specific-login-input', '#f9f9f9', '#2f2f2f');
    pair('--dsw-menu-surface-fill', '#ffffff', '#2f2f2f');
    pair('--dsw-alias-menu-group-header-fill', '#ffffff', '#2f2f2f');
    pair('--dsw-specific-menu', '#ffffff', '#2f2f2f');
    pair('--dsw-specific-selector', '#f4f4f4', '#2f2f2f');
    pair('--dsw-specific-sidebar-fill', '#f9f9f9', '#171717');
    pair('--dsw-specific-sidebar-nav-item-active-accent', '#ececec', '#2f2f2f');
    pair('--dsw-specific-sidebar-nav-item-active', '#ececec', '#2f2f2f');
    pair('--dsw-specific-tip', '#0d0d0d', '#2f2f2f');

    /* ------------------------------------------------------------------ *
     * 3. Scoped stylesheet
     * ------------------------------------------------------------------ */
    const CSS = String.raw`
/* ============================ Palette helpers ============================ */
html[data-dsh-chatgpt-theme] body {
  --cgpt-sidebar-active: #ececec;
  --cgpt-border: #e5e5e5;
  --cgpt-composer-bg: #ffffff;
  --cgpt-composer-border: #e5e5e5;
  --cgpt-composer-border-focus: #cfcfcf;
  --cgpt-composer-shadow: 0 2px 12px rgb(0 0 0 / 4%), 0 1px 2px rgb(0 0 0 / 3%);
  --cgpt-composer-shadow-focus: 0 4px 18px rgb(0 0 0 / 7%), 0 1px 3px rgb(0 0 0 / 4%);
  --cgpt-code-bg: #f9f9f9;
  --cgpt-code-border: #e5e5e5;
  --cgpt-menu-bg: #ffffff;
  --cgpt-menu-shadow: 0 12px 36px rgb(0 0 0 / 12%), 0 2px 6px rgb(0 0 0 / 5%);
  --cgpt-dialog-shadow: 0 24px 64px rgb(0 0 0 / 18%), 0 0 0 1px rgb(0 0 0 / 6%);
  --cgpt-selection: rgb(0 0 0 / 12%);

  /* Inline code blocks use the same syntax palette as ChatGPT's code view. */
  --shiki-token-constant: #0550ae;
  --shiki-token-string: #0a3069;
  --shiki-token-comment: #6e7781;
  --shiki-token-keyword: #cf222e;
  --shiki-token-parameter: #24292f;
  --shiki-token-function: #8250df;
  --shiki-token-string-expression: #0a3069;
  --shiki-token-punctuation: #24292f;
  --shiki-token-link: #0550ae;
}

html[data-dsh-chatgpt-theme] body[data-ds-dark-theme] {
  --cgpt-sidebar-active: #2f2f2f;
  --cgpt-border: #3f3f3f;
  --cgpt-composer-bg: #303030;
  --cgpt-composer-border: #424242;
  --cgpt-composer-border-focus: #5a5a5a;
  --cgpt-composer-shadow: 0 2px 14px rgb(0 0 0 / 24%);
  --cgpt-composer-shadow-focus: 0 4px 22px rgb(0 0 0 / 32%);
  --cgpt-code-bg: #171717;
  --cgpt-code-border: #3d3d3d;
  --cgpt-menu-bg: #2f2f2f;
  --cgpt-menu-shadow: 0 16px 44px rgb(0 0 0 / 45%), 0 0 0 1px rgb(255 255 255 / 6%);
  --cgpt-dialog-shadow: 0 24px 64px rgb(0 0 0 / 50%), 0 0 0 1px rgb(255 255 255 / 7%);
  --cgpt-selection: rgb(255 255 255 / 20%);

  --shiki-token-constant: #79c0ff;
  --shiki-token-string: #a5d6ff;
  --shiki-token-comment: #8b949e;
  --shiki-token-keyword: #ff7b72;
  --shiki-token-parameter: #e6edf3;
  --shiki-token-function: #d2a8ff;
  --shiki-token-string-expression: #a5d6ff;
  --shiki-token-punctuation: #e6edf3;
  --shiki-token-link: #79c0ff;
}

html[data-dsh-chatgpt-theme] ::selection {
  background-color: var(--cgpt-selection);
}

html[data-dsh-chatgpt-theme] [data-composer-card] ::selection {
  background-color: var(--cgpt-selection);
}

/* =============================== Sidebar ================================ */
/* Column padding matches the calm spacing of the desktop app. Collapsed-rail
   geometry belongs to the host; every expanded-only rule below is scoped with
   :not(.wtg9ga_collapsed) so the 36px rail is never restyled. */
html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) {
  padding: 8px 8px 6px;
}

html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_logoRow {
  height: 52px;
  padding: 6px 0 6px 6px;
}

html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_brandName {
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0;
}

html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_fallbackBrandName {
  font-size: 16px;
  letter-spacing: 0;
}

/* New chat: a flat full-width row rather than a bordered pill. */
html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSessionRow {
  margin: 2px 0 8px;
}

html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSession {
  height: 38px;
  justify-content: flex-start;
  padding: 8px 10px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font-weight: 400;
}

html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSessionContent {
  justify-content: flex-start;
  gap: 8px;
}

html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSessionShortcut {
  display: none;
}

@media (hover: hover) {
  html[data-dsh-chatgpt-theme] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSession:hover {
    background-color: var(--dsw-alias-interactive-bg-hover);
  }
}

/* Global navigation rows: 36px rows, 10px radius, quiet gray selection. */
html[data-dsh-chatgpt-theme] .wtg9ga_panelRow {
  min-height: 36px;
  border-radius: 10px;
}

html[data-dsh-chatgpt-theme] .wtg9ga_panelEntry {
  border-radius: 10px;
}

html[data-dsh-chatgpt-theme] .wtg9ga_panelEntry.wtg9ga_panelEntryActive,
html[data-dsh-chatgpt-theme] .wtg9ga_panelEntry:has(:focus-visible) {
  background-color: var(--dsw-specific-sidebar-nav-item-active);
}

@media (hover: hover) {
  html[data-dsh-chatgpt-theme] .wtg9ga_panelEntry:hover {
    background-color: var(--dsw-specific-sidebar-nav-item-active);
  }
}

/* Workspace browser: slightly taller rows and a quieter section heading. */
html[data-dsh-chatgpt-theme] .GAkraW_sectionLabel {
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  font-weight: 500;
}

html[data-dsh-chatgpt-theme] .wnFoaW_sessionRow,
html[data-dsh-chatgpt-theme] .wnFoaW_projectRow {
  height: 36px;
  border-radius: 10px;
}

html[data-dsh-chatgpt-theme] .wnFoaW_sessionRow.wnFoaW_selected {
  background-color: var(--dsw-specific-sidebar-nav-item-active);
}

@media (hover: hover) {
  html[data-dsh-chatgpt-theme] .wnFoaW_sessionRow:hover,
  html[data-dsh-chatgpt-theme] .wnFoaW_projectRow:hover,
  html[data-dsh-chatgpt-theme] .wnFoaW_sessionRow.wnFoaW_selected:hover {
    background-color: var(--dsw-specific-sidebar-nav-item-active);
  }
}

/* ChatGPT's sidebar shows titles, not relative timestamps. Running or pending
   status labels keep their own class and remain visible. */
html[data-dsh-chatgpt-theme] .wnFoaW_timestamp {
  display: none;
}

/* ============================ Header and frame =========================== */
html[data-dsh-chatgpt-theme] .an3WzG_header {
  padding-top: 8px;
  border-bottom-color: transparent;
}

html[data-dsh-chatgpt-theme] .an3WzG_header:not(.an3WzG_headerBlank) {
  min-height: 64px;
}

html[data-dsh-chatgpt-theme] .an3WzG_tabs {
  margin-top: 6px;
  padding-left: 2px;
}

html[data-dsh-chatgpt-theme] .an3WzG_crumbCurrent {
  font-weight: 600;
}

/* ================================ Chat ================================== */
/* A 768px reading column (the user's manual width drag still overrides this
   through the inline --dsh-chat-user-width property). The composer shares
   the same width instead of being 32px wider. */
html[data-dsh-chatgpt-theme] [data-conversation-content]:not([data-conversation-variant='embedded']) {
  --dsh-composer-card-max-width: var(--dsh-chat-content-width);
}

/* The default 768px reading width applies only while the host has not written
   its own inline width preference. Dragging a width handle makes the host set
   --dsh-chat-user-width inline, which both wins the cascade and removes this
   selector match, so the user's drag is preserved. */
html[data-dsh-chatgpt-theme] [data-conversation-content]:not([data-conversation-variant='embedded']):not([style*='--dsh-chat-user-width']) {
  --dsh-chat-user-width: 768px;
}

html[data-dsh-chatgpt-theme] .V4vHZW_scroll {
  padding-top: 24px;
}

/* User message: soft neutral capsule, generous corners. */
html[data-dsh-chatgpt-theme] [data-message-bubble] {
  padding: 10px 18px;
  border-radius: 24px;
  background: var(--dsw-specific-bubble);
}

html[data-dsh-chatgpt-theme] .LOmM4q_userRow {
  gap: 4px;
}

/* Markdown rhythm: slightly tighter tracking, compact inline code, and a
   bordered code card with a matching sticky banner. */
html[data-dsh-chatgpt-theme] .GRA1Wq_markdown {
  letter-spacing: -0.002em;
}

html[data-dsh-chatgpt-theme] .GRA1Wq_markdown :where(h1, h2, h3) {
  letter-spacing: -0.012em;
}

html[data-dsh-chatgpt-theme] .GRA1Wq_markdown :not(pre) > code {
  padding: 1px 5px;
  border: 0;
  border-radius: 5px;
}

html[data-dsh-chatgpt-theme] .AhNOcG_block {
  border: 1px solid var(--cgpt-code-border);
  border-radius: 16px;
  background: var(--cgpt-code-bg);
}

html[data-dsh-chatgpt-theme] .AhNOcG_bannerWrap {
  background-color: var(--cgpt-code-bg);
}

html[data-dsh-chatgpt-theme] .AhNOcG_banner {
  padding: 8px 14px;
  background: var(--dsw-alias-markdown-code-block-banner);
}

html[data-dsh-chatgpt-theme] .AhNOcG_block:not(.AhNOcG_card) :where(pre) {
  padding: 14px 16px;
}

/* =============================== Composer =============================== */
html[data-dsh-chatgpt-theme] [data-composer-card] {
  border: 1px solid var(--cgpt-composer-border);
  border-radius: 28px;
  background: var(--cgpt-composer-bg);
  box-shadow: var(--cgpt-composer-shadow);
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

html[data-dsh-chatgpt-theme] [data-composer-card]:focus-within {
  border-color: var(--cgpt-composer-border-focus);
  box-shadow: var(--cgpt-composer-shadow-focus);
}

html[data-dsh-chatgpt-theme] .GRgSLq_input {
  padding-left: 18px;
}

html[data-dsh-chatgpt-theme] .GRgSLq_placeholder {
  inset: 4px 10px auto 18px;
  color: var(--dsw-alias-label-tertiary);
}

html[data-dsh-chatgpt-theme] .GRgSLq_row {
  padding: 4px 10px 10px;
}

html[data-dsh-chatgpt-theme] .GRgSLq_tools {
  gap: 8px;
}

html[data-dsh-chatgpt-theme] .GRgSLq_add {
  background: transparent;
  color: var(--dsw-alias-label-primary);
}

@media (hover: hover) {
  html[data-dsh-chatgpt-theme] .GRgSLq_add:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

html[data-dsh-chatgpt-theme] .GRgSLq_primary {
  background: var(--dsw-alias-button-info-fill);
  color: var(--dsw-alias-label-on-color);
}

@media (hover: hover) {
  html[data-dsh-chatgpt-theme] .GRgSLq_primary:hover:not(:disabled) {
    background: var(--dsw-alias-button-info-hover);
  }
}

html[data-dsh-chatgpt-theme] .GRgSLq_select {
  height: 32px;
  padding: 0 22px 0 10px;
  border-radius: 8px;
  color: var(--dsw-alias-label-secondary);
}

@media (hover: hover) {
  html[data-dsh-chatgpt-theme] .GRgSLq_select:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

html[data-dsh-chatgpt-theme] [data-composer-dock] {
  color: var(--dsw-alias-label-caption);
  font-size: 12px;
}

/* ============================ Menus and dialogs ========================= */
html[data-dsh-chatgpt-theme] [data-menu-material] {
  border-radius: 14px;
}

html[data-dsh-chatgpt-theme] [data-menu-material] > div[aria-hidden='true'] {
  border-radius: inherit;
  background: var(--cgpt-menu-bg);
  backdrop-filter: none;
}

html[data-dsh-chatgpt-theme] .i9XceG_list,
html[data-dsh-chatgpt-theme] .i9XceG_submenu {
  padding: 6px;
  border-radius: 14px;
  box-shadow: var(--cgpt-menu-shadow);
}

html[data-dsh-chatgpt-theme] .i9XceG_item {
  padding: 6px 10px;
  border-radius: 8px;
}

html[data-dsh-chatgpt-theme] .YND1Ca_dialog {
  border-radius: 20px;
  box-shadow: var(--cgpt-dialog-shadow);
}

@media (prefers-reduced-motion: reduce) {
  html[data-dsh-chatgpt-theme] [data-composer-card] {
    transition: none;
  }
}
`;

    return {
      inject: ['theme'],
      apply(ctx) {
        // The token layer stacks on the current light/dark theme and follows
        // system preference changes automatically.
        ctx.effect(
          () => ctx.theme.overrideTokens(SOURCE, TOKENS),
          'chatgpt-theme: alias tokens',
        );

        // Stylesheet and the scope attribute share one effect so either
        // teardown (disable, reload, HMR) removes both completely.
        ctx.effect(() => {
          const root = document.documentElement;
          const previous = root.getAttribute(ATTR);
          root.setAttribute(ATTR, '');
          let style = document.getElementById(STYLE_ID);
          if (style === null) {
            style = document.createElement('style');
            style.id = STYLE_ID;
            document.head.appendChild(style);
          }
          style.textContent = CSS;
          return () => {
            style.remove();
            if (previous === null) root.removeAttribute(ATTR);
            else root.setAttribute(ATTR, previous);
          };
        }, 'chatgpt-theme: stylesheet');
      },
    };
  },
});
