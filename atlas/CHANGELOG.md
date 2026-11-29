# Changelog

## 0.1.337

- Standard local Linux prompt displays the real user, container hostname and current directory, with # for root and $ for other users.
- Keep selected Oh My Posh themes, remote SSH prompts, credentials and saved terminal settings unchanged.
- A configured SSH profile no longer prevents the standard prompt in local sessions.

## 0.1.336

- Stable HA sidebar URLs establish and renew Ingress sessions before loading plugins.
- Resolve current Ingress and plugin entry paths at launch; preserve dashboard IDs, settings and plugin data.
- Fix sidebar URL generation for every plugin, including Icon Library and Icon Studio, without hard-coded ports or stale Ingress prefixes.

## 0.1.335

- Shared full-width plugin header and workspace styling for Terminal and File Studio, matching the external Icon Library and Icon Studio updates.
- Consistent theme controls, Plugin Hub and DE/EN/FR positioning; File Studio panels can be hidden independently.
- Existing plugin data, connection settings and saved layouts remain intact.

## 0.1.334

- Put the explicit project confirmation directly below project actions, focus/scroll the preview into view and announce it in DE/EN/FR.
- Show project inspection progress and a specific hint when no server project is selected. Bound read-only project/list requests to 15 seconds so an unresponsive read can be retried.
- Preserve drafts and explicit confirmation; save requests and revision-conflict checks remain unchanged.

## 0.1.333

- Add a visible Search button and explicit Enter/search-key handling to the local
  draft overview, alongside live filtering and Clear search, in DE/EN/FR.
- Explain an empty device-local source list separately from zero search matches:
  first open a server project or import a configuration to create a local draft.
- Keep search input and touch-sized actions visible in wrapping rows without
  changing stored drafts, projects or recovery behavior.

## 0.1.332

- Add a searchable local draft overview with project/script names, localized save
  times, explicit tab association and unique source identifiers in DE/EN/FR.
- Preserve every existing source and recovery workflow. Searching, clearing the
  filter and inspecting source details do not write or delete draft records.
- Identify only the confirmed current-tab source; older sources are labelled as
  other or previous tabs instead of inventing ownership metadata.

## 0.1.331

- Save confirmed Editor configuration file imports as independent per-tab local
  drafts, including imports without a previously opened shared project.
- Keep earlier draft sources when importing another file in the same tab. Reload
  selects the matching recovery source for explicit preview and backed-up apply;
  existing local/session storage failure notices and credential exclusion remain.

## 0.1.330

- Warn in DE/EN/FR when a draft is saved locally but its tab recovery intent or
  pointer cannot be confirmed because session storage is full or blocked.
- Preserve manual local recovery even when the sessionStorage getter is denied.
  Keep partial-save and local-write errors distinct; retain/retranslate the
  warning until a subsequent save confirms both recovery values.

## 0.1.329

- Detect a completed newer draft from the same tab after an interrupted local
  save, using a tab-scoped write intent before the persistent record write.
- Offer explicit preview and backed-up recovery in DE/EN/FR. Keep confirmed
  predecessors, other tabs and older sources; never apply a draft automatically.

## 0.1.328

- Keep independent local drafts for shared Editor tabs, with explicit recovery
  selection after reload and safe separation when a browser duplicates a tab.
- Preserve the previous shared draft as a selectable read-only recovery source.
  Show local storage failures and keep server conflict protection unchanged.
- Provide draft selection and recovery messages in German, English and French.

## 0.1.327

- Keep Cancel in a fixed grid cell above progress text, including the transition
  from active checking to a checked package awaiting explicit adoption.

## 0.1.326

- Reset the captured file selection immediately, so Cancel permits retrying the
  identical HACS file without requiring a different selection or page reload.

## 0.1.325

- Bound HACS imports before file reads and CRC work: 32 MiB ZIP, 2048 entries,
  8 MiB per entry, 24 MiB total and 1024-byte paths.
- Run HACS validation in a disposable worker with Cancel and a 15-second timeout.
  Checked packages require explicit adoption; cancellation and stale results
  cannot replace the Editor. Existing settings, projects and plugins are retained.

## 0.1.324

- Reject ambiguous HACS project/script inventories before selecting package content. ZIP entry order cannot choose an embedded project.
- Cross-check HACS, package and Editor plan filenames, resource filenames, custom element and Card types. A blocked/incomplete readiness result cannot reach Editor adoption.
- Preserve valid JSON/YAML exports, root/dist layouts, single-word script names, existing settings, files, projects and plugins. Restore any previously overwritten draft from its original or backup.

## 0.1.323

- Report ZIP integrity/readability failures as the primary HACS import blocker. File and content checks remain unverified when the archive inventory cannot be trusted, instead of claiming required files are missing.
- Preserve actual missing-file errors for verified archives, reject corrupted ZIPs before Editor changes and keep existing settings, files, projects and plugins unchanged.

## 0.1.322

- Validate stored ZIP entry CRC32 values and local/central header consistency before HACS package import, including README, locales and extra files. Corrupted archives are rejected before Editor state changes.
- Check directory bounds/counts, filenames, sizes and entry overlaps. Reject unsupported compressed import entries, encryption, data descriptors, multi-disk and ZIP64 archives instead of bypassing integrity checks.
- Preserve valid generated JSON/YAML archives, literal Entity names and existing data. CRC32 detects accidental corruption; it is not a signature or authenticity check.

## 0.1.321

- Use package identity for HACS package/import title-presence checks instead of the first Card's display name. Valid packages with empty or whitespace-only first Entity names no longer receive false title failures.
- Preserve literal names, Card data and archives. Missing/mismatched manifest names and invalid packages remain rejected; existing stored data is not migrated or rewritten.
- Local regressions cover JSON/YAML, standalone Entity, stack and Conditional cards plus unchanged original native test archives. Native update qualification on .177/.68 remains separate.

## 0.1.320

- Keep explicit Entity names exactly as imported, including empty strings, whitespace-only names and outer spaces/tabs. Missing names retain the existing fallback.
- Compare regressions against the original unparsed source across JSON/YAML, standalone/nested Conditional cards, draft reload, Card packages and HACS roundtrips. Deliberate renaming and entity selection remain available.
- No stored data is migrated or rewritten. Recover previously normalized names from the original source or backup. Native update qualification on .177/.68 remains separate; other hosts are not authorized for tests.

## 0.1.319

- Preserve standalone Conditional cards as complete Expert fields, including nested conditions and cards without an entity. Do not turn condition entities into replacement cards.
- Preserve standalone Entity names through Editor import, draft reload and export while retaining explicit rename/entity selection. Local regressions also cover JSON/YAML and HACS roundtrips with styles.
- Existing stored data is unchanged. Previously lost conditions/names require reimport from the original source or backup. Native update qualification on the approved test hosts remains separate.

## 0.1.318

- Validate import previews with the actual Card import parser, including nested cards and ATLAS package/payload contents. Unsupported Markdown is rejected before editor state changes instead of being offered as importable.
- Recognize raw JSON/YAML card candidates structurally, including supported standalone Entity and Conditional cards. Existing settings, files, projects and plugins are unchanged; this update does not add Markdown editing support.

## 0.1.317

- Preserve complete nested Conditional data through YAML/JSON and HACS import/export, including numeric bounds, state lists and logical conditions.
- Reject malformed numeric conditions instead of reporting broken packages as ready. Re-import the original source to recover previously discarded thresholds; existing stored data is unchanged.

## 0.1.316

- Preserve Bubble CSS text in single/nested YAML/JSON imports, Card packages, HACS scripts and re-import, including whitespace and empty strings.
- Render styled root Cards through the native Home Assistant card wrapper so UIX/Card-Mod can apply parent styles and CSS variables to stack descendants.
- Existing settings, files, projects and plugins are unchanged. Re-export Cards to receive the runtime fix; previously discarded CSS requires the original import or backup. Integration remains0.1.306.

## 0.1.315

- Preserve imported card_mod, uix and uix_style mappings on their cards through YAML/JSON export, HACS packages and scripts, and re-import.
- Apply the UIX export choice structurally to card properties in package content and generated scripts. Preserve existing UIX blocks without overwriting collisions.
- Avoid entity-based duplicate style assignment. Existing stored files, projects and plugins are unchanged; previously discarded styles require the original import or backup. Integration remains0.1.306.

## 0.1.314

- Treat YAML and JSON Card content equally in HACS package readiness and reimport, preserving the selected export format and template source.
- The format check is now named package-format-supported. JSON package envelopes, script/locales layout and existing rejection checks remain unchanged.
- Existing settings, files, projects and plugins are unchanged. Integration remains0.1.306.

## 0.1.313

- Preserve Mushroom text, icon and current/legacy color templates during JSON/YAML import, single-card conversion and subsequent exports.
- Parse YAML block scalars without losing indentation or blank lines; explicit title/entity edits preserve unrelated templates.
- Existing projects, files, settings and plugins remain unchanged. Integration remains0.1.306.

## 0.1.312

- Store File Studio trash and history inside persistent ATLAS plugin data by default; keep existing explicit Linux/custom paths.
- Migrate accessible legacy stores once without overwriting differing files, preserving source copies and entry identities. Restored items are not re-imported on restart.
- Before the first update from an older container, back up and run the standalone retention helper inside that old container while File Studio writes are paused. The new container cannot recover already discarded files.
- Existing settings, active files, projects and plugins are unchanged. Integration remains0.1.306.

## 0.1.311

