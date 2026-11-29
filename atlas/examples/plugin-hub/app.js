import { sidebarPluginUrl, inferSidebarAddon } from "./sidebar-links.js";
const pluginGrid = document.querySelector("#plugin-grid");
const pluginSummary = document.querySelector("#plugin-summary");
const openSidebarDialog = document.querySelector("#open-sidebar-dialog");
const sidebarDialog = document.querySelector("#sidebar-dialog");
const sidebarPluginList = document.querySelector("#sidebar-plugin-list");
const closeSidebarDialog = document.querySelector("#close-sidebar-dialog");
const languageButtons = Array.from(document.querySelectorAll("[data-language]"));
const surfaceLinks = Array.from(document.querySelectorAll(".hub-actions a[href]"));
const atlasThemeStorageKey = "atlas.themePreference";
const FileStudioPluginId = "atlas.plugin.file-studio";
const HomeAssistantCardEditorPluginId = "atlas.plugin.homeassistant-card-editor";
const AutomationExporterPluginId = "atlas.plugin.automation-exporter-editor";
const TerminalPluginId = "atlas.plugin.terminal";
const atlasLanguageStorageKey = "atlas.languagePreference";
const atlasLanguageCookieName = "atlas_language_preference";
const pluginHubLanguageStorageKey = "atlas.pluginHub.sessionLanguage";
const translations = {
  en: {
    "page.title": "ATLAS Plugin Hub",
    "heading.hub": "Plugin Hub",
    "label.sidebarAddon": "ATLAS app slug",
    "message.sidebarIngress": "For Ingress, install or update the ATLAS Runtime integration to 0.1.307 or newer. The stable sidebar URL starts the HA session automatically. Keep dashboard names and replace only URLs. Enter the app slug if detection is unavailable.",
    "heading.sidebarDialog": "Plugin sidebar entry",
    "link.admin": "Administration",
    "link.sidebarHelper": "Open sidebar dialog",
    "aria.surfaces": "ATLAS surfaces",
    "aria.language": "Language",
    "aria.filters": "Plugin filters",
    "aria.sidebarHint": "Home Assistant sidebar help",
    "message.loading": "Loading plugins...",
    "message.catalogUnavailable": "Plugin catalog unavailable.",
    "message.unknownCatalogError": "Unknown plugin catalog error.",
    "message.noPlugins": "No plugins installed",
    "message.noPluginsHint": "Open Administration to add an ATLAS plugin repository or import a plugin package.",
    "message.sidebarHint": "Plugins can be added to the Home Assistant sidebar as Webpage dashboards. Open the dialog to copy the prepared values.",
    "message.sidebarDialogHint": "Copy a ready panel_iframe YAML block for Home Assistant.",
    "message.sidebarPluginUnavailable": "No launch URL available yet.",
    "message.sidebarPluginUrlCopied": "{name} URL copied.",
    "message.sidebarPluginYamlCopied": "{name} panel_iframe YAML copied.",
    "message.sidebarPluginCopyFallback": "{name}: browser copy is blocked. The text is selected below; press Ctrl+C.",
    "label.sidebarUrl": "Sidebar URL",
    "label.sidebarYaml": "configuration.yaml",
    "label.sidebarUrlToggle": "Show sidebar URL",
    "label.capabilitiesToggle": "Show capabilities ({count})",
    "label.noCapabilities": "No capabilities declared",
    "summary.noPlugins": "No plugins installed",
    "summary.oneActive": "1 active plugin opens directly from ATLAS start",
    "summary.many": "{plugins} plugins detected, {active} active",
    "button.open": "Open",
    "button.copyUrl": "Copy URL",
    "button.copyYaml": "Copy YAML",
    "button.close": "Close",
    "button.planned": "Planned",
    "button.disabled": "Disabled",
    "button.noLaunchPage": "No launch page available",
    "status.active": "Active",
    "status.available": "Available",
    "status.planned": "Planned",
    "status.disabled": "Disabled",
    "alt.pluginImage": "{name} plugin image",
    "guide.sidebarStep1": "Open configuration.yaml or Home Assistant Settings > Dashboards.",
    "guide.sidebarStep2": "Paste the copied panel_iframe block or create a Webpage dashboard entry.",
    "guide.sidebarStep3": "Check YAML and reload Panel iFrames or restart Home Assistant.",
  },
  de: {
    "page.title": "ATLAS Plugin-Hub",
    "heading.hub": "Plugin Hub",
    "label.sidebarAddon": "ATLAS-App-Kennung",
    "message.sidebarIngress": "Für Ingress die Integration ATLAS Runtime ab 0.1.307 installieren oder aktualisieren. Die stabile Seitenleisten-URL stellt die HA-Sitzung automatisch her. Dashboard-Namen beibehalten und nur URLs ersetzen. Die App-Kennung bei Bedarf eintragen.",
    "heading.sidebarDialog": "Plugin als Seitenleisteneintrag",
    "link.admin": "Administration",
    "link.sidebarHelper": "Seitenleisten-Dialog öffnen",
    "aria.surfaces": "ATLAS-Oberflächen",
    "aria.language": "Sprache",
    "aria.filters": "Plugin-Filter",
    "aria.sidebarHint": "Hilfe für die Home-Assistant-Seitenleiste",
    "message.loading": "Plugins werden geladen...",
    "message.catalogUnavailable": "Plugin-Katalog nicht erreichbar.",
    "message.unknownCatalogError": "Unbekannter Plugin-Katalogfehler.",
    "message.noPlugins": "Keine Plugins installiert",
    "message.noPluginsHint": "Öffne die Administration, um ein ATLAS-Plugin-Repository hinzuzufügen oder ein Plugin-Paket zu importieren.",
    "message.sidebarHint": "Plugins können in Home Assistant als Webseiten-Dashboard zur Seitenleiste hinzugefügt werden. Öffne den Dialog, um die vorbereiteten Werte zu kopieren.",
    "message.sidebarDialogHint": "Kopiert einen fertigen panel_iframe-YAML-Block für Home Assistant.",
    "message.sidebarPluginUnavailable": "Noch keine Start-URL verfügbar.",
    "message.sidebarPluginUrlCopied": "{name}: URL kopiert.",
    "message.sidebarPluginYamlCopied": "{name}: panel_iframe-YAML kopiert.",
    "message.sidebarPluginCopyFallback": "{name}: Browser-Kopieren blockiert. Der Text ist unten markiert; bitte Strg+C drücken.",
    "label.sidebarUrl": "Seitenleisten-URL",
    "label.sidebarYaml": "configuration.yaml",
    "label.sidebarUrlToggle": "Seitenleisten-URL anzeigen",
    "label.capabilitiesToggle": "Fähigkeiten anzeigen ({count})",
    "label.noCapabilities": "Keine Fähigkeiten deklariert",
    "summary.noPlugins": "Keine Plugins installiert",
    "summary.oneActive": "1 aktives Plugin öffnet direkt vom ATLAS-Start",
    "summary.many": "{plugins} Plugins erkannt, {active} aktiv",
    "button.open": "Öffnen",
    "button.copyUrl": "URL kopieren",
    "button.copyYaml": "YAML kopieren",
    "button.close": "Schließen",
    "button.planned": "Geplant",
    "button.disabled": "Deaktiviert",
    "button.noLaunchPage": "Noch keine Startseite verfügbar",
    "status.active": "Aktiv",
    "status.available": "Verfügbar",
    "status.planned": "Geplant",
    "status.disabled": "Deaktiviert",
    "alt.pluginImage": "{name} Plugin-Bild",
    "guide.sidebarStep1": "Öffne configuration.yaml oder Home Assistant Einstellungen > Dashboards.",
    "guide.sidebarStep2": "Füge den kopierten panel_iframe-Block ein oder lege einen Webseiten-Dashboard-Eintrag an.",
    "guide.sidebarStep3": "Prüfe YAML und lade Panel-iFrames neu oder starte Home Assistant neu.",
  },
  fr: {
    "page.title": "Hub des plugins ATLAS",
    "heading.hub": "Hub des plugins",
    "label.sidebarAddon": "Identifiant de l’application ATLAS",
    "message.sidebarIngress": "Pour Ingress, installer ou mettre à jour ATLAS Runtime à partir de 0.1.307. L’URL stable établit automatiquement la session HA. Conserver les noms des tableaux de bord et remplacer seulement leurs URL. Saisir l’identifiant si nécessaire.",
    "heading.sidebarDialog": "Entrée du plugin dans la barre latérale",
    "link.admin": "Administration",
    "link.sidebarHelper": "Ouvrir l’aide de la barre latérale",
    "aria.surfaces": "Interfaces ATLAS",
    "aria.language": "Langue",
    "aria.filters": "Filtres des plugins",
    "aria.sidebarHint": "Aide pour la barre latérale Home Assistant",
    "message.pluginTextFallback": "Les informations des plugins utilisent le texte disponible lorsque la version française manque.",
    "message.loading": "Chargement des plugins…",
    "message.catalogUnavailable": "Catalogue des plugins indisponible.",
    "message.unknownCatalogError": "Erreur inconnue du catalogue des plugins.",
    "message.noPlugins": "Aucun plugin installé",
    "message.noPluginsHint": "Ouvrez l’administration pour ajouter un dépôt de plugins ATLAS ou importer un paquet de plugin.",
    "message.sidebarHint": "Les plugins peuvent être ajoutés à la barre latérale Home Assistant comme tableaux de bord Page Web. Ouvrez l’aide pour copier les valeurs préparées.",
    "message.sidebarDialogHint": "Copiez un bloc YAML panel_iframe prêt à l’emploi pour Home Assistant.",
    "message.sidebarPluginUnavailable": "Aucune URL de lancement n’est encore disponible.",
    "message.sidebarPluginUrlCopied": "URL de {name} copiée.",
    "message.sidebarPluginYamlCopied": "Bloc YAML panel_iframe de {name} copié.",
    "message.sidebarPluginCopyFallback": "{name} : la copie est bloquée par le navigateur. Le texte est sélectionné ci-dessous ; appuyez sur Ctrl+C.",
    "label.sidebarUrl": "URL de la barre latérale",
    "label.sidebarYaml": "configuration.yaml",
    "label.sidebarUrlToggle": "Afficher l’URL de la barre latérale",
    "label.capabilitiesToggle": "Afficher les capacités ({count})",
    "label.noCapabilities": "Aucune capacité déclarée",
    "summary.noPlugins": "Aucun plugin installé",
    "summary.oneActive": "Un plugin actif s’ouvre directement depuis le démarrage d’ATLAS",
    "summary.many": "{plugins} plugins détectés, {active} actif(s)",
    "button.open": "Ouvrir",
    "button.copyUrl": "Copier l’URL",
    "button.copyYaml": "Copier le YAML",
    "button.close": "Fermer",
    "button.planned": "Prévu",
    "button.disabled": "Désactivé",
    "button.noLaunchPage": "Aucune page d’accueil disponible",
    "status.active": "Actif",
    "status.available": "Disponible",
    "status.planned": "Prévu",
    "status.disabled": "Désactivé",
    "alt.pluginImage": "Image du plugin {name}",
    "guide.sidebarStep1": "Ouvrez configuration.yaml ou Paramètres Home Assistant > Tableaux de bord.",
    "guide.sidebarStep2": "Collez le bloc panel_iframe copié ou créez un tableau de bord Page Web.",
    "guide.sidebarStep3": "Vérifiez le YAML, rechargez les iFrames du panneau ou redémarrez Home Assistant.",
  },
};
let currentLanguage = readStoredLanguage();
let lastPlugins = [];

