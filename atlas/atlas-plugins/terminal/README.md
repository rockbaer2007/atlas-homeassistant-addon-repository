# ATLAS Terminal

An ATLAS plugin that provides an xterm.js browser terminal with ANSI colors, adjustable font size, optional server-configured SSH and selectable Oh My Posh themes from the maintained [UGSo theme fork](https://github.com/rockbaer2007/oh-my-posh). The Home Assistant SSH add-on is a functional reference; no code from it is bundled.

## Enable access

Plugin 0.1.10 declares App/runtime `>=0.1.215 <0.2.0`, host
`administration-local` and Home Assistant `>=2026.8`. The previous catalog used a
framework alpha version in the App field. These are separate version identities.
Correct existing shared metadata only after backup and revision checks; a catalog
refresh does not change it. Retained recovery snapshots keep their requirements.
This release changes metadata only, not token handling or browser preferences.

The terminal is disabled unless `ATLAS_TERMINAL_ENABLED=1` and a random access token of at least 32 URL-safe characters is configured on the ATLAS server. Generate one with `openssl rand -base64 32 | tr '+/' '-_' | tr -d '='` and provide it through the server environment as `ATLAS_TERMINAL_TOKEN`. The plugin stores the token in this browser's local storage for reuse, with a control to forget it. It is sent to the server only when connecting, in the WebSocket subprotocol and never in a URL. Anyone who can run scripts on the same browser origin could access local storage, so use the plugin only in a trusted browser profile. Use **Back to Hub** in the toolbar to return to the ATLAS Plugin Hub.

The shell runs with the same operating-system permissions as the ATLAS server process. Do not expose the server to an untrusted network. In Docker, treat enabling the terminal as granting shell access inside the container and to any mounted paths.

## Optional Home Assistant SSH target

From App 0.1.337 the standard local Linux prompt uses the actual user, short
container hostname and current directory: `user@hostname:path#` for root or
`user@hostname:path$` for other users. Home is abbreviated as `~`. Selected
Oh My Posh themes and remote SSH prompts are retained, as are saved settings
and tokens. This does not change container mounts or filesystem permissions.

Configure `ATLAS_TERMINAL_SSH_HOST`, `ATLAS_TERMINAL_SSH_USER`, `ATLAS_TERMINAL_SSH_IDENTITY_FILE` and `ATLAS_TERMINAL_SSH_KNOWN_HOSTS` on the server to show the SSH target. Both the private key and known-hosts file must exist. Optionally set `ATLAS_TERMINAL_SSH_PORT` (default `22`). Host key verification is always enabled. Password login and arbitrary SSH destinations are not accepted from the browser.

For Docker, mount the SSH key and `known_hosts` read-only into the container before enabling SSH. Add the terminal variables to the Compose environment or a protected `.env` file; never commit tokens or private keys.

## Session behavior

The access-token settings are collapsible. They close when a session connects and reopen after disconnecting or when the session ends. If this browser has no saved token, the settings are open on initial load. Local shell sessions start at `/`, the filesystem root inside the ATLAS container, instead of `/app`; SSH sessions keep the remote shell's default directory.

## UI settings

Switch the interface between German and English. Use the slider to set a font size from 11 to 26 px; the choice is saved locally in the browser. The terminal loads `MesloLGM Nerd Font Mono` from Home Assistant's `/local/fonts/` path (or `/local/`) and falls back to other monospace fonts if the files are unavailable. When the ATLAS host has Oh My Posh and Bash installed, select a theme from the dropdown for local terminal sessions. The theme list comes from the UGSo fork and the selection is saved in this browser. SSH sessions use the remote server's own shell and do not apply a local theme. ANSI colors are rendered by xterm.js.

## Shared ATLAS layout / Gemeinsamer Aufbau / Interface commune

DE: Volle Arbeitsbreite, gemeinsame Kopfzeile mit Designwahl und Plugin Hub sowie DE/EN/FR rechts. Vorhandene Einstellungen bleiben erhalten.

EN: Full-width workspace, shared header with theme selection, Plugin Hub and DE/EN/FR on the right. Existing settings are preserved.

FR : Espace de travail pleine largeur, en-tête commun avec choix du thème, Plugin Hub et DE/EN/FR à droite. Les réglages existants sont conservés.