- New Card exports pair script and language files with a deterministic package marker.
- Mixed or unmarked locales show the EN/DE/FR repair notice and do not supply stale translations; live Cards and fallback text remain usable.
- Preserve supplied legacy exports and all stored data. Re-export deliberately to gain the check. This is not a signature, content authentication or automatic recovery. Integration remains0.1.306.

## 0.1.310

- New Card exports check declared language files, including inactive selected languages.
- Show a compact EN/DE/FR repair notice for missing or unreadable files while retaining English fallback and live Card rendering.
- Redownload the complete package and reload after repair. Existing exports need re-exporting; no stored settings, files, projects or plugins are migrated. Integration remains0.1.306.

## 0.1.309

- HACS Card bundles place the generated script and sibling locales in dist/ for automatic installation together.
- Preserve legacy root-layout imports and reject ambiguous root/dist aliases and unsafe archive paths.
- Document repository extraction, release-asset precedence and the HACS 2.0.5 filename boundary; no stored settings, files, projects or plugins are migrated.

## 0.1.308

- Exported card modules load sibling locale JSON files using the HA language or an explicit card language, with external EN and embedded English fallbacks.
- Apply localized project titles, missing-entity hints and runtime failure messages; retain explicit title/hint overrides and authored child-card names/entities.
- Cache bounded same-origin, credential-free locale requests; ordinary state updates preserve the mounted Expert cards. Existing data schemas and HA integration0.1.306 are unchanged.

## 0.1.307

- Compare exported HACS bundle script/example titles with the checked project manifest, preserving distinct names of nested Expert cards.
- Keep existing data formats, settings, files, projects and plugin activation unchanged. HA integration remains independently versioned at 0.1.306.

## 0.1.306

- Qualify the HACS Runtime integration release update independently from the App version; keep the existing config-entry schema 1.1 and runtime address unchanged.
- Refuse unknown config-entry schemas without rewriting stored entries during downgrade/migration checks.
- Report invalid saved runtime URLs as integration setup errors before registering a panel; allow valid options to recover a missing original URL.
- Preserve Administration credentials, editor projects, external plugin files and shared management state outside the HA integration.

## 0.1.305

- Persist Linux/systemd Administration connections in a private AES-GCM encrypted installation store when saving settings.
- Restore the remembered HA token before serving the Editor after a service/host restart, including LAN HTTP operation without browser Web Crypto.
- Keep tokens out of plaintext settings files; honor token forgetting and refuse to overwrite an unreadable encrypted store.
- Restore server settings before browser initialization can save empty credentials and report failed saves in DE/EN/FR.
- HA App environment-owned credentials retain their existing configuration path; no HA integration schema change.

## 0.1.304

- Preview existing-plugin package replacement and retained recovery in Administration (DE/EN/FR), including upgrade/downgrade direction and declared capabilities.
- Retain checked package backups privately before replacement; recheck compatibility, installed bytes and shared-state revision before applying.
- Update shared plugin metadata with files, preserve activation/repositories, and roll back a failed commit. Keep a new backup when restoring an older version.
- Keep credentials, editor projects and plugin browser data outside code recovery. Full backups and tested data-format compatibility remain necessary.
- No HA integration or data schema migration; native 0.1.304 qualification is pending.

## 0.1.303

- Detect the connected Home Assistant version through Administration's authenticated REST API connection before plugin compatibility checks.
- Refresh discovery before preview and again before replacement; never trust browser-supplied HA versions or reuse a stale success after connection errors.
- Keep unavailable, unauthorized or malformed HA responses unknown and subject to explicit review; known mismatches remain blocked.
- Preserve prerelease boundaries for HA beta, release-candidate and development builds; keep tokens and private HA configuration on the server.
- No settings, project, plugin-state or HA-integration schema migration.

## 0.1.302

- Check plugin compatibility before installation/update and again on the server before replacing files.
- Block declared incompatible runtime/host requirements; review unknown or legacy metadata explicitly in DE/EN/FR.
- Preserve package/manifest declarations; evaluate catalog, descriptor and embedded manifest together with SemVer ranges.
- Keep installed plugins, settings and projects intact on cancellation or rejection; no automatic data migration.
- Home Assistant version requirements remain unknown until verified manually; no HA version is inferred from the browser.

## 0.1.301

- Share named Expert editor projects between App/Ingress and Runtime with explicit save/open previews.
- Preserve original browser projects; retain shared edits in a separate local draft and offer draft/backup recovery.
- Back up workspaces before replacement and server projects before version-checked atomic updates.
- Keep credentials, Administration settings and plugin management outside project snapshots; no automatic migration or overwrite.

## 0.1.300

- Add shared server-side plugin repositories, imported plugin metadata and activation state for App/Ingress and Runtime access.
- Provide DE/EN/FR migration preview, explicit conflict preference, downloadable metadata backups and revision checks.
- Back up previous server state before atomic saves; retain original browser data and legacy behavior until explicit adoption.
- Do not migrate credentials, editor projects or external plugin settings, install packages automatically, or replace plugin files.

## 0.1.299

- Add the optional HACS-compatible ATLAS Runtime integration with an administrator-only Home Assistant sidebar panel.
- Configure an existing runtime URL through Home Assistant; open Hub, Editor and Administration without forwarding HA credentials.
- Preserve the embedded application during ordinary HA state updates and explain HTTP/HTTPS embedding restrictions in DE/EN/FR.
- Existing App/Add-on, settings and plugins remain in their current runtime; no automatic migration is performed.

## 0.1.298

- Add a Linux/systemd installer using the existing ATLAS app runtime.
- Separate runtime releases from persistent data, preserve configuration and installed plugins during updates, and back up data before deployment.
- Check runtime architecture/Node ABI and readiness; restore the previous runtime after a failed update.
- No Home Assistant data migration or configuration change is required.

## 0.1.297

- Render the exported Expert layout in generated custom-card scripts and HACS bundles using Home Assistant card helpers.
- Preserve nested Core and Community cards, remap configured entities and forward live Home Assistant state without rebuilding child cards.
- Keep legacy script exports and existing projects/settings compatible.

## 0.1.296

- Keep blocked and pending renderer status colors distinct in dark mode instead of overriding them with the ready accent color.
- Make the Expert field list and delete controls inherit readable light/dark theme colors.
- Verify theme changes and reload with mixed Core/Bubble/Mushroom editor previews while preserving existing projects, settings and plugins.

## 0.1.295

- Respect the browser's Administration plugin status when opening direct plugin launch links, matching the Plugin Hub.
- Verify plugin installation, rejected updates, replacement, restart, uninstall and package restore against an isolated app server.
- Preserve existing configuration, projects and other installed plugins; no data migration is required.

## 0.1.294

- Continue reconnecting after network outages longer than the initial three attempts, with a retry delay capped at 30 seconds.
- Stop automatic retries after authentication or protocol failures until connection settings are corrected.
- Translate reconnect progress in DE/EN/FR and preserve existing credentials, projects, settings and installed plugins.

## 0.1.293

- Process HA snapshots and live events in wire order so large entity catalogs cannot overwrite newer live values with older snapshots.
- Ignore queued messages after a connection closes and report the current failure when a replacement socket cannot open.
- Add isolated A5 checks for 100-card projects, 2001 entities, repeated reconnection, live-event bursts and DE/EN/FR project imports.
- Preserve existing projects, credentials, settings and installed plugins.

## 0.1.292

- Remove the obsolete editor start-mode option from Home Assistant app configuration and Administration.
- Normalize older saved Simple preferences to Expert without changing connection credentials, other settings or projects.
- Preserve the standalone encrypted-credential fallback when no Home Assistant environment settings are provided.

## 0.1.291

- Collapse Grid & zoom controls by default on phones and tablets; keep all values when opening or closing the group.
- Place the title field and both title actions in one row on tablets; keep paired title buttons below the field on phones.
- Translate the new control group in DE/EN/FR and preserve saved projects, settings and plugins.

## 0.1.290

- Show tablet Card Editor palette actions in two columns instead of full-width rows.
- Show two palette cards side by side in one scrollable row, adapting the row height to translated content.
- Preserve phone and desktop layouts, saved cards, favorites, settings and installed plugins.

## 0.1.289

- Fit Administration fields and Card Editor layouts to phone and tablet widths, including landscape orientation.
- Keep problem-report, YAML-import and export dialogs inside mobile viewports.
- Preserve saved projects, Administration settings and installed plugins; extend isolated checks with touch, mobile layouts and DE/EN/FR dialogs.

## 0.1.288

- Show the installed Home Assistant app version in Administration runtime status and the `/app` endpoint instead of `0.0.0-local`.
- Pass the Supervisor build version into the runtime; preserve all existing options, installation identity and persistent plugin paths.

## 0.1.287

- Harden opt-in problem reports: redact quoted JSON/YAML credentials, embedded URL credentials and token-bearing fragments.
- Retain only boolean secret-configured flags; redact the known HA session token even in unrelated card text.
- Verify preview, clipboard and offline GitHub issue links in DE/EN/FR without sending reports or changing plugin settings.

## 0.1.286

- Preserve editor template IDs and resize reference dimensions when reloading or importing saved card projects.
- Use the exported project name when validating HACS bundles, allowing multi-card projects whose first card has a different title to be imported again.
- Verify the Administration-to-HACS workflow in an isolated browser with DE/EN/FR, reloads and an installed-plugin preservation fixture.

## 0.1.285