applyThemePreference();
window.matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener("change", applyThemePreference);
applyLanguage();

loadPlugins();
document.addEventListener("visibilitychange", () => { if (!document.hidden) void loadPlugins(); });

function readStoredLanguage() {
  try {
    const urlLanguage = new URL(window.location.href).searchParams.get("language");
    if (["de", "en", "fr"].includes(urlLanguage)) {
      return urlLanguage;
    }
    let sharedLanguage;
    try {
      sharedLanguage = localStorage.getItem(atlasLanguageStorageKey);
    } catch {
      sharedLanguage = undefined;
    }
    if (["de", "en", "fr"].includes(sharedLanguage)) {
      return sharedLanguage;
    }
    const cookie = document.cookie.split("; ")
      .find((entry) => entry.startsWith(`${atlasLanguageCookieName}=`));
    const cookieLanguage = cookie ? decodeURIComponent(cookie.slice(atlasLanguageCookieName.length + 1)) : "";
    if (["de", "en", "fr"].includes(cookieLanguage)) {
      return cookieLanguage;
    }
    const storedLanguage = sessionStorage.getItem(pluginHubLanguageStorageKey);
    return ["de", "en", "fr"].includes(storedLanguage) ? storedLanguage : "de";
  } catch {
    return "de";
  }
}

