import {callout, table} from './ui.mjs';

export const osActivity = {
  title: 'Activity Manager and Activitys — rumahl.dev',
  description: 'Use the rumahl OS Activity Manager and Activitys: live usage, processes, running programs, background services, resource history, logs and failure causes.',
  slug: 'os-activity',
  active: 'os-activity',
  canonical: '/docs/os-activity/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/os/">rumahl OS</a><span>/</span><span>Activity Manager</span></div>
<p class="eyebrow">rumahl OS · Activity</p>
<h1>See what the device is doing.</h1>
<p class="doc-lead">Activity Manager is the first-party task manager. It shows live usage, the process list, running programs and windows, background services and current operations. Activitys is the companion log app with events, the system journal, container output and app logs.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 26 December 2026</span><span>Activity Manager · Activitys · logs</span></div>
<hr class="doc-divider" />
<div class="doc-body">
<h2 id="manager">Activity Manager pages</h2>
<p>Open Activity Manager from the launcher or from Settings → System. It shares the OS window chrome and titlebar, with search, a live “Updated” timestamp and refresh in the titlebar. On narrow screens every page turns into touch-sized cards and the filter/sort controls stay reachable.</p>
${table(['Page', 'What it shows'], [
  ['<strong>Overview</strong>', 'Summary cards for running programs, open windows, active services and processes; a storage warning banner; current actions with live progress; quick usage cards; latest problems from the activity log.'],
  ['<strong>Usage</strong>', 'Live resource history for CPU load, memory, temperature, network throughput and disk activity, plus per-core CPU charts, host name, cores, uptime and active services.'],
  ['<strong>Processes</strong>', 'Every running process with PID, user, state, threads, live CPU and memory use, and network counters.'],
  ['<strong>Programs</strong>', 'Apps and open windows with their state (running, open, minimized, idle), allowing you to open, show, close or restart them.'],
  ['<strong>Background services</strong>', 'The OS services that keep rumahl OS and apps running, with their live state and a link to System status.'],
])}
${callout('note', 'Plain service names', 'Internal OS services appear with readable names such as <strong>System Monitor</strong>, <strong>Diagnostics</strong>, <strong>Account Sync</strong> and <strong>rumahl Update Service</strong>, not as technical unit names. The OS core is protected: core processes cannot be stopped one by one from the process list and can only be restarted or shut down as a whole.')}

<h2 id="overview">Overview</h2>
<p>The overview is the first page after opening Activity Manager. It reports the current state of the device from real backend data, not placeholder values:</p>
<ul>
  <li><strong>Current actions:</strong> installations, updates and app control operations with their reported progress. If nothing is running, the section stays quiet.</li>
  <li><strong>Status and usage:</strong> live resource cards and a link into the full Usage page.</li>
  <li><strong>Latest problems:</strong> recent failures and denied actions from the activity log, with a button to open Activitys for the full history.</li>
  <li><strong>Storage banner:</strong> when a volume is at or above the warning threshold, a banner appears at the top of the overview with the used percentage, free space and a direct link to Settings → Storage. The same thresholds drive the warning marker on Settings → System → Storage and on individual volumes.</li>
</ul>

<h2 id="usage">Usage and processes</h2>
<p>The Usage page plots live samples with newest values on the right. Each metric card shows the current value, low, high and average over the visible window. CPU includes per-core cards for every logical core. Network shows receive/send rates and disk shows read/write activity.</p>
${table(['Process filter', 'Meaning'], [
  ['All', 'Every reported process on the device.'],
  ['Active', 'Processes currently consuming CPU or running.'],
  ['Services', 'System services and daemons.'],
  ['Core', 'Protected OS core processes.'],
  ['Suspended', 'Stopped or traced processes.'],
  ['Mine', 'Processes owned by your signed-in account.'],
])}
<p>Click a process to select it; <code>Ctrl/⌘</code>-click extends the selection and <code>Shift</code>-click selects a range. Sort by CPU, memory, threads or network. The process action menu offers <strong>End task</strong>, <strong>Force quit</strong>, <strong>Suspend</strong> and <strong>Resume</strong>, with confirmation for multi-process actions. If the selection contains a protected core process, the action is refused with an explanation that core processes can only be stopped by restarting or shutting down the whole OS. Failed actions are reported with the count and are also written to the activity log.</p>
<p>The Programs page lists running apps and their windows. <strong>Open</strong> launches an app that is not running, <strong>Show</strong> focuses or restores its window, <strong>Close</strong> closes the window and <strong>Restart</strong> closes and starts the app fresh. The Background services page reports the Shell, System service, Window renderer, Activitys, App supervisor, System Monitor, Diagnostics, Account Sync and rumahl Update Service with states such as Running, Active, Checking, Unknown or Unavailable.</p>

<h2 id="activitys">Activitys: the activity log</h2>
<p>Activitys has its own window at <code>/activity</code> and is also linked from Activity Manager and Settings → System. The source selector switches between five channels; administrators see all of them while other accounts see Events, App logs and App operations:</p>
${table(['Channel', 'Contents'], [
  ['<strong>Events</strong>', 'The durable security and OS activity log: sign-ins, permission decisions, administration, app install/update/remove, file operations, OS actions and failures.'],
  ['<strong>System journal</strong>', 'Recent system log entries from the device service journal, newest first, with level and source filters.'],
  ['<strong>Container archive</strong>', 'Container runtime output for installed container apps.'],
  ['<strong>App logs</strong>', 'Per-app output with an app selector, output channel (standard output / standard error), level filter, search and routine-noise toggle.'],
  ['<strong>App operations</strong>', 'The platform app-operation history with each step and its result.'],
])}
<p>The log is built to answer “what happened and why”, not only to show success:</p>
<ul>
  <li>Failed and denied write actions are recorded even if the browser report never arrives, including the HTTP status and the concrete error code or detail from the response. A failed app launch appears as an app launch failure with the app, status and cause, and duplicate reports are merged.</li>
  <li>A generic “action failed” entry always includes the request method and path plus the cause instead of a blank message.</li>
  <li>Personal file operations (upload, create, write, rename/move, delete, permissions) are logged with file name and outcome.</li>
  <li>Terminal colour codes and control characters are stripped. NestJS, JSON/Pino and generic log lines are parsed into level, context and message so they stay readable.</li>
  <li>Routine startup messages are collapsed by default with a counter and a “show routine” switch; errors and warnings always remain visible.</li>
  <li>Entries can be searched, filtered by level/source/time and opened for full details including the original entry. The log supports live pause/resume, older/newer navigation, a stale-connection notice and JSON export.</li>
  <li>On phones the channel selector, filters and event cards stack into a touch-friendly layout without horizontal scrolling.</li>
</ul>

<h2 id="warnings">Storage warnings and notifications</h2>
<p>Storage thresholds are based on the real data volume usage:</p>
${table(['Usage', 'Level', 'Behaviour'], [
  ['Below 90 %', 'Normal', 'No storage warning.'],
  ['90 % and above', 'Warning', 'Warning in Settings → System → Storage, a marker on the system volume and affected volumes, and the Activity Manager overview banner. Warnings stay visible in place without a global toast on every screen.'],
  ['95 % and above', 'Critical', 'The critical storage message appears in Storage settings, Activity Manager and the affected volumes, and one global toast is shown until the condition clears. The toast offers “Manage storage” and “Later”; after dismissal it does not return for the same condition. Installations and updates that need space are refused with the free-space reason.'],
])}
<p>App memory and storage budgets are not fixed walls: the automatic app memory budget uses the device’s RAM minus the OS reserve, and custom limits grow automatically when an app reaches 75 % of a smaller limit, without restarting it or reducing the RAM reserved for rumahl OS services. Free-space checks run before app installs and system updates so a large app or update fails early with a clear message instead of filling the disk.</p>

<h2 id="logs">Where else to look</h2>
<ul>
  <li><strong>Settings → Apps → Logs:</strong> the same log streams scoped to one app, with Live log, History log and Activity tabs.</li>
  <li><strong>Recovery Environment → Logs and Activity:</strong> platform and system logs plus RRE activity with filters for action, result, actor and target, available even when the normal shell is unavailable.</li>
  <li><strong>Settings → Administration → Audit log:</strong> a focused view of security and administration events across accounts.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/os-store/">Store &amp; installed apps</a> — app resources, logs, ports and data.</li>
  <li><a href="/docs/os-settings/">Settings</a> — storage details, updates and administration.</li>
  <li><a href="/docs/os-recovery/">Recovery environment</a> — diagnostics and repair when the shell is down.</li>
</ul>
</div>`,
};