- Generate both repository packages from the same canonical configuration and runtime sources; verify versions and file contents before publishing.
- Preserve existing option names, defaults, plugin storage paths and the packaged reference-plugin selection.
- Exclude local dependency and build directories from generated source packages.

## 0.1.284

- Resolve nested File Studio roots such as `/config/www` before the broader `/config` root so file-tree paths and reads point to the same files.

## 0.1.283

- Remove the ATLAS prefix from Plugin Manager tabs.
- Detect repository updates for plugins previously imported from package files.

## 0.1.282

- Store only plugin metadata in browser storage; keep package files on the ATLAS server.
- Remove legacy embedded package files and image data from saved plugin descriptors.

## 0.1.281

- Show per-plugin update progress and failures directly beside the update button.
- Disable update buttons while a package is being fetched and installed.

## 0.1.280

- Support secure one-time handoff parameters when launching ATLAS Icon Studio from File Studio.

## 0.1.279

- Add a complete French Home Assistant Card Editor interface and support saving and restoring the FR language choice.

## 0.1.278

- Place Plugin Hub and language controls together in the upper-right header across plugin surfaces and align the shared styling with ATLAS.

## 0.1.277

- Standardize ATLAS navigation buttons that open the Plugin Hub as `Plugin Hub` in every UI language.

## 0.1.274

- Move plugin update checks into the Plugin Manager action row and show direct per-plugin update actions in installed-plugin tabs.

## 0.1.273

- Keep Administration runtime and release-readiness groups independently collapsible, and align File Studio's runtime package version with its published plugin version.
- Bump File Studio to `0.1.48` so the Runtime plugin version matches its published plugin metadata.
- Highlight Jinja control keywords (`if`, `elif`, `else`, `endif`), `set`, and logical operators (`and`, `or`, `not`) with theme-aware colors in File Studio.

## 0.1.272

## 0.1.271

- Highlight `states`, `float`, `map` and `round` inside Home Assistant template expressions.

## 0.1.270

- Ensure YAML comments, numeric literals and strings use the configured light/dark colors even when the editor theme provides its own syntax styles.

## 0.1.269

- Add theme-aware YAML colors for comments, strings, numbers and Home Assistant states; highlight SQL keywords in YAML block scalars and template delimiters.

## 0.1.267

- Fix a missing CodeMirror highlight-style import that prevented File Studio from loading.

## 0.1.266

- Improve File Studio syntax colors for YAML comments, numbers and strings inside templates in light and dark themes.
- Update bundled File Studio metadata to `0.1.42`.

## 0.1.265

- Replace File Studio toolbar PNGs with local SVG symbols.
- Preserve binary files in external plugin install packages using Base64 encoding.
- Update bundled File Studio metadata to `0.1.41`.

## 0.1.264

- Add French UI support to the Automation Exporter / Editor.
- Serve missing plugin files from the bundled plugin when a persistent copy is incomplete, restoring File Studio toolbar icons.
- Update the bundled Automation Exporter / Editor to `0.1.25`.

## 0.1.263

- Apply the shared saved language preference to the Card Editor and Automation Exporter, preserving direct URL language overrides.
- Extend the Plugin Generator with a localized README in generated packages and a separate documentation download.
- Update the bundled Automation Exporter / Editor to `0.1.24`.

## 0.1.262

- Add French interface support to ATLAS Terminal and File Studio controls.

## 0.1.261

- Keep Plugin Hub language buttons in one row and make the Plugin Manager launch button taller in French for its longer label.

## 0.1.260

- Share the saved DE/EN/FR language preference between Administration and Plugin Hub across app ports, while keeping per-URL language overrides.

## 0.1.259

- Complete French translations for Administration and Plugin Hub, with a note when plugin-provided text has no French version.

## 0.1.258

- Add a French Administration preview with an explicit English-fallback notice.

## 0.1.255

- Redact Home Assistant Ingress tokens from debug-report URLs and embedded text.

## 0.1.254

- Put installed plugins in individual tabs and collapse repository and update details by default.

## 0.1.253

- Fix the ATLAS repository logo path when Administration is opened through Home Assistant ingress.

## 0.1.252

- Refresh the Terminal plugin icon with the ATLAS overlay badge.

## 0.1.251

- Add automatic tabs for installed plugins, switch to a selected plugin on install, and remove oversized preview images from manager repository listings.

## 0.1.250

- Stack the Plugin Manager and access policy, reduce the manager panel's stretched height, and give runtime links more space with regular-weight URLs.

## 0.1.249

- Remove stale plugin staging folders when uninstalling a plugin.
- Keep the Plugin Manager launcher button compact in tall grid rows.

## 0.1.248

- Keep the current Runtime package parser in the Home Assistant Add-on build context and deduplicate identical paths again on the server before staging.

## 0.1.247

- Deduplicate identical file paths in plugin install packages to prevent staging collisions.

## 0.1.246

- Install published `atlas.plugin.package` packages from external plugin repositories.

## 0.1.245

- Show repository plugin install progress and errors inside the Plugin Manager.
- Clarify that the Plugin Manager follows Administration's selected language.

## 0.1.244

- Accept the Home Assistant Core ingress proxy address when installing plugins.

## 0.1.243

- Fix plugin package installs through Home Assistant Ingress by validating the
  forwarded Home Assistant origin.
- Show the server's install error in the Plugin Manager instead of hiding it.

## 0.1.242

- Keep generated surface links inside Home Assistant Ingress so the app entry does not escape to a Home Assistant 404 route.

## 0.1.241

- Ask whether plugin-specific browser settings should be kept or deleted during uninstall.

## 0.1.240

- Keep the Plugin Manager launch button compact with a two-line label.

## 0.1.239

- Add a dedicated Plugin Manager with persistent install, update and uninstall support; ship only the Card Editor as the built-in reference plugin and add ATLAS Terminal branding.

## 0.1.238

- Discover optional plugins from persistent storage while preserving independent activation state; keep persistent assets within their own plugin directory.

## 0.1.237

- Keep repository-installed plugin packages inactive until runtime execution and trust controls are implemented.

## 0.1.236

- Generate stable Home Assistant sidebar URLs that launch active plugins directly; recopy the URL from the sidebar dialog for existing entries.

## 0.1.235

- Allow plugin packages to use custom color PNG icons while retaining MDI icon search.

## 0.1.234

- Add an offline MDI icon search and click-to-select picker to the plugin generator.

## 0.1.233

- Keep Plugin Hub status badges compact when a plugin has no icon.

## 0.1.232

- Show locally imported plugin packages in the Plugin Hub and indicate when no launch page is available.

## 0.1.231

- Add a bilingual Administration plugin generator that creates a starter install package and repository catalog file.

## 0.1.230

- Refresh the File Studio tree after upload without automatically opening the uploaded file or archive.

## 0.1.229

- Save File Studio uploads to the currently selected folder, including after an upload conflict prompt.

## 0.1.228

- Show the 64 MiB upload limit and direct oversized files to the Samba add-on without attempting upload.

## 0.1.227

- Upload File Studio files as binary data up to 64 MiB, avoiding JSON body limits.

## 0.1.226

- Snapshot selected upload files before opening dialogs so browser permissions remain valid.

## 0.1.225

- Keep File Studio confirmation prompts above archive previews.

## 0.1.224

- Add safe TAR, TAR.GZ and TGZ archive preview and extraction to File Studio.

## 0.1.223

- Add safe extraction of individual files from ZIP archives in File Studio.

## 0.1.222

- Restyle the File Studio access note with regular, smaller text and distinct colors for each path.

## 0.1.221

- Start local terminal sessions at the filesystem root (`/`) instead of `/app`.

## 0.1.220

- Reopen terminal token settings after disconnecting or when a terminal session ends.
- Bump the standalone ATLAS Terminal plugin to `0.1.7`.

## 0.1.219

- Collapse the terminal access-token panel by default when the browser already has a saved token.
- Bump the standalone ATLAS Terminal plugin to `0.1.6`.

## 0.1.218

- Install optional Alpine packages from the add-on `packages` option so commands such as `mc` are available in the local terminal.

## 0.1.217

- Use the native `ha banner --no-wait` command to show IP addresses, OS/Core versions, and URLs when opening the local terminal.

## 0.1.216

- Show a Home Assistant welcome banner and system information when opening the local terminal.

## 0.1.215

- Fix the Oh My Posh terminal prompt so the cursor stays after the rendered prompt.

## 0.1.214

- Load Meslo LGM Nerd Font Mono from Home Assistant `/local/` for the ATLAS web terminal.
- Bump the standalone ATLAS Terminal plugin to `0.1.5`.

## 0.1.213

- Update the Administration overview entry for ATLAS Terminal to version `0.1.4`, including Oh My Posh theme support.

## 0.1.212

- Prefer Meslo LGM Nerd Font Mono in the browser terminal when installed on the client computer.
- Bump the standalone ATLAS Terminal plugin to `0.1.4`.

## 0.1.211

- Add a dropdown of themes from the UGSo Oh My Posh fork for local terminal sessions.
- Include the pinned Oh My Posh binary and Bash in the Home Assistant App image.
- Bump the ATLAS framework to `0.2.0-alpha.79`.

## 0.1.210

- Add a German/English toolbar link to return from ATLAS Terminal to the Plugin Hub.
- Bump the standalone ATLAS Terminal plugin to `0.1.2`.
- Bump the ATLAS framework and Home Assistant package to `0.2.0-alpha.78`.

## 0.1.209

- Grant the local `ha` CLI the Supervisor manager role so commands such as
  `ha core check` are not rejected for insufficient permissions.
