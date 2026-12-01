import {callout, code, step, table} from './ui.mjs';

export const deviceSetup = {
  title: 'Device setup and network — rumahl.dev',
  description: 'Set up a rumahl OS device in the browser: the UEFI image, first boot, account, DHCP and static network, session lock, power actions and the update boundary.',
  slug: 'device-setup',
  active: 'device-setup',
  canonical: '/docs/device-setup/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/platform/">Platform</a><span>/</span><span>Device setup</span></div>
<p class="eyebrow">Platform · operations</p>
<h1>Set up the device in the browser.</h1>
<p class="doc-lead">A rumahl OS device boots into a browser setup, not a console wizard. This page covers the UEFI image, the three setup steps, automatic and static networking, the session lock and the current update boundary.</p>
<div class="doc-meta"><span>8 min read</span><span>Updated 1 December 2026</span><span>UEFI image · web setup</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'This is not the developer server', 'The local setup guide runs the developer server on loopback. This page describes a flashed rumahl OS image on a device. Never expose the developer server as the public OS interface.')}

<h2 id="image">1. Flash the image</h2>
<p>The real-hardware target is an x86-64 UEFI image with a read-only system partition and a persistent data partition. Build it with <code>rumahl_x86_64_uefi_defconfig</code>, then write the whole disk image:</p>
${code('bash', `sudo platform-buildroot/image/flash.sh \\
  build/uefi-output/images/rumahl-disk.img /dev/sdX --grow`, 'flash the whole device')}
<p><code>--grow</code> expands the data partition to fill the target. Back up anything on the device first; flashing erases it. Boot the device in UEFI mode. Secure Boot must be disabled for the current image because the boot chain is not signed.</p>
${callout('warning', 'The system disk is not an installer', 'The current release has no graphical installer, no A/B slots and no Secure Boot signing. It is a flashable image, not a general-purpose installation program.')}

<h2 id="first-boot">2. First boot and the setup URL</h2>
<p>The first-boot unit creates the persistent directories, device CA, TLS certificate and the TPM-sealed secret-store key when a TPM exists. It does not block the console waiting for input. Instead, the console and the login page show the addresses where setup is available:</p>
${code('text', `https://<device-ip>/
https://rumahl.local/   (mDNS, when available)`, 'console hint')}
<p>Open the address in a browser. The certificate is device-generated and self-signed; accept it once. The setup page is available only while no account exists.</p>

<h2 id="wizard">3. The three setup steps</h2>
<div class="step"><span class="step-number">1</span><div class="step-body"><h3>Account</h3><p>Create the first administrator. It becomes the device owner. The username must start and end with a letter or digit; the password is at least six characters. Inline errors stay next to the field and entered values are kept.</p></div></div>
<div class="step"><span class="step-number">2</span><div class="step-body"><h3>Network</h3><p>The page reports the current DHCP or self-assigned address, gateway and DNS. Continue if the device is reachable; the address can be changed later in Settings.</p></div></div>
<div class="step"><span class="step-number">3</span><div class="step-body"><h3>Device</h3><p>Name the device. The name appears on the login screen and in the local network. Leave it empty to keep the first-boot default.</p></div></div>
<p>After <strong>Create device</strong>, the setup signs in automatically and opens the desktop with the first-run welcome. There is no second login. The welcome covers personalization, the Store and system updates; it can be replayed from <strong>Settings → System → About</strong>.</p>

<h2 id="network">4. Network modes</h2>
${table(['Mode', 'Behaviour'], [
  ['DHCP', 'Tried first. The device gets its address, gateway and DNS from the network.'],
  ['Self-assigned', 'If no DHCP server answers, systemd-networkd assigns a tested 169.254.0.0/16 link-local address so the setup page stays reachable.'],
  ['Static IPv4', 'Set in Settings → System → Network. The platform validates the address, gateway, subnet and DNS and asks the privileged host-config broker to write the systemd-networkd configuration and reconfigure the interface.'],
])}
<p>Static configuration is an administrator action. The platform service never writes network files itself; the root broker owns the interface. A change can briefly drop the connection and is applied immediately.</p>

<h2 id="session">5. Session lock and power</h2>
<ul>
  <li><strong>Lock</strong> in the quick settings hides the desktop. Unlocking asks for the account password again; the attempt is audited. The lock survives reloads and new tabs.</li>
  <li><strong>Restart</strong> and <strong>shut down</strong> require an administrator and a confirmation. They call the recovery host broker.</li>
  <li><strong>Sign out</strong> ends the session and clears the lock state for the next login.</li>
</ul>

<h2 id="updates">6. Updates and recovery</h2>
<p>System updates use the fixed repository <code>github.com/rumahl/rumahl</code>, with stable and beta channels. Applying an update requires an administrator and the privileged <code>/usr/lib/rumahl/system-update</code> helper.</p>
${callout('warning', 'No A/B rollback in this release', 'The current image has no A/B slots or signed boot activation. If the image does not ship the updater helper, the settings page reports system updates as unsupported and the device is updated by reflashing. Do not promise in-place updates or a support window.')}
<p>Backups and restore live in the recovery environment behind a separate broker. Host power and maintenance actions require an operator decision; a normal shell session does not grant them. See <a href="/docs/storage-updates/">Storage & updates</a> for the app update contract.</p>

<h2 id="missing">What is still missing</h2>
<ul>
  <li>A graphical installer and supported hardware list; the current image is flashed with <code>flash.sh</code>.</li>
  <li>A/B system updates, signed update bundles, boot verification and rollback.</li>
  <li>Secure Boot signing and a TPM PCR policy.</li>
  <li>Wi-Fi setup in the web wizard; the image can use a first-boot profile or <code>iwctl</code>.</li>
  <li>A default inbound firewall. Run the device on a trusted network until the policy ships.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/quickstart/">Local setup</a> — run the developer server and import your first app.</li>
  <li><a href="/docs/runtime-kinds/">Runtime kinds</a> — what apps can do on the device.</li>
  <li><a href="/docs/storage-updates/">Storage & updates</a> — data and update boundaries.</li>
  <li><a href="/docs/troubleshooting/">Troubleshooting</a> — setup, network and install failures.</li>
</ul>
</div>`,
};
