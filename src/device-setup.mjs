import {callout, code, step, table} from './ui.mjs';

export const deviceSetup = {
  title: 'Device setup and network — rumahl.dev',
  description: 'Set up a flashed rumahl OS device: UEFI disk image, first boot, the five-step web setup wizard, Linux console accounts, persistent networking, HTTP/HTTPS and recovery.',
  slug: 'device-setup',
  active: 'device-setup',
  canonical: '/docs/device-setup/',
  bodyClass: 'docs',
  content: `<div class="breadcrumb"><a href="/">rumahl.dev</a><span>/</span><a href="/docs/">Docs</a><span>/</span><a href="/docs/platform/">Platform</a><span>/</span><span>Device setup</span></div>
<p class="eyebrow">Platform · operations</p>
<h1>Set up rumahl OS on the device.</h1>
<p class="doc-lead">A flashed rumahl OS device boots to a console address screen and a browser-based setup, not a text-mode wizard. This page covers the UEFI disk image, first boot, the five-step setup wizard, local Linux accounts, persistent networking, HTTP/HTTPS and updates.</p>
<div class="doc-meta"><span>10 min read</span><span>Updated 26 December 2026</span><span>UEFI image · web setup · Linux accounts</span></div>
<hr class="doc-divider" />
<div class="doc-body">
${callout('important', 'This is not the developer server', 'The local setup guide runs the developer server on loopback. This page describes a flashed rumahl OS image on a device. Never expose the developer server as the public OS interface.')}

<h2 id="image">1. Flash the image</h2>
<p>The real-hardware target is an x86-64 UEFI GPT disk image with a boot partition, two read-only system slots (<code>root_a</code> and <code>root_b</code>) with their own kernels, and a 20 GiB persistent <code>rumahl-data</code> partition. Build it with <code>rumahl_x86_64_uefi_defconfig</code>, then write the whole disk image:</p>
${code('bash', `platform-buildroot/image/build.sh \\
  --defconfig rumahl_x86_64_uefi_defconfig \\
  --output buildroot/uefi-output \\
  --artifacts buildroot/uefi-artifacts \\
  --trust-store platform-buildroot/deployment/package-trust-store.json

sudo platform-buildroot/image/flash.sh \\
  buildroot/uefi-output/images/rumahl-disk.img /dev/sdX --grow`, 'build and flash the UEFI disk image')}
<p>Flashing erases everything on the target device. Boot the device in UEFI mode with Secure Boot disabled for the current image, because the boot chain is not signed yet. <code>--grow</code> expands the data partition immediately; normally it is not required because the OS also grows the last partition and its ext4 filesystem automatically at boot and online when the disk is larger than the image.</p>

<h2 id="first-boot">2. First boot and the setup screen</h2>
<p>On first boot the bootstrap creates the persistent directories, the device CA and initial TLS certificate, and — when a TPM 2.0 device is present — a sealed secret-store key. There is no console login while the device is unprovisioned: <strong>rumahl-setup-screen</strong> owns <code>tty1</code> and the optional serial console and shows the rumahl ASCII logo, every current global IPv4/IPv6 address and the browser instruction. If no address is available yet it waits for DHCP and redraws when a lease appears.</p>
<p>Open one of the shown addresses in a browser:</p>
${code('text', `https://<device-ip>/`, 'setup URL shown on the console')}
<p>The certificate is device-generated and self-signed, so accept it once. A link to download <code>/device-ca.pem</code> is offered on the setup page, the completion page and the sign-in page so client devices can trust HTTPS properly. The setup page is available only while no account exists.</p>
${callout('note', 'Setup is not interrupted by recovery', 'The web availability guard treats any platform gateway response below HTTP 500 as proof that the service is running. A first-run setup is therefore never mistaken for a failed platform and pushed into emergency recovery.')}

<h2 id="wizard">3. The five-step setup wizard</h2>
<p>Setup runs in a modern rumahl OS window with a short logo splash and a five-step wizard. The wizard has a progress bar, Back/Next navigation and inline validation; without JavaScript the same form still submits as one complete page.</p>
${step(1, 'Language &amp; region', '<p>Choose German or English as the interface language, then the country, time zone and keyboard layout for the device. Changing the country proposes a matching default time zone, and the selected locale is kept for the completion screen.</p>')}
${step(2, 'Account &amp; device', '<p>Create the primary administrator account: username, display name and device name. The username becomes the real Linux login name and the device name is used for the hostname and mDNS (<code>&lt;device-name&gt;.local</code>).</p>')}
${step(3, 'Security', '<p>Choose the account password and a separate recovery password. Both must contain at least 15 characters and be typed twice. The administrator password unlocks the device and its Linux console; the recovery password is independent of every account and only opens the Recovery Environment.</p>')}
${step(4, 'Accessibility', '<p>Adjust text size and switches for stronger secondary text, a stronger focus outline, underlined links, reduced motion and reduced transparency. The preview updates immediately and these choices are saved with the device preferences.</p>')}
${step(5, 'Review', '<p>Check language, region, account, device name and accessibility, then finish setup. The completion page offers <strong>Go to sign in</strong> and a separate <strong>Restart device</strong> button.</p>')}
<p>Setup writes the owner account, the hostname, the Linux login record and <code>device-preferences.json</code> on the persistent data volume. It marks the device provisioned and <strong>does not reboot on its own</strong>; the administrator can sign in immediately or trigger the restart from the completion page. The owner account has the Administrator role and cannot be reassigned.</p>

<h2 id="linux-login">4. Linux accounts and the console</h2>
<p>Every rumahl OS account is also a real Linux account. This is not a separate user database that happens to look similar:</p>
<ul>
  <li><strong>Home and shell:</strong> each account gets <code>/user/&lt;username&gt;</code> with the standard folders (Desktop, Documents, Downloads, Music, Pictures, Shared, Templates, Videos) and a Linux shell. The home is owned by the Linux user and carries POSIX ACLs so the browser Files app and console edit the same files without exposing them to other accounts.</li>
  <li><strong>Same credentials:</strong> account creation, password resets, profile/status changes and deletions in web administration update <code>/var/lib/rumahl/linux-login.tsv</code>. At boot the Linux authentication service merges it into persistent passwd/shadow/group copies on the data volume before any login starts; disabled accounts get a locked entry and deleted accounts are removed.</li>
  <li><strong>tty1 login:</strong> after provisioning, <code>getty@tty1</code> (and the optional serial getty) provides a normal Linux login prompt. The login banner shows the device hostname and its current IP addresses, refreshed when DHCP changes the address. Before provisioning this getty stays disabled and the setup screen owns the console.</li>
  <li><strong>Layout:</strong> <code>/user/&lt;name&gt;</code> for homes, <code>/user/shared</code> for the shared folder, <code>/apps/&lt;appId&gt;</code> for app data and <code>/system</code> (with <code>/system/root</code>) as the read-only system tree. There is no <code>apt</code> or <code>dpkg</code>; apps are installed through the Store or <code>rml install</code>.</li>
  <li><strong>Session lock and power:</strong> the lock in quick settings survives reloads and asks for the account password on unlock. Restart and shut down require an administrator and confirmation, stop running apps cleanly first and hand browsers over to the restart/shutdown screen.</li>
</ul>

<h2 id="network">5. Network, web access and persistence</h2>
<p>The first boot brings up wired networking through systemd-networkd. DHCP is tried first. The device keeps a persistent identity and network settings on the data volume, so a reboot does not present itself as a new client:</p>
<ul>
  <li><strong>Persistent DHCP identity:</strong> the machine ID and DHCP client identifier/DUID live on the persistent data volume, and the last valid IPv4 address is requested again on the next lease. Changing the device name updates the live kernel hostname, mDNS and the device certificate names without changing the DHCP client identifier.</li>
  <li><strong>Static IPv4:</strong> in Settings → Network an administrator can switch a wired adapter from automatic DHCP to manual/static and enter address, subnet prefix, gateway and DNS servers. Values are validated inline; applying briefly interrupts the connection and updates the persistent network profile through the privileged host broker.</li>
  <li><strong>Wi-Fi:</strong> Settings → Network manages wireless networks through iwd. Scan and join WPA2/WPA3 or open networks, add hidden SSIDs, and forget saved networks with confirmation. Profiles are stored with owner-only permissions and passphrases are never kept by the platform service.</li>
  <li><strong>HTTP and HTTPS in parallel:</strong> rumahl OS listens on port 80 and port 443 at the same time. There is no forced redirect and no HSTS header; app frames, session cookies and app hosts follow the protocol of the request. Settings → Network → Web access offers <strong>Redirect HTTP to HTTPS</strong>, which is off by default and forwards HTTP shell and app addresses when enabled.</li>
  <li><strong>Service worker:</strong> browsers only register the offline service worker on trusted HTTPS. Trust the device certificate via <code>/device-ca.pem</code> on client devices; over HTTP the OS works without a service worker and the boot/recovery screen still functions.</li>
  <li><strong>Device name:</strong> the chosen name is published over mDNS as <code>&lt;device-name&gt;.local</code>, and the settings page lists all access addresses for other displays and devices.</li>
</ul>

<h2 id="recovery">6. Recovery password and Recovery Environment</h2>
<p>Setup stores only an Argon2id verifier for the recovery password in the recovery authentication file. It is separate from the account password and is required for both the Live and Boot Recovery Environment. If it was not saved, it can be provisioned again from the host console or an administrative host using the recovery password helper. Recovery access and the difference between the always-available Live environment and the Boot environment with root are described in <a href="/docs/os-recovery/">Recovery environment</a>.</p>

<h2 id="updates">7. Boot menu, updates and storage</h2>
<p>The GRUB boot menu lists the active slot as <strong>rumahl OS</strong>, the other slot as <strong>rumahl OS (Backup)</strong> and the dedicated <strong>rumahl Recovery Environment</strong> entry. System updates use signed A/B bundles, write only the inactive slot, back up the state databases before a schema migration and automatically fall back after failed boot attempts. Applying an update never reboots the device by itself: the update page shows an explicit restart button and waits for the device to return.</p>
<p>The data partition starts at 20 GiB and grows automatically to fill a larger disk. Storage warnings appear at 90 % and become critical at 95 %, with the global toast reserved for the critical threshold. Details are in <a href="/docs/storage-updates/">Storage &amp; updates</a>.</p>

<h2 id="limits">What is not part of the image yet</h2>
<ul>
  <li>There is no graphical installer or installer media; write the disk image to the device and boot it.</li>
  <li>Secure Boot signing and enforcement, TPM PCR/measured-boot binding of the update policy and full-disk encryption are still open. Personal file content is encrypted at rest with a TPM-backed or local key.</li>
  <li>Physical hardware acceptance of installation, A/B rollback and recovery remains pending; there is no support promise.</li>
  <li>A signed release bundle is produced by the build with a maintainer-held key; an image without the update helper reports system updates as unsupported.</li>
</ul>

<h2 id="next">Next</h2>
<ul>
  <li><a href="/docs/os/">rumahl OS overview</a> — desktop, apps, recovery and settings.</li>
  <li><a href="/docs/storage-updates/">Storage &amp; updates</a> — data growth, thresholds, signed bundles and rollback.</li>
  <li><a href="/docs/os-recovery/">Recovery environment</a> — Live and Boot recovery tools.</li>
  <li><a href="/docs/quickstart/">Local setup</a> — run the developer server on loopback.</li>
</ul>
</div>`,
};