- Bump the ATLAS framework and Home Assistant package to `0.2.0-alpha.77`.

## 0.1.208

- Register the ATLAS Terminal in the Administration plugin manager and make it
  available in the Administration sidebar-plugin dialog.
- Bump the ATLAS framework and Home Assistant package to `0.2.0-alpha.76`.

## 0.1.207

- Include the official Home Assistant `ha` CLI in the add-on image.
- Enable Supervisor API access for local terminal sessions so commands such as
  `ha core check` can authenticate.
- Keep the Supervisor token out of SSH sessions.
- Bump the ATLAS framework and Home Assistant package to `0.2.0-alpha.75`.

## 0.1.206

- Remember the Terminal access token locally in the browser and provide a
  control to clear it.
- Bump the ATLAS framework and Home Assistant package to `0.2.0-alpha.74`.

## 0.1.205

- Add the opt-in ATLAS Terminal plugin with authenticated local shell and
  optional server-configured SSH access.
- Bump the ATLAS framework and Home Assistant package to `0.2.0-alpha.73`.

## 0.1.204

- Keep the Expert Card Editor palette hidden-toggle visually hidden while a card
  is marked as favorite.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.93`.

## 0.1.203

- Disable and hide the Expert Card Editor palette hidden-checkbox whenever a
  card is selected as a favorite, including immediate draft changes.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.92`.

## 0.1.202

- Hide the Expert Card Editor palette hidden-checkbox immediately when a card is
  marked as favorite.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.91`.

## 0.1.201

- Make the Expert Card Editor title controls two-column so longer German labels
  fit without squeezing.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.90`.

## 0.1.200

- Fix the Card Editor palette scroll layout so card entries keep their natural
  height instead of being squeezed into the visible list area.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.89`.

## 0.1.199

- Widen the Card Editor palette sidebar again and restore a two-column palette
  card layout so mapped HACS cards no longer overlap or appear squeezed.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.88`.

## 0.1.198

- Remove the extra Card Editor palette groupbox so the card list can use the
  sidebar height without the wrapping panel constraining entries.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.87`.

## 0.1.197

- Give the Expert Card Editor card palette more vertical room.
- Prevent mapped card entries from overlapping in the narrow sidebar.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.86`.

## 0.1.196

- Make the Expert Card Editor palette panel taller and slightly wider so card
  entries have more room.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.85`.

## 0.1.195

- Add groupbox-style panels around the Expert Card Editor controls and card
  palette.
- Make the card palette action buttons fill the palette width consistently.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.84`.

## 0.1.194

- Put the entity domain shortcut grid into its own groupbox-style panel.
- Keep the shortcut columns and button heights visually consistent.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.83`.

## 0.1.193

- Move the Expert Card Editor information, controls and generated HA card code
  above the editor grid in three equal columns.
- Move the X, Y and Zoom sliders into the Expert controls column.
- Keep the generated code preview scrollable so long YAML does not stretch the
  editor header.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.82`.

## 0.1.192

- Show entity domain shortcuts as a compact clickable grid.
- Keep `All` first and sort all other entity domains alphabetically.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.81`.

## 0.1.191

- Align the Expert Card Editor output layout with a compact selected-card
  information column, centered controls and a right-side code preview.
- Make Expert controls, dropdowns, buttons and numeric inputs more consistent.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.80`.

## 0.1.190

- Compact the selected-card detail panel so style and contained-card details use
  smaller scroll areas.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.79`.

## 0.1.189

- Hide the `Hidden` toggle entirely while a palette card is selected as a
  favorite.
- Normalize stored palette visibility so a card cannot remain both favorite and
  hidden.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.78`.

## 0.1.188

- Localize unsupported card import status messages for the German UI.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.77`.

## 0.1.187

- Accept exported ATLAS card payloads again when importing HA card YAML.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.76`.

## 0.1.186

- Synchronize Home Assistant entities from the local cached catalog to reduce
  repeated Home Assistant reads during editor startup.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.75`.

## 0.1.185

- Lazy-render large entity lists so the Card Editor becomes interactive faster
  with large Home Assistant installations.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.74`.

## 0.1.184

- Preserve raw imported card styles in the Expert preview and exported YAML.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.73`.

## 0.1.183

- Keep imported root `styles` attached to Expert editor fields while rebuilding
  Tabbed Card V2 and stack cards, so the HA card code preview and export keep
  those styles.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.72`.

## 0.1.182

- Preserve root `styles` during Card Editor import and YAML export for
  normalized Home Assistant cards such as Bubble, Entity and stack cards.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.71`.

## 0.1.181

- Preserve Tabbed Card V2 root `styles` during Card Editor import and Expert
  YAML export.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.70`.

## 0.1.180

- Add a regression check for Tabbed Card V2 exports with nested
  `vertical-stack-in-card` and Mushroom children.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.69`.

## 0.1.179

- Fix Expert Card Editor YAML export indentation for nested custom card lists.
- Write imported template and style blocks as YAML block scalars.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.68`.

## 0.1.178

- Rebuild the Card Editor Expert export from the current editor plan after
  importing YAML, so added tabs, stacks and entities appear in the generated
  code.
- Preserve imported raw custom cards inside Tabbed Card V2 and stack entries.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.67`.

## 0.1.177

- Allow repository-installed plugins to override bundled plugins with the same
  ID when the repository version is newer.

## 0.1.176

- Keep the Automation Exporter / Editor from splitting one automation into
  multiple rows at root-level trigger or action fragments.
- Bump the Automation Exporter / Editor package to `0.1.23`.

## 0.1.175

- Keep Automation Exporter / Editor duplicate IDs and aliases as red conflicts
  only.
- Keep rows with conflicts visible when filtering to hints.
- Bump the Automation Exporter / Editor package to `0.1.22`.

## 0.1.174

- Add Automation Exporter / Editor grouping by domain, area and device.
- Add a matching group filter for the grouped automation list.
- Bump the Automation Exporter / Editor package to `0.1.21`.

## 0.1.173

- Mark Automation Exporter / Editor ID and alias conflicts directly in the
  automation list.
- Show a separate conflict count in the Automation Exporter / Editor status
  panel.
- Bump the Automation Exporter / Editor package to `0.1.20`.

## 0.1.172

- Remove completed Automation Exporter / Editor roadmap entries.
- Leave conflict pre-marking by ID and alias as the next visible roadmap step.
- Bump the Automation Exporter / Editor package to `0.1.19`.

## 0.1.171

- Open File Studio deep linked files directly when they are deeper than the
  initially loaded tree.
- Bump ATLAS File Studio to `0.1.39`.

## 0.1.170

- Apply Automation Exporter / Editor time-trigger quoting at the final
  file-write step.
- Quote list item lines such as `- at: 07:00:00`.
- Bump the Automation Exporter / Editor package to `0.1.18`.

## 0.1.169

- Keep Automation Exporter / Editor time triggers as quoted `HH:MM:SS` strings.
- Repair numeric second-based `at:` values during export.
- Bump the Automation Exporter / Editor package to `0.1.17`.

## 0.1.168

- Remove Automation Exporter / Editor write-back controls.
- Create a timestamped safety backup when reading `/config/automations.yaml`.
- Export selected automations into `export-version` with `id` and
  `bereinigte-import-version` without `id`.
- Bump the Automation Exporter / Editor package to `0.1.16`.

## 0.1.167

- Hide the red `Hidden` checkbox while a Card Editor palette entry is selected
  as a favorite.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.66`.

## 0.1.166

- Add an opt-in automatic Card type mapping switch below the Card Editor import
  tools.
- Show the automatic mapping safety warning in red.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.65`.

## 0.1.165

- Keep the Card Editor loading notice visible for at least 12 seconds and no
  longer than 20 seconds.
- Add hidden palette cards with a red checkbox, including local persistence and
  full-list recovery.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.64`.

## 0.1.164

- Map registered but unknown Lovelace resources to local `custom:*` card types.
- Enable mapped resources as draggable Expert Card Editor palette cards.
- Include mapped custom-card resource paths when copying Lovelace resources.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.63`.

## 0.1.163

- Start the Card Editor directly in Expert mode.
- Remove the visible Simple mode switch and the entity-section heading.
- Keep import, HA-card import, YAML paste and resource-debug tools available.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.62`.

## 0.1.162

- Keep empty nested Expert Card Editor stacks in exported YAML instead of
  dropping the stack structure.
- Preserve stack layout and child cards when using `Out` to move a nested stack
  back to the editor surface.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.61`.

## 0.1.161

- Route new cards into the selected nested Expert Card Editor stack instead of
  the outer stack.
- Export stack layout hints as Home Assistant `grid_options` instead of direct
  `columns` and `rows` properties.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.60`.

## 0.1.160

- Let nested Expert Card Editor stack preview cards act as drop targets.
- Give inserted vertical and horizontal stack entries their own numbered stack
  titles.
- Show empty nested stack entries as containers instead of demo entities.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.59`.

## 0.1.159

- Keep direct children of horizontal Expert Card Editor stack previews in fixed
  side-by-side columns.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.58`.

## 0.1.158

- Keep newly inserted Expert Card Editor stack containers empty instead of
  filling them from the previous stack entity selection.
- Keep stack Fullsize handling scoped to the edited stack field.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.57`.

## 0.1.157

- Fix inserting additional horizontal and vertical stacks into Expert Card
  Editor containers.
- Keep nested stack containers in the exported Expert YAML.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.56`.

## 0.1.156

