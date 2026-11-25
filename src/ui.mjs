export const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');



export function icon(name, size = 16) {
  const glyph = pixelGlyphs[name] ?? pixelGlyphs.info;
  return `<svg class="icon icon-pixel" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" shape-rendering="crispEdges" aria-hidden="true">${glyph}</svg>`;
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
  x: `<g fill="currentColor"><rect x="7" y="7" width="4" height="4"/><rect x="11" y="11" width="4" height="4"/><rect x="15" y="15" width="4" height="4"/><rect x="19" y="19" width="4" height="4"/><rect x="23" y="23" width="4" height="4"/><rect x="23" y="7" width="4" height="4"/><rect x="19" y="11" width="4" height="4"/><rect x="15" y="15" width="4" height="4"/><rect x="11" y="19" width="4" height="4"/><rect x="7" y="23" width="4" height="4"/></g>`,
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

const pixelScenes = {
  apps: `<rect class="p-a" x="3" y="3" width="22" height="3"/><rect class="p-f" x="3" y="3" width="2" height="17"/><rect class="p-f" x="23" y="5" width="2" height="15"/><rect class="p-f" x="3" y="18" width="22" height="2"/><rect class="p-s" x="5" y="6" width="18" height="12"/><rect class="p-a" x="7" y="8" width="5" height="4"/><rect class="p-f" x="14" y="8" width="5" height="4"/><rect class="p-f" x="7" y="13" width="5" height="3"/><rect class="p-b" x="14" y="13" width="5" height="3"/><rect class="p-d" x="19" y="14" width="10" height="7"/><rect class="p-a" x="19" y="14" width="10" height="2"/><rect class="p-b" x="21" y="17" width="2" height="2"/><rect class="p-b" x="23" y="19" width="5" height="1"/><rect class="p-b" x="27" y="5" width="2" height="2"/><rect class="p-a" x="2" y="21" width="2" height="2"/>`,
  stores: `<rect class="p-a" x="4" y="4" width="24" height="6"/><rect class="p-b" x="8" y="4" width="4" height="6"/><rect class="p-b" x="16" y="4" width="4" height="6"/><rect class="p-b" x="24" y="4" width="4" height="6"/><rect class="p-f" x="6" y="10" width="20" height="12"/><rect class="p-s" x="8" y="12" width="16" height="8"/><rect class="p-a" x="14" y="15" width="6" height="7"/><rect class="p-b" x="9" y="13" width="4" height="4"/><rect class="p-b" x="21" y="13" width="4" height="4"/><rect class="p-b" x="2" y="18" width="5" height="4"/><rect class="p-f" x="27" y="16" width="3" height="6"/><rect class="p-a" x="25" y="20" width="2" height="2"/><rect class="p-b" x="4" y="3" width="2" height="2"/>`,
  themes: `<rect class="p-f" x="11" y="3" width="10" height="2"/><rect class="p-f" x="9" y="5" width="2" height="8"/><rect class="p-f" x="21" y="5" width="2" height="8"/><rect class="p-f" x="11" y="13" width="10" height="2"/><rect class="p-a" x="11" y="5" width="5" height="8"/><rect class="p-s" x="16" y="5" width="5" height="8"/><rect class="p-a" x="4" y="15" width="12" height="6"/><rect class="p-b" x="6" y="17" width="2" height="2"/><rect class="p-b" x="10" y="17" width="2" height="2"/><rect class="p-s" x="8" y="19" width="2" height="2"/><rect class="p-f" x="18" y="16" width="2" height="7"/><rect class="p-b" x="20" y="15" width="4" height="4"/><rect class="p-b" x="25" y="5" width="4" height="3"/><rect class="p-a" x="25" y="9" width="4" height="3"/><rect class="p-f" x="25" y="13" width="4" height="3"/><rect class="p-a" x="2" y="3" width="2" height="2"/>`,
  platform: `<rect class="p-f" x="4" y="4" width="20" height="4"/><rect class="p-s" x="6" y="5" width="16" height="2"/><rect class="p-b" x="20" y="5" width="2" height="2"/><rect class="p-a" x="4" y="10" width="24" height="4"/><rect class="p-l" x="6" y="11" width="20" height="2"/><rect class="p-s" x="24" y="11" width="2" height="2"/><rect class="p-f" x="4" y="16" width="20" height="4"/><rect class="p-s" x="6" y="17" width="16" height="2"/><rect class="p-b" x="20" y="17" width="2" height="2"/><rect class="p-a" x="25" y="4" width="5" height="5"/><rect class="p-s" x="26" y="5" width="3" height="3"/><rect class="p-b" x="26" y="16" width="2" height="2"/><rect class="p-b" x="29" y="19" width="2" height="2"/><rect class="p-a" x="2" y="21" width="2" height="2"/>`,
  home: `<rect class="p-f" x="2" y="20" width="28" height="2"/><rect class="p-l" x="7" y="9" width="15" height="11"/><rect class="p-a" x="5" y="7" width="19" height="2"/><rect class="p-a" x="8" y="5" width="13" height="2"/><rect class="p-a" x="12" y="3" width="5" height="2"/><rect class="p-s" x="9" y="11" width="3" height="3"/><rect class="p-s" x="17" y="11" width="3" height="3"/><rect class="p-a" x="13" y="13" width="3" height="7"/><rect class="p-f" x="24" y="10" width="6" height="10"/><rect class="p-s" x="25" y="11" width="4" height="2"/><rect class="p-b" x="25" y="14" width="4" height="1"/><rect class="p-b" x="25" y="16" width="4" height="1"/><rect class="p-a" x="25" y="18" width="2" height="2"/><rect class="p-b" x="3" y="17" width="2" height="3"/><rect class="p-b" x="5" y="15" width="2" height="5"/><rect class="p-b" x="23" y="6" width="2" height="2"/><rect class="p-b" x="27" y="4" width="2" height="2"/>`,
  package: `<rect class="p-f" x="4" y="20" width="24" height="2"/><rect class="p-a" x="6" y="5" width="20" height="3"/><rect class="p-b" x="6" y="8" width="20" height="12"/><rect class="p-l" x="8" y="10" width="16" height="8"/><rect class="p-a" x="15" y="8" width="2" height="12"/><rect class="p-s" x="9" y="12" width="4" height="4"/><rect class="p-f" x="9" y="13" width="4" height="1"/><rect class="p-s" x="17" y="14" width="5" height="2"/><rect class="p-s" x="17" y="17" width="4" height="1"/><rect class="p-b" x="26" y="4" width="2" height="2"/><rect class="p-b" x="3" y="14" width="2" height="2"/>`,
  sign: `<rect class="p-f" x="3" y="19" width="20" height="1"/><rect class="p-f" x="5" y="21" width="12" height="1"/><rect class="p-a" x="6" y="5" width="8" height="2"/><rect class="p-a" x="4" y="7" width="2" height="8"/><rect class="p-a" x="6" y="15" width="8" height="2"/><rect class="p-a" x="12" y="7" width="2" height="8"/><rect class="p-s" x="7" y="8" width="4" height="6"/><rect class="p-b" x="14" y="10" width="12" height="2"/><rect class="p-b" x="18" y="12" width="2" height="2"/><rect class="p-b" x="22" y="12" width="2" height="3"/><rect class="p-b" x="26" y="5" width="2" height="2"/><rect class="p-b" x="25" y="17" width="4" height="1"/>`,
  launch: `<rect class="p-f" x="5" y="4" width="22" height="3"/><rect class="p-f" x="5" y="7" width="2" height="12"/><rect class="p-f" x="25" y="7" width="2" height="12"/><rect class="p-f" x="5" y="19" width="22" height="2"/><rect class="p-s" x="7" y="7" width="18" height="12"/><rect class="p-a" x="13" y="9" width="3" height="8"/><rect class="p-a" x="16" y="11" width="3" height="4"/><rect class="p-b" x="19" y="12" width="2" height="2"/><rect class="p-f" x="3" y="21" width="26" height="1"/>`,
  guidelines: `<rect class="p-f" x="3" y="21" width="26" height="1"/><rect class="p-a" x="8" y="3" width="16" height="3"/><rect class="p-f" x="8" y="6" width="2" height="14"/><rect class="p-f" x="22" y="6" width="2" height="14"/><rect class="p-f" x="8" y="19" width="16" height="2"/><rect class="p-s" x="10" y="7" width="12" height="10"/><rect class="p-b" x="12" y="9" width="2" height="2"/><rect class="p-a" x="15" y="9" width="4" height="2"/><rect class="p-b" x="12" y="13" width="2" height="2"/><rect class="p-a" x="15" y="13" width="4" height="2"/><rect class="p-b" x="25" y="5" width="3" height="2"/><rect class="p-b" x="26" y="9" width="2" height="2"/><rect class="p-b" x="4" y="9" width="2" height="2"/><rect class="p-b" x="3" y="13" width="2" height="2"/>`,
};

export function pixelScene(name, width = 360, className = '') {
  const scene = pixelScenes[name] ?? pixelScenes.apps;
  return `<svg class="pixel-scene${className ? ` ${className}` : ''}" width="${width}" height="${width * 24 / 32}" viewBox="0 0 32 24" fill="none" shape-rendering="crispEdges" aria-hidden="true">${scene}</svg>`;
}

const pixelPaths = {
  apps: `<rect class="p-a" x="2" y="4" width="28" height="24"/><rect class="p-l" x="4" y="8" width="24" height="18"/><rect class="p-b" x="4" y="4" width="24" height="4"/><rect class="p-s" x="5" y="5" width="2" height="2"/><rect class="p-s" x="9" y="5" width="2" height="2"/><rect class="p-a" x="7" y="11" width="7" height="6"/><rect class="p-f" x="17" y="11" width="8" height="6"/><rect class="p-f" x="7" y="19" width="7" height="5"/><rect class="p-b" x="17" y="19" width="8" height="5"/>`,
  store: `<rect class="p-a" x="3" y="4" width="26" height="7"/><rect class="p-b" x="7" y="4" width="4" height="7"/><rect class="p-b" x="15" y="4" width="4" height="7"/><rect class="p-b" x="23" y="4" width="4" height="7"/><rect class="p-f" x="5" y="11" width="22" height="17"/><rect class="p-s" x="7" y="13" width="18" height="13"/><rect class="p-a" x="8" y="15" width="4" height="4"/><rect class="p-a" x="20" y="15" width="4" height="4"/><rect class="p-a" x="13" y="18" width="6" height="8"/><rect class="p-b" x="14" y="19" width="4" height="2"/>`,
  platform: `<rect class="p-f" x="3" y="4" width="26" height="7"/><rect class="p-s" x="5" y="6" width="22" height="3"/><rect class="p-b" x="5" y="6" width="2" height="2"/><rect class="p-a" x="3" y="13" width="26" height="7"/><rect class="p-l" x="5" y="15" width="22" height="3"/><rect class="p-s" x="23" y="15" width="2" height="2"/><rect class="p-f" x="3" y="22" width="26" height="6"/><rect class="p-s" x="5" y="24" width="22" height="2"/><rect class="p-b" x="23" y="6" width="2" height="2"/>`,
  reference: `<rect class="p-a" x="4" y="3" width="24" height="26"/><rect class="p-b" x="4" y="3" width="4" height="26"/><rect class="p-s" x="8" y="5" width="18" height="22"/><rect class="p-a" x="11" y="9" width="10" height="2"/><rect class="p-a" x="11" y="13" width="8" height="2"/><rect class="p-a" x="11" y="17" width="11" height="2"/><rect class="p-b" x="11" y="21" width="6" height="2"/><rect class="p-l" x="23" y="5" width="3" height="22"/>`,
  terminal: `<rect class="p-f" x="2" y="5" width="28" height="22"/><rect class="p-b" x="4" y="5" width="24" height="4"/><rect class="p-s" x="4" y="9" width="24" height="16"/><rect class="p-s" x="5" y="6" width="2" height="2"/><rect class="p-s" x="9" y="6" width="2" height="2"/><rect class="p-a" x="7" y="13" width="2" height="2"/><rect class="p-a" x="9" y="15" width="2" height="2"/><rect class="p-a" x="7" y="17" width="2" height="2"/><rect class="p-b" x="13" y="19" width="6" height="2"/>`,
  sparkle: `<rect class="p-a" x="14" y="3" width="4" height="26"/><rect class="p-a" x="3" y="14" width="26" height="4"/><rect class="p-b" x="11" y="11" width="10" height="10"/><rect class="p-s" x="14" y="14" width="4" height="4"/>`,
  shield: `<rect class="p-a" x="8" y="4" width="16" height="4"/><rect class="p-a" x="5" y="8" width="22" height="7"/><rect class="p-a" x="6" y="15" width="20" height="6"/><rect class="p-a" x="9" y="21" width="14" height="4"/><rect class="p-a" x="13" y="25" width="6" height="3"/><rect class="p-l" x="9" y="9" width="14" height="8"/><rect class="p-b" x="14" y="13" width="4" height="4"/>`,
  theme: `<rect class="p-f" x="12" y="4" width="8" height="4"/><rect class="p-f" x="8" y="8" width="4" height="4"/><rect class="p-f" x="20" y="8" width="4" height="4"/><rect class="p-f" x="4" y="12" width="4" height="8"/><rect class="p-f" x="24" y="12" width="4" height="8"/><rect class="p-f" x="8" y="20" width="4" height="4"/><rect class="p-f" x="20" y="20" width="4" height="4"/><rect class="p-f" x="12" y="24" width="8" height="4"/><rect class="p-a" x="8" y="12" width="8" height="8"/><rect class="p-s" x="16" y="12" width="8" height="8"/><rect class="p-b" x="16" y="12" width="2" height="8"/>`,
  palette: `<rect class="p-a" x="5" y="8" width="22" height="16"/><rect class="p-l" x="8" y="5" width="16" height="4"/><rect class="p-l" x="9" y="23" width="12" height="4"/><rect class="p-s" x="14" y="12" width="5" height="5"/><rect class="p-b" x="8" y="10" width="4" height="4"/><rect class="p-f" x="17" y="8" width="4" height="4"/><rect class="p-b" x="22" y="16" width="4" height="4"/><rect class="p-f" x="11" y="18" width="4" height="4"/>`,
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
