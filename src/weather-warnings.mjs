import {callout, code, table} from './ui.mjs';

export const weatherWarnings = {
  title: 'Weather warnings — rumahl.dev',
  description: 'Register an app as a rumahl OS weather-warning source, publish bounded warnings over the bridge and HTTP API, handle test warnings, expiry and clearing.',
  slug: 'weather-warnings',
  active: 'weather-warnings',
  canonical: '/docs/weather-warnings/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/guides/">Guides</a><span>/</span><span>Weather warnings</span></div>
<p class="eyebrow">Apps · guide · OS warnings</p>
<h1>Publish OS-owned weather warnings.</h1>
<p class="doc-lead">A weather app is a warning source, not a banner. It registers with rumahl OS and publishes bounded warning records; the OS owns validation, expiry, storage, the top-bar warning UI, fullscreen takeover and the warning log.</p>
<div class="doc-meta"><span>9 min read</span><span>Updated 27 December 2026</span><span>Web apps · Bridge v1</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'Quick answer', 'Declare <code>com.rumahl.os.warnings</code> with scope <code>user-own</code>. Call <code>rumahl.call("os.warnings.register")</code> once, then <code>os.warnings.publish</code> with <code>{ warnings: [...] }</code> (1–8 warnings, future expiry), <code>os.warnings.test</code> for test-marked warnings and <code>os.warnings.clear</code> with <code>{ ids }</code> or no params to clear all your own warnings.')}
${callout('warning', 'A warning is not an app notification', 'The warning level <code>emergency</code> is warning data only. It does not use <code>com.rumahl.os.emergency</code> and never creates an emergency toast. Do not publish warnings through <code>os.notification</code>.')}

<h2 id="manifest">1. Declare the warning source</h2>
${code('json', `{
  "app": {
    "permissions": [
      {
        "id": "com.rumahl.os.warnings",
        "scope": "user-own",
        "required": false,
        "reason": "Publish official weather warnings for this region"
      }
    ]
  }
}`, 'package manifest excerpt')}
<p>The capability is checked twice: the shell bridge checks the declared capability for the method, and the platform route authorizes the caller against the current installation and manifest again. An app can only register, publish or clear warnings for its own source ID, which is derived from its catalog app ID.</p>

<h2 id="register">2. Register (optional)</h2>
<p>Registration is idempotent and publishing also refreshes it, so an app does not have to re-register after every restart.</p>
${code('ts', `import { connectRumahlBridge } from "@rumahl/bridge-client";

const rumahl = connectRumahlBridge();
if (rumahl.available) await rumahl.ready();

const registration = await rumahl.call<{
  source: { id: string; name: string; registeredAt: number };
}>("os.warnings.register");`, 'src/warnings.ts')}
<p>The source name is the installed app title from the catalog. Uninstalling the app clears its active warnings and removes the source registration.</p>

<h2 id="publish">3. Publish and update warnings</h2>
<p>Use a stable <code>id</code> per warning. Publishing the same ID again updates the warning instead of creating a duplicate.</p>
${code('ts', `await rumahl.call("os.warnings.publish", {
  warnings: [
    {
      id: "dwd-storm-2026-11",
      level: "warning",
      headline: "Severe storm",
      description: "Gusts up to 120 km/h.\\nAvoid open areas.",
      region: "Berlin",
      event: "STORM",
      severity: "Severe",
      sender: "DWD",
      instruction: "Secure loose objects.",
      area: "Berlin",
      effective: Date.now(),
      expires: Date.now() + 6 * 60 * 60 * 1000
    }
  ]
});`, 'src/publish-warning.ts')}
${code('json', `{
  "accepted": 1
}`, 'publish result')}
${table(['Field', 'Type', 'Required', 'Rule'], [
  ['<code>id</code>', 'string', 'Yes', '1–64 characters from <code>A–Z a–z 0–9 . _ : -</code>; unique in the batch'],
  ['<code>level</code>', 'string', 'Yes', '<code>info</code>, <code>warning</code>, <code>critical</code> or <code>emergency</code>'],
  ['<code>headline</code>', 'string', 'Yes', '1–160 characters after trimming'],
  ['<code>expires</code>', 'number', 'Yes', 'Epoch ms in the future; at most 7 days away (1 hour for tests)'],
  ['<code>description</code>', 'string', 'No', 'Up to 2048 characters; newlines and tabs are preserved'],
  ['<code>region</code>', 'string', 'No', 'Up to 120 characters'],
  ['<code>event</code>', 'string', 'No', 'Up to 120 characters, e.g. <code>STORM</code> or <code>TORNADO</code>'],
  ['<code>severity</code>', 'string', 'No', 'Up to 64 characters, e.g. <code>Severe</code> or <code>Extreme</code>'],
  ['<code>sender</code>', 'string', 'No', 'Up to 120 characters'],
  ['<code>instruction</code>', 'string', 'No', 'Up to 1024 characters; newlines and tabs allowed'],
  ['<code>area</code>', 'string', 'No', 'Up to 512 characters'],
  ['<code>effective</code>', 'number', 'No', 'Epoch ms; defaults to publish time, must be ≥ 0 and ≤ <code>expires</code>'],
  ['<code>test</code>', 'boolean', 'No', 'Marks a test warning; forced to <code>true</code> by <code>os.warnings.test</code>'],
])}
<p>Limits: 1–8 warnings per publish call, at most 16 active warnings per source and 64 active warnings overall. Several fields reject control characters. Oversized or invalid batches return <code>invalid-params</code> from the bridge; the platform responds <code>400</code> for invalid data and <code>429</code> when the active-warning limit is reached.</p>