- Add a temporary Card Editor loading notice below the page title.
- Let the Expert Card Editor surface grow to fit large imported auto-height
  container cards.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.55`.

## 0.1.155

- Render imported stack containers as pure containers without synthetic entity
  placeholders.
- Keep nested horizontal preview columns aligned to the top instead of stretching
  every vertical stack to the tallest neighboring card.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.54`.

## 0.1.154

- Preserve `grid_options.columns: full` during Home Assistant card import
  normalization, so Tabbed Card V2 fills the Expert Card Editor surface width.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.53`.

## 0.1.153

- Apply imported `grid_options.columns: full` and `grid_options.rows: auto` to
  Tabbed Card V2 and root stack fields in the Expert Card Editor surface.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.52`.

## 0.1.152

- Show nested imported stack containers and cards inside the Expert Card Editor
  surface.
- Treat imported custom cards with `cards` children, such as
  `custom:vertical-stack-in-card`, as visible nested containers.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.51`.

## 0.1.151

- Accept hand-written Tabbed Card V2 YAML with nested stack cards in the Card
  Editor import flow.
- Open imported Tabbed Card V2 and root stack cards directly in Expert mode.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.50`.

## 0.1.150

- Report the bundled Home Assistant Card Editor version consistently as
  `0.2.0-alpha.49` in Administration and release readiness views.

## 0.1.149

- Restore drag-and-drop placement on the Expert Card Editor grid surface.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.49`.

## 0.1.148

- Keep nested `horizontal-stack` and `vertical-stack` containers intact when
  exporting from the Expert Card Editor.
- Allow explicit stack containers to be nested inside opposite stack containers.
- Bump the Home Assistant Card Editor package to `0.2.0-alpha.48`.

## 0.1.147

- Do not preselect automations after loading or uploading an automation YAML
  source in the Automation Exporter / Editor.
- Bump Automation Exporter / Editor to `0.1.15`.

## 0.1.146

- Make Automation Exporter / Editor folder exports more robust by falling back
  to explicit File Studio create-and-write when direct upload fails.
- Update the Automation Exporter / Editor README to describe timestamped export
  folders and write-back backups.
- Bump Automation Exporter / Editor to `0.1.14`.

## 0.1.145

- Store Automation Exporter / Editor exports in timestamped run folders.
- Keep exported automation filenames clean and add numeric suffixes only for
  duplicate aliases within the same export run.
- Bump Automation Exporter / Editor to `0.1.13`.

## 0.1.144

- Move Automation Exporter / Editor actions into the tools panel.
- Reorder the top layout to compact Status, Source and Export folder columns.
- Bump Automation Exporter / Editor to `0.1.12`.

## 0.1.143

- Add Automation Exporter / Editor write-back for selected automations into
  `/config/automations.yaml`.
- Create a timestamped backup under `/config/atlas_backups/automations` before
  every write-back.
- Merge selected automations by ID or alias instead of blindly appending them.
- Bump Automation Exporter / Editor to `0.1.11`.

## 0.1.142

- Extend the Automation Exporter / Editor export history with direct File
  Studio file links, YAML copy actions, conflict preview and grouped
  domain/area/device metadata.
- Let File Studio open an initial file or folder from a `path` URL parameter.
- Bump ATLAS File Studio to `0.1.38` and Automation Exporter / Editor to
  `0.1.10`.

## 0.1.141

- Clarify the Administration update panel as external plugin repository
  updates, separate from installed bundled plugins.

## 0.1.140

- Use proper German umlauts in current Atlas, plugin and Home Assistant package
  user-facing German text.
- Add the German umlaut rule to the repository working guidelines.
- Bump ATLAS File Studio to `0.1.37`, the Card Editor to `0.2.0-alpha.48` and
  the Automation Exporter / Editor to `0.1.9`.

## 0.1.139

- Write Automation Exporter / Editor exports into the selected File Studio
  `/config` export folder, creating missing folders when needed.
- Keep browser downloads as fallback when the File Studio write path is not
  available.
- Bump the bundled Automation Exporter / Editor plugin to `0.1.8`.

## 0.1.138

- Add an Administration header link to the public ATLAS verified plugin list.
- Document the verified and new/unreviewed ATLAS plugin tables in the
  open-source documentation.

## 0.1.137

- Load the Automation Exporter / Editor system source from the real
  `/config/automations.yaml` through the File Studio API.
- Add Card-Editor-style theme and language controls to File Studio and the
  Automation Exporter / Editor.
- Bump the bundled Automation Exporter / Editor plugin to `0.1.7`.

## 0.1.136

- Pass the Administration language to the Hub, Card Editor and local plugins
  while keeping plugin language changes temporary for the current surface.
- Show the Automation Exporter / Editor in Administration as a bundled local
  ATLAS plugin.

## 0.1.135

- Rewrite Hub plugin icons and launch URLs onto the active ATLAS/Ingress base
  path so File Studio and Automation Exporter no longer open stale 404 routes.

## 0.1.134

- Keep Administration to Plugin Hub navigation on the current Home Assistant
  Ingress base path so the Hub link no longer opens a 404 route.

## 0.1.133

- Serve extensionless browser module imports with a `.js` fallback so package
  re-exports load in Administration, Card Editor and Home Assistant Ingress.
- Ship Administration and Card Editor as browser bundles to avoid raw package
  re-export resolution issues in Home Assistant browsers.

## 0.1.132

- Prefix Admin and Card Editor import-map module paths with `./` so browsers
  accept them under light, dark and Home Assistant Ingress routes.

## 0.1.131

- Make Administration and Card Editor import maps plus module scripts relative
  so they load correctly through Home Assistant Ingress.
- Normalize the Plugin Hub launch URL for the Home Assistant Card Editor to
  the `/editor` app route instead of a plugin asset URL.

## 0.1.130

- Add a Plugin Hub button to the ATLAS Automation Exporter / Editor header.
- Arrange the Expert Card Editor lower work area into three columns: controls,
  field overview and generated code.
- Keep the Expert preview reset action above those columns instead of inside
  the code column.
- Bump the bundled Automation Exporter / Editor plugin to `0.1.6`.

## 0.1.129

- Serve Administration and Card Editor through ATLAS app routes so Hub and
  sidebar links also work from Home Assistant Ingress or another client device.
- Preserve Home Assistant Ingress base paths for Plugin Hub, File Studio and
  local plugin asset URLs.
- Make the Expert Card Editor control area a compact three-column form.

## 0.1.128

- Refresh public GitHub and open-source documentation for the compact Plugin
  Hub sidebar URL details and the Automation Exporter / Editor `0.1.5` state.
- Keep packaged Add-on docs aligned with the current Home Assistant update
  target version.

## 0.1.127

- Make Plugin Hub sidebar URLs collapsible by default on plugin cards.
- Add the planned File Studio switch between `/config` and the Automation
  Exporter output folder to the roadmap.

## 0.1.126

- Limit the Automation Exporter / Editor automation list to roughly 15 visible
  entries and scroll inside the list for larger `automations.yaml` files.
- Bump the bundled Automation Exporter / Editor plugin to `0.1.5`.

## 0.1.125

- Add Studio-like YAML highlighting to the Automation Exporter / Editor details
  preview.
- Highlight YAML keys, strings, booleans, numbers, Home Assistant entity/service
  tokens and comments.
- Bump the bundled Automation Exporter / Editor plugin to `0.1.4`.

## 0.1.124

- Detect Home Assistant service calls written with the modern
  `action: domain.service` syntax in Automation Exporter / Editor.
- Keep classic `service: domain.service` detection for older automation YAML.
- Bump the bundled Automation Exporter / Editor plugin to `0.1.3`.

## 0.1.123

- Add Automation Exporter / Editor analysis hints for missing ids, missing
  aliases, duplicate ids or aliases, missing triggers/actions and disabled
  automations.
- Add a "warnings only" filter and warnings summary count.
- Bump the bundled Automation Exporter / Editor plugin to `0.1.2`.

## 0.1.122

- Make Plugin Hub capability lists collapsible by default on every plugin card.
- Keep plugin cards more compact while preserving full capability details on
  demand.

## 0.1.121

- Align the bundled ATLAS Automation Exporter / Editor with the installable
  GitHub plugin package `0.1.1`.
- Keep the Home Assistant Add-on update target moving after the plugin install
  package fix.

## 0.1.120

- Add the ATLAS Automation Exporter / Editor as the next Home Assistant plugin.
- Provide a first safe automation analysis surface with system YAML loading,
  external YAML upload, selectable exports and File Studio handoff.
- Add a dedicated ATLAS overlay icon and plugin preview.

## 0.1.119

- Lighten the Expert Card Editor X/Y/Zoom slider text in dark mode.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.47`.

## 0.1.118

- Change the Expert Card Editor Zoom slider to 5-percent steps from `75%` to
  `150%`.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.46`.

## 0.1.117

- Set the Expert Card Editor Zoom slider to roughly one and a half times the
  compact X/Y slider width.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.45`.

## 0.1.116

- Make the Expert Card Editor Zoom slider use a compact percent range.
- Change the Zoom slider range to `74%` through `150%`.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.44`.

## 0.1.115

- Move the Expert Card Editor X, Y and Zoom sliders into a compact toolbar above
  the editor grid.
- Show X and Y as additional fields from `0` to `+5` and Zoom as a percentage.
- Start the "Entities for the card" panel collapsed by default.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.43`.

## 0.1.114

