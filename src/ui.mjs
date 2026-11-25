export const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const paths = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  github: '<path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  check: '<path d="m20 6-11 11-5-5"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/>',
  warning: '<path d="m12 3 10 18H2L12 3Z"/><path d="M12 9v4m0 4h.01"/>',
  note: '<path d="M4 4h16v14l-4 4H4z"/><path d="M8 9h8M8 13h5"/>',
  terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
  package: '<path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z"/><path d="m3 8 9 5 9-5M12 13v9"/>',
  layer: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
  plug: '<path d="M12 22v-5M9 8V2m6 6V2M7 8h10v4a5 5 0 0 1-10 0V8Z"/>',
  code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
  pencil: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14Z"/><path d="M8 7h8M8 11h6"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
};

export function icon(name, size = 16) {
  const glyph = pixelGlyphs[name];
  if (glyph) return `<svg class="icon icon-pixel" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" shape-rendering="crispEdges" aria-hidden="true">${glyph}</svg>`;
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] ?? paths.info}</svg>`;
}


const pixelGlyphs = {
  search: `<g fill="currentColor"><rect x="8" y="4" width="12" height="4"/><rect x="4" y="8" width="4" height="12"/><rect x="20" y="8" width="4" height="12"/><rect x="8" y="20" width="12" height="4"/><rect x="20" y="20" width="4" height="4"/><rect x="24" y="24" width="6" height="6"/></g>`,
  github: `<g fill="currentColor"><rect x="4" y="4" width="4" height="4"/><rect x="24" y="4" width="4" height="4"/><rect x="4" y="8" width="24" height="12"/><rect x="8" y="20" width="16" height="8"/><rect x="4" y="28" width="4" height="4"/><rect x="24" y="28" width="4" height="4"/><rect x="10" y="12" width="4" height="4" fill="var(--surface)"/><rect x="18" y="12" width="4" height="4" fill="var(--surface)"/><rect x="14" y="20" width="4" height="4" fill="var(--surface)"/></g>`,
  sun: `<g fill="currentColor"><rect x="12" y="12" width="8" height="8"/><rect x="12" y="2" width="8" height="4"/><rect x="12" y="26" width="8" height="4"/><rect x="2" y="12" width="4" height="8"/><rect x="26" y="12" width="4" height="8"/><rect x="6" y="6" width="4" height="4"/><rect x="22" y="6" width="4" height="4"/><rect x="6" y="22" width="4" height="4"/><rect x="22" y="22" width="4" height="4"/></g>`,
  moon: `<g fill="currentColor"><rect x="8" y="4" width="16" height="4"/><rect x="4" y="8" width="20" height="16"/><rect x="8" y="24" width="16" height="4"/><rect x="16" y="8" width="8" height="12" fill="var(--surface)"/></g>`,
  menu: `<g fill="currentColor"><rect x="4" y="8" width="24" height="4"/><rect x="4" y="14" width="24" height="4"/><rect x="4" y="20" width="24" height="4"/></g>`,
  external: `<g fill="currentColor"><rect x="4" y="12" width="16" height="4"/><rect x="4" y="24" width="16" height="4"/><rect x="4" y="16" width="4" height="8"/><rect x="16" y="16" width="4" height="8"/><rect x="12" y="8" width="12" height="4"/><rect x="20" y="4" width="4" height="4"/><rect x="24" y="8" width="4" height="4"/></g>`,
  'arrow-right': `<g fill="currentColor"><rect x="4" y="14" width="20" height="4"/><rect x="20" y="8" width="4" height="4"/><rect x="24" y="12" width="4" height="8"/><rect x="20" y="20" width="4" height="4"/></g>`,
  chevron: `<g fill="currentColor"><rect x="10" y="8" width="4" height="4"/><rect x="14" y="12" width="4" height="8"/><rect x="10" y="20" width="4" height="4"/></g>`,
  copy: `<g fill="currentColor"><rect x="12" y="4" width="12" height="4"/><rect x="20" y="8" width="4" height="8"/><rect x="8" y="12" width="16" height="4"/><rect x="8" y="16" width="4" height="12"/><rect x="20" y="16" width="4" height="12"/><rect x="8" y="24" width="16" height="4"/></g>`,
  check: `<g fill="currentColor"><rect x="4" y="18" width="4" height="4"/><rect x="8" y="22" width="4" height="4"/><rect x="12" y="18" width="4" height="4"/><rect x="16" y="14" width="4" height="4"/><rect x="20" y="10" width="4" height="4"/><rect x="24" y="6" width="4" height="4"/></g>`,
  info: `<g fill="currentColor"><rect x="8" y="4" width="16" height="4"/><rect x="4" y="8" width="4" height="4"/><rect x="24" y="8" width="4" height="4"/><rect x="4" y="12" width="4" height="8"/><rect x="24" y="12" width="4" height="8"/><rect x="4" y="20" width="4" height="4"/><rect x="24" y="20" width="4" height="4"/><rect x="8" y="24" width="16" height="4"/><rect x="14" y="10" width="4" height="4"/><rect x="14" y="16" width="4" height="8"/></g>`,
  warning: `<g fill="currentColor"><rect x="14" y="4" width="4" height="4"/><rect x="10" y="8" width="4" height="4"/><rect x="18" y="8" width="4" height="4"/><rect x="6" y="12" width="4" height="4"/><rect x="22" y="12" width="4" height="4"/><rect x="4" y="16" width="4" height="12"/><rect x="24" y="16" width="4" height="12"/><rect x="4" y="28" width="24" height="4"/><rect x="14" y="10" width="4" height="10"/><rect x="14" y="22" width="4" height="4"/></g>`,
  note: `<g fill="currentColor"><rect x="6" y="4" width="20" height="4"/><rect x="6" y="8" width="4" height="20"/><rect x="22" y="8" width="4" height="20"/><rect x="6" y="26" width="20" height="4"/><rect x="10" y="10" width="10" height="4"/><rect x="10" y="16" width="8" height="4"/><rect x="10" y="22" width="12" height="4"/></g>`,
  terminal: `<g fill="currentColor"><rect x="4" y="6" width="24" height="4"/><rect x="4" y="10" width="4" height="16"/><rect x="24" y="10" width="4" height="16"/><rect x="4" y="24" width="24" height="4"/><rect x="8" y="12" width="4" height="4"/><rect x="12" y="16" width="4" height="4"/><rect x="8" y="20" width="4" height="4"/><rect x="16" y="20" width="8" height="4"/></g>`,
  package: `<g fill="currentColor"><rect x="8" y="4" width="16" height="4"/><rect x="4" y="8" width="24" height="4"/><rect x="6" y="12" width="4" height="16"/><rect x="22" y="12" width="4" height="16"/><rect x="6" y="26" width="20" height="4"/><rect x="14" y="8" width="4" height="22"/></g>`,
  layer: `<g fill="currentColor"><rect x="12" y="4" width="8" height="4"/><rect x="4" y="8" width="24" height="4"/><rect x="12" y="12" width="8" height="4"/><rect x="4" y="16" width="24" height="4"/><rect x="12" y="20" width="8" height="4"/><rect x="4" y="24" width="24" height="4"/></g>`,
  plug: `<g fill="currentColor"><rect x="10" y="4" width="4" height="8"/><rect x="18" y="4" width="4" height="8"/><rect x="8" y="12" width="16" height="12"/><rect x="12" y="24" width="8" height="4"/><rect x="14" y="28" width="4" height="4"/></g>`,
  code: `<g fill="currentColor"><rect x="12" y="8" width="4" height="4"/><rect x="8" y="12" width="4" height="4"/><rect x="4" y="16" width="4" height="4"/><rect x="8" y="20" width="4" height="4"/><rect x="12" y="24" width="4" height="4"/><rect x="16" y="8" width="4" height="4"/><rect x="20" y="12" width="4" height="4"/><rect x="24" y="16" width="4" height="4"/><rect x="20" y="20" width="4" height="4"/><rect x="16" y="24" width="4" height="4"/></g>`,
  pencil: `<g fill="currentColor"><rect x="4" y="24" width="4" height="4"/><rect x="8" y="20" width="4" height="4"/><rect x="12" y="16" width="4" height="4"/><rect x="16" y="12" width="4" height="4"/><rect x="20" y="8" width="4" height="4"/><rect x="24" y="4" width="4" height="4"/><rect x="20" y="4" width="8" height="4"/><rect x="4" y="20" width="4" height="8"/></g>`,
  book: `<g fill="currentColor"><rect x="6" y="4" width="20" height="4"/><rect x="6" y="8" width="4" height="20"/><rect x="22" y="8" width="4" height="20"/><rect x="6" y="26" width="20" height="4"/><rect x="10" y="10" width="10" height="4"/><rect x="10" y="16" width="8" height="4"/><rect x="10" y="22" width="12" height="4"/></g>`,
  shield: `<g fill="currentColor"><rect x="10" y="4" width="12" height="4"/><rect x="6" y="8" width="4" height="4"/><rect x="22" y="8" width="4" height="4"/><rect x="6" y="12" width="4" height="8"/><rect x="22" y="12" width="4" height="8"/><rect x="8" y="20" width="4" height="4"/><rect x="20" y="20" width="4" height="4"/><rect x="12" y="24" width="8" height="4"/><rect x="14" y="28" width="4" height="4"/><rect x="12" y="12" width="4" height="4"/><rect x="16" y="16" width="4" height="4"/><rect x="20" y="10" width="4" height="4"/></g>`,
  link: `<g fill="currentColor"><rect x="6" y="10" width="10" height="4"/><rect x="4" y="14" width="4" height="8"/><rect x="6" y="22" width="10" height="4"/><rect x="16" y="10" width="10" height="4"/><rect x="24" y="14" width="4" height="8"/><rect x="16" y="22" width="10" height="4"/><rect x="12" y="14" width="8" height="4"/></g>`,
  sparkle: `<g fill="currentColor"><rect x="14" y="4" width="4" height="24"/><rect x="4" y="14" width="24" height="4"/><rect x="10" y="10" width="12" height="12"/></g>`,
};

const pixelPaths = {
  apps: `<rect class="p-a" x="2" y="4" width="28" height="24"/><rect class="p-l" x="4" y="8" width="24" height="18"/><rect class="p-b" x="4" y="4" width="24" height="4"/><rect class="p-s" x="5" y="5" width="2" height="2"/><rect class="p-s" x="9" y="5" width="2" height="2"/><rect class="p-a" x="7" y="11" width="7" height="6"/><rect class="p-f" x="17" y="11" width="8" height="6"/><rect class="p-f" x="7" y="19" width="7" height="5"/><rect class="p-b" x="17" y="19" width="8" height="5"/>`,
  store: `<rect class="p-a" x="3" y="4" width="26" height="7"/><rect class="p-b" x="7" y="4" width="4" height="7"/><rect class="p-b" x="15" y="4" width="4" height="7"/><rect class="p-b" x="23" y="4" width="4" height="7"/><rect class="p-f" x="5" y="11" width="22" height="17"/><rect class="p-s" x="7" y="13" width="18" height="13"/><rect class="p-a" x="8" y="15" width="4" height="4"/><rect class="p-a" x="20" y="15" width="4" height="4"/><rect class="p-a" x="13" y="18" width="6" height="8"/><rect class="p-b" x="14" y="19" width="4" height="2"/>`,
  platform: `<rect class="p-f" x="3" y="4" width="26" height="7"/><rect class="p-s" x="5" y="6" width="22" height="3"/><rect class="p-b" x="5" y="6" width="2" height="2"/><rect class="p-a" x="3" y="13" width="26" height="7"/><rect class="p-l" x="5" y="15" width="22" height="3"/><rect class="p-s" x="23" y="15" width="2" height="2"/><rect class="p-f" x="3" y="22" width="26" height="6"/><rect class="p-s" x="5" y="24" width="22" height="2"/><rect class="p-b" x="23" y="6" width="2" height="2"/>`,
  reference: `<rect class="p-a" x="4" y="3" width="24" height="26"/><rect class="p-b" x="4" y="3" width="4" height="26"/><rect class="p-s" x="8" y="5" width="18" height="22"/><rect class="p-a" x="11" y="9" width="10" height="2"/><rect class="p-a" x="11" y="13" width="8" height="2"/><rect class="p-a" x="11" y="17" width="11" height="2"/><rect class="p-b" x="11" y="21" width="6" height="2"/><rect class="p-l" x="23" y="5" width="3" height="22"/>`,
  terminal: `<rect class="p-f" x="2" y="5" width="28" height="22"/><rect class="p-b" x="4" y="5" width="24" height="4"/><rect class="p-s" x="4" y="9" width="24" height="16"/><rect class="p-s" x="5" y="6" width="2" height="2"/><rect class="p-s" x="9" y="6" width="2" height="2"/><rect class="p-a" x="7" y="13" width="2" height="2"/><rect class="p-a" x="9" y="15" width="2" height="2"/><rect class="p-a" x="7" y="17" width="2" height="2"/><rect class="p-b" x="13" y="19" width="6" height="2"/>`,
  sparkle: `<rect class="p-a" x="14" y="3" width="4" height="26"/><rect class="p-a" x="3" y="14" width="26" height="4"/><rect class="p-b" x="11" y="11" width="10" height="10"/><rect class="p-s" x="14" y="14" width="4" height="4"/>`,
  package: `<rect class="p-a" x="5" y="10" width="22" height="17"/><rect class="p-b" x="8" y="5" width="16" height="6"/><rect class="p-f" x="8" y="22" width="16" height="3"/><rect class="p-s" x="14" y="6" width="4" height="5"/><rect class="p-s" x="14" y="17" width="4" height="5"/><rect class="p-f" x="5" y="14" width="22" height="3"/>`,
};

export function pixelIcon(name, size = 40, className = '') {
  const fallback = (pixelPaths[name] ?? pixelPaths.apps)
    .replaceAll('class="p-a"', 'class="p-a" fill="var(--accent)"')
    .replaceAll('class="p-b"', 'class="p-b" fill="var(--accent-secondary)"')
    .replaceAll('class="p-f"', 'class="p-f" fill="var(--foreground)"')
    .replaceAll('class="p-s"', 'class="p-s" fill="var(--surface)"')
    .replaceAll('class="p-l"', 'class="p-l" fill="color-mix(in srgb,var(--accent) 14%,var(--surface))"');
  return `<svg class="pixel-icon${className ? ` ${className}` : ''}" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" shape-rendering="crispEdges" aria-hidden="true">${fallback}</svg>`;
}

