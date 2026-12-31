import {callout, code, table} from './ui.mjs';

export const osTerminal = {
  title: 'Terminal — rumahl.dev',
  description: 'Use the rumahl OS Terminal: account shells without a second login, tabs, copy and paste, context menu, colours and glass settings, rsh, rumahl and rml commands.',
  slug: 'os-terminal',
  active: 'os-terminal',
  canonical: '/docs/os-terminal/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/os/">rumahl OS</a><span>/</span><span>Terminal</span></div>
<p class="eyebrow">rumahl OS · Terminal</p>
<h1>A real shell for your account.</h1>
<p class="doc-lead">Terminal connects a browser tab to a real command shell. Native tabs use the account that is already signed in to rumahl OS, so opening or reconnecting never asks for the password again.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 26 December 2026</span><span>Account shell · rsh · rumahl</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="sessions">Two kinds of terminal tab</h2>
${table(['Tab type', 'What it runs'], [
  ['<strong>Native host access</strong>', 'A shell for your signed-in rumahl OS account with its normal permissions. The working directory starts in your home folder and there is no separate sign-in prompt.'],
  ['<strong>Isolated shell</strong>', 'A Bash session in a separate container, when this device configures the sandbox image. The button is disabled with an explanation when it is not configured.'],
])}
<p>Opening Terminal in a new tab or reconnecting never re-prompts for the password: the browser session is already authenticated and the platform resolves the account from it. Each terminal tab starts its own shell process and keeps its own scrollback, and up to six tabs can be open in one window.</p>
<p>Terminal is part of <strong>Settings → OS mode</strong>. It is available in Developer mode when the device enables host access. If you enable <strong>Keep Terminal in other modes</strong> while in Developer mode, the Terminal stays available after lowering your mode for this account in this browser; permissions and the account shell stay the same. A device override can apply the same policy to every account on the device, and administrators can restrict advanced or developer modes by policy.</p>

<h2 id="shell">Your home, the OS layout and Linux login</h2>
<p>The native shell runs as your real Linux account. The username, home directory, ownership and password are the same as for the web sign-in and the local console login on <code>tty1</code>:</p>
${table(['Path', 'Contents'], [
  ['<code>/user/&lt;username&gt;</code>', 'Your home folder with Desktop, Documents, Downloads, Music, Pictures, Shared, Templates and Videos.'],
  ['<code>/user/shared</code>', 'The shared folder visible to every account.'],
  ['<code>/apps</code>', 'Installed application storage and data directories.'],
  ['<code>/system</code>', 'Read-only OS tree; <code>/system/root</code> is the protected administrator home.'],
])}
<p>There is no <code>apt</code> or <code>dpkg</code> in rumahl OS and the system tree is read-only at runtime. Install software with the Store or <code>rml install</code>. Native data lives on the separate data volume and survives system updates.</p>
${callout('note', 'No root in a normal session', 'A normal Terminal is never a root shell. Root access is reserved for the boot Recovery Environment, reached from the device boot menu or its dedicated web terminal.')}

<h2 id="commands">rumahl, rml and rsh</h2>
<p>The native shell puts the rumahl OS tools on <code>PATH</code>, both in the full Bash shell and in the built-in Rumahl Shell fallback. <code>rml</code> is an alias for <code>rumahl</code>; <code>rsh</code> is the Rumahl Shell.</p>
${code('bash', `rumahl help              # overview of every command
rumahl help install      # help for one command
rumahl info              # version, account, machine, home and shell
rumahl version
rumahl whoami
rumahl cli               # list available rumahl OS CLIs
rumahl search <query>    # search the configured Store
rumahl list              # installed apps
rumahl install <app|file> [--source URL] [--file PATH] [--allow-unsigned] [--update]
rumahl start <app>
rumahl stop <app>
rumahl update [app]
rumahl remove <app>
rumahl run FILE.rux [args]   # run a native rumahl OS program
rumahl shell                 # open the Rumahl Shell (same as rsh)`, 'rumahl OS command line')}
<p><code>rumahl install</code> accepts a Store app id, slug or title as well as a local package directory or ZIP. A local unsigned app requires explicit confirmation and <code>--allow-unsigned</code> (see <a href="/docs/custom-apps/">Custom apps</a>). <code>rumahl start</code>, <code>stop</code>, <code>remove</code> and <code>update</code> talk to the local platform, and failures report the concrete reason from the OS instead of a generic shell error. <code>rumahl run</code> only runs files with the native <code>.rux</code> extension.</p>
<p><code>rsh</code> is useful on minimal images where common coreutils are not installed. Its own commands cover files and folders (<code>pwd</code>, <code>cd</code>, <code>ls</code>, <code>cat</code>, <code>head</code>, <code>tail</code>, <code>mkdir</code>, <code>rmdir</code>, <code>rm</code>, <code>touch</code>, <code>cp</code>, <code>mv</code>, <code>wc</code>, <code>find</code>), text and tools (<code>echo</code>, <code>grep</code>, <code>clear</code>, <code>whoami</code>, <code>hostname</code>, <code>date</code>, <code>uname</code>, <code>env</code>, <code>which</code>) and the rumahl commands above, with simple redirection, pipes and command sequences. <code>help</code> lists everything, <code>help &lt;command&gt;</code> explains one command, and <code>exit</code> / <code>quit</code> closes the shell.</p>

<h2 id="clipboard">Copy, paste, keys and context menu</h2>
<p>Right-click in the terminal opens the terminal actions menu with <strong>Copy</strong>, <strong>Paste</strong>, <strong>Select all</strong> and <strong>Clear terminal</strong>. The same actions are on the keyboard:</p>
${table(['Action', 'Keys'], [
  ['Copy selection', '<code>Ctrl+Shift+C</code>, <code>⌘+C</code>, <code>Ctrl+Insert</code> (or <code>Ctrl+C</code> when text is selected)'],
  ['Paste', '<code>Ctrl+Shift+V</code>, <code>⌘+V</code>, <code>Shift+Insert</code>, or the browser paste event'],
  ['Interrupt the running command', '<code>Ctrl+C</code> with no selection'],
  ['Select all', 'Terminal actions menu or normal terminal selection'],
  ['New tab / close tab', '<code>Ctrl+Shift+T</code> / <code>Ctrl+Shift+W</code>'],
])}
<p>Paste works for small and large clipboard blocks and respects the browser’s clipboard permission. Tab, arrows, Home/End, Page Up/Down, function keys and modifier combinations are forwarded to the shell as terminal input; the terminal has its own scrollback history and keeps the screen layout stable while resizing the window.</p>

<h2 id="settings">Colours, text and glass</h2>
<p>Open the terminal settings from the gear button in the terminal titlebar (or <strong>Settings → Apps → System apps → Terminal</strong>). Preferences are saved for this browser profile:</p>
<ul>
  <li><strong>Colour schemes:</strong> Midnight, Graphite, Ocean, Forest, Amber, Light or Custom.</li>
  <li><strong>Custom colours:</strong> background, text colour, cursor and glow colour, and an optional soft background glow.</li>
  <li><strong>Glass:</strong> translucent terminal background using the OS glass style, with the Glass Engine, SVG refraction or CSS blur, plus background opacity and blur strength.</li>
  <li><strong>Text:</strong> font size, blinking cursor and scrollback line count.</li>
  <li><strong>Reset appearance:</strong> returns colours, glass and text controls to their defaults.</li>
</ul>
<p>Starting a shell, reconnecting and opening a new tab all use the same saved appearance. A command that is not installed prints the shell’s normal error, and external programs are used when they are present in the image; the built-in <code>rsh</code> commands work without them.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/os-files/">Files</a> — upload, download and manage the same home folder visually.</li>
  <li><a href="/docs/os-editor/">Text Editor</a> — write files that appear in the shell immediately.</li>
  <li><a href="/docs/os-settings/">Settings</a> — OS mode and Terminal availability.</li>
  <li><a href="/docs/os-recovery/">Recovery environment</a> — the only place with a root terminal.</li>
</ul>
</div>`,
};