- Render Expert Card Editor raster cells explicitly so the horizontal and
  vertical sliders visibly add real fields instead of stretching the grid.
- Re-render the Expert Card Editor surface after zoom changes so cell geometry
  stays consistent.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.42`.

## 0.1.113

- Stop reporting Plugin Hub URL/YAML copy success when the browser blocks direct
  clipboard writes.
- Show and select the URL/YAML text inline so users can copy it manually with
  Ctrl+C in restricted Home Assistant browser contexts.

## 0.1.112

- Make the Card Editor export and import/entity areas visibly three-column with
  equal-width column panels on wide screens.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.41`.

## 0.1.111

- Make the Plugin Hub URL/YAML copy fallback work in browser contexts where the
  Clipboard API is blocked.
- Show a clear copy failure message instead of failing silently.

## 0.1.110

- Arrange the Card Editor export controls in three side-by-side columns on wide
  screens.
- Arrange import, entity filtering and entity selection in three side-by-side
  columns with a responsive single-column fallback.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.40`.

## 0.1.109

- Fix the Expert Card Editor raster sliders so extra columns and rows render as
  real grid cells with stable cell geometry.
- Bump the Home Assistant Card Editor plugin to `0.2.0-alpha.39`.

## 0.1.108

- Give local ATLAS plugins an automatic launch URL when their plugin folder
  contains an `index.html` but the manifest does not define `entry`.
- Include the automatic plugin URL in the app plugin catalog so users can add
  plugins to the Home Assistant sidebar from the start.

## 0.1.107

- Add spacing between the File Studio tree and the access note.
- Reduce the File Studio access note text size slightly.

## 0.1.106

- Add an Expert Card Editor zoom slider that scales square grid cells evenly.
- Keep column and row sliders dedicated to field count only.
- Reposition the vertical grid slider so it sits beside the editor surface.

## 0.1.105

- Replace the Expert Card Editor surface stretch handle with horizontal and
  vertical grid sliders.
- Keep Expert editor grid cells square while increasing or reducing the
  available column and row count.

## 0.1.104

- Add a separate "Copy URL" action to the Plugin Hub sidebar helper for users
  who create Home Assistant Webpage dashboards manually.

## 0.1.103

- Move the Home Assistant sidebar helper dialog into the Plugin Hub.
- Remove the visible Administration button for sidebar preparation.
- Always provide an ATLAS File Studio fallback URL for sidebar YAML.

## 0.1.102

- Open the plugin sidebar helper dialog directly from the Plugin Hub.
- Add ready-to-copy `panel_iframe` YAML blocks for plugin sidebar entries.
- Fix ATLAS File Studio sidebar preparation by showing its direct plugin URL.

## 0.1.101

- Add a Plugin Hub hint for adding plugins to the Home Assistant sidebar as
  Webpage dashboards.
- Show direct sidebar URLs for launchable plugins, including ATLAS File Studio.

## 0.1.100

- Add an Atlas Administration dialog that lists current plugins and prepares
  Home Assistant Webpage dashboard/sidebar entries with name, URL and icon.

## 0.1.99

- Keep the File Studio editor pane fixed-height for large files so the editor
  scrolls internally and status texts remain visible.
- Bump ATLAS File Studio to `0.1.36` for repository update detection.

## 0.1.98

- Mark parcel service providers in Atlas Administration as prepared for later
  use with an orange note.

## 0.1.97

- Add explicit File Studio path capability switches for `/config/www`,
  `/config/custom_components`, `/addons` and `parent-of-config`.
- Keep Home Assistant tokens Admin-owned while plugins receive scoped file
  capabilities only.
- Finalize Plugin Hub behavior for zero, one and multiple active plugins.
- Align the Plugin Hub action color with the ATLAS teal/orange UI language.
- Document the Home Assistant update flow and the meaning of old/target
  version labels.
- Bump ATLAS File Studio to `0.1.35` for repository update detection.

## 0.1.96

- Add a dedicated SVG trash icon for File Studio.
- Move the File Studio trash control to the far right of the editor toolbar
  behind a separator.
- Show the trash icon gray when empty and red when entries exist.
- Bump ATLAS File Studio to `0.1.34` for repository update detection.

## 0.1.95

- Move File Studio delete operations into a restorable ATLAS trash area.
- Add File Studio favorites for quick path access and a compact favorite toggle.
- Expand Home Assistant YAML hints for common root keys, automations, scripts
  and direct secret values.
- Refine File Studio file-type icons with compact type badges.
- Bump ATLAS File Studio to `0.1.33` for repository update detection.

## 0.1.94

- Add File Studio in-app dialogs for prompts, confirmations, history and
  problem-report previews.
- Add multi-select delete/copy/move actions, drag-and-drop uploads, search
  filters and backup comparison.
- Bump ATLAS File Studio to `0.1.32` for repository update detection.

## 0.1.93

- Move the File Studio Dateibaum icon toolbar below the `Dateibaum /config`
  title row so narrow panes no longer push icons into the next column.
- Bump ATLAS File Studio to `0.1.31` for repository update detection.

## 0.1.92

- Add File Studio restore from history with a safety backup before restoring.
- Add GitHub issue preparation for secret-free File Studio problem reports.
- Expand Home Assistant YAML hints for automations, scripts, packages and
  `configuration.yaml`.
- Bump ATLAS File Studio to `0.1.30` for repository update detection.

## 0.1.91

- Add File Studio diagnostics with opt-in debug report preview.
- Add HA-oriented YAML/reload hints, automatic save backups, history listing,
  richer search previews and conflict-aware upload/download naming.
- Bump ATLAS File Studio to `0.1.29` for repository update detection.

## 0.1.90

- Increase File Studio icon buttons to `32x32` for better readability.
- Bump ATLAS File Studio to `0.1.28` for repository update detection.

## 0.1.89

- Clean up the File Studio toolbar with left-aligned icon buttons and
  right-aligned text buttons.
- Add Word-wrap, Upload/Replace, Undo and Redo icon controls.
- Bump ATLAS File Studio to `0.1.27` for repository update detection.

## 0.1.88

- Add automatic read-only plugin update checks in Atlas Administration after
  app start or reload.

## 0.1.87

- Update the File Studio toolbar so the font-size controls are adjacent
  Color-icon buttons and the word-wrap control follows as a text button.
- Bump ATLAS File Studio to `0.1.26` for repository update detection.

## 0.1.86

- Add File Studio icon-button actions for rename, delete, copy, move, search,
  archive extraction and optional hidden-file display.
- Bump ATLAS File Studio to `0.1.25` for repository update detection.

## 0.1.85

- Publish the prepared ATLAS Add-on layout directly at the GitHub repository
  root so Home Assistant can detect updates from the repository URL.

## 0.1.84

- Add the File Studio PNG icon button update to the Home Assistant package so
  Home Assistant detects a new Add-on version.
- Bump ATLAS File Studio to `0.1.24` for repository update detection.

## 0.1.83

- Move Add-on connection details to the top of the README, remove the
  installation/local-test/sidebar blocks and keep the matching English
  reference text below a separator.

## 0.1.82

- Replace the Add-on repository README with a German installation-focused
  description and keep local smoke-test details in the ATLAS source repository.

## 0.1.81

- Show the Home Assistant token option as a masked password field in the native
  Home Assistant Add-on configuration UI.

## 0.1.80

- Fix File Studio A-/A+ editor font-size controls so they apply immediately and
  persist the selected size correctly.
- Bump ATLAS File Studio to `0.1.22` for repository update detection.

## 0.1.79

- Add File Studio image zoom controls for zooming out, returning to 100% and
  zooming in while keeping image proportions intact.
- Add a File Studio ZIP preview modal that lists archive contents without
  extracting files.
- Add a binary File Studio download route so previewed images and ZIP archives
  download without passing through the text editor.
- Bump ATLAS File Studio to `0.1.21` for repository update detection.

## 0.1.78

- Let File Studio image previews auto-size to the opened image while keeping
  the modal inside the `40vw`/`40vh` to `80vw`/`80vh` resize bounds.
- Keep small images at their natural size and shrink oversized images
  proportionally instead of stretching them into the preview area.
- Bump ATLAS File Studio to `0.1.20` for repository update detection.

## 0.1.77

- Adjust File Studio image preview sizing to start at `70vw` by `70vh`, with
  resize limits from `40vw`/`40vh` up to `80vw`/`80vh`.
- Fit SVG and other image previews into the full preview stage to avoid clipped
  lower edges.
- Bump ATLAS File Studio to `0.1.19` for repository update detection.

## 0.1.76

- Make the File Studio image preview modal resizable with the same diagonal
  resize handle style used by the Card Editor.
- Start image previews at `75vw` by `70vh`, allow resizing from 30% smaller to
  15% larger, remember the chosen size and reset it by double-clicking the
  handle.
- Bump ATLAS File Studio to `0.1.18` for repository update detection.

## 0.1.75

- Move File Studio image previews into a modal overlay so selecting images no
  longer changes the editor layout height.
- Keep image download available from the preview modal and the editor toolbar.
- Bump ATLAS File Studio to `0.1.17` for repository update detection.

## 0.1.74

- Add File Studio image previews for PNG, JPG/JPEG, SVG, GIF, WebP, BMP and ICO
  files without loading them through the text editor.
- Serve File Studio image assets through the same scoped `/config` and optional
  `/addons` access policy as the file tree.
- Bump ATLAS File Studio to `0.1.16` for repository update detection.

## 0.1.73

- Add a Home Assistant App/Add-on option to explicitly allow File Studio access
  to `/addons`.
- Keep the `/addons` approval read-only in Administration when ATLAS runs as a
  Home Assistant App/Add-on, while standalone/Docker mode can manage it in
  Administration.
- Let File Studio show `/addons` next to `/config` only when the effective
  approval is active.
- Bump ATLAS File Studio to `0.1.15` for repository update detection.

## 0.1.72

- Add a bundled CodeMirror 6 editor for ATLAS File Studio with line numbers,
  active-line highlighting, search keybindings and syntax highlighting for YAML,
  JSON, JavaScript/TypeScript and Markdown.
- Keep the editor bundle local to the ATLAS package instead of loading editor
  code from a CDN.
- Bump ATLAS File Studio to `0.1.14` for repository update detection.

## 0.1.71

- Add File Studio tree action icon buttons for creating files, creating folders,
  refreshing the tree and collapsing folders.
- Add inline file and folder creation with Enter/Escape handling and scoped name
  validation.
- Add editable File Studio content loading, saving, save-as, discard, download,
  upload/replace, word-wrap and font-size controls.
- Add scoped File Studio API endpoints for reading, writing, creating and basic
  YAML validation under `/config`.
- Bump ATLAS File Studio to `0.1.13` for repository update detection.

## 0.1.70

- Add a File Studio header toggle for limiting the workspace width to 1900px or
  using the full browser width for large files.
- Bump ATLAS File Studio to `0.1.12` for repository update detection.

## 0.1.69

- Add a File Studio header toggle for limiting the workspace height to 1024px.
- Use a shared dynamic workspace height so the file tree, folder list and editor
  expand together based on the available screen height.
- Bump ATLAS File Studio to `0.1.11` for repository update detection.

## 0.1.68

- Extend the ATLAS File Studio workspace vertically so the editor and file panes
  use more of the available screen height.
- Bump ATLAS File Studio to `0.1.10` for repository update detection.

## 0.1.67

- Rename the Add-on description to ATLAS Administration and Home Assistant
  Plugins preview.
- Add compact type-aware ATLAS File Studio icons for YAML, JSON, code,
  Markdown, text and archive files without extra labels in the left tree.
- Bump ATLAS File Studio to `0.1.9` and Atlas Framework package metadata to
  `0.2.0-alpha.30` for the update package.

## 0.1.66

- Deduplicate repository preview plugins in ATLAS Administration by plugin ID
  so File Studio only appears once when multiple repositories provide it.
- Label bundled plugins as built in instead of showing a disabled install
  action in repository previews.
- Bump Atlas Framework package metadata to `0.2.0-alpha.29` for the update
  package.

## 0.1.65

- Remove remaining file type labels from the ATLAS File Studio left directory
  tree so the pane only shows compact icons and names.
- Fix the CSS folder and file icons so they render reliably in the Home
  Assistant webview.
- Bump ATLAS File Studio to `0.1.8` and Atlas Framework package metadata to
  `0.2.0-alpha.28` for the update package.

## 0.1.64

- Make the ATLAS File Studio tree more compact by replacing directory/type text
  with color-coded folder and file icons.
- Widen the Home Assistant Card Editor surface to match the File Studio
  workspace width.
- Hide planned non-launchable placeholder plugins from the Plugin Hub.
- Bump ATLAS File Studio to `0.1.7` and Atlas Framework package metadata to
  `0.2.0-alpha.27` for the update package.

## 0.1.63

- Deduplicate bundled plugins in ATLAS Administration so the Card Editor and
  other built-in plugins are only listed once even when an older imported copy
  exists in local browser storage.
- Bump Atlas Framework package metadata to `0.2.0-alpha.26` for the update
  package.

## 0.1.62

- Rework ATLAS File Studio into a flexible split layout with a resizable
  directory tree, a folder file list and a larger editor pane.
- Show short tree names while the folder list displays the selected directory
  contents with size and modified date metadata.
- Bump ATLAS File Studio to `0.1.6` and Atlas Framework package metadata to
  `0.2.0-alpha.25` for the update package.

## 0.1.61

- Load the ATLAS File Studio sidebar as a real directory tree from the scoped
  Home Assistant `/config` path.
- Map the Home Assistant `config` folder into the Add-on so the tree can show
  the real `/config` directory during testing.
- Keep the File Studio tree read-only for this increment and show clear
  availability status when `/config` is not reachable.
- Bump ATLAS File Studio to `0.1.5` and Atlas Framework package metadata to
  `0.2.0-alpha.24` for the update package.

## 0.1.60

- Add the ATLAS overlay badge to the ATLAS File Studio plugin icon.
- Bump ATLAS File Studio to `0.1.4` and Atlas Framework package metadata to
  `0.2.0-alpha.23` for the update package.

## 0.1.59

- Make the ATLAS File Studio shell wider and give the editor area more vertical
  room on desktop screens.
- Normalize Plugin Hub icon, logo and preview URLs for Home Assistant Ingress so
  local plugin images keep rendering.
- Bump ATLAS File Studio to `0.1.3` and Atlas Framework package metadata to
  `0.2.0-alpha.22` for the update package.

## 0.1.58

- Align ATLAS File Studio with the Card Editor light and dark theme colors.
- Load File Studio assets and Hub navigation through relative paths for Home
  Assistant Ingress compatibility.
- Bump ATLAS File Studio to `0.1.2` and Atlas Framework package metadata to
  `0.2.0-alpha.21` for the update package.

## 0.1.57

- Make Plugin Hub asset, API and navigation links work from Home Assistant
  Ingress paths instead of only from the app server root.
- Add route fallbacks for prefixed Ingress paths so Hub styling and Admin
  navigation do not resolve against the Home Assistant frontend.
- Bump Atlas Framework package metadata to `0.2.0-alpha.20` for the update
  package.

## 0.1.56

- Bridge repository-installed ATLAS plugins from Administration into the app
  Plugin Hub catalog.
- Preserve repository plugin launch entries so external plugins can appear and
  open from the Hub after Admin synchronization.
- Bump Atlas Framework package metadata to `0.2.0-alpha.19` for the update
  package.

## 0.1.55

- Add ATLAS File Studio as the second independent plugin line.
- Register File Studio in Administration and the Plugin Hub with scoped file
  access metadata for `/config` and Admin-approved `/addons`.
- Add a File Studio plugin start surface for testing the Hub launch path.
- Bump Atlas Framework package metadata to `0.2.0-alpha.18` for the update
  package.

## 0.1.54

- Brighten Editor and Administration placeholder text in dark mode.
- Bump Atlas Framework package metadata to `0.2.0-alpha.17` for the update
  package.

## 0.1.53

- Make the Card Editor Home Assistant connection details collapsible.
- Keep Administration and Plugin Hub navigation visible as buttons outside the
  connection details block.
- Open the connection details automatically when the editor is not connected,
  the token is missing or the connection fails.
- Bump Atlas Framework package metadata to `0.2.0-alpha.16` for the update
  package.

## 0.1.52

- Describe the GitHub repository install path first in the Add-on README.
- Keep local package preparation under development notes instead of presenting
  it as the normal install path.
- Bump Atlas Framework package metadata to `0.2.0-alpha.15` for the update
  package.

## 0.1.51

- Load external plugin repositories and plugin packages without custom request
  headers so GitHub Raw works in browser CORS mode.
- Bump Atlas Framework package metadata to `0.2.0-alpha.14` for the update
  package.

## 0.1.50

- Normalize saved GitHub plugin repository URLs during Administration refresh,
  so existing entries reload from `repository.json`.
- Use a trash icon for repository removal instead of a plain `x`.
- Bump Atlas Framework package metadata to `0.2.0-alpha.13` for the update
  package.

## 0.1.49

- Add a direct Plugin Hub link below the Atlas Administration link in the Card
  Editor.
- Use proper German umlauts in visible Administration, Card Editor and Plugin
  Hub labels, hints and status messages.
- Bump Atlas Framework package metadata to `0.2.0-alpha.12` for the update
  package.

## 0.1.48

- Require explicit ATLAS plugin repository markers before a custom repository
  can be previewed or saved in Administration.
- Require explicit ATLAS plugin markers on repository plugin entries so Home
  Assistant add-on repositories and unrelated JSON feeds are rejected.
- Bump Atlas Framework package metadata to `0.2.0-alpha.11` for the update
  package.

## 0.1.47

- Prevent Atlas Administration from accepting Home Assistant add-on repositories
  as ATLAS plugin repositories.
- Resolve valid GitHub ATLAS plugin repository homepages to their
  `repository.json` before storing them.
- Bump Atlas Framework package metadata to `0.2.0-alpha.10` for the update
  package.

## 0.1.46

- Brighten Card Editor dark-mode status lines for entity loading and translation
  module state when installed through the Home Assistant add-on.
- Use the same brighter link accent for transparent dark-mode buttons so
  secondary actions remain readable on dark backgrounds.
- Bump Atlas Framework package metadata to `0.2.0-alpha.9` for the update
  package.

## 0.1.45

- Improve Card Editor dark-mode contrast for the header subtitle, Card export
  language labels and translation controls.
- Use theme-aware checkbox accent colors so selected export languages remain
  visible when installed through the GitHub add-on repository.
- Bump Atlas Framework package metadata to `0.2.0-alpha.8` for the update
  package.

## 0.1.43

- Add localized plugin metadata fields for names and descriptions.
- Show translated plugin names and descriptions in Atlas Administration and the
  Plugin Hub based on the selected UI language, with English/string fallback.
- Bump Atlas Framework package metadata to `0.2.0-alpha.7` for the update
  package.

## 0.1.42

- Remove the direct Card Editor header link from the Plugin Hub.
- Keep Card Editor Expert/editor panels on the shared dark Administration
  palette instead of switching them back to light panel colors.
- Improve dark-mode contrast for language and theme toggles in the Card Editor
  and Plugin Hub.
- Bump Atlas Framework package metadata to `0.2.0-alpha.6` for the update
  package.

## 0.1.41

- Remove the Home Assistant handoff action from custom repository rows in Atlas
  Administration.
- Bump Atlas Framework package metadata to `0.2.0-alpha.5` for the update
  package.

## 0.1.40

- Align the Card Editor and Plugin Hub dark theme palette with Atlas
  Administration for darker backgrounds, panels, borders and accent contrast.
- Bump Atlas Framework package metadata to `0.2.0-alpha.4` for the update
  package.

## 0.1.39

- Show repository plugins with separate available and installed version labels
  in Atlas Administration.
- Refresh repository and plugin package requests without browser-cache reuse so
  plugin updates appear reliably in the Administration dialog.
- Remove the Home Assistant handoff action from ATLAS plugin cards.

## 0.1.38

- Brighten dark theme text colors across Administration, Card Editor and Plugin
  Hub surfaces.
- Preserve the selected theme when navigating through the local demo and test
  links.
- Bump Atlas Framework package metadata to `0.2.0-alpha.2` for the update
  package.

## 0.1.37

- Add a tested My Home Assistant add-on repository deep link for repository
  URLs.
- Show an "Open in Home Assistant" action next to Administration repository
  entries and repository plugin install actions.
- Strip credentials, fragments and sensitive query parameters before building
  repository deep links.

## 0.1.36

- Add DE/EN language selection to the Plugin Hub.
- Reduce Plugin Hub plugin imagery to one smaller image per plugin card.
- Remove the duplicate preview/logo rendering from current Plugin Hub cards.

## 0.1.35

- Move the Card Editor problem report sanitizer, preview text and GitHub issue
  URL generation into the shared Home Assistant package.
- Add tests that verify token, authorization header, cookie, localStorage and
  provider API key redaction before debug reports are copied or opened.

## 0.1.34

- Widen the Administration App-Freigabe output-goals column so release target
  descriptions have enough room beside the checks list.
- Pin the Ausgabeziele card grid areas so the status badge stays to the right
  and the description spans the full target card width.

## 0.1.33

- Fix the Administration release target layout so output goal descriptions use
  the available card width instead of wrapping as one word per line.
- Keep the layout adjustment scoped to the Ausgabeziele/distribution target
  list while other readiness lists retain their compact row layout.

## 0.1.32

- Add `logo` as a first-class plugin asset alongside icon and preview.
- Show ATLAS-branded plugin logos in Administration and Plugin Hub surfaces.
- Refresh the built-in Card Editor and Simple Editor plugin icons with
  function-specific ATLAS overlays.
- Document the plugin icon, logo and preview asset convention in the roadmap
  and repository format specification.

## 0.1.31

- Add the first ATLAS plugin repository format specification.
- Show repository plugin icon, preview and compatibility metadata in the
  Administration repository preview.
- Serve SVG assets with an explicit content type in the Administration demo
  server.

## 0.1.30

- Darken the ATLAS repository button styling so it is visually distinct from
  Home Assistant/HACS buttons while keeping the app icon visible.

## 0.1.29

- Fix the ATLAS repository button icon path for Home Assistant/Ingress usage.

## 0.1.28

- Replace long detected entity summary text with compact status chips in the
  Card Editor.
- Hide long selected entity and attention lists from the upper entity summary
  while keeping the detailed entity table available below.

## 0.1.27

- Use the real ATLAS app icon in the Administration repository button.
- Serve PNG assets with an explicit `image/png` content type in the
  Administration demo server.

## 0.1.26

- Add an ATLAS-branded repository button with teal, cyan and orange accents in
  the Administration plugin area.
- Keep the button wired to the existing custom repository dialog.

## 0.1.25

- Install ATLAS repository plugins from package or manifest URLs into the
  persisted Administration plugin state.
- Add repository update detection per plugin and enable Install, Update and
  Remove actions in the Administration repository preview.

## 0.1.24

- Limit the detected Home Assistant entities table height to roughly ten rows
  with an internal scrollbar.
- Keep the detected entity table header visible while scrolling.

## 0.1.23

- Add a compact entity overview table inside the "Entities for the card"
  collapsible section.
- Keep the lower detected Home Assistant entities table separate with sorting.

## 0.1.22

- Keep the detected Home Assistant entities table collapsed by default in both
  Simple and Expert mode.

## 0.1.21

- Use ATLAS example entities as a Simple card export fallback when no entities
  are selected.
- Keep the editor input unchanged and show an export status hint when fallback
  entities are inserted.

## 0.1.20

- Add sortable table headers to the detected Home Assistant entities table.
- Sort detected entities by type/source and then entity by default.
- Allow toggling ascending and descending order for entity, state and
  type/source columns.

## 0.1.19

- Rename the entity picker section to "Entities for the card" / "Entitäten
  für die Card".
- Rename the lower entity list to "Entities detected in HA" / "In HA erkannte
  Entitäten".
- Show detected Home Assistant entities as a compact table with a separate
  action column.

## 0.1.18

- Tune the Expert card-list favorite checkbox in dark mode with a green field
  and light ATLAS green check color.

## 0.1.17

- Tune the Card Editor Expert dark theme so the card list, selected entities
  and editor grid use a light grey working surface.
- Style Expert mode dropdowns and action buttons with ATLAS green and neutral
  dark controls.

## 0.1.16

- Add the Home Assistant App/Add-on `editor_start_mode` option for Simple or
  Expert Card Editor startup.
- Pass the selected editor start mode from the Home Assistant options through
  Administration into the Card Editor handoff and saved connection settings.
- Improve Card Editor dark theme styling for controls, resource hints, entity
  selection and Home Assistant card preview surfaces.

## 0.1.15

- Rename the Administration launch button from Card Editor to Plugin Hub.
- Open the Plugin Hub from Administration in the same browser surface.
- Treat Home Assistant App/Add-on connection values as option-managed and show
  the Home Assistant URL, token and connection checkboxes as read-only controls.

## 0.1.14

- Add the shared ATLAS light/dark/auto theme switch to the Card Editor.
- Persist the Card Editor theme choice through the same `atlas.themePreference`
  key used by Administration and the Plugin Hub.
- Add dark-mode surface styling for the Card Editor when embedded in Home
  Assistant.

## 0.1.13

- Add a real light/dark/auto theme switch to ATLAS Administration.
- Persist the shared ATLAS theme preference so the Plugin Hub follows the same
  selected mode.
- Add dark ATLAS colors for Administration and Plugin Hub testing in Home
  Assistant.

## 0.1.12

- Add an Atlas-branded repository dialog with URL entry, source type selection,
  repository preview and final confirmation.
- Use the orange ATLAS accent for repository add and planned install actions.

## 0.1.11

- Replace the single repository URL preview with a managed custom repository
  list similar to the Home Assistant/HACS custom repository workflow.
- Add repository type selection, refresh and remove controls.
- Preserve older single repository URL settings by migrating them into the new
  repository list.

## 0.1.10

- Add ATLAS start behavior for plugin counts: zero active plugins show the hub,
  one active plugin opens directly and multiple active plugins show the hub.
- Point Home Assistant ingress at the ATLAS app server so the plugin start
  decision can run before opening a plugin.

## 0.1.9

- Add the first ATLAS Plugin Hub surface with automatic plugin manifest and
  preview asset discovery.
- Package plugin manifest folders for Home Assistant App/Add-on testing.

## 0.1.8

- Resolve Card Editor Admin API requests against the current editor surface URL
  with a normalized trailing slash so Home Assistant ingress can load saved
  settings before auto-connect even when the ingress URL has no trailing slash.

## 0.1.7

- Use ingress-safe relative Card Editor Admin API paths so saved Add-on
  connection settings can load before auto-connect.

## 0.1.6

- Remove the static loopback Administration link from the Card Editor and route
  `/admin` to the current Home Assistant host on port `4175`.
- Derive Administration runtime metadata from the current host so visible links
  no longer fall back to `127.0.0.1` in Home Assistant.

## 0.1.5

- Derive the Card Editor "Open Atlas Administration" link from the current
  Home Assistant host so it opens the Administration surface on port `4175`.

## 0.1.4

- Keep the Administration "Open Card Editor" button on the current Home
  Assistant host instead of navigating to the fixed local loopback URL.

## 0.1.3

- Route Card Editor Admin API calls through the editor surface so Add-on option
  auto-connect works directly from Home Assistant ingress.

## 0.1.2

- Use a plain string schema for the Home Assistant token option so local
  Add-on configuration reloads do not pass a shortened password placeholder to
  ATLAS Administration.
- Ignore masked or implausibly short Add-on token values during startup.

## 0.1.1

- Add Home Assistant URL, token, token-import and auto-connect options.
- Pass Add-on connection options to ATLAS Administration during startup.
- Open the Card Editor through Add-on Ingress with ATLAS icon and logo assets.

## 0.1.0

- Add the first ATLAS Home Assistant App/Add-on packaging scaffold.
- Reuse the standalone ATLAS app runtime with Administration and Card Editor.
- Expose `/health` and `/app` for supervisor checks and preview status.