export function code(language, body, filename = '') {
  return `<figure class="code" data-code>
    <figcaption><span>${filename || language}</span><button type="button" data-copy>${icon('copy')}<span>Copy</span></button></figcaption>
    <pre><code${language ? ` data-lang="${language}"` : ''}>${esc(body)}</code></pre>
  </figure>`;
}

export function tabs(items) {
  return `<div class="code-tabs" data-tabs>
    <div class="tab-list" role="tablist">${items
      .map((item, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${i === 0}">${item.label}</button>`)
      .join('')}</div>
    ${items
      .map(
        (item, i) => `<div class="tab-panel" role="tabpanel" data-panel="${i}"${i === 0 ? '' : ' hidden'}>${code(item.language, item.code, item.filename)}</div>`
      )
      .join('')}
  </div>`;
}

export function callout(tone, title, body) {
  const mapped = tone === 'warning' ? 'warning' : tone === 'important' ? 'important' : undefined;
  return `<aside class="rwds-callout"${mapped ? ` data-tone="${mapped}"` : ''}><strong>${title}</strong><p>${body}</p></aside>`;
}

export function endpoint(method, path, description) {
  return `<div class="endpoint"><span class="method" data-method="${method}">${method}</span><code>${esc(path)}</code><span>${description}</span></div>`;
}

export function table(headers, rows) {
  return `<div class="rwds-table-wrap"><table class="rwds-table"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div>`;
}

export function step(number, title, body) {
  return `<div class="step"><span class="step-number">${number}</span><div class="step-body"><h3>${title}</h3>${body}</div></div>`;
}