function t(key, parameters = {}) {
  let text = translations[currentLanguage]?.[key] ?? translations.en[key] ?? key;
  for (const [name, value] of Object.entries(parameters)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

function localizedPluginText(plugin, field, fallback = "") {
  const localized = plugin?.[`${field}I18n`];
  if (localized && typeof localized === "object" && !Array.isArray(localized)) {
    const text = localized[currentLanguage] ?? localized.en ?? localized.de;
    if (typeof text === "string" && text.trim()) {
      return text.trim();
    }
  }

  const value = plugin?.[field];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.title = t("page.title");
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = t(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll("[data-i18n-aria-label]")) {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  }
}

function setLanguage(language) {
  currentLanguage = ["de", "en", "fr"].includes(language) ? language : "de";
  try {
    localStorage.setItem(atlasLanguageStorageKey, currentLanguage);
  } catch {
    // Keep the in-memory choice and shared cookie when local storage is restricted.
  }
  try {
    sessionStorage.setItem(pluginHubLanguageStorageKey, currentLanguage);
  } catch {
    // The shared preference remains available to other ATLAS surfaces.
  }
  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${atlasLanguageCookieName}=${encodeURIComponent(currentLanguage)}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  } catch {
    // Keep the in-memory choice when browser storage is unavailable.
  }
  applyLanguage();
  renderPlugins(lastPlugins);
}

function openPluginSidebarDialog() {
  renderSidebarPluginEntries(lastPlugins);
  if (typeof sidebarDialog.showModal === "function") {
    sidebarDialog.showModal();
  } else {
    sidebarDialog.setAttribute("open", "");
  }
}

function closePluginSidebarDialog() {
  sidebarDialog.close?.();
  sidebarDialog.removeAttribute("open");
}

function readThemePreferenceFromLocation() {
  try {
    const preference = new URL(window.location.href).searchParams.get("theme");
    return ["auto", "light", "dark"].includes(preference) ? preference : undefined;
  } catch {
    return undefined;
  }
}

function applyThemePreference() {
  let preference = readThemePreferenceFromLocation() ?? "auto";
  try {
    preference = readThemePreferenceFromLocation() ?? localStorage.getItem(atlasThemeStorageKey) ?? "auto";
  } catch {
    preference = readThemePreferenceFromLocation() ?? "auto";
  }
  if (!["auto", "light", "dark"].includes(preference)) {
    preference = "auto";
  }
  const resolvedTheme = preference === "auto" && window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : preference === "dark"
      ? "dark"
      : "light";
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.dataset.themePreference = preference;
  bindSurfaceLinks(preference);
}

function bindSurfaceLinks(preference) {
  for (const link of surfaceLinks) {
    try {
      const url = new URL(createAppUrl(link.getAttribute("href")), window.location.href);
      url.searchParams.set("theme", preference);
      url.searchParams.set("language", currentLanguage);
      link.href = url.toString();
    } catch {
      // Keep the static link if URL construction is unavailable.
    }
  }
}

function createAppUrl(path) {
  try {
    const baseUrl = new URL(window.location.href);
    baseUrl.search = "";
    baseUrl.hash = "";
    if (baseUrl.pathname.endsWith("/hub/")) {
      baseUrl.pathname = baseUrl.pathname.slice(0, -4);
    } else if (baseUrl.pathname.endsWith("/hub")) {
      baseUrl.pathname = baseUrl.pathname.slice(0, -3);
    }
    if (!baseUrl.pathname.endsWith("/")) {
      baseUrl.pathname = `${baseUrl.pathname}/`;
    }
    return new URL(String(path ?? "").replace(/^\/+/, ""), baseUrl).toString();
  } catch {
    return path;
  }
}

function normalizeAtlasAppUrl(value) {
  if (typeof value !== "string" || !value.trim()) {
    return "";
  }

  try {
    const url = new URL(value, window.location.href);
    const routePrefixes = ["/plugin-assets/", "/editor", "/admin", "/hub"];
    const routePrefix = routePrefixes.find(prefix => url.pathname.includes(prefix));
    if (routePrefix) {
      const routeIndex = url.pathname.indexOf(routePrefix);
      const routePath = url.pathname.slice(routeIndex);
      return createAppUrl(`${routePath}${url.search}`);
    }
    if (url.origin === window.location.origin) {
      return url.toString();
    }
  } catch {
    // Relative URLs are normalized against the current ATLAS app path below.
  }

  return "";
}

function createPluginActionUrl(entryUrl, fallbackPath = "") {
  if (typeof entryUrl !== "string" || !entryUrl.trim()) {
    return fallbackPath ? appendHubStateSearch(createAppUrl(fallbackPath)) : "";
  }

  return appendHubStateSearch(normalizeAtlasAppUrl(entryUrl) || createAppUrl(entryUrl));
}

function createPluginLaunchUrl(plugin) {
  if (plugin?.id === HomeAssistantCardEditorPluginId) {
    return appendHubStateSearch(createAppUrl("editor"));
  }
  return createPluginActionUrl(plugin?.entryUrl, createKnownPluginEntryPath(plugin));
}

function createPluginMediaUrl(plugin) {
  const mediaUrl = plugin?.iconUrl || plugin?.logoUrl || plugin?.previewUrl;
  if (typeof mediaUrl !== "string" || !mediaUrl.trim()) {
    return appendHubStateSearch(createKnownPluginAssetPath(plugin, "icon.svg"));
  }

  return appendHubStateSearch(normalizeAtlasAppUrl(mediaUrl) || createAppUrl(mediaUrl));
}

function appendHubStateSearch(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    const theme = new URL(window.location.href).searchParams.get("theme");
    if (theme) {
      url.searchParams.set("theme", theme);
    }
    url.searchParams.set("language", currentLanguage);
    return url.toString();
  } catch {
    return value;
  }
}

