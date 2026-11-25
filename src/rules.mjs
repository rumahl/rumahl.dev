import {icon, pixelIcon, pixelScene} from './ui.mjs';

const rule = (tone, {icon: iconName, text}) => `<article class="rule-card ${tone}">
  <span class="rule-card-icon">${pixelIcon(iconName, 24)}</span>
  <p>${text}</p>
</article>`;

export function rulesSection({scene, title, lead, dos, donts}) {
  return `<section class="docs-section-body rules-section" id="dos-and-donts">
  <div class="rules-head">
    <div class="rules-head-copy">
      <span class="content-eyebrow">${icon('check')} Dos and don’ts</span>
      <h2>${title}</h2>
      <p>${lead}</p>
    </div>
    <div class="rules-head-scene">${pixelScene(scene, 360)}</div>
  </div>
  <div class="rules-columns">
    <div class="rules-column do">
      <div class="rules-column-head">${icon('check')}<span>Do</span><small>${dos.length}</small></div>
      ${dos.map((item) => rule('do', item)).join('')}
    </div>
    <div class="rules-column dont">
      <div class="rules-column-head">${icon('x')}<span>Don’t</span><small>${donts.length}</small></div>
      ${donts.map((item) => rule('dont', item)).join('')}
    </div>
  </div>
</section>`;
}