<h2 id="test">4. Test warnings</h2>
<p><code>os.warnings.test</code> accepts the same batch schema and forces every warning to <code>test: true</code>. Test warnings are clearly marked in the shell and still require <code>com.rumahl.os.warnings</code>.</p>
${code('ts', `await rumahl.call("os.warnings.test", {
  warnings: [{
    id: "connectivity-test",
    level: "critical",
    headline: "Test warning",
    expires: Date.now() + 60_000
  }]
});`, 'src/test-warning.ts')}
${callout('note', 'Two different test paths', 'The bridge method <code>os.warnings.test</code> publishes a test-marked warning under your app source. The HTTP route <code>POST /api/v1/shell/warnings/test?device=…</code> publishes the built-in OS source warning, is a developer diagnostic and requires Developer OS mode.')}

<h2 id="clear">5. Clear warnings</h2>
<p>Clear one or more of your warnings by ID, or omit <code>ids</code> to clear every active warning owned by your app. Clearing another source is impossible.</p>
${code('ts', `await rumahl.call("os.warnings.clear", { ids: ["dwd-storm-2026-11"] });
await rumahl.call("os.warnings.clear");`, 'src/clear-warning.ts')}
${code('json', `{
  "cleared": 1
}`, 'clear result')}
<p>Up to 32 IDs can be cleared in one call. Expired warnings are filtered on read and purged on the next mutation; you do not need to clear them yourself.</p>

<h2 id="events">6. Live updates and display</h2>
<p>Warnings are OS-wide, so every publish, clear and test publishes a <code>warnings_changed</code> shell event to connected clients. The shell reloads the warning API immediately; a 60-second poll and focus refresh cover reconnects. Consumers read the active set from <code>GET /api/v1/shell/warnings</code>.</p>
${code('json', `{
  "warningsVersion": 1,
  "revision": "…sha256…",
  "observedAt": 1760000000000,
  "warnings": [
    {
      "id": "dwd-storm-2026-11",
      "source": { "id": "com.example.weather", "name": "Weather", "registeredAt": 1760000000000 },
      "level": "warning",
      "headline": "Severe storm",
      "description": "Gusts up to 120 km/h.",
      "region": "Berlin",
      "event": "STORM",
      "severity": "Severe",
      "sender": "DWD",
      "instruction": "Secure loose objects.",
      "area": "Berlin",
      "effective": 1760000000000,
      "expires": 1760021600000,
      "test": false,
      "publishedAt": 1760000000000,
      "updatedAt": 1760000000000
    }
  ]
}`, 'active warnings response')}
<ul>
  <li>The OS owns every pixel of presentation: the top-bar warning island, details dropdown, fullscreen view and animation.</li>
  <li>Automatic fullscreen is reserved for genuinely extreme non-test warnings: <code>emergency</code> level, provider severity <code>Extreme</code>/<code>Extraordinary</code>, or critical life-threatening events such as a tornado or tsunami, and only after 45 seconds without interaction.</li>
  <li>Updates replace the warning in place; a cleared or expired warning disappears from the UI.</li>
  <li>Warnings are persisted in <code>platform.sqlite</code> with an append-only active-period log, so expiry, updates and clearing remain auditable.</li>
</ul>

<h2 id="bridge">Bridge and HTTP reference</h2>
${table(['Method / route', 'Params / body', 'Result'], [
  ['<code>os.warnings.register</code>', 'none', '<code>{ source }</code>'],
  ['<code>os.warnings.publish</code>', '<code>{ warnings: [...] }</code>', '<code>{ accepted }</code>'],
  ['<code>os.warnings.test</code>', '<code>{ warnings: [...] }</code>', '<code>{ accepted }</code>'],
  ['<code>os.warnings.clear</code>', 'none or <code>{ ids: [...] }</code>', '<code>{ cleared }</code>'],
  ['<code>POST /api/v1/shell/warnings/register</code>', '<code>{ appId }</code>', '<code>{ registrationVersion: 1, source }</code>'],
  ['<code>POST /api/v1/shell/warnings/publish</code>', '<code>{ appId, warnings }</code>', '<code>{ publishVersion: 1, accepted, warnings }</code>'],
  ['<code>POST /api/v1/shell/warnings/clear</code>', '<code>{ appId, ids? }</code>', '<code>{ clearVersion: 1, cleared }</code>'],
  ['<code>POST /api/v1/shell/warnings/test?device=…</code>', '<code>{ level?, headline?, description?, extreme? }</code>', '<code>{ publishVersion: 1, accepted: 1, warnings }</code>'],
  ['<code>GET /api/v1/shell/warnings</code>', 'none', 'Active set, revision and observed time'],
])}
<p>All mutating routes require the shell session, exact shell origin, <code>Content-Type: application/json</code> and the app capability. Responses are private and not cached. See <a href="/docs/api/#warnings">API reference: warnings</a> and <a href="/docs/shell-events/">Shell events</a>.</p>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/notifications/">Send notifications</a> — ordinary app notifications and emergency toasts.</li>
  <li><a href="/docs/shell-events/">Shell events</a> — <code>warnings_changed</code> and other live events.</li>
  <li><a href="/docs/permissions/">Permissions &amp; capabilities</a> — manifest scopes and consent.</li>
</ul>
</div>`,
};