async function loadPlugins() {
  try {
    const response = await fetch(createAppUrl("api/plugins"), { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Plugin catalog returned HTTP ${response.status}.`);
    }
    const catalog = await response.json();
    renderPlugins(Array.isArray(catalog.plugins) ? catalog.plugins : []);
  } catch (error) {
    pluginSummary.textContent = t("message.catalogUnavailable");
    pluginGrid.innerHTML = "";
    const message = document.createElement("p");
    message.className = "plugin-description";
    message.textContent = error instanceof Error ? error.message : t("message.unknownCatalogError");
    pluginGrid.append(message);
  }
}

function renderPlugins(plugins) {
  const visiblePlugins = plugins;
  lastPlugins = visiblePlugins;
  const activePlugins = visiblePlugins.filter(plugin => plugin.status === "active" && createPluginSidebarUrl(plugin));
  pluginSummary.textContent = createPluginSummaryText(visiblePlugins, activePlugins);
  pluginGrid.innerHTML = "";
  if (!visiblePlugins.length) {
    const empty = document.createElement("article");
    empty.className = "plugin-card";
    const body = document.createElement("div");
    body.className = "plugin-body";
    const title = document.createElement("h2");
    title.className = "plugin-name";
    title.textContent = t("message.noPlugins");
    const description = document.createElement("p");
    description.className = "plugin-description";
    description.textContent = t("message.noPluginsHint");
    const action = document.createElement("a");
    action.className = "plugin-action";
    action.href = createAppUrl("admin");
    action.textContent = t("link.admin");
    body.append(title, description, action);
    empty.append(body);
    pluginGrid.append(empty);
    return;
  }
  if (shouldOpenSingleActivePlugin(activePlugins)) {
    window.location.replace(createPluginActionUrl(activePlugins[0].entryUrl));
    return;
  }
  for (const plugin of visiblePlugins) {
    pluginGrid.append(createPluginCard(plugin));
  }
}

function shouldOpenSingleActivePlugin(activePlugins) {
  if (activePlugins.length !== 1) return false;
  try {
    const url = new URL(window.location.href);
    return url.searchParams.get("select") !== "1";
  } catch {
    return true;
  }
}

function createPluginSummaryText(plugins, activePlugins) {
  if (!plugins.length) return t("summary.noPlugins");
  if (activePlugins.length === 1) return t("summary.oneActive");
  return t("summary.many", { plugins: plugins.length, active: activePlugins.length });
}

function createPluginCard(plugin) {
  const card = document.createElement("article");
  card.className = "plugin-card";

  const body = document.createElement("div");
  body.className = "plugin-body";

  const titleRow = document.createElement("div");
  titleRow.className = "plugin-title-row";

  const imageUrl = createPluginMediaUrl(plugin);
  const pluginName = localizedPluginText(plugin, "name", plugin.id);
  let icon;
  if (imageUrl) {
    titleRow.classList.add("has-plugin-image");
    icon = document.createElement("img");
    icon.className = "plugin-image";
    icon.alt = t("alt.pluginImage", { name: pluginName });
    icon.src = imageUrl;
  }

  const title = document.createElement("div");
  const name = document.createElement("h2");
  name.className = "plugin-name";
  name.textContent = pluginName;
  const version = document.createElement("div");
  version.className = "plugin-version";
  version.textContent = plugin.version;
  title.append(name, version);

  const status = document.createElement("span");
  status.className = "plugin-status";
  status.dataset.status = plugin.status;
  status.textContent = t(`status.${plugin.status}`) === `status.${plugin.status}`
    ? plugin.status
    : t(`status.${plugin.status}`);

  titleRow.append(...[icon, title, status].filter(Boolean));
  body.append(titleRow);

  const description = document.createElement("p");
  description.className = "plugin-description";
  description.textContent = localizedPluginText(plugin, "description", plugin.id);
  body.append(description);

  body.append(createCapabilityDetails(plugin.capabilities ?? []));

  const action = document.createElement("a");
  action.className = "plugin-action";
  const sidebarActionUrl = createPluginLaunchUrl(plugin);
  const launchable = plugin.status === "active" && sidebarActionUrl;
  action.textContent = launchable
    ? t("button.open")
    : plugin.status === "planned"
      ? t("button.planned")
      : plugin.status === "active"
        ? t("button.noLaunchPage")
      : t("button.disabled");
  if (launchable) {
    body.append(createSidebarUrlDetails(createPluginSidebarUrl(plugin)));
    action.href = sidebarActionUrl;
  } else {
    action.href = "#";
    action.setAttribute("aria-disabled", "true");
    action.addEventListener("click", event => event.preventDefault());
  }
  body.append(action);

  card.append(body);
  return card;
}

function createSidebarUrlDetails(sidebarActionUrl) {
  const details = document.createElement("details");
  details.className = "plugin-sidebar-url-details";
  const summary = document.createElement("summary");
  summary.textContent = t("label.sidebarUrlToggle");
  const url = document.createElement("code");
  url.className = "plugin-sidebar-url";
  url.textContent = sidebarActionUrl;
  details.append(summary, url);
  return details;
}

function createCapabilityDetails(capabilities) {
  const details = document.createElement("details");
  details.className = "capability-details";
  const summary = document.createElement("summary");
  summary.textContent = t("label.capabilitiesToggle", { count: capabilities.length });
  details.append(summary);

  if (capabilities.length === 0) {
    const empty = document.createElement("p");
    empty.className = "capability-empty";
    empty.textContent = t("label.noCapabilities");
    details.append(empty);
    return details;
  }

  const list = document.createElement("div");
  list.className = "capability-list";
  for (const capability of capabilities) {
    const tag = document.createElement("span");
    tag.textContent = capability;
    list.append(tag);
  }
  details.append(list);
  return details;
}

function renderSidebarPluginEntries(plugins) {
  sidebarPluginList.replaceChildren();
  const sortedPlugins = plugins
    .slice()
    .sort((left, right) => (left.order ?? 999) - (right.order ?? 999) || localizedPluginText(left, "name", left.id).localeCompare(localizedPluginText(right, "name", right.id)));

  for (const plugin of sortedPlugins) {
    sidebarPluginList.append(createSidebarPluginEntry(plugin));
  }
}

function createSidebarPluginEntry(plugin) {
  const card = document.createElement("article");
  const body = document.createElement("div");
  const title = document.createElement("div");
  const meta = document.createElement("div");
  const yamlLabel = document.createElement("span");
  const yaml = document.createElement("pre");
  const yamlCode = document.createElement("code");
  const manualCopy = document.createElement("textarea");
  const actions = document.createElement("div");
  const copyUrlAction = document.createElement("button");
  const copyYamlAction = document.createElement("button");
  const name = localizedPluginText(plugin, "name", plugin.id);
  const url = createPluginSidebarUrl(plugin);
  const icon = createPluginSidebarIcon(plugin);
  const panelId = createPanelIframeId(plugin, name);
  const panelIframeYaml = url ? createPanelIframeYaml({ panelId, name, url, icon }) : "";

  card.className = "sidebar-plugin-card";
  title.className = "sidebar-plugin-title";
  meta.className = "sidebar-plugin-meta";
  yamlLabel.className = "sidebar-plugin-yaml-label";
  yaml.className = "sidebar-plugin-yaml";
  manualCopy.className = "sidebar-plugin-manual-copy";
  manualCopy.readOnly = true;
  manualCopy.hidden = true;
  title.textContent = name;
  meta.append(
    createTextLine(`${translatePluginStatus(plugin.status)} · ${plugin.version}`),
    createTextLine(url || t("message.sidebarPluginUnavailable")),
    createTextLine(icon),
  );
  yamlLabel.textContent = t("label.sidebarYaml");
  yamlCode.textContent = panelIframeYaml;
  yaml.append(yamlCode);
  actions.className = "sidebar-plugin-actions";
  copyUrlAction.type = "button";
  copyUrlAction.className = "plugin-action secondary";
  copyUrlAction.textContent = t("button.copyUrl");
  copyUrlAction.disabled = !url;
  copyUrlAction.addEventListener("click", () => copySidebarPluginText({
    name,
    text: url,
    messageKey: "message.sidebarPluginUrlCopied",
    manualTarget: manualCopy,
  }));
  copyYamlAction.type = "button";
  copyYamlAction.className = "plugin-action";
  copyYamlAction.textContent = t("button.copyYaml");
  copyYamlAction.disabled = !url;
  copyYamlAction.addEventListener("click", () => copySidebarPluginText({
    name,
    text: panelIframeYaml,
    messageKey: "message.sidebarPluginYamlCopied",
    manualTarget: manualCopy,
  }));
  actions.append(copyUrlAction, copyYamlAction);

  body.append(title, meta);
  if (panelIframeYaml) {
    body.append(yamlLabel, yaml, manualCopy);
  }
  card.append(body, actions);
  return card;
}

function translatePluginStatus(status) {
  const key = `status.${status}`;
  const value = t(key);
  return value === key ? status : value;
}

function createPluginSidebarUrl(plugin) {
  return sidebarPluginUrl({ runtimeUrl: createAppUrl(''), pluginId: plugin?.id,
    addonSlug: document.querySelector('#sidebar-addon-slug')?.value || inferSidebarAddon(window),
    language: currentLanguage, theme: readThemePreferenceFromLocation() || 'auto' });
}

function createPluginLaunchEndpoint(plugin) {
  try {
    const url = new URL(window.location.href);
    url.port = "4176";
    url.pathname = `/launch/${encodeURIComponent(plugin.id)}`;
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch {
    return "";
  }
}

function createKnownPluginEntryPath(plugin) {
  if (plugin?.id === FileStudioPluginId) {
    return "/plugin-assets/file-studio/index.html";
  }
  if (plugin?.id === AutomationExporterPluginId) {
    return "/plugin-assets/automation-exporter-editor/index.html";
  }
  return "";
}

function createKnownPluginAssetPath(plugin, assetName) {
  if (plugin?.id === HomeAssistantCardEditorPluginId) {
    return createAppUrl(`/plugin-assets/homeassistant-card-editor/${assetName}`);
  }
  if (plugin?.id === FileStudioPluginId) {
    return createAppUrl(`/plugin-assets/file-studio/${assetName}`);
  }
  if (plugin?.id === AutomationExporterPluginId) {
    return createAppUrl(`/plugin-assets/automation-exporter-editor/${assetName}`);
  }
  return "";
}

function createPluginSidebarIcon(plugin) {
  if (plugin?.id === HomeAssistantCardEditorPluginId) return "mdi:view-dashboard-edit";
  if (plugin?.id === FileStudioPluginId) return "mdi:file-document-edit";
  return "mdi:puzzle";
}

function createTextLine(text) {
  const line = document.createElement("span");
  line.textContent = text;
  return line;
}

async function copySidebarPluginText({ name, text, messageKey, manualTarget }) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      manualTarget?.setAttribute("hidden", "");
      pluginSummary.textContent = t(messageKey, { name });
      return;
    }
  } catch {
    // Fall back to a visible, selected field below.
  }
  showManualCopyFallback({ name, text, manualTarget });
}

function showManualCopyFallback({ name, text, manualTarget }) {
  if (!manualTarget) return;
  manualTarget.hidden = false;
  manualTarget.value = text;
  manualTarget.focus();
  manualTarget.select();
  manualTarget.setSelectionRange(0, manualTarget.value.length);
  pluginSummary.textContent = t("message.sidebarPluginCopyFallback", { name });
}

function createPanelIframeId(plugin, name) {
  const source = plugin?.id || name || "atlas_plugin";
  const suffix = String(source)
    .toLowerCase()
    .replace(/^atlas\.plugin\./, "atlas_")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return suffix || "atlas_plugin";
}

function createPanelIframeYaml({ panelId, name, url, icon }) {
  return [
    "panel_iframe:",
    `  ${panelId}:`,
    `    title: "${escapeYamlDoubleQuotedString(name)}"`,
    `    url: "${escapeYamlDoubleQuotedString(url)}"`,
    `    icon: "${escapeYamlDoubleQuotedString(icon)}"`,
  ].join("\n");
}

function escapeYamlDoubleQuotedString(value) {
  return String(value ?? "").replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

for (const button of languageButtons) {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
}

openSidebarDialog.addEventListener("click", openPluginSidebarDialog);
closeSidebarDialog.addEventListener("click", closePluginSidebarDialog);

const sidebarAddonInput = document.querySelector("#sidebar-addon-slug");
if (sidebarAddonInput) {
  sidebarAddonInput.value = inferSidebarAddon(window);
  sidebarAddonInput.addEventListener("input", () => renderSidebarPluginEntries(lastPlugins));
}
