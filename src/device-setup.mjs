import {callout, code, step, table} from './ui.mjs';

export const deviceSetup = {
  title: 'Device setup and network — rumahl.dev',
  description: 'Set up a rumahl OS device in the browser: flash or install the image, account, DHCP, static and Wi-Fi networking, session lock, the default firewall, Secure Boot and A/B updates.',
  slug: 'device-setup',
  active: 'device-setup',
  canonical: '/docs/device-setup/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/platform/">Platform</a><span>/</span><span>Device setup</span></div>
<p class="eyebrow">Platform · operations</p>
<h1>Set up the device in the browser.</h1>
<p class="doc-lead">A rumahl OS device boots into a browser setup, not a console wizard. This page covers the UEFI image and the installer, the three setup steps, automatic, static and Wi-Fi networking, the default firewall, Secure Boot and A/B system updates.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 2 December 2026</span><span>UEFI image · web setup · A/B updates</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'This is not the developer server', 'The local setup guide runs the developer server on loopback. This page describes a flashed rumahl OS image on a device. Never expose the developer server as the public OS interface.')}

<h2 id="image">1. Flash the image</h2>
<p>The real-hardware target is an x86-64 UEFI image with a read-only system partition and a persistent data partition. Build it with <code>rumahl_x86_64_uefi_defconfig</code>, then write the whole disk image:</p>
${code('bash', `sudo platform-buildroot/image/flash.sh \\
  build/uefi-output/images/rumahl-disk.img /dev/sdX --grow`, 'flash the whole device')}
<p><code>--grow</code> expands the data partition to fill the target. Back up anything on the device first; flashing erases it. Boot the device in UEFI mode. Secure Boot must be disabled for the current image because the boot chain is not signed.</p>
<p>The same medium is also the installer. Boot it from USB, open the setup page on the device and choose <strong>Install on this device</strong> in the welcome step. The installer writes a GPT disk with an ESP, two root slots and a fresh data partition, copies the running image into both slots, installs GRUB and reboots into the internal disk. Every file on the selected disk is erased; the installer refuses the disk it is running from and any disk smaller than 8 GiB.</p>

<h2 id="first-boot">2. First boot and the setup URL</h2>
<p>The first-boot unit creates the persistent directories, device CA, TLS certificate and the TPM-sealed secret-store key when a TPM exists. It does not block the console waiting for input. Instead, the console and the login page show the addresses where setup is available:</p>
${code('text', `https://<device-ip>/
https://rumahl.local/   (mDNS, when available)`, 'console hint')}
<p>Open the address in a browser. The certificate is device-generated and self-signed; accept it once. The setup page is available only while no account exists.</p>

<h2 id="wizard">3. The three setup steps</h2>
<div class="step"><span class="step-number">1</span><div class="step-body"><h3>Account</h3><p>Create the first administrator. It becomes the device owner. The username must start and end with a letter or digit; the password is at least six characters. Inline errors stay next to the field and entered values are kept.</p></div></div>
<div class="step"><span class="step-number">2</span><div class="step-body"><h3>Network</h3><p>The page reports the current DHCP or self-assigned address, gateway and DNS. Choose <strong>Scan for networks</strong> to join a Wi-Fi network: pick an SSID, enter the WPA passphrase and the device connects before setup continues. The same controls are in Settings → System → Network.</p></div></div>
<div class="step"><span class="step-number">3</span><div class="step-body"><h3>Device</h3><p>Name the device. The name appears on the login screen and in the local network. Leave it empty to keep the first-boot default.</p></div></div>
<p>After <strong>Create device</strong>, the setup signs in automatically and opens the desktop with the first-run welcome. There is no second login. The welcome covers personalization, the Store and system updates; it can be replayed from <strong>Settings → System → About</strong>.</p>

<h2 id="network">4. Network modes</h2>
${table(['Mode', 'Behaviour'], [
  ['DHCP', 'Tried first. The device gets its address, gateway and DNS from the network.'],
  ['Self-assigned', 'If no DHCP server answers, systemd-networkd assigns a tested 169.254.0.0/16 link-local address so the setup page stays reachable.'],
  ['Wi-Fi (iwd)', 'Scan and join from the setup page or Settings. The root broker writes the iwd profile with mode 0600; passphrases are never stored by the platform. Only printable-ASCII SSIDs without =, / or \\ are accepted.'],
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
<p>System updates come from <code>github.com/rumahl/rumahl</code> with stable and beta channels. Releases publish a signed A/B bundle; the platform downloads it, an administrator confirms, and the root updater writes the inactive slot and its kernel.</p>
<div class="step"><span class="step-number">1</span><div class="step-body"><h3>Verify</h3><p>The bundle manifest carries an Ed25519 signature over the version and both payload digests. Unknown keys, a modified manifest or a digest mismatch are rejected before anything is written.</p></div></div>
<div class="step"><span class="step-number">2</span><div class="step-body"><h3>Write the inactive slot</h3><p>The running slot is never touched. The update writes the new root filesystem and <code>bzImage</code> into the other slot and sets <code>next_entry</code> in the GRUB environment block.</p></div></div>
<div class="step"><span class="step-number">3</span><div class="step-body"><h3>Boot and confirm</h3><p>GRUB boots the new slot once. <code>rumahl-boot-ok.service</code> marks the boot successful after the platform and nginx start. If the new slot does not get that far, the second start switches back to the previous slot automatically.</p></div></div>
<p>The release workflow can only build the bundle as <code>rumahl-update-&lt;version&gt;.tar.zst.unsigned</code>; the signing key never reaches CI. A maintainer signs it offline with <code>scripts/sign-system-update.sh</code> and attaches the signed name. A release without that asset offers no in-place update.</p>
${callout('warning', 'A/B is implemented, hardware acceptance is pending', 'The slot switch and rollback logic are in the image and covered by unit tests. Run the A/B items in the real-hardware acceptance checklist before relying on OTA in production.')}

<h2 id="firewall">7. Default firewall</h2>
<p>The image loads an nftables policy at boot: every new inbound connection is dropped except loopback, established/related traffic, ICMP, DHCP, mDNS, HTTPS (443) and the per-installation app host ports. The privileged broker replaces the <code>app_ports</code> set whenever an app route is allocated or released. Container apps publish their declared ports on <code>127.0.0.1</code> only; LAN access goes through the authenticated nginx app host.</p>
<p>Verify the policy on the device with <code>nft list ruleset</code> and a LAN port scan. nginx has an ordering dependency on <code>nftables.service</code>, so the HTTPS listener never starts before the policy is loaded.</p>

<h2 id="secure-boot">8. Secure Boot</h2>
<p>Secure Boot signing is opt-in. A build with <code>RUMAHL_SECURE_BOOT_KEY</code> and <code>RUMAHL_SECURE_BOOT_CERT</code> signs the GRUB EFI binary and both slot kernels with <code>sbsign</code> and publishes the certificate on the ESP. Enroll that certificate in the firmware <code>db</code> to boot with Secure Boot enabled.</p>
<p>Settings → System → About reports the firmware state and whether the running image is unsigned, signed or enforcing. Without the key pair the image is unsigned and Secure Boot must stay disabled; GRUB does not enforce kernel signatures yet.</p>

<h2 id="missing">What is still missing</h2>
<ul>
  <li>A supported hardware list and a graphical disk picker beyond the setup page; the installer runs from the flashed medium.</li>
  <li>Secure Boot enforcement of kernel signatures and a TPM PCR policy.</li>
  <li>Encryption of the data partition at rest.</li>
  <li>Hardware acceptance of the installer, A/B rollback and the firewall.</li>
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
