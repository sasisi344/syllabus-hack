/** EntryCheck と RouteCheck で共通のスタイル */
export const entryStyles = `
.ec-root { margin: 1.5rem 0; color: #111827; line-height: 1.75; }
.ec-root p { margin: 0.5rem 0 0; }
.ec-root a { color: #4338ca; text-decoration: underline; }
.ec-root .ec-group { margin: 1.75rem 0 0.75rem; font-size: 1.1rem; font-weight: 700; }
.ec-question { min-width: 0; margin: 0 0 1.25rem; padding: 1rem; border: 1px solid #e5e7eb; border-radius: 0.75rem; background: #fff; }
.ec-text { float: left; width: 100%; margin-bottom: 0.75rem; font-weight: 600; }
.ec-text + * { clear: both; }
.ec-num { margin-right: 0.35rem; color: #4338ca; }
.ec-choice { display: flex; gap: 0.6rem; align-items: flex-start; margin-top: 0.5rem; padding: 0.6rem 0.85rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; cursor: pointer; }
.ec-choice input { flex-shrink: 0; margin-top: 0.4rem; }
.ec-choice:focus-within { outline: 2px solid #6366f1; outline-offset: 2px; }
.ec-label { margin-right: 0.5rem; font-weight: 700; }
.ec-selected { border-color: #6366f1; background: #eef2ff; }
.ec-ok { border-color: #16a34a; background: #f0fdf4; }
.ec-ng { border-color: #dc2626; background: #fef2f2; }
.ec-feedback { margin-top: 1rem; }
.ec-result-ok, .ec-result-ng { font-weight: 700; color: #15803d; }
.ec-result-ng { color: #b91c1c; }
.ec-self { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
.ec-self button { flex: 1; min-height: 2.75rem; border: 1px solid #6366f1; border-radius: 0.5rem; font-weight: 600; cursor: pointer; }
.ec-self button[aria-pressed='true'] { background: #4f46e5; color: #fff; }
.ec-verdict { font-weight: 600; }
.ec-grade { width: 100%; padding: 0.85rem; border-radius: 0.5rem; background: #4f46e5; color: #fff; font-weight: 700; cursor: pointer; }
.ec-grade:disabled { background: #e5e7eb; color: #4b5563; cursor: not-allowed; }
.ec-summary { padding: 1rem; border-radius: 0.75rem; background: #eef2ff; }
.ec-summary ul { margin: 0.5rem 0 0; padding-left: 1.25rem; list-style: disc; }
.ec-root .ec-score { margin: 0; font-size: 1.1rem; font-weight: 700; }
.ec-next { margin-top: 0.75rem; padding: 1rem; border-radius: 0.5rem; background: #fff; }
.ec-root .ec-next-title { margin: 0; font-weight: 700; }
.ec-next a { display: inline-block; margin-top: 0.5rem; font-weight: 700; }
.ec-note { font-size: 0.875rem; color: #4b5563; }

.ec-others { margin-top: 0.75rem; font-size: 0.925rem; }

html.dark .ec-root { color: #f3f4f6; }
html.dark .ec-root a, html.dark .ec-num { color: #a5b4fc; }
html.dark .ec-question, html.dark .ec-next { border-color: #374151; background: #1e293b; }
html.dark .ec-choice { border-color: #475569; }
html.dark .ec-selected { border-color: #818cf8; background: #312e81; }
html.dark .ec-ok { border-color: #22c55e; background: #052e16; }
html.dark .ec-ng { border-color: #ef4444; background: #450a0a; }
html.dark .ec-result-ok { color: #4ade80; }
html.dark .ec-result-ng { color: #f87171; }
html.dark .ec-grade:disabled { background: #334155; color: #cbd5e1; }
html.dark .ec-summary { background: #1e1b4b; }
html.dark .ec-note { color: #cbd5e1; }
@media (prefers-color-scheme: dark) {
  html:not(.dark) .ec-root { color-scheme: light; }
}
`;
