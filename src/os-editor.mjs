import {callout, table} from './ui.mjs';

export const osEditor = {
  title: 'Text Editor — rumahl.dev',
  description: 'Use the rumahl OS Text Editor: plain text and Markdown, visual and source modes, formatting, tabs, Save as, opening history and context menus.',
  slug: 'os-editor',
  active: 'os-editor',
  canonical: '/docs/os-editor/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/os/">rumahl OS</a><span>/</span><span>Text Editor</span></div>
<p class="eyebrow">rumahl OS · Text Editor</p>
<h1>Write plain text and Markdown.</h1>
<p class="doc-lead">Text Editor is the first-party writing app for rumahl OS. It edits files in your personal storage, shows a visual Markdown editor or the raw source, and saves back to the same home folder you see in Files and the Terminal.</p>
<div class="doc-meta"><span>7 min read</span><span>Updated 26 December 2026</span><span>Workspace · personal files</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="open">Opening and saving</h2>
<p>Open the editor from the launcher, from Files with <strong>Open With</strong>, or through the editor’s own <strong>Open file</strong> action, which uses the rumahl OS file picker. Each window keeps its own tabs, so you can edit several files side by side or in separate windows.</p>
<ul>
  <li><strong>New / New window:</strong> start an untitled plain-text or Markdown document, or open a second editor window.</li>
  <li><strong>Save / Save as:</strong> write back to the current file or choose a name and folder in your personal storage. A name that is already taken is rejected with an inline message.</li>
  <li><strong>Reload:</strong> discard unsaved edits and load the saved file again. The editor asks before throwing changes away.</li>
  <li><strong>Close tab / Close window:</strong> if a document is unsaved, you choose between keeping it open and discarding it.</li>
  <li><strong>Errors:</strong> missing files, files that are not plain text, files that are too large and storage failures appear as a clear message instead of an empty document.</li>
</ul>
${callout('note', 'Files are the source of truth', 'The editor reads and writes your real home folder under <code>/user/&lt;name&gt;</code>. A file saved here appears immediately in Files and at the same path in the Terminal.')}

<h2 id="formats">Plain text, Markdown and view modes</h2>
<p>Untitled documents can be created as <strong>Plain text</strong> or <strong>Markdown</strong>. The type is detected when opening an existing file from its extension. Markdown files switch between four views from the titlebar:</p>
${table(['Mode', 'What you see'], [
  ['<strong>Visual editor</strong>', 'A formatted rich-text surface with the formatting ribbon, suitable for writing Markdown without markup in the way.'],
  ['<strong>Source + preview</strong>', 'Markdown source and rendered preview next to each other, both updating as you type.'],
  ['<strong>Preview</strong>', 'Only the rendered Markdown output.'],
  ['<strong>Markdown source</strong>', 'The raw Markdown text with line numbers, word wrap and spell check.'],
])}
<p>Plain-text documents stay in the source view. Line numbers, word wrap and spell check are toggled from the editor options; the status line shows the current line and column, character and word count, and whether the document is saved or has unsaved changes.</p>

<h2 id="formatting">Formatting ribbon</h2>
<p>The formatting ribbon is available in the visual Markdown editor and groups the actions the way a writing app expects:</p>
<ul>
  <li><strong>History:</strong> undo and redo.</li>
  <li><strong>Paragraph style:</strong> paragraph, heading levels 1 to 6 and block formats.</li>
  <li><strong>Text style:</strong> bold, italic, strikethrough, inline code and links with a URL prompt.</li>
  <li><strong>Lists and blocks:</strong> bulleted and numbered lists, task lists, quotes, code blocks, horizontal rules, tables and images with a URL and alt description.</li>
  <li><strong>More menu:</strong> the less frequent block actions stay one level down so the ribbon remains calm on small windows.</li>
</ul>
<p>Links can be opened from the document, removed again, and images are previewed inside the editor. When a Markdown file has no changes, the preview and source always render the same document; switching modes never rewrites the file on disk until you save.</p>

<h2 id="tabs">Tabs and multiple windows</h2>
<p>Tabs in one window share the editor window and are switchable with the keyboard; the tab strip also offers a new tab and a new window. A separate window is useful when you want to compare two files or keep reference notes visible while writing. Each tab tracks its own saved path and unsaved state, so closing one tab never closes another or hides its changes.</p>

<h2 id="menu">Context menu and keyboard</h2>
<p>Right-click inside the editor opens the editor actions menu with the usual editing controls, disabled automatically when they do not apply (for example Cut and Paste on a read-only preview):</p>
${table(['Action', 'Shortcut', 'Notes'], [
  ['Undo / Redo', '<code>Ctrl+Z</code> / <code>Ctrl+Shift+Z</code>', 'Works on the active editable surface.'],
  ['Cut', '<code>Ctrl+X</code>', 'Requires a selection and an editable document.'],
  ['Copy', '<code>Ctrl+C</code>', 'Copies the current selection.'],
  ['Paste', '<code>Ctrl+V</code>', 'Requires clipboard permission from the browser.'],
  ['Select all', '<code>Ctrl+A</code>', 'Selects the document content.'],
  ['Save', '<code>Ctrl+S</code>', 'Saves the active tab; unavailable when there is nothing to save or the document is read-only.'],
])}
<p>The File, Edit and View menus in the titlebar offer the same actions plus new tab, new window, open, save as, reload, close tab, line numbers, word wrap and spell check. Escape closes menus and dialogs before the window itself.</p>

<h2 id="access">Access and limits</h2>
<ul>
  <li>The editor works on personal files for the signed-in account. Files opened from system or app areas in advanced mode are loaded read-only.</li>
  <li>A file that the account cannot write opens read-only and clearly says so in the status line; the save actions are disabled.</li>
  <li>Secrets and application data are managed in Settings → Apps and are not edited through the personal file paths.</li>
  <li>Because the editor uses the account’s existing storage limits, a full data volume or a configured personal storage limit is reported as a save error instead of silently losing content.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/os-files/">Files</a> — browse, upload and organise the same folders.</li>
  <li><a href="/docs/os-terminal/">Terminal</a> — edit with shell tools and run <code>rumahl</code> / <code>rsh</code> commands.</li>
  <li><a href="/docs/os-settings/">Settings</a> — themes, fonts and accessibility preferences.</li>
</ul>
</div>`,
};
