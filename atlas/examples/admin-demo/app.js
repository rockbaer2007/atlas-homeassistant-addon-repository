import { sidebarPluginUrl, inferSidebarAddon } from "../plugin-hub/sidebar-links.js";
import {
  createRuntimePluginAdministrationView,
  createRuntimePluginInstallPackage,
  parseRuntimePluginInstallPackage,
  RuntimePluginCatalog,
} from "@atlas/runtime";
import {
  createHomeAssistantCardEditorAppReleaseReadiness,
  createHomeAssistantCardEditorPlugin,
  createHomeAssistantCardEditorPluginInstallPackage,
  createHomeAssistantConnectionConfiguration,
  deriveHomeAssistantWebSocketUrl,
  HomeAssistantCardEditorPluginId,
} from "@atlas/homeassistant";
import {
  createFileStudioPlugin,
  createFileStudioPluginInstallPackage,
  FileStudioPluginId,
} from "@atlas/file-studio";
import { createSharedPluginManagement } from "./plugin-management-client.mjs";
import { createPluginRecoveryClient } from "./plugin-recovery-client.mjs";

const languageButtons = Array.from(document.querySelectorAll("[data-language]"));
const themeButtons = Array.from(document.querySelectorAll("[data-theme-mode]"));
const homeAssistantUrl = document.querySelector("#home-assistant-url");
const homeAssistantToken = document.querySelector("#home-assistant-token");
const translationProviderInputs = Array.from(document.querySelectorAll('input[name="translation-provider"]'));
const translationApiKeyInputs = {
  chatgpt: document.querySelector("#translation-api-key-chatgpt"),
  gemini: document.querySelector("#translation-api-key-gemini"),
  "deepl-free": document.querySelector("#translation-api-key-deepl-free"),
  "deepl-pro": document.querySelector("#translation-api-key-deepl-pro"),
  "custom-ai": document.querySelector("#translation-api-key-custom-ai"),
};
const rememberAdminToken = document.querySelector("#remember-admin-token");
const autoConnectEditor = document.querySelector("#auto-connect-editor");
const saveAdminSettings = document.querySelector("#save-admin-settings");
const forgetAdminToken = document.querySelector("#forget-admin-token");
const exportAdminSettings = document.querySelector("#export-admin-settings");
const openCardEditor = document.querySelector("#open-card-editor");
const openSidebarPluginDialog = document.querySelector("#open-sidebar-plugin-dialog");
const sidebarPluginDialog = document.querySelector("#sidebar-plugin-dialog");
const sidebarPluginList = document.querySelector("#sidebar-plugin-list");
const closeSidebarPluginDialog = document.querySelector("#close-sidebar-plugin-dialog");
const adminConnectionModeHint = document.querySelector("#admin-connection-mode-hint");
const editorStartMode = document.querySelector("#editor-start-mode");
const importPluginPackage = document.querySelector("#import-plugin-package");
const pluginPackageFile = document.querySelector("#plugin-package-file");
const pluginRecoveryUi = createPluginRecoveryClient({ api: createAdminApiUrl, language: () => currentLanguage,
  dirty: () => Boolean(sharedPluginManagement?.dirty), notify: message => { adminSaveState.textContent = message; pluginUpdateSummary.textContent = message; },
  refreshed: async (result, installPackage) => {
    await loadServerPluginCatalog();
    if (sharedPluginManagement?.initialized) await sharedPluginManagement.refresh();
    else {
      const installed = serverCatalogPlugins.get(result.pluginId);
      importedPluginDescriptors = importedPluginDescriptors.map(plugin => plugin.id === result.pluginId
        ? { ...plugin, ...(installPackage?.plugin ?? {}), version: result.version, ...(installed ?? {}) } : plugin);
      persistImportedPlugins();
    }
    renderAdministration();
  },
});
const openPluginGenerator = document.querySelector("#open-plugin-generator");
const pluginGeneratorDialog = document.querySelector("#plugin-generator-dialog");
const closePluginGenerator = document.querySelector("#close-plugin-generator");
const pluginGeneratorInputs = {
  id: document.querySelector("#plugin-generator-id"),
  name: document.querySelector("#plugin-generator-name"),
  description: document.querySelector("#plugin-generator-description"),
  version: document.querySelector("#plugin-generator-version"),
  entry: document.querySelector("#plugin-generator-entry"),
  capabilities: document.querySelector("#plugin-generator-capabilities"),
};
const pluginGeneratorIconSearch = document.querySelector("#plugin-generator-icon-search");
const pluginGeneratorIconSelection = document.querySelector("#plugin-generator-icon-selection");
const pluginGeneratorIconResults = document.querySelector("#plugin-generator-icon-results");
const pluginGeneratorMdiPicker = document.querySelector("#plugin-generator-mdi-picker");
const pluginGeneratorPngPicker = document.querySelector("#plugin-generator-png-picker");
const pluginGeneratorIconFile = document.querySelector("#plugin-generator-icon-file");
const pluginGeneratorPngPreview = document.querySelector("#plugin-generator-png-preview");
let mdiIconCatalog;
let mdiIconCatalogPromise;
let selectedMdiIconName = "puzzle-outline";
let selectedPluginIconPng;
let pluginGeneratorLastAutoSlug = "example";
const pluginGeneratorPreview = document.querySelector("#plugin-generator-preview");
const pluginGeneratorStatus = document.querySelector("#plugin-generator-status");
const downloadPluginGeneratorPackage = document.querySelector("#download-plugin-generator-package");
const downloadPluginGeneratorCatalog = document.querySelector("#download-plugin-generator-catalog");
const downloadPluginGeneratorDocumentation = document.querySelector("#download-plugin-generator-documentation");
const openPluginRepositoryDialog = document.querySelector("#open-plugin-repository-dialog");
const pluginRepositoryDialog = document.querySelector("#plugin-repository-dialog");
const pluginRepositoryUrl = document.querySelector("#plugin-repository-url");
const pluginRepositoryType = document.querySelector("#plugin-repository-type");
const addPluginRepository = document.querySelector("#add-plugin-repository");
const closePluginRepositoryDialog = document.querySelector("#close-plugin-repository-dialog");
const previewPluginRepository = document.querySelector("#preview-plugin-repository");
const pluginRepositoryPreviewStatus = document.querySelector("#plugin-repository-preview-status");
const pluginRepositoryPreviewList = document.querySelector("#plugin-repository-preview-list");
const refreshPluginRepositories = document.querySelector("#refresh-plugin-repositories");
const pluginRepositoryStatus = document.querySelector("#plugin-repository-status");
const pluginRepositoryList = document.querySelector("#plugin-repository-list");
const pluginRepositoryPluginList = document.querySelector("#plugin-repository-plugin-list");
const refreshPluginUpdates = document.querySelector("#refresh-plugin-updates");
const pluginUpdateSummary = document.querySelector("#plugin-update-summary");
const pluginManagerDialog = document.querySelector("#plugin-manager-dialog");
const openPluginManager = document.querySelector("#open-plugin-manager");
const closePluginManager = document.querySelector("#close-plugin-manager");
const pluginUninstallDialog = document.querySelector("#plugin-uninstall-dialog");
const pluginUninstallMessage = document.querySelector("#plugin-uninstall-message");
const adminSaveState = document.querySelector("#admin-save-state");
const pluginSummary = document.querySelector("#plugin-summary");
const pluginManagerSummary = document.querySelector("#plugin-manager-summary");
const pluginManagerTabs = document.querySelector("#plugin-manager-tabs");
const pluginList = document.querySelector("#plugin-list");
const policySummary = document.querySelector("#policy-summary");
const allowAddonsPath = document.querySelector("#allow-addons-path");
const fileStudioPathAccessInputs = Array.from(document.querySelectorAll("[data-file-studio-path-access]"));
const fileStudioAccessHint = document.querySelector("#file-studio-access-hint");
const refreshAppRuntime = document.querySelector("#refresh-app-runtime");
const appRuntimeSummary = document.querySelector("#app-runtime-summary");
const appRuntimeStatus = document.querySelector("#app-runtime-status");
const appRuntimeSurfaces = document.querySelector("#app-runtime-surfaces");
const appRuntimeLinks = document.querySelector("#app-runtime-links");
const appRuntimeDistribution = document.querySelector("#app-runtime-distribution");
const appReleaseSummary = document.querySelector("#app-release-summary");
const appReleaseChecks = document.querySelector("#app-release-checks");
const appReleaseTargets = document.querySelector("#app-release-targets");
const parcelProviderSummary = document.querySelector("#parcel-provider-summary");
const parcelProviderList = document.querySelector("#parcel-provider-list");
const adminStorageKey = "atlas.administration.configuration";
const atlasLanguageStorageKey = "atlas.languagePreference";
const atlasLanguageCookieName = "atlas_language_preference";
const adminPluginStorageKey = "atlas.administration.importedPlugins";
const adminPluginStateStorageKey = "atlas.administration.pluginState";
const adminPluginStateVersionStorageKey = "atlas.administration.pluginStateVersion";
const adminPluginRepositoryStorageKey = "atlas.administration.pluginRepository";
const adminPluginUpdateCheckStorageKey = "atlas.administration.pluginUpdateCheck";
const atlasThemeStorageKey = "atlas.themePreference";
const adminConnectionCookieName = "atlas_admin_connection";
const adminSecretsCookieName = "atlas_admin_secrets";
const sharedPluginCatalogCookieName = "atlas_plugin_catalog";
const adminSecretsKeyStorageKey = "atlas.administration.secretsCookieKey";
const legacyAdminTranslationApiKeysCookieName = "atlas_admin_translation_api_keys";
const legacyAdminTranslationApiKeysKeyStorageKey = "atlas.administration.translationApiKeysCookieKey";
const adminConnectionApiPath = createAdminApiUrl("api/admin-connection");
const pluginInstallApiPath = createAdminApiUrl("api/plugins/install");
const pluginUninstallApiPath = createAdminApiUrl("api/plugins/uninstall");
const adminDeviceApiPath = createAdminApiUrl("api/admin-device");
let sharedPluginManagement;
const defaultTranslationApiEndpoint = "https://api.deepl.com/v2/translate";
const translationProviderValues = ["none", "chatgpt", "gemini", "deepl-free", "deepl-pro", "custom-ai"];
const pluginRepositoryTypeValues = ["plugin", "card", "integration", "tool", "theme"];
const parcelProviderDefaults = [
  {
    id: "dhl",
    name: "DHL",
    region: "DE/EU",
    authMode: "public-tracking",
    status: "ready",
    trackingUrl: "https://www.dhl.de/de/privatkunden/dhl-sendungsverfolgung.html?piececode={trackingNumber}",
    capabilities: ["tracking-link", "tracking-number"],
  },
  {
    id: "deutsche-post",
    name: "Deutsche Post",
    region: "DE",
    authMode: "public-tracking",
    status: "ready",
    trackingUrl: "https://www.deutschepost.de/sendung/simpleQuery.html?piececode={trackingNumber}",
    capabilities: ["tracking-link", "tracking-number"],
  },
  {
    id: "hermes",
    name: "Hermes",
    region: "DE",
    authMode: "public-tracking",
    status: "ready",
    trackingUrl: "https://www.myhermes.de/empfangen/sendungsverfolgung/sendungsinformation/#{trackingNumber}",
    capabilities: ["tracking-link", "tracking-number"],
  },
  {
    id: "dpd",
    name: "DPD",
    region: "DE/EU",
    authMode: "public-tracking",
    status: "ready",
    trackingUrl: "https://tracking.dpd.de/status/de_DE/parcel/{trackingNumber}",
    capabilities: ["tracking-link", "tracking-number"],
  },
  {
    id: "gls",
    name: "GLS",
    region: "DE/EU",
    authMode: "public-tracking",
    status: "ready",
    trackingUrl: "https://gls-group.com/DE/de/paketverfolgung?match={trackingNumber}",
    capabilities: ["tracking-link", "tracking-number"],
  },
  {
    id: "ups",
    name: "UPS",
    region: "Global",
    authMode: "public-tracking",
    status: "ready",
    trackingUrl: "https://www.ups.com/track?loc=de_DE&tracknum={trackingNumber}",
    capabilities: ["tracking-link", "tracking-number"],
  },
  {
    id: "fedex",
    name: "FedEx",
    region: "Global",
    authMode: "public-tracking",
    status: "ready",
    trackingUrl: "https://www.fedex.com/fedextrack/?trknbr={trackingNumber}",
    capabilities: ["tracking-link", "tracking-number"],
  },
  {
    id: "amazon",
    name: "Amazon Logistics",
    region: "Global",
    authMode: "account-required",
    status: "manual-account",
    trackingUrl: "https://www.amazon.de/progress-tracker/package",
    capabilities: ["account-link", "manual-status"],
  },
];
const editorOrigin = createPortOrigin(4174);
const appRuntimeApiUrl = createAppRuntimeApiUrl();
const longTermCookieMaxAge = 31536000;
const pluginCatalog = new RuntimePluginCatalog();
const AutomationExporterPluginId = "atlas.plugin.automation-exporter-editor";
const TerminalPluginId = "atlas.plugin.terminal";
pluginCatalog.register(createHomeAssistantCardEditorPlugin());
pluginCatalog.register(createFileStudioPlugin());
pluginCatalog.register({
  manifest: {
    id: TerminalPluginId,
    name: "ATLAS Terminal",
    nameI18n: {
      de: "ATLAS Terminal",
      en: "ATLAS Terminal",
    },
    version: "0.1.5",
    description: "Authenticated local web terminal with adjustable font size, ANSI colors, optional SSH and selectable Oh My Posh themes.",
    descriptionI18n: {
      de: "Authentifiziertes lokales Webterminal mit einstellbarer Schriftgröße, ANSI-Farben, optionalem SSH und auswählbaren Oh-My-Posh-Themes.",
      en: "Authenticated local web terminal with adjustable font size, ANSI colors, optional SSH and selectable Oh My Posh themes.",
    },
    icon: "icon.svg",
    provides: [
      "atlas.terminal.local-shell",
      "atlas.terminal.ssh",
      "atlas.terminal.ansi-colors",
      "atlas.terminal.font-size",
      "atlas.terminal.oh-my-posh-themes",
    ],
  },
  async activate() {},
});
pluginCatalog.register({
  manifest: {
    id: AutomationExporterPluginId,
    name: "ATLAS Automation Exporter / Editor",
    nameI18n: {
      de: "ATLAS Automation Exporter / Editor",
      en: "ATLAS Automation Exporter / Editor",
    },
    version: "0.1.23",
    description: "Analyze Home Assistant automations, export selected entries and continue editing them through File Studio.",
    descriptionI18n: {
      de: "Home-Assistant-Automationen analysieren, ausgewählte Einträge exportieren und über File Studio weiter bearbeiten.",
      en: "Analyze Home Assistant automations, export selected entries and continue editing them through File Studio.",
    },
    icon: "icon.svg",
    preview: "preview.svg",
    extensionPoints: ["homeassistant.automation"],
    provides: [
      "homeassistant.automation-analysis",
      "homeassistant.automation-export",
      "atlas.yaml-upload",
      "atlas.file-studio-handoff",
      "atlas.scoped-filesystem",
    ],
  },
  async activate() {},
});
const bundledPluginIds = new Set(pluginCatalog.list().map(plugin => plugin.id));
const localPluginAssetDirectories = {
  [HomeAssistantCardEditorPluginId]: "homeassistant-card-editor",
  [FileStudioPluginId]: "file-studio",
  [AutomationExporterPluginId]: "automation-exporter-editor",
  [TerminalPluginId]: "terminal",
  "atlas.plugin.simple-editor": "simple-editor",
};
const defaultActivePluginIds = [
  HomeAssistantCardEditorPluginId,
];

let currentLanguage = "en";
let selectedPluginManagerTab = "";
let previousPluginManagerIds;
let currentThemePreference = "auto";
let activePluginIds = new Set(defaultActivePluginIds);
let importedPluginDescriptors = [];
let serverCatalogPluginIds;
let serverCatalogPlugins = new Map();
let pluginRepositories = [];
let repositoryPluginDescriptors = [];
let pendingRepositoryPreview;
let lastEditorWindow;
let lastAppRuntime;
let currentDistributionTarget = "standalone-docker-preview";
let currentAdminDeviceBinding;
let currentParcelProviderSettings = normalizeParcelProviderSettings();

const translations = {
  en: {
    "page.title": "ATLAS Administration",
    "page.subtitle": "Manage plugins, install packages and central Home Assistant access.",
    "heading.access": "Connection settings",
    "heading.haConnection": "Home Assistant connection",
    "heading.translationSettings": "Card translation",
    "heading.parcelSettings": "Parcel service providers",
    "heading.appRuntime": "App runtime status",
    "heading.runtimeSurfaces": "Surfaces",
    "heading.runtimeLinks": "Links",
    "heading.appRelease": "App release readiness",
    "heading.releaseChecks": "Release checks",
    "heading.releaseTargets": "Distribution targets",
    "heading.plugins": "Installed plugins",
    "heading.pluginManager": "Plugin Manager",
    "heading.uninstallPlugin": "Uninstall plugin",
    "heading.policy": "Plugin access policy",
    "heading.addPluginRepository": "Add ATLAS repository",
    "heading.pluginGenerator": "Plugin generator",
    "label.sidebarAddon": "ATLAS app slug",
    "message.sidebarIngress": "For Ingress, install or update the ATLAS Runtime integration to 0.1.307 or newer. The stable sidebar URL starts the HA session automatically. Keep dashboard names and replace only URLs. Enter the app slug if detection is unavailable.",
    "heading.sidebarPluginDialog": "Plugin sidebar entry",
    "button.createPlugin": "Create plugin",
    "button.openPluginManager": "Open Plugin Manager",
    "button.downloadPluginPackage": "Download plugin package",
    "button.downloadPluginCatalog": "Download repository catalog",
    "button.downloadPluginDocumentation": "Download plugin documentation",
    "label.generatorPluginId": "Plugin ID",
    "label.generatorPluginName": "Name",
    "label.generatorDescription": "Description",
    "label.generatorVersion": "Version",
    "label.generatorEntry": "Entry path",
    "label.generatorCapabilities": "Capabilities (one per line)",
    "label.generatorIconSource": "Icon source",
    "label.generatorMdi": "MDI icon",
    "label.generatorPng": "Custom PNG",
    "message.generatorIconHint": "Search MDI icons and click a result to select it.",
    "message.generatorPngHint": "Choose a PNG image. Color and transparency are preserved (max. 512 KB).",
    "message.generatorPngInvalid": "Choose a PNG image smaller than 512 KB.",
    "message.generatorIconLoading": "Loading the local MDI icon list…",
    "message.generatorIconNoResults": "No matching icons. Try another search term.",
    "message.generatorIconLoadFailed": "The local MDI icon list could not be loaded.",
    "message.pluginGeneratorHint": "Enter the plugin details. ATLAS generates an install package and repository catalog file for you to review and publish.",
    "message.generatorCapabilitiesHint": "Only declare capabilities the plugin actually needs.",
    "message.pluginGeneratorDocumentationDownloaded": "Generated plugin documentation downloaded.",
    "message.pluginGeneratorInvalid": "Check the plugin ID, name, version and entry path.",
    "message.pluginGeneratorReady": "Preview updated. The package includes a small editable HTML/CSS/JavaScript starter.",
    "message.pluginGeneratorCatalogDownloaded": "Repository catalog downloaded. Review its package paths and add the plugin files before publishing.",
    "label.haUrl": "Home Assistant URL",
    "label.accessToken": "Access token",
    "label.translationProvider": "Translation module",
    "label.rememberToken": "Remember token locally for Administration",
    "label.autoConnectEditor": "Auto-connect Card Editor after handoff",
    "label.editorStartMode": "Editor start mode",
    "label.appUrl": "App",
    "label.adminUrl": "Administration",
    "label.editorUrl": "Card Editor",
    "label.healthUrl": "Health",
    "label.distributionOrder": "Distribution order",
    "label.version": "Version",
    "label.availableVersion": "Available version",
    "label.installedVersion": "Installed version",
    "label.extensionPoints": "Extension points",
    "label.capabilities": "Capabilities",
    "label.compatibility": "Compatibility",
    "label.icon": "Icon",
    "label.logo": "Logo",
    "label.preview": "Preview",
    "label.sidebarYaml": "configuration.yaml",
    "label.pluginRepositories": "Custom repositories",
    "label.pluginRepositoryUrl": "Repository",
    "label.pluginRepositoryType": "Type",
    "label.parcelEnabled": "Enabled",
    "label.allowAddonsPath": "Allow File Studio access to /addons",
    "label.fileStudioAccessConfig": "config",
    "label.fileStudioAccessWww": "www",
    "label.fileStudioAccessCustomComponents": "custom_components",
    "label.fileStudioAccessAddons": "addons",
    "label.fileStudioAccessParentOfConfig": "parent-of-config",
    "theme.auto": "Auto",
    "theme.light": "Light",
    "theme.dark": "Dark",
    "button.saveSettings": "Save settings",
    "button.forgetToken": "Forget token",
    "button.exportSettings": "Export settings",
    "button.openEditor": "Plugin Hub",
    "button.refreshRuntime": "Refresh status",
    "button.inspect": "Inspect",
    "button.activate": "Activate",
    "button.deactivate": "Deactivate",
    "button.exportPackage": "Export package",
    "button.importPackage": "Import package",
    "button.openSidebarPluginDialog": "Add plugin to sidebar",
    "button.verifiedPlugins": "Verified Plugins",
    "button.prepareSidebarPlugin": "Copy YAML",
    "button.close": "Close",
    "button.openRepositoryDialog": "Add ATLAS repository",
    "button.previewRepository": "Preview repository",
    "button.addRepository": "Add",
    "button.cancel": "Cancel",
    "button.refreshRepositories": "Refresh repositories",
    "button.refreshPluginUpdates": "Check updates",
    "button.removeRepository": "Remove repository",
    "button.installRepositoryPackage": "Install",
    "button.updateRepositoryPackage": "Update",
    "button.bundledRepositoryPackage": "Built in",
    "button.removeRepositoryPackage": "Remove",
    "button.removeImportedPackage": "Remove import",
    "button.uninstallPlugin": "Uninstall",
    "button.keepPluginSettings": "Uninstall and keep settings",
    "button.deletePluginSettings": "Uninstall and delete settings",
    "message.pluginSettingsChoice": "Choose whether to keep this plugin's saved settings for a later reinstall or delete them now.",
    "message.confirmUninstallPlugin": "Uninstall {name}?",
    "message.pluginSettingsDeletePartial": "The plugin was removed, but some browser settings could not be cleared. Open the plugin on the same site and clear its saved settings there.",
    "provider.none": "Default / fallback files",
    "provider.chatgpt": "ChatGPT / OpenAI",
    "provider.gemini": "Gemini",
    "provider.deeplFree": "DeepL API Free",
    "provider.deeplPro": "DeepL API Pro",
    "provider.customAi": "Custom AI provider",
    "placeholder.chatgptApiKey": "OpenAI API key later",
    "placeholder.geminiApiKey": "Gemini API key later",
    "placeholder.deeplFreeApiKey": "Free API key later",
    "placeholder.deeplProApiKey": "Pro API key later",
    "placeholder.customAiApiKey": "Custom provider API key later",
    "placeholder.pluginRepositoryUrl": "https://example.test/atlas/repository.json",
    "aria.language": "Language",
    "aria.theme": "Theme",
    "message.accessHint": "Tokens stay in Administration. Plugins receive approved paths and capabilities only.",
    "message.connectionHaAppHint": "These Home Assistant connection values come from the Home Assistant App/Add-on options.",
    "message.connectionStandaloneHint": "In Docker and Linux mode these values are managed here.",
    "message.fileStudioAccessHaAppHint": "In Home Assistant App/Add-on mode these file capabilities come from the App/Add-on configuration.",
    "message.fileStudioAccessStandaloneHint": "In Docker and Linux mode these file capabilities are managed here.",
    "message.openAiApiKeyLink": "Get OpenAI API key:",
    "message.geminiApiKeyLink": "Get Gemini API key:",
    "message.deeplApiKeyLink": "Get DeepL API key:",
    "message.pluginsHint": "The Home Assistant Card Editor is the built-in reference plugin. Manage other plugins independently here.",
    "message.pluginManagerHint": "Manage installed plugins, repositories and updates in one place. The language follows Administration.",
    "message.appRuntimeHint": "Read the combined app server status exposed on port 4176.",
    "message.appRuntimeLoading": "Loading app runtime status...",
    "message.appRuntimeSummary": "{name} {version}: {status}, started {startedAt}.",
    "message.appRuntimeUnavailable": "App runtime status is unavailable.",
    "message.runtimeSurfaceReady": "Port {port} is ready.",
    "message.runtimeSurfaceUnavailable": "Port {port} is not answering yet.",
    "message.appReleaseHint": "Track the local app path before the later Home Assistant/HACS integration.",
    "message.appReleaseSummary": "{ready} ready, {inProgress} in progress, {planned} planned",
    "message.parcelProviderSummary": "{enabled} of {total} service providers enabled. Public tracking links are prefilled automatically; account-only providers stay marked for later connection.",
    "message.preparedForLaterUse": "(prepared for later use)",
    "message.pluginSummary": "{total} plugins, {active} active, {available} available, {disabled} disabled",
    "message.policySummary": "Current approved context: Home Assistant URL {url}, WebSocket path {websocket}.",
    "message.saved": "Settings saved.",
    "message.savedWithToken": "Token saved.",
    "message.saveFailed": "Connection could not be saved. Previous server settings are retained.",
    "message.tokenForgotten": "Token forgotten.",
    "message.settingsExported": "Settings exported.",
    "message.secretsInvalidForDevice": "Saved secrets belong to another Atlas Administration instance and were ignored.",
    "message.autoConnectNeedsToken": "Auto-connect needs a saved access token.",
    "message.editorOpened": "Plugin Hub opened and connection settings saved.",
    "message.editorOpenedWithoutToken": "Plugin Hub opened. Home Assistant connection still needs a saved access token.",
    "message.editorReady": "Card Editor requested connection settings.",
    "message.editorTokenMissing": "Save or enter an access token before opening the Card Editor.",
    "message.pluginInspected": "{name}: {points} extension points, {capabilities} capabilities.",
    "message.pluginActivated": "{name} activated.",
    "message.pluginDeactivated": "{name} deactivated.",
    "message.pluginPackageExported": "{name} plugin package exported.",
    "message.pluginPackageImported": "{name} plugin package imported.",
    "message.pluginPackageDuplicate": "{name} is already installed.",
    "message.pluginPackageImportFailed": "Plugin package could not be imported.",
    "message.pluginPackageRemoved": "{name} imported package removed.",
    "message.pluginRepositoryEmpty": "Add an ATLAS repository to preview installable plugins.",
    "message.noInstalledPlugins": "No plugins are installed yet.",
    "label.pluginRepositoriesAndPackages": "Repositories and available plugins",
    "message.pluginRepositoryDuplicate": "This repository is already listed.",
    "message.pluginRepositoryAdded": "Repository added.",
    "message.pluginRepositoryRemoved": "Repository removed.",
    "message.pluginRepositoryLoading": "Loading plugin repositories...",
    "message.pluginRepositoryLoaded": "{count} repository plugins loaded from {countRepositories} repositories.",
    "message.pluginRepositoryFailed": "Plugin repository could not be loaded.",
    "message.pluginRepositoryInvalid": "Plugin repository response is invalid or is missing the ATLAS plugin repository marker.",
    "message.pluginRepositoryWrongType": "This is a Home Assistant add-on repository. Add it in Home Assistant under Settings > Add-ons > Add-on Store > Repositories, not in Atlas Administration.",
    "message.pluginRepositoryNoEntries": "No custom repositories added yet.",
    "message.pluginRepositoryPreviewEmpty": "Enter a repository URL and preview it before adding.",
    "message.pluginRepositoryPreviewLoaded": "{count} plugins found in {name}.",
    "message.pluginRepositoryPluginInstalled": "{name} installed from repository.",
    "message.pluginRepositoryPluginUpdated": "{name} updated from repository.",
    "message.pluginRepositoryPluginRemoved": "{name} removed.",
    "message.pluginRepositoryInstalling": "Installing {name} on the Atlas server...",
    "message.pluginRepositoryUpdating": "Updating {name} from its repository...",
    "message.pluginRepositoryInstallFailed": "{name} could not be installed ({error}).",
    "compatibility.blocked": "Plugin incompatible. The installed version remains unchanged.",
    "compatibility.review": "Compatibility is not fully verified. Review the details below. Continue with this package?",
    "compatibility.cancelled": "Plugin update cancelled; installed version unchanged.",
    "compatibility.missing": "Compatibility metadata missing (legacy package).",
    "compatibility.unavailable": "Host version unavailable; verify the requirement manually.",
    "compatibility.invalid": "Invalid compatibility declaration.",
    "compatibility.mismatch": "Requirement does not match this runtime.",
    "compatibility.unknown-field": "Unknown compatibility field; manual review needed.",
    "message.pluginRepositoryUpdateAvailable": "Update available: {installed} -> {available}",
    "message.pluginRepositoryInstalledVersion": "Installed: {version}",
    "message.pluginRepositoryBundledVersion": "Built in: {version}",
    "message.pluginRepositoryNotInstalled": "Not installed",
    "message.pluginRepositoryNoPackage": "No installable package or manifest URL.",
    "message.sidebarPluginDialogHint": "Prepare a Home Assistant sidebar entry and copy the panel_iframe YAML block.",
    "message.sidebarPluginCopied": "{name} panel_iframe YAML copied.",
    "message.sidebarPluginUnavailable": "No launch URL available yet.",
    "message.pluginUpdatesChecking": "Checking plugin repositories for updates...",
    "message.pluginUpdatesNoRepositories": "No custom plugin repositories configured yet.",
    "message.pluginUpdatesNone": "No plugin updates found. Last checked: {checkedAt}.",
    "message.pluginUpdatesFound": "{count} plugin update(s) found. Last checked: {checkedAt}.",
    "message.pluginUpdatesPending": "Plugin update check has not run yet.",
    "message.pluginUpdatesFailed": "Could not check plugin updates. Review the repository status below.",
    "message.pluginTabUpdate": "Update: {version}",
    "type.plugin": "Plugin",
    "type.card": "Card",
    "type.integration": "Integration",
    "type.tool": "Tool",
    "type.theme": "Theme",
    "guide.sidebarStep1": "Open Home Assistant Settings > Dashboards.",
    "guide.sidebarStep2": "Add a dashboard of type Webpage.",
    "guide.sidebarStep3": "Paste the copied panel_iframe block into configuration.yaml or create a matching Webpage dashboard entry.",
    "guide.sidebarStep4": "Check the YAML configuration, reload Panel iFrames or restart Home Assistant.",
    "mode.expert": "Expert",
    "policy.token": "The Card Editor receives the token only as a browser session handoff.",
    "policy.paths": "Plugins receive approved URLs, WebSocket paths and resource paths.",
    "policy.capabilities": "Capabilities are declared through the Runtime plugin manifest and file paths are released here.",
    "text.pluginStatusAvailable": "Available",
    "text.pluginStatusActive": "Active",
    "text.pluginStatusDisabled": "Disabled",
    "text.releaseStatusReady": "Ready",
    "text.releaseStatusInProgress": "In progress",
    "text.releaseStatusPlanned": "Planned",
    "text.runtimeReady": "Ready",
    "text.runtimeUnavailable": "Unavailable",
    "release.admin-session-handoff.label": "Administration session handoff",
    "release.admin-session-handoff.reason": "The editor receives Home Assistant connection settings from Administration without shared token storage.",
    "release.problem-report-preview.label": "Opt-in problem reports",
    "release.problem-report-preview.reason": "The editor previews sanitized debug data before copy or GitHub issue creation.",
    "release.plugin-install-package.label": "Reference plugin package",
    "release.plugin-install-package.reason": "Administration can export the Home Assistant Card Editor as an .atlas-plugin.json package.",
    "release.hacs-card-bundle.label": "HACS card bundle export",
    "release.hacs-card-bundle.reason": "Card bundles can be exported and imported, while the final installable repository flow still needs release wiring.",
    "release.home-assistant-frontend.label": "Home Assistant frontend integration",
    "release.home-assistant-frontend.reason": "The optional ATLAS Runtime integration registers an administrator-only panel for the existing runtime. Native host and HACS distribution qualification remain separate checks.",
    "release.standalone-docker.label": "Standalone Docker container",
    "release.standalone-docker.reason": "Dockerfile and Compose wiring build the local image, start the app surfaces and pass the container health check.",
    "release.home-assistant-app.label": "Home Assistant App / Add-on",
    "release.home-assistant-app.reason": "The App/Add-on scaffold builds a local preview image from the verified container runtime and reports its app target through /app.",
    "release.linux-installer.label": "Linux VM / LXC installer",
    "release.linux-installer.reason": "The systemd installer passes native Debian 12 LXC installation, update, backup and rollback checks. Other Linux hosts still need qualification.",
    "release.atlas-plugin.label": "ATLAS reference plugin",
    "release.atlas-plugin.reason": "The Card Editor is registered as the first official ATLAS reference plugin and can be exported as a plugin package.",
    "release.home-assistant-hacs.label": "Home Assistant / HACS integration",
    "release.home-assistant-hacs.reason": "A HACS-compatible custom integration and configuration flow are provided. HACS catalog inclusion and broader host qualification are not implied.",
    "text.parcelStatusReady": "Ready",
    "text.parcelStatusManualAccount": "Account required",
    "text.parcelAuthPublicTracking": "Public tracking link",
    "text.parcelAuthAccountRequired": "Account sign-in required",
  },
  de: {
    "page.title": "ATLAS Administration",
    "page.subtitle": "Plugins, Installpakete und zentralen Home-Assistant-Zugriff verwalten.",
    "heading.access": "Verbindungseinstellungen",
    "heading.haConnection": "Home-Assistant-Verbindung",
    "heading.translationSettings": "Card-Übersetzung",
    "heading.parcelSettings": "Paket-Dienstleister",
    "heading.appRuntime": "App-Laufzeitstatus",
    "heading.runtimeSurfaces": "Oberflächen",
    "heading.runtimeLinks": "Links",
    "heading.appRelease": "App-Freigabe",
    "heading.releaseChecks": "Freigabe-Checks",
    "heading.releaseTargets": "Ausgabeziele",
    "heading.plugins": "Installierte Plugins",
    "heading.pluginManager": "Plugin-Manager",
    "heading.uninstallPlugin": "Plugin deinstallieren",
    "heading.policy": "Plugin-Zugriffsregel",
    "heading.addPluginRepository": "ATLAS Repository hinzufügen",
    "heading.pluginGenerator": "Plugin-Generator",
    "label.sidebarAddon": "ATLAS-App-Kennung",
    "message.sidebarIngress": "Für Ingress die Integration ATLAS Runtime ab 0.1.307 installieren oder aktualisieren. Die stabile Seitenleisten-URL stellt die HA-Sitzung automatisch her. Dashboard-Namen beibehalten und nur URLs ersetzen. Die App-Kennung bei Bedarf eintragen.",
    "heading.sidebarPluginDialog": "Plugin als Seitenleisteneintrag",
    "button.createPlugin": "Plugin erstellen",
    "button.openPluginManager": "Plugin-Manager öffnen",
    "button.downloadPluginPackage": "Plugin-Paket herunterladen",
    "button.downloadPluginCatalog": "Repository-Katalog herunterladen",
    "button.downloadPluginDocumentation": "Plugin-Dokumentation herunterladen",
    "label.generatorPluginId": "Plugin-ID",
    "label.generatorPluginName": "Name",
    "label.generatorDescription": "Beschreibung",
    "label.generatorVersion": "Version",
    "label.generatorEntry": "Einstiegspfad",
    "label.generatorCapabilities": "Fähigkeiten (eine pro Zeile)",
    "label.generatorIconSource": "Iconquelle",
    "label.generatorMdi": "MDI-Icon",
    "label.generatorPng": "Eigenes PNG",
    "message.generatorIconHint": "Suche nach MDI-Icons und klicke einen Treffer zur Auswahl an.",
    "message.generatorPngHint": "Wähle ein PNG-Bild. Farbe und Transparenz bleiben erhalten (max. 512 KB).",
    "message.generatorPngInvalid": "Wähle ein PNG-Bild unter 512 KB aus.",
    "message.generatorIconLoading": "Lokale MDI-Iconliste wird geladen …",
    "message.generatorIconNoResults": "Keine passenden Icons. Versuche einen anderen Suchbegriff.",
    "message.generatorIconLoadFailed": "Die lokale MDI-Iconliste konnte nicht geladen werden.",
    "message.pluginGeneratorHint": "Gib die Plugin-Daten ein. ATLAS erstellt ein Installationspaket und eine Repository-Katalogdatei, die du prüfen und veröffentlichen kannst.",
    "message.generatorCapabilitiesHint": "Deklariere nur Fähigkeiten, die das Plugin tatsächlich benötigt.",
    "message.pluginGeneratorDocumentationDownloaded": "Die erzeugte Plugin-Dokumentation wurde heruntergeladen.",
    "message.pluginGeneratorInvalid": "Prüfe Plugin-ID, Name, Version und Einstiegspfad.",
    "message.pluginGeneratorReady": "Vorschau aktualisiert. Das Paket enthält ein kleines HTML/CSS/JavaScript-Grundgerüst zum Anpassen.",
    "message.pluginGeneratorCatalogDownloaded": "Repository-Katalog heruntergeladen. Prüfe die Paketpfade und füge vor der Veröffentlichung die Plugin-Dateien hinzu.",
    "label.haUrl": "Home Assistant URL",
    "label.accessToken": "Access Token",
    "label.translationProvider": "Übersetzungsmodul",
    "label.rememberToken": "Token lokal für die Administration merken",
    "label.autoConnectEditor": "Card Editor nach Übergabe automatisch verbinden",
    "label.editorStartMode": "Editor-Startmodus",
    "label.appUrl": "App",
    "label.adminUrl": "Administration",
    "label.editorUrl": "Card Editor",
    "label.healthUrl": "Health",
    "label.distributionOrder": "Distributionsreihenfolge",
    "label.version": "Version",
    "label.availableVersion": "Verfügbare Version",
    "label.installedVersion": "Installierte Version",
    "label.extensionPoints": "Extension Points",
    "label.capabilities": "Fähigkeiten",
    "label.compatibility": "Kompatibilität",
    "label.icon": "Icon",
    "label.logo": "Logo",
    "label.preview": "Vorschau",
    "label.sidebarYaml": "configuration.yaml",
    "label.pluginRepositories": "Benutzerdefinierte Repositories",
    "label.pluginRepositoryUrl": "Repository",
    "label.pluginRepositoryType": "Typ",
    "label.parcelEnabled": "Aktiv",
    "label.allowAddonsPath": "File-Studio-Zugriff auf /addons erlauben",
    "label.fileStudioAccessConfig": "config",
    "label.fileStudioAccessWww": "www",
    "label.fileStudioAccessCustomComponents": "custom_components",
    "label.fileStudioAccessAddons": "addons",
    "label.fileStudioAccessParentOfConfig": "parent-of-config",
    "theme.auto": "Auto",
    "theme.light": "Hell",
    "theme.dark": "Dunkel",
    "button.saveSettings": "Einstellungen speichern",
    "button.forgetToken": "Token vergessen",
    "button.exportSettings": "Einstellungen exportieren",
    "button.openEditor": "Plugin Hub",
    "button.refreshRuntime": "Status aktualisieren",
    "button.inspect": "Prüfen",
    "button.activate": "Aktivieren",
    "button.deactivate": "Deaktivieren",
    "button.exportPackage": "Paket exportieren",
    "button.importPackage": "Paket importieren",
    "button.openSidebarPluginDialog": "Plugin zur Seitenleiste hinzufügen",
    "button.verifiedPlugins": "Geprüfte Plugins",
    "button.prepareSidebarPlugin": "YAML kopieren",
    "button.close": "Schließen",
    "button.openRepositoryDialog": "ATLAS Repository hinzufügen",
    "button.previewRepository": "Repository prüfen",
    "button.addRepository": "Hinzufügen",
    "button.cancel": "Abbrechen",
    "button.refreshRepositories": "Repositories aktualisieren",
    "button.refreshPluginUpdates": "Updates prüfen",
    "button.removeRepository": "Repository entfernen",
    "button.installRepositoryPackage": "Installieren",
    "button.updateRepositoryPackage": "Aktualisieren",
    "button.bundledRepositoryPackage": "Eingebaut",
    "button.removeRepositoryPackage": "Entfernen",
    "button.removeImportedPackage": "Import entfernen",
    "button.uninstallPlugin": "Deinstallieren",
    "button.keepPluginSettings": "Deinstallieren und Einstellungen behalten",
    "button.deletePluginSettings": "Deinstallieren und Einstellungen löschen",
    "message.pluginSettingsChoice": "Wähle, ob die gespeicherten Einstellungen für eine spätere Neuinstallation erhalten bleiben oder jetzt gelöscht werden sollen.",
    "message.confirmUninstallPlugin": "{name} deinstallieren?",
    "message.pluginSettingsDeletePartial": "Das Plugin wurde entfernt, aber einige Browsereinstellungen konnten nicht gelöscht werden. Öffne das Plugin auf derselben Website und lösche dort die gespeicherten Einstellungen.",
    "provider.none": "Standard / Fallback-Dateien",
    "provider.chatgpt": "ChatGPT / OpenAI",
    "provider.gemini": "Gemini",
    "provider.deeplFree": "DeepL API Free",
    "provider.deeplPro": "DeepL API Pro",
    "provider.customAi": "Eigener KI-Anbieter",
    "placeholder.chatgptApiKey": "OpenAI API-Key später",
    "placeholder.geminiApiKey": "Gemini API-Key später",
    "placeholder.deeplFreeApiKey": "Kostenloser API-Key später",
    "placeholder.deeplProApiKey": "Kostenpflichtiger API-Key später",
    "placeholder.customAiApiKey": "Eigener Provider-API-Key später",
    "placeholder.pluginRepositoryUrl": "https://example.test/atlas/repository.json",
    "aria.language": "Sprache",
    "aria.theme": "Darstellung",
    "message.accessHint": "Tokens bleiben in der Administration. Plugins erhalten nur freigegebene Pfade und Fähigkeiten.",
    "message.connectionHaAppHint": "Diese Home-Assistant-Verbindungswerte kommen aus den Home-Assistant-App/Add-on-Optionen.",
    "message.connectionStandaloneHint": "Im Docker- und Linux-Modus werden diese Werte hier verwaltet.",
    "message.fileStudioAccessHaAppHint": "Im Home-Assistant-App/Add-on-Modus kommen diese Datei-Fähigkeiten aus der App/Add-on-Konfiguration.",
    "message.fileStudioAccessStandaloneHint": "Im Docker- und Linux-Modus werden diese Datei-Fähigkeiten hier verwaltet.",
    "message.openAiApiKeyLink": "OpenAI API-Key erhalten:",
    "message.geminiApiKeyLink": "Gemini API-Key erhalten:",
    "message.deeplApiKeyLink": "DeepL API-Key erhalten:",
    "message.pluginsHint": "Der Home Assistant Card Editor ist das mitgelieferte Referenz-Plugin. Andere Plugins verwaltest du hier unabhängig.",
    "message.pluginManagerHint": "Verwalte installierte Plugins, Repositories und Updates an einem Ort. Die Sprache wird aus der Administration übernommen.",
    "message.appRuntimeHint": "Liest den gemeinsamen App-Server-Status auf Port 4176.",
    "message.appRuntimeLoading": "App-Laufzeitstatus wird geladen...",
    "message.appRuntimeSummary": "{name} {version}: {status}, gestartet {startedAt}.",
    "message.appRuntimeUnavailable": "App-Laufzeitstatus ist nicht erreichbar.",
    "message.runtimeSurfaceReady": "Port {port} ist bereit.",
    "message.runtimeSurfaceUnavailable": "Port {port} antwortet noch nicht.",
    "message.appReleaseHint": "Verfolge den lokalen App-Pfad vor der späteren Home-Assistant/HACS-Integration.",
    "message.appReleaseSummary": "{ready} bereit, {inProgress} in Arbeit, {planned} geplant",
    "message.parcelProviderSummary": "{enabled} von {total} Dienstleistern aktiv. Öffentliche Tracking-Links sind automatisch vorbelegt; Konto-Dienstleister bleiben für die spätere Anbindung markiert.",
    "message.preparedForLaterUse": "(vorbereitet für spätere Nutzung)",
    "message.pluginSummary": "{total} Plugins, {active} aktiv, {available} verfügbar, {disabled} deaktiviert",
    "message.policySummary": "Aktuell freigegebener Kontext: Home-Assistant-URL {url}, WebSocket-Pfad {websocket}.",
    "message.saved": "Einstellungen gespeichert.",
    "message.savedWithToken": "Token gespeichert.",
    "message.saveFailed": "Verbindung konnte nicht gespeichert werden. Bisherige Servereinstellungen bleiben erhalten.",
    "message.tokenForgotten": "Token vergessen.",
    "message.settingsExported": "Einstellungen exportiert.",
    "message.secretsInvalidForDevice": "Gespeicherte Secrets gehoeren zu einer anderen Atlas-Administration-Instanz und wurden ignoriert.",
    "message.autoConnectNeedsToken": "Auto-connect braucht einen gespeicherten Access Token.",
    "message.editorOpened": "Plugin-Hub geöffnet und Verbindungseinstellungen gespeichert.",
    "message.editorOpenedWithoutToken": "Plugin-Hub geöffnet. Die Home-Assistant-Verbindung braucht noch einen gespeicherten Access Token.",
    "message.editorReady": "Card Editor hat Verbindungseinstellungen angefordert.",
    "message.editorTokenMissing": "Gib zuerst einen Access Token ein oder speichere ihn, bevor du den Card Editor öffnest.",
    "message.pluginInspected": "{name}: {points} Extension Points, {capabilities} Fähigkeiten.",
    "message.pluginActivated": "{name} aktiviert.",
    "message.pluginDeactivated": "{name} deaktiviert.",
    "message.pluginPackageExported": "{name} Plugin-Paket exportiert.",
    "message.pluginPackageImported": "{name} Plugin-Paket importiert.",
    "message.pluginPackageDuplicate": "{name} ist bereits installiert.",
    "message.pluginPackageImportFailed": "Plugin-Paket konnte nicht importiert werden.",
    "message.pluginPackageRemoved": "{name} importiertes Paket entfernt.",
    "message.pluginRepositoryEmpty": "Füge ein ATLAS-Repository hinzu, um installierbare Plugins anzusehen.",
    "message.noInstalledPlugins": "Es sind noch keine Plugins installiert.",
    "label.pluginRepositoriesAndPackages": "Repositories und verfügbare Plugins",
    "message.pluginRepositoryDuplicate": "Dieses Repository ist bereits in der Liste.",
    "message.pluginRepositoryAdded": "Repository hinzugefügt.",
    "message.pluginRepositoryRemoved": "Repository entfernt.",
    "message.pluginRepositoryLoading": "Plugin-Repositories werden geladen...",
    "message.pluginRepositoryLoaded": "{count} Repository-Plugins aus {countRepositories} Repositories geladen.",
    "message.pluginRepositoryFailed": "Plugin-Repository konnte nicht geladen werden.",
    "message.pluginRepositoryInvalid": "Plugin-Repository-Antwort ist ungültig oder enthält keine ATLAS-Plugin-Repository-Kennung.",
    "message.pluginRepositoryWrongType": "Das ist ein Home-Assistant-Add-on-Repository. Füge es in Home Assistant unter Einstellungen > Add-ons > Add-on Store > Repositories hinzu, nicht in Atlas Administration.",
    "message.pluginRepositoryNoEntries": "Noch keine benutzerdefinierten Repositories hinzugefügt.",
    "message.pluginRepositoryPreviewEmpty": "Gib eine Repository-URL ein und prüfe sie vor dem Hinzufügen.",
    "message.pluginRepositoryPreviewLoaded": "{count} Plugins in {name} gefunden.",
    "message.pluginRepositoryPluginInstalled": "{name} aus Repository installiert.",
    "message.pluginRepositoryPluginUpdated": "{name} aus Repository aktualisiert.",
    "message.pluginRepositoryPluginRemoved": "{name} entfernt.",
    "message.pluginRepositoryInstalling": "{name} wird auf dem Atlas-Server installiert...",
    "message.pluginRepositoryUpdating": "{name} wird aus dem Repository aktualisiert...",
    "message.pluginRepositoryInstallFailed": "{name} konnte nicht installiert werden ({error}).",
    "compatibility.blocked": "Plugin inkompatibel. Die installierte Version bleibt erhalten.",
    "compatibility.review": "Die Kompatibilität ist nicht vollständig geprüft. Bitte die Angaben unten prüfen. Mit diesem Paket fortfahren?",
    "compatibility.cancelled": "Plugin-Update abgebrochen; installierte Version unverändert.",
    "compatibility.missing": "Kompatibilitätsangaben fehlen (älteres Paket).",
    "compatibility.unavailable": "Host-Version nicht verfügbar; Voraussetzung bitte selbst prüfen.",
    "compatibility.invalid": "Ungültige Kompatibilitätsangabe.",
    "compatibility.mismatch": "Voraussetzung passt nicht zu dieser Laufzeit.",
    "compatibility.unknown-field": "Unbekanntes Kompatibilitätsfeld; Prüfung erforderlich.",
    "message.pluginRepositoryUpdateAvailable": "Update verfügbar: {installed} -> {available}",
    "message.pluginRepositoryInstalledVersion": "Installiert: {version}",
    "message.pluginRepositoryBundledVersion": "Eingebaut: {version}",
    "message.pluginRepositoryNotInstalled": "Nicht installiert",
    "message.pluginRepositoryNoPackage": "Keine installierbare Paket- oder Manifest-URL.",
    "message.sidebarPluginDialogHint": "Bereitet einen Home-Assistant-Seitenleisteneintrag vor und kopiert den panel_iframe-YAML-Block.",
    "message.sidebarPluginCopied": "{name}: panel_iframe-YAML kopiert.",
    "message.sidebarPluginUnavailable": "Noch keine Start-URL verfügbar.",
    "message.pluginUpdatesChecking": "Plugin-Repositories werden auf Updates geprüft...",
    "message.pluginUpdatesNoRepositories": "Noch keine benutzerdefinierten Plugin-Repositories eingerichtet.",
    "message.pluginUpdatesNone": "Keine Plugin-Updates gefunden. Zuletzt geprüft: {checkedAt}.",
    "message.pluginUpdatesFound": "{count} Plugin-Update(s) gefunden. Zuletzt geprüft: {checkedAt}.",
    "message.pluginUpdatesPending": "Die Plugin-Update-Prüfung wurde noch nicht ausgeführt.",
    "message.pluginUpdatesFailed": "Plugin-Updates konnten nicht geprüft werden. Prüfe den Status der Repositories unten.",
    "message.pluginTabUpdate": "Update: {version}",
    "type.plugin": "Plugin",
    "type.card": "Card",
    "type.integration": "Integration",
    "type.tool": "Tool",
    "type.theme": "Theme",
    "guide.sidebarStep1": "Öffne Home Assistant Einstellungen > Dashboards.",
    "guide.sidebarStep2": "Füge ein Dashboard vom Typ Webseite hinzu.",
    "guide.sidebarStep3": "Füge den kopierten panel_iframe-Block in configuration.yaml ein oder lege einen passenden Webseiten-Dashboard-Eintrag an.",
    "guide.sidebarStep4": "Prüfe die YAML-Konfiguration und lade Panel-iFrames neu oder starte Home Assistant neu.",
    "mode.expert": "Expert",
    "policy.token": "Der Card Editor erhält den Token nur als Browser-Sitzungsübergabe.",
    "policy.paths": "Plugins erhalten freigegebene URLs, WebSocket-Pfade und Ressourcenpfade.",
    "policy.capabilities": "Fähigkeiten werden über das Runtime-Plugin-Manifest deklariert und Dateipfade hier freigegeben.",
    "text.pluginStatusAvailable": "Verfügbar",
    "text.pluginStatusActive": "Aktiv",
    "text.pluginStatusDisabled": "Deaktiviert",
    "text.releaseStatusReady": "Bereit",
    "text.releaseStatusInProgress": "In Arbeit",
    "text.releaseStatusPlanned": "Geplant",
    "text.runtimeReady": "Bereit",
    "text.runtimeUnavailable": "Nicht erreichbar",
    "release.admin-session-handoff.label": "Administration-Sitzungsübergabe",
    "release.admin-session-handoff.reason": "Der Editor erhält Home-Assistant-Verbindungseinstellungen aus der Administration ohne gemeinsam gespeicherten Token.",
    "release.problem-report-preview.label": "Opt-in-Problemberichte",
    "release.problem-report-preview.reason": "Der Editor zeigt bereinigte Debug-Daten vor dem Kopieren oder Öffnen eines GitHub-Issues als Vorschau.",
    "release.plugin-install-package.label": "Referenz-Plugin-Paket",
    "release.plugin-install-package.reason": "Die Administration kann den Home Assistant Card Editor als .atlas-plugin.json-Paket exportieren.",
    "release.hacs-card-bundle.label": "HACS-Card-Bundle-Export",
    "release.hacs-card-bundle.reason": "Card-Bundles können exportiert und importiert werden; der finale installierbare Repository-Flow braucht noch Release-Verdrahtung.",
    "release.home-assistant-frontend.label": "Home-Assistant-Frontend-Integration",
    "release.home-assistant-frontend.reason": "Die optionale Integration ATLAS Runtime registriert ein Administrationspanel für die vorhandene Laufzeit. Native Systeme und HACS-Verteilung werden separat geprüft.",
    "release.standalone-docker.label": "Standalone-Docker-Container",
    "release.standalone-docker.reason": "Dockerfile und Compose-Verdrahtung bauen das lokale Image, starten die App-Oberflächen und bestehen den Container-Healthcheck.",
    "release.home-assistant-app.label": "Home Assistant App / Add-on",
    "release.home-assistant-app.reason": "Der App/Add-on-Scaffold baut ein lokales Preview-Image aus der verifizierten Container-Runtime und meldet sein App-Ziel über /app.",
    "release.linux-installer.label": "Linux-VM-/LXC-Installer",
    "release.linux-installer.reason": "Der systemd-Installer besteht native Debian-12-LXC-Prüfungen für Installation, Update, Sicherung und Rückwechsel. Weitere Linux-Systeme müssen noch geprüft werden.",
    "release.atlas-plugin.label": "ATLAS-Referenz-Plugin",
    "release.atlas-plugin.reason": "Der Card Editor ist als erstes offizielles ATLAS-Referenz-Plugin registriert und kann als Plugin-Paket exportiert werden.",
    "release.home-assistant-hacs.label": "Home Assistant / HACS-Integration",
    "release.home-assistant-hacs.reason": "Eine HACS-kompatible Integration mit Konfigurationsdialog ist vorhanden. HACS-Katalogaufnahme und weitere Systeme sind separat zu prüfen.",
    "text.parcelStatusReady": "Fertig",
    "text.parcelStatusManualAccount": "Konto noetig",
    "text.parcelAuthPublicTracking": "Öffentlicher Tracking-Link",
    "text.parcelAuthAccountRequired": "Konto-Anmeldung erforderlich",
  },
  fr: {
    "page.title": "Administration ATLAS",
    "page.subtitle": "Gérez les plugins, les paquets d’installation et l’accès central à Home Assistant.",
    "heading.access": "Paramètres de connexion",
    "heading.haConnection": "Connexion à Home Assistant",
    "heading.translationSettings": "Traduction des cartes",
    "heading.parcelSettings": "Transporteurs de colis",
    "heading.appRuntime": "État de l’application",
    "heading.runtimeSurfaces": "Interfaces",
    "heading.runtimeLinks": "Liens",
    "heading.appRelease": "Préparation de la version",
    "heading.releaseChecks": "Vérifications de version",
    "heading.releaseTargets": "Cibles de distribution",
    "heading.plugins": "Plugins installés",
    "heading.pluginManager": "Gestionnaire de plugins",
    "heading.uninstallPlugin": "Désinstaller le plugin",
    "heading.policy": "Règles d’accès des plugins",
    "heading.addPluginRepository": "Ajouter un dépôt ATLAS",
    "heading.pluginGenerator": "Générateur de plugins",
    "label.sidebarAddon": "Identifiant de l’application ATLAS",
    "message.sidebarIngress": "Pour Ingress, installer ou mettre à jour ATLAS Runtime à partir de 0.1.307. L’URL stable établit automatiquement la session HA. Conserver les noms des tableaux de bord et remplacer seulement leurs URL. Saisir l’identifiant si nécessaire.",
    "heading.sidebarPluginDialog": "Entrée du plugin dans la barre latérale",
    "button.createPlugin": "Créer un plugin",
    "button.openPluginManager": "Ouvrir le gestionnaire de plugins",
    "button.downloadPluginPackage": "Télécharger le paquet du plugin",
    "button.downloadPluginCatalog": "Télécharger le catalogue du dépôt",
    "button.downloadPluginDocumentation": "Télécharger la documentation du plugin",
    "label.generatorPluginId": "Identifiant du plugin",
    "label.generatorPluginName": "Nom",
    "label.generatorDescription": "Description",
    "label.generatorVersion": "Version",
    "label.generatorEntry": "Chemin d’entrée",
    "label.generatorCapabilities": "Capacités (une par ligne)",
    "label.generatorIconSource": "Source de l’icône",
    "label.generatorMdi": "Icône MDI",
    "label.generatorPng": "Image PNG personnalisée",
    "message.generatorIconHint": "Recherchez une icône MDI et cliquez sur un résultat pour la sélectionner.",
    "message.generatorPngHint": "Choisissez une image PNG. Les couleurs et la transparence sont conservées (512 Ko max.).",
    "message.generatorPngInvalid": "Choisissez une image PNG de moins de 512 Ko.",
    "message.generatorIconLoading": "Chargement de la liste locale des icônes MDI…",
    "message.generatorIconNoResults": "Aucune icône correspondante. Essayez un autre terme.",
    "message.generatorIconLoadFailed": "La liste locale des icônes MDI n’a pas pu être chargée.",
    "message.pluginGeneratorHint": "Saisissez les détails du plugin. ATLAS génère un paquet d’installation et un fichier de catalogue à vérifier et publier.",
    "message.generatorCapabilitiesHint": "Déclarez uniquement les capacités réellement nécessaires au plugin.",
    "message.pluginGeneratorDocumentationDownloaded": "La documentation générée du plugin a été téléchargée.",
    "message.pluginGeneratorInvalid": "Vérifiez l’identifiant, le nom, la version et le chemin d’entrée du plugin.",
    "message.pluginGeneratorReady": "Aperçu actualisé. Le paquet contient une base HTML/CSS/JavaScript facile à adapter.",
    "message.pluginGeneratorCatalogDownloaded": "Catalogue du dépôt téléchargé. Vérifiez les chemins des paquets et ajoutez les fichiers du plugin avant publication.",
    "label.translationProvider": "Module de traduction",
    "label.appUrl": "Application",
    "label.adminUrl": "Administration",
    "label.editorUrl": "Éditeur de cartes",
    "label.healthUrl": "État de santé",
    "label.distributionOrder": "Ordre de distribution",
    "label.version": "Version",
    "label.availableVersion": "Version disponible",
    "label.installedVersion": "Version installée",
    "label.extensionPoints": "Points d’extension",
    "label.capabilities": "Capacités",
    "label.compatibility": "Compatibilité",
    "label.icon": "Icône",
    "label.logo": "Logo",
    "label.preview": "Aperçu",
    "label.sidebarYaml": "configuration.yaml",
    "label.pluginRepositories": "Dépôts personnalisés",
    "label.pluginRepositoryUrl": "Dépôt",
    "label.pluginRepositoryType": "Type",
    "label.parcelEnabled": "Activé",
    "label.allowAddonsPath": "Autoriser l’accès de File Studio à /addons",
    "label.fileStudioAccessConfig": "config",
    "label.fileStudioAccessWww": "www",
    "label.fileStudioAccessCustomComponents": "custom_components",
    "label.fileStudioAccessAddons": "addons",
    "label.fileStudioAccessParentOfConfig": "parent-of-config",
    "button.refreshRuntime": "Actualiser l’état",
    "button.inspect": "Inspecter",
    "button.activate": "Activer",
    "button.deactivate": "Désactiver",
    "button.exportPackage": "Exporter le paquet",
    "button.importPackage": "Importer un paquet",
    "button.openSidebarPluginDialog": "Ajouter le plugin à la barre latérale",
    "button.prepareSidebarPlugin": "Copier le YAML",
    "button.close": "Fermer",
    "button.openRepositoryDialog": "Ajouter un dépôt ATLAS",
    "button.previewRepository": "Prévisualiser le dépôt",
    "button.addRepository": "Ajouter",
    "button.cancel": "Annuler",
    "button.refreshRepositories": "Actualiser les dépôts",
    "button.refreshPluginUpdates": "Rechercher des mises à jour",
    "button.removeRepository": "Supprimer le dépôt",
    "button.installRepositoryPackage": "Installer",
    "button.updateRepositoryPackage": "Mettre à jour",
    "button.bundledRepositoryPackage": "Intégré",
    "button.removeRepositoryPackage": "Supprimer",
    "button.removeImportedPackage": "Supprimer l’importation",
    "button.uninstallPlugin": "Désinstaller",
    "button.keepPluginSettings": "Désinstaller et conserver les paramètres",
    "button.deletePluginSettings": "Désinstaller et supprimer les paramètres",
    "message.pluginSettingsChoice": "Choisissez de conserver les paramètres du plugin pour une réinstallation ultérieure ou de les supprimer maintenant.",
    "message.confirmUninstallPlugin": "Désinstaller {name} ?",
    "message.pluginSettingsDeletePartial": "Le plugin a été supprimé, mais certains paramètres du navigateur n’ont pas pu être effacés. Ouvrez le plugin sur le même site et effacez-y ses paramètres enregistrés.",
    "provider.none": "Fichiers par défaut / de repli",
    "provider.chatgpt": "ChatGPT / OpenAI",
    "provider.gemini": "Gemini",
    "provider.deeplFree": "API DeepL gratuite",
    "provider.deeplPro": "API DeepL Pro",
    "provider.customAi": "Fournisseur d’IA personnalisé",
    "placeholder.chatgptApiKey": "Clé API OpenAI à ajouter ultérieurement",
    "placeholder.geminiApiKey": "Clé API Gemini à ajouter ultérieurement",
    "placeholder.deeplFreeApiKey": "Clé API gratuite à ajouter ultérieurement",
    "placeholder.deeplProApiKey": "Clé API Pro à ajouter ultérieurement",
    "placeholder.customAiApiKey": "Clé API du fournisseur à ajouter ultérieurement",
    "placeholder.pluginRepositoryUrl": "https://example.test/atlas/repository.json",
    "message.connectionHaAppHint": "Ces paramètres de connexion Home Assistant proviennent des options de l’application ou de l’extension Home Assistant.",
    "message.fileStudioAccessHaAppHint": "Dans le mode application/extension Home Assistant, ces accès aux fichiers proviennent de sa configuration.",
    "message.fileStudioAccessStandaloneHint": "En mode Docker et Linux, ces accès aux fichiers sont gérés ici.",
    "message.openAiApiKeyLink": "Obtenir une clé API OpenAI :",
    "message.geminiApiKeyLink": "Obtenir une clé API Gemini :",
    "message.deeplApiKeyLink": "Obtenir une clé API DeepL :",
    "message.pluginsHint": "Home Assistant Card Editor est le plugin de référence intégré. Gérez ici les autres plugins séparément.",
    "message.pluginManagerHint": "Gérez les plugins installés, les dépôts et les mises à jour au même endroit. La langue est reprise de l’administration.",
    "message.appRuntimeHint": "Consulte l’état du serveur commun de l’application sur le port 4176.",
    "message.appRuntimeLoading": "Chargement de l’état de l’application…",
    "message.appRuntimeSummary": "{name} {version} : {status}, démarré le {startedAt}.",
    "message.appRuntimeUnavailable": "L’état de l’application n’est pas disponible.",
    "message.runtimeSurfaceReady": "Le port {port} est disponible.",
    "message.runtimeSurfaceUnavailable": "Le port {port} ne répond pas encore.",
    "message.appReleaseHint": "Suivez le parcours de l’application locale avant l’intégration ultérieure à Home Assistant/HACS.",
    "message.appReleaseSummary": "{ready} prêt(s), {inProgress} en cours, {planned} prévu(s)",
    "message.parcelProviderSummary": "{enabled} fournisseur(s) sur {total} activé(s). Les liens de suivi publics sont préremplis ; les fournisseurs nécessitant un compte restent indiqués pour une connexion ultérieure.",
    "message.preparedForLaterUse": "(prévu pour une utilisation ultérieure)",
    "message.pluginSummary": "{total} plugins, {active} actif(s), {available} disponible(s), {disabled} désactivé(s)",
    "message.policySummary": "Contexte actuellement autorisé : URL Home Assistant {url}, chemin WebSocket {websocket}.",
    "message.saved": "Paramètres enregistrés.",
    "message.savedWithToken": "Jeton enregistré.",
    "message.saveFailed": "La connexion n’a pas pu être enregistrée. Les paramètres précédents du serveur sont conservés.",
    "message.tokenForgotten": "Jeton oublié.",
    "message.settingsExported": "Paramètres exportés.",
    "message.secretsInvalidForDevice": "Les secrets enregistrés appartiennent à une autre instance de l’administration ATLAS et ont été ignorés.",
    "message.autoConnectNeedsToken": "La connexion automatique nécessite un jeton d’accès enregistré.",
    "message.editorOpened": "Hub des plugins ouvert et paramètres de connexion enregistrés.",
    "message.editorOpenedWithoutToken": "Hub des plugins ouvert. Un jeton d’accès doit encore être enregistré pour Home Assistant.",
    "message.editorReady": "L’éditeur de cartes a demandé les paramètres de connexion.",
    "message.editorTokenMissing": "Saisissez ou enregistrez un jeton d’accès avant d’ouvrir l’éditeur de cartes.",
    "message.pluginInspected": "{name} : {points} points d’extension, {capabilities} capacités.",
    "message.pluginActivated": "{name} activé.",
    "message.pluginDeactivated": "{name} désactivé.",
    "message.pluginPackageExported": "Paquet du plugin {name} exporté.",
    "message.pluginPackageImported": "Paquet du plugin {name} importé.",
    "message.pluginPackageDuplicate": "{name} est déjà installé.",
    "message.pluginPackageImportFailed": "Le paquet du plugin n’a pas pu être importé.",
    "message.pluginPackageRemoved": "Paquet importé {name} supprimé.",
    "message.pluginRepositoryEmpty": "Ajoutez un dépôt ATLAS pour afficher les plugins installables.",
    "message.noInstalledPlugins": "Aucun plugin n’est encore installé.",
    "label.pluginRepositoriesAndPackages": "Dépôts et plugins disponibles",
    "message.pluginRepositoryDuplicate": "Ce dépôt figure déjà dans la liste.",
    "message.pluginRepositoryAdded": "Dépôt ajouté.",
    "message.pluginRepositoryRemoved": "Dépôt supprimé.",
    "message.pluginRepositoryLoading": "Chargement des dépôts de plugins…",
    "message.pluginRepositoryLoaded": "{count} plugins chargés depuis {countRepositories} dépôts.",
    "message.pluginRepositoryFailed": "Le dépôt de plugins n’a pas pu être chargé.",
    "message.pluginRepositoryInvalid": "La réponse du dépôt est invalide ou ne contient pas l’identifiant de dépôt ATLAS requis.",
    "message.pluginRepositoryWrongType": "Il s’agit d’un dépôt d’extensions Home Assistant. Ajoutez-le dans Home Assistant sous Paramètres > Modules complémentaires > Boutique des modules complémentaires > Dépôts, et non dans l’administration ATLAS.",
    "message.pluginRepositoryNoEntries": "Aucun dépôt personnalisé n’a encore été ajouté.",
    "message.pluginRepositoryPreviewEmpty": "Saisissez l’URL d’un dépôt et prévisualisez-le avant de l’ajouter.",
    "message.pluginRepositoryPreviewLoaded": "{count} plugins trouvés dans {name}.",
    "message.pluginRepositoryPluginInstalled": "{name} installé depuis le dépôt.",
    "message.pluginRepositoryPluginUpdated": "{name} mis à jour depuis le dépôt.",
    "message.pluginRepositoryPluginRemoved": "{name} supprimé.",
    "message.pluginRepositoryInstalling": "Installation de {name} sur le serveur ATLAS…",
    "message.pluginRepositoryUpdating": "Mise à jour de {name} depuis son dépôt…",
    "message.pluginRepositoryInstallFailed": "Impossible d’installer {name} ({error}).",
    "compatibility.blocked": "Plugin incompatible. La version installée est conservée.",
    "compatibility.review": "La compatibilité n'est pas entièrement vérifiée. Vérifiez les détails ci-dessous. Continuer avec ce paquet ?",
    "compatibility.cancelled": "Mise à jour annulée ; version installée inchangée.",
    "compatibility.missing": "Métadonnées de compatibilité absentes (ancien paquet).",
    "compatibility.unavailable": "Version de l'hôte indisponible ; vérifier la condition manuellement.",
    "compatibility.invalid": "Déclaration de compatibilité invalide.",
    "compatibility.mismatch": "Condition incompatible avec ce runtime.",
    "compatibility.unknown-field": "Champ de compatibilité inconnu ; vérification nécessaire.",
    "message.pluginRepositoryUpdateAvailable": "Mise à jour disponible : {installed} -> {available}",
    "message.pluginRepositoryInstalledVersion": "Installé : {version}",
    "message.pluginRepositoryBundledVersion": "Intégré : {version}",
    "message.pluginRepositoryNotInstalled": "Non installé",
    "message.pluginRepositoryNoPackage": "Aucun paquet installable ni URL de manifeste.",
    "message.sidebarPluginDialogHint": "Prépare une entrée de barre latérale Home Assistant et copie le bloc YAML panel_iframe.",
    "message.sidebarPluginCopied": "Bloc YAML panel_iframe de {name} copié.",
    "message.sidebarPluginUnavailable": "Aucune URL de lancement n’est encore disponible.",
    "message.pluginUpdatesChecking": "Recherche de mises à jour dans les dépôts de plugins…",
    "message.pluginUpdatesNoRepositories": "Aucun dépôt personnalisé de plugins n’est encore configuré.",
    "message.pluginUpdatesNone": "Aucune mise à jour de plugin trouvée. Dernière vérification : {checkedAt}.",
    "message.pluginUpdatesFound": "{count} mise(s) à jour de plugin trouvée(s). Dernière vérification : {checkedAt}.",
    "message.pluginUpdatesPending": "La vérification des mises à jour de plugins n’a pas encore été lancée.",
    "message.pluginUpdatesFailed": "Impossible de vérifier les mises à jour. Vérifiez l’état des dépôts ci-dessous.",
    "message.pluginTabUpdate": "Mise à jour : {version}",
    "type.plugin": "Plugin",
    "type.card": "Carte",
    "type.integration": "Intégration",
    "type.tool": "Outil",
    "type.theme": "Thème",
    "guide.sidebarStep1": "Ouvrez Paramètres Home Assistant > Tableaux de bord.",
    "guide.sidebarStep2": "Ajoutez un tableau de bord de type Page Web.",
    "guide.sidebarStep3": "Collez le bloc panel_iframe copié dans configuration.yaml ou créez une entrée de tableau de bord Page Web correspondante.",
    "guide.sidebarStep4": "Vérifiez la configuration YAML, rechargez les iFrames du panneau ou redémarrez Home Assistant.",
    "policy.token": "L’éditeur de cartes reçoit le jeton uniquement par transfert de session du navigateur.",
    "policy.paths": "Les plugins reçoivent les URL, chemins WebSocket et chemins de ressources autorisés.",
    "policy.capabilities": "Les capacités sont déclarées dans le manifeste du plugin Runtime ; les accès aux fichiers sont autorisés ici.",
    "text.pluginStatusAvailable": "Disponible",
    "text.pluginStatusActive": "Actif",
    "text.pluginStatusDisabled": "Désactivé",
    "text.releaseStatusReady": "Prêt",
    "text.releaseStatusInProgress": "En cours",
    "text.releaseStatusPlanned": "Prévu",
    "text.runtimeReady": "Disponible",
    "text.runtimeUnavailable": "Indisponible",
    "release.admin-session-handoff.label": "Transfert de session de l’administration",
    "release.admin-session-handoff.reason": "L’éditeur reçoit les paramètres de connexion Home Assistant de l’administration sans stockage partagé du jeton.",
    "release.problem-report-preview.label": "Rapports de problème facultatifs",
    "release.problem-report-preview.reason": "L’éditeur affiche un aperçu des données de diagnostic assainies avant leur copie ou la création d’une issue GitHub.",
    "release.plugin-install-package.label": "Paquet du plugin de référence",
    "release.plugin-install-package.reason": "L’administration peut exporter Home Assistant Card Editor sous forme de paquet .atlas-plugin.json.",
    "release.hacs-card-bundle.label": "Exportation de bundle de cartes HACS",
    "release.hacs-card-bundle.reason": "Les bundles de cartes peuvent être exportés et importés ; la publication finale via un dépôt installable reste à intégrer.",
    "release.home-assistant-frontend.label": "Intégration au frontend Home Assistant",
    "release.home-assistant-frontend.reason": "L’intégration facultative ATLAS Runtime enregistre un panneau administrateur pour le Runtime existant. Les systèmes natifs et la distribution HACS restent à vérifier séparément.",
    "release.standalone-docker.label": "Conteneur Docker autonome",
    "release.standalone-docker.reason": "Dockerfile et Compose construisent l’image locale, démarrent les interfaces de l’application et réussissent le contrôle de santé du conteneur.",
    "release.home-assistant-app.label": "Application / extension Home Assistant",
    "release.home-assistant-app.reason": "Le modèle d’application/extension construit un aperçu local à partir de l’exécution du conteneur vérifiée et déclare sa cible via /app.",
    "release.linux-installer.label": "Installateur Linux VM / LXC",
    "release.linux-installer.reason": "L’installateur systemd réussit les vérifications natives Debian 12 LXC : installation, mise à jour, sauvegarde et retour arrière. Les autres systèmes Linux restent à vérifier.",
    "release.atlas-plugin.label": "Plugin de référence ATLAS",
    "release.atlas-plugin.reason": "Card Editor est enregistré comme premier plugin de référence officiel ATLAS et peut être exporté en paquet.",
    "release.home-assistant-hacs.label": "Intégration Home Assistant / HACS",
    "release.home-assistant-hacs.reason": "Une intégration compatible HACS avec un dialogue de configuration est disponible. L’inclusion au catalogue HACS et les autres systèmes restent à vérifier.",
    "text.parcelStatusReady": "Prêt",
    "text.parcelStatusManualAccount": "Compte requis",
    "text.parcelAuthPublicTracking": "Lien de suivi public",
    "text.parcelAuthAccountRequired": "Connexion au compte requise",
    "button.verifiedPlugins": "Plugins vérifiés",
    "button.saveSettings": "Enregistrer les paramètres",
    "button.forgetToken": "Oublier le jeton",
    "button.exportSettings": "Exporter les paramètres",
    "button.openEditor": "Plugin Hub",
    "label.haUrl": "URL Home Assistant",
    "label.accessToken": "Jeton d’accès",
    "label.editorStartMode": "Mode de démarrage de l’éditeur",
    "label.rememberToken": "Mémoriser le jeton localement pour l’administration",
    "label.autoConnectEditor": "Connecter automatiquement Card Editor après le transfert",
    "mode.expert": "Expert",
    "theme.auto": "Automatique",
    "theme.light": "Clair",
    "theme.dark": "Sombre",
    "aria.language": "Langue",
    "aria.theme": "Thème",
    "message.accessHint": "Les jetons restent dans l’administration. Les plugins ne reçoivent que les chemins et capacités autorisés.",
    "message.connectionStandaloneHint": "En mode Docker et Linux, ces valeurs sont gérées ici.",
    "message.frenchPreview": "Certaines interfaces de plugins peuvent encore être en anglais si elles ne sont pas traduites.",
  },
};

function t(key, values = {}) {
  let text = translations[currentLanguage]?.[key] ?? translations.en[key] ?? key;
  for (const [name, value] of Object.entries(values)) {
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

function languageLocale() {
  return currentLanguage === "de" ? "de-DE" : currentLanguage === "fr" ? "fr-FR" : "en-US";
}

function normalizeLocalizedPluginText(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return undefined;
  }

  const entries = Object.entries(value)
    .filter(([locale, text]) => locale.trim() && typeof text === "string" && text.trim())
    .map(([locale, text]) => [locale.trim().toLowerCase(), text.trim()]);

  return entries.length ? Object.fromEntries(entries) : undefined;
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.title = t("page.title");
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = t(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll("[data-i18n-aria-label]")) {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  }
  for (const element of document.querySelectorAll("[data-i18n-placeholder]")) {
    element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  }
  for (const button of themeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.themeMode === currentThemePreference));
  }
  applyHomeAssistantConnectionEditMode();
}

function normalizeThemePreference(value) {
  return ["auto", "light", "dark"].includes(value) ? value : "auto";
}

function readThemePreferenceFromLocation() {
  try {
    const preference = new URL(window.location.href).searchParams.get("theme");
    return ["auto", "light", "dark"].includes(preference) ? preference : undefined;
  } catch {
    return undefined;
  }
}

function readLanguageFromLocation() {
  try {
    const language = new URL(window.location.href).searchParams.get("language");
    return ["de", "en", "fr"].includes(language) ? language : undefined;
  } catch {
    return undefined;
  }
}

function readSharedLanguagePreference() {
  try {
    const localPreference = localStorage.getItem(atlasLanguageStorageKey);
    if (["de", "en", "fr"].includes(localPreference)) {
      return localPreference;
    }
  } catch {
    // The shared cookie can still carry the preference across app ports.
  }
  try {
    const cookie = document.cookie.split("; ")
      .find((entry) => entry.startsWith(`${atlasLanguageCookieName}=`));
    const value = cookie ? decodeURIComponent(cookie.slice(atlasLanguageCookieName.length + 1)) : "";
    return ["de", "en", "fr"].includes(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

function saveSharedLanguagePreference(language) {
  try {
    localStorage.setItem(atlasLanguageStorageKey, language);
  } catch {
    // Cookie storage remains available when local storage is restricted.
  }
  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${atlasLanguageCookieName}=${encodeURIComponent(language)}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
  } catch {
    // Keep the in-memory choice when browser storage is unavailable.
  }
}

function currentSystemTheme() {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyThemePreference() {
  const resolvedTheme = currentThemePreference === "auto" ? currentSystemTheme() : currentThemePreference;
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.dataset.themePreference = currentThemePreference;
  for (const button of themeButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.themeMode === currentThemePreference));
  }
}

function setThemePreference(preference) {
  currentThemePreference = normalizeThemePreference(preference);
  applyThemePreference();
  try {
    localStorage.setItem(atlasThemeStorageKey, currentThemePreference);
  } catch {
    // Theme preference can fall back to automatic mode if storage is blocked.
  }
  persistConfiguration();
}

function restoreThemePreference(savedPreference) {
  try {
    currentThemePreference = normalizeThemePreference(
      readThemePreferenceFromLocation() ?? savedPreference ?? localStorage.getItem(atlasThemeStorageKey),
    );
  } catch {
    currentThemePreference = normalizeThemePreference(readThemePreferenceFromLocation() ?? savedPreference);
  }
  applyThemePreference();
}

function normalizeDistributionTarget(value) {
  return typeof value === "string" && value.trim() ? value.trim() : "standalone-docker-preview";
}

function normalizeEditorStartMode(value) {
  return "expert";
}

function isHomeAssistantAppDistribution(value = currentDistributionTarget) {
  return normalizeDistributionTarget(value).startsWith("home-assistant-app");
}

function applyHomeAssistantConnectionEditMode() {
  const readonly = isHomeAssistantAppDistribution();
  homeAssistantUrl.readOnly = readonly;
  homeAssistantToken.readOnly = readonly;
  editorStartMode.disabled = readonly;
  rememberAdminToken.disabled = readonly;
  autoConnectEditor.disabled = readonly;
  forgetAdminToken.disabled = readonly;
  adminConnectionModeHint.textContent = readonly
    ? t("message.connectionHaAppHint")
    : t("message.connectionStandaloneHint");
  allowAddonsPath.disabled = readonly;
  for (const input of fileStudioPathAccessInputs) {
    if (input.dataset.fileStudioPathAccess !== "config") {
      input.disabled = readonly;
    }
  }
  fileStudioAccessHint.textContent = readonly
    ? t("message.fileStudioAccessHaAppHint")
    : t("message.fileStudioAccessStandaloneHint");
}

function currentWebSocketPath() {
  try {
    const configuration = createHomeAssistantConnectionConfiguration({ url: homeAssistantUrl.value });
    return deriveHomeAssistantWebSocketUrl(configuration);
  } catch {
    return "-";
  }
}

function normalizeTranslationProvider(value) {
  return translationProviderValues.includes(value) ? value : "none";
}

function currentTranslationProvider() {
  return normalizeTranslationProvider(translationProviderInputs.find(input => input.checked)?.value);
}

function setTranslationProvider(value) {
  const normalizedProvider = normalizeTranslationProvider(value);
  for (const input of translationProviderInputs) {
    input.checked = input.value === normalizedProvider;
  }
}

function normalizeTranslationApiEndpoint(value) {
  if (typeof value !== "string" || !value.trim()) {
    return defaultTranslationApiEndpoint;
  }

  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.toString() : defaultTranslationApiEndpoint;
  } catch {
    return defaultTranslationApiEndpoint;
  }
}

function normalizeParcelProviderSettings(value) {
  const savedProviders = Array.isArray(value?.providers) ? value.providers : Array.isArray(value) ? value : [];
  const savedById = new Map(savedProviders
    .filter(provider => provider && typeof provider.id === "string")
    .map(provider => [provider.id, provider]));

  return {
    version: 1,
    providers: parcelProviderDefaults.map(provider => {
      const saved = savedById.get(provider.id);
      return {
        ...provider,
        enabled: typeof saved?.enabled === "boolean"
          ? saved.enabled
          : provider.status === "ready",
        trackingUrl: typeof saved?.trackingUrl === "string" && saved.trackingUrl.trim()
          ? saved.trackingUrl.trim()
          : provider.trackingUrl,
      };
    }),
  };
}

function readParcelProviderSettings() {
  if (!parcelProviderList.children.length) {
    return currentParcelProviderSettings;
  }

  const providers = parcelProviderDefaults.map(provider => {
    const enabledInput = document.querySelector(`[data-parcel-provider-enabled="${provider.id}"]`);
    const trackingUrlInput = document.querySelector(`[data-parcel-provider-url="${provider.id}"]`);
    return {
      ...provider,
      enabled: enabledInput ? enabledInput.checked : provider.status === "ready",
      trackingUrl: trackingUrlInput?.value.trim() || provider.trackingUrl,
    };
  });

  currentParcelProviderSettings = {
    version: 1,
    providers,
  };
  return currentParcelProviderSettings;
}

function applyParcelProviderSettings(settings) {
  const normalized = normalizeParcelProviderSettings(settings);
  currentParcelProviderSettings = normalized;
  for (const provider of normalized.providers) {
    const enabledInput = document.querySelector(`[data-parcel-provider-enabled="${provider.id}"]`);
    const trackingUrlInput = document.querySelector(`[data-parcel-provider-url="${provider.id}"]`);
    if (enabledInput) {
      enabledInput.checked = provider.enabled;
    }
    if (trackingUrlInput) {
      trackingUrlInput.value = provider.trackingUrl;
    }
  }
  renderParcelProviderSummary(normalized);
}

function translateParcelProviderStatus(status) {
  if (status === "manual-account") return t("text.parcelStatusManualAccount");
  return t("text.parcelStatusReady");
}

function translateParcelProviderAuthMode(authMode) {
  if (authMode === "account-required") return t("text.parcelAuthAccountRequired");
  return t("text.parcelAuthPublicTracking");
}

function renderParcelProviderSummary(settings = readParcelProviderSettings()) {
  currentParcelProviderSettings = normalizeParcelProviderSettings(settings);
  const providers = settings.providers ?? [];
  parcelProviderSummary.textContent = t("message.parcelProviderSummary", {
    enabled: providers.filter(provider => provider.enabled).length,
    total: providers.length,
  });
}

function renderParcelProviders() {
  const settings = readParcelProviderSettings();
  parcelProviderList.replaceChildren();

  for (const provider of normalizeParcelProviderSettings(settings).providers) {
    const row = document.createElement("label");
    const option = document.createElement("span");
    const checkbox = document.createElement("input");
    const optionText = document.createElement("span");
    const meta = document.createElement("span");
    const name = document.createElement("span");
    const detail = document.createElement("span");
    const urlInput = document.createElement("input");

    row.className = "parcel-provider-row";
    option.className = "provider-option";
    meta.className = "parcel-provider-meta";
    name.className = "parcel-provider-name";
    detail.className = "parcel-provider-detail";
    urlInput.className = "provider-key";
    urlInput.type = "url";
    urlInput.inputMode = "url";
    urlInput.spellcheck = false;
    urlInput.value = provider.trackingUrl;
    urlInput.dataset.parcelProviderUrl = provider.id;
    checkbox.type = "checkbox";
    checkbox.checked = provider.enabled;
    checkbox.dataset.parcelProviderEnabled = provider.id;
    optionText.textContent = t("label.parcelEnabled");
    name.textContent = provider.name;
    detail.textContent = [
      provider.region,
      translateParcelProviderStatus(provider.status),
      translateParcelProviderAuthMode(provider.authMode),
    ].join(" - ");

    checkbox.addEventListener("change", () => {
      renderParcelProviderSummary();
      persistConfiguration();
    });
    urlInput.addEventListener("input", () => {
      renderParcelProviderSummary();
      persistConfiguration();
    });

    option.append(checkbox, optionText);
    meta.append(name, detail);
    row.append(option, meta, urlInput);
    parcelProviderList.append(row);
  }

  renderParcelProviderSummary();
}

function normalizeFileStudioAccessSettings(settings = {}) {
  const allowedPaths = settings && typeof settings.allowedPaths === "object" && !Array.isArray(settings.allowedPaths)
    ? settings.allowedPaths
    : {};
  return {
    allowAddonsPath: settings?.allowAddonsPath === true || allowedPaths.addons === true,
    allowWwwPath: settings?.allowWwwPath === true || allowedPaths.www === true,
    allowCustomComponentsPath: settings?.allowCustomComponentsPath === true || allowedPaths.customComponents === true,
    allowParentOfConfigPath: settings?.allowParentOfConfigPath === true || allowedPaths.parentOfConfig === true,
    allowedPaths: {
      config: true,
      www: settings?.allowWwwPath === true || allowedPaths.www === true,
      customComponents: settings?.allowCustomComponentsPath === true || allowedPaths.customComponents === true,
      addons: settings?.allowAddonsPath === true || allowedPaths.addons === true,
      parentOfConfig: settings?.allowParentOfConfigPath === true || allowedPaths.parentOfConfig === true,
    },
  };
}

function readFileStudioAccessSettings() {
  const allowedPaths = Object.fromEntries(fileStudioPathAccessInputs
    .map(input => [input.dataset.fileStudioPathAccess, input.checked]));
  return normalizeFileStudioAccessSettings({
    allowAddonsPath: allowAddonsPath.checked,
    allowWwwPath: allowedPaths.www === true,
    allowCustomComponentsPath: allowedPaths.customComponents === true,
    allowParentOfConfigPath: allowedPaths.parentOfConfig === true,
    allowedPaths,
  });
}

function applyFileStudioAccessSettings(settings) {
  const normalized = normalizeFileStudioAccessSettings(settings);
  allowAddonsPath.checked = normalized.allowAddonsPath;
  for (const input of fileStudioPathAccessInputs) {
    const key = input.dataset.fileStudioPathAccess;
    input.checked = key === "config" ? true : normalized.allowedPaths[key] === true;
  }
  applyHomeAssistantConnectionEditMode();
}

function readTranslationApiKeys() {
  return Object.fromEntries(
    Object.entries(translationApiKeyInputs).map(([provider, input]) => [provider, input?.value.trim() ?? ""]),
  );
}

function applyTranslationApiKeys(keys) {
  if (!keys || typeof keys !== "object") {
    return;
  }

  for (const [provider, input] of Object.entries(translationApiKeyInputs)) {
    if (input && typeof keys[provider] === "string") {
      input.value = keys[provider];
    }
  }
}

function hasTranslationApiKey(provider, keys = readTranslationApiKeys()) {
  return Boolean(keys[normalizeTranslationProvider(provider)]?.trim());
}

function createTranslationApiKeyConfiguredByProvider(keys = readTranslationApiKeys()) {
  return Object.fromEntries(
    translationProviderValues
      .filter(provider => provider !== "none")
      .map(provider => [provider, hasTranslationApiKey(provider, keys)]),
  );
}

function readAdminSecrets() {
  return {
    token: rememberAdminToken.checked ? homeAssistantToken.value.trim() : "",
    translationApiKeys: readTranslationApiKeys(),
  };
}

function applyAdminSecrets(secrets) {
  if (!secrets || typeof secrets !== "object") {
    return;
  }

  if (typeof secrets.token === "string" && secrets.token) {
    homeAssistantToken.value = secrets.token;
    rememberAdminToken.checked = true;
  }
  applyTranslationApiKeys(secrets.translationApiKeys);
}

function hasAnyAdminSecret(secrets) {
  return Boolean(secrets?.token?.trim()) || hasAnyTranslationApiKey(secrets?.translationApiKeys);
}

async function fetchAdminDeviceBinding() {
  try {
    const response = await fetch(adminDeviceApiPath, { cache: "no-store" });
    if (!response.ok) {
      return undefined;
    }
    const binding = await response.json();
    return normalizeAdminDeviceBinding(binding);
  } catch {
    return undefined;
  }
}

function normalizeAdminDeviceBinding(binding) {
  if (
    !binding
    || typeof binding !== "object"
    || binding.version !== 1
    || typeof binding.installationId !== "string"
    || typeof binding.bindingFingerprint !== "string"
  ) {
    return undefined;
  }

  return {
    version: 1,
    installationId: binding.installationId,
    bindingFingerprint: binding.bindingFingerprint,
    source: typeof binding.source === "string" ? binding.source : "unknown",
  };
}

async function restoreAdminDeviceBinding() {
  currentAdminDeviceBinding = await fetchAdminDeviceBinding();
}

function validateAdminSecretsDeviceBinding(secrets) {
  const binding = normalizeAdminDeviceBinding(secrets?.deviceBinding);
  if (!binding) {
    return true;
  }

  return Boolean(currentAdminDeviceBinding)
    && binding.bindingFingerprint === currentAdminDeviceBinding.bindingFingerprint;
}

function persistConfiguration() {
  const token = homeAssistantToken.value.trim();
  const secrets = readAdminSecrets();
  const translationApiKeys = secrets.translationApiKeys;
  const configuration = {
    language: currentLanguage,
    themePreference: currentThemePreference,
    url: homeAssistantUrl.value,
    translationProvider: currentTranslationProvider(),
    translationApiEndpoint: defaultTranslationApiEndpoint,
    translationApiKeyConfigured: hasTranslationApiKey(currentTranslationProvider(), translationApiKeys),
    translationApiKeyConfiguredByProvider: createTranslationApiKeyConfiguredByProvider(translationApiKeys),
    parcelProviders: readParcelProviderSettings(),
    fileStudioAccess: readFileStudioAccessSettings(),
    pluginRepositories: sharedPluginManagement?.initialized
      ? JSON.parse(localStorage.getItem(adminStorageKey) || "{}").pluginRepositories ?? []
      : pluginRepositories,
    editorStartMode: normalizeEditorStartMode(editorStartMode.value),
    rememberToken: rememberAdminToken.checked,
    autoConnectEditor: autoConnectEditor.checked,
    tokenConfigured: rememberAdminToken.checked && Boolean(token),
  };
  localStorage.setItem(adminStorageKey, JSON.stringify(configuration));
  void persistEncryptedAdminSecretsCookie(secrets);
  persistSharedConnectionCookie(configuration);
  if (!adminConnectionReady) return Promise.resolve(false);
  return persistServerConnectionSettings({
    ...configuration,
    token: secrets.token,
    translationApiKeys: secrets.translationApiKeys,
  }).then(() => true).catch(() => {
    adminSaveState.textContent = t("message.saveFailed");
    return false;
  });
}

async function persistServerConnectionSettings(configuration) {
  const response = await fetch(adminConnectionApiPath, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      url: configuration.url,
      token: configuration.rememberToken ? configuration.token : "",
      rememberToken: configuration.rememberToken,
      autoConnectEditor: configuration.autoConnectEditor,
      editorStartMode: configuration.editorStartMode,
      translationProvider: configuration.translationProvider,
      translationApiEndpoint: configuration.translationApiEndpoint,
      translationApiKeys: configuration.translationApiKeys,
      parcelProviders: configuration.parcelProviders,
      fileStudioAccess: configuration.fileStudioAccess,
    }),
  });
  if (!response.ok) throw new Error("Administration connection save failed");
}

function persistSharedConnectionCookie(configuration) {
  if (!configuration.rememberToken || !configuration.tokenConfigured) {
    deleteSharedConnectionCookie();
    return;
  }

  document.cookie = [
    `${adminConnectionCookieName}=${encodeURIComponent(JSON.stringify({
      url: configuration.url,
      autoConnectEditor: configuration.autoConnectEditor,
      editorStartMode: configuration.editorStartMode,
      translationProvider: configuration.translationProvider,
      translationApiEndpoint: configuration.translationApiEndpoint,
      translationApiKeyConfigured: configuration.translationApiKeyConfigured,
      translationApiKeyConfiguredByProvider: configuration.translationApiKeyConfiguredByProvider,
      parcelProviders: configuration.parcelProviders,
      fileStudioAccess: configuration.fileStudioAccess,
      tokenConfigured: configuration.tokenConfigured,
      updatedAt: new Date().toISOString(),
    }))}`,
    "path=/",
    "max-age=2592000",
    "SameSite=Lax",
  ].join("; ");
}

function deleteSharedConnectionCookie() {
  document.cookie = `${adminConnectionCookieName}=; path=/; max-age=0; SameSite=Lax`;
}

function hasAnyTranslationApiKey(keys) {
  return Object.values(keys ?? {}).some(value => typeof value === "string" && value.trim());
}

function readCookieValue(name) {
  const cookie = document.cookie
    .split("; ")
    .find(entry => entry.startsWith(`${name}=`));
  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : "";
}

function deleteCookie(name) {
  document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
}

function encodeBase64(bytes) {
  return btoa(String.fromCharCode(...bytes));
}

function decodeBase64(value) {
  const binary = atob(value);
  return Uint8Array.from(binary, character => character.charCodeAt(0));
}

async function getAdminSecretsCryptoKey() {
  if (!globalThis.crypto?.subtle) {
    return undefined;
  }

  let keyBytes;
  const savedKey = localStorage.getItem(adminSecretsKeyStorageKey);
  if (savedKey) {
    keyBytes = decodeBase64(savedKey);
  } else {
    keyBytes = new Uint8Array(32);
    crypto.getRandomValues(keyBytes);
    localStorage.setItem(adminSecretsKeyStorageKey, encodeBase64(keyBytes));
  }

  return crypto.subtle.importKey("raw", keyBytes, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
}

async function getLegacyTranslationApiKeysCryptoKey() {
  if (!globalThis.crypto?.subtle) {
    return undefined;
  }

  const savedKey = localStorage.getItem(legacyAdminTranslationApiKeysKeyStorageKey);
  if (!savedKey) {
    return undefined;
  }

  return crypto.subtle.importKey("raw", decodeBase64(savedKey), { name: "AES-GCM" }, false, ["decrypt"]);
}

async function encryptAdminSecrets(secrets) {
  const cryptoKey = await getAdminSecretsCryptoKey();
  if (!cryptoKey) {
    return "";
  }
  if (!currentAdminDeviceBinding) {
    await restoreAdminDeviceBinding();
  }

  const iv = new Uint8Array(12);
  crypto.getRandomValues(iv);
  const payload = new TextEncoder().encode(JSON.stringify({
    ...secrets,
    deviceBinding: currentAdminDeviceBinding,
  }));
  const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, cryptoKey, payload);
  return JSON.stringify({
    v: 1,
    alg: "A256GCM",
    binding: currentAdminDeviceBinding
      ? {
          version: currentAdminDeviceBinding.version,
          fingerprint: currentAdminDeviceBinding.bindingFingerprint,
          source: currentAdminDeviceBinding.source,
        }
      : undefined,
    iv: encodeBase64(iv),
    data: encodeBase64(new Uint8Array(encrypted)),
    updatedAt: new Date().toISOString(),
  });
}

async function decryptAdminSecrets(value, { legacy = false } = {}) {
  const payload = JSON.parse(value);
  if (payload?.v !== 1 || payload.alg !== "A256GCM" || typeof payload.iv !== "string" || typeof payload.data !== "string") {
    return undefined;
  }

  const cryptoKey = legacy ? await getLegacyTranslationApiKeysCryptoKey() : await getAdminSecretsCryptoKey();
  if (!cryptoKey) {
    return undefined;
  }

  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: decodeBase64(payload.iv) },
    cryptoKey,
    decodeBase64(payload.data),
  );
  const secrets = JSON.parse(new TextDecoder().decode(decrypted));
  if (!validateAdminSecretsDeviceBinding(secrets)) {
    throw new Error("Admin secrets belong to another Atlas Administration instance.");
  }
  return secrets && typeof secrets === "object" ? secrets : undefined;
}

async function persistEncryptedAdminSecretsCookie(secrets) {
  if (!hasAnyAdminSecret(secrets)) {
    deleteCookie(adminSecretsCookieName);
    return;
  }

  try {
    const encryptedSecrets = await encryptAdminSecrets(secrets);
    if (!encryptedSecrets) {
      return;
    }
    document.cookie = [
      `${adminSecretsCookieName}=${encodeURIComponent(encryptedSecrets)}`,
      "path=/",
      `max-age=${longTermCookieMaxAge}`,
      "SameSite=Lax",
    ].join("; ");
  } catch {
    // Keep the current in-memory fields usable if the browser blocks Web Crypto or cookies.
  }
}

async function restoreEncryptedAdminSecretsCookie() {
  const encryptedSecrets = readCookieValue(adminSecretsCookieName);
  if (encryptedSecrets) {
    try {
      applyAdminSecrets(await decryptAdminSecrets(encryptedSecrets));
      return;
    } catch {
      deleteCookie(adminSecretsCookieName);
      adminSaveState.textContent = t("message.secretsInvalidForDevice");
    }
  }

  await restoreLegacyEncryptedTranslationApiKeysCookie();
}

async function restoreLegacyEncryptedTranslationApiKeysCookie() {
  const encryptedKeys = readCookieValue(legacyAdminTranslationApiKeysCookieName);
  if (!encryptedKeys) {
    return;
  }

  try {
    const legacyKeys = await decryptAdminSecrets(encryptedKeys, { legacy: true });
    if (legacyKeys) {
      applyTranslationApiKeys(legacyKeys);
      void persistEncryptedAdminSecretsCookie(readAdminSecrets());
    }
  } catch {
    deleteCookie(legacyAdminTranslationApiKeysCookieName);
  }
}

async function saveConnectionSettings() {
  const token = homeAssistantToken.value.trim();
  if (token) {
    rememberAdminToken.checked = true;
  }
  const saved = await persistConfiguration();
  if (!saved) return;
  if (autoConnectEditor.checked && !token) {
    adminSaveState.textContent = t("message.autoConnectNeedsToken");
  } else {
    adminSaveState.textContent = token ? t("message.savedWithToken") : t("message.saved");
  }
}

function restoreConfiguration() {
  try {
    const saved = JSON.parse(localStorage.getItem(adminStorageKey) ?? "null");
    let migratedConfiguration = false;
    const urlLanguage = readLanguageFromLocation();
    const sharedLanguage = readSharedLanguagePreference();
    if (urlLanguage) {
      currentLanguage = urlLanguage;
    } else if (["de", "en", "fr"].includes(sharedLanguage)) {
      currentLanguage = sharedLanguage;
    } else if (["de", "en", "fr"].includes(saved?.language)) {
      currentLanguage = saved.language;
      saveSharedLanguagePreference(currentLanguage);
    }
    restoreThemePreference(saved?.themePreference);
    if (typeof saved?.url === "string") {
      homeAssistantUrl.value = saved.url;
    }
    if (typeof saved?.editorStartMode === "string") {
      editorStartMode.value = normalizeEditorStartMode(saved.editorStartMode);
    }
    if (typeof saved?.translationProvider === "string") {
      setTranslationProvider(saved.translationProvider);
    }
    applyParcelProviderSettings(saved?.parcelProviders);
    applyFileStudioAccessSettings(saved?.fileStudioAccess);
    if (Array.isArray(saved?.pluginRepositories)) {
      pluginRepositories = normalizeStoredPluginRepositories(saved.pluginRepositories);
    } else if (typeof saved?.pluginRepositoryUrl === "string" && saved.pluginRepositoryUrl.trim()) {
      pluginRepositories = normalizeStoredPluginRepositories([{ url: saved.pluginRepositoryUrl, type: "plugin" }]);
      migratedConfiguration = true;
    }
    if (saved?.translationApiKeys && typeof saved.translationApiKeys === "object") {
      applyTranslationApiKeys(saved.translationApiKeys);
      void persistEncryptedAdminSecretsCookie(readAdminSecrets());
      delete saved.translationApiKeys;
      migratedConfiguration = true;
    }
    if (saved?.rememberToken === true) {
      rememberAdminToken.checked = true;
      if (typeof saved.token === "string") {
        homeAssistantToken.value = saved.token;
        void persistEncryptedAdminSecretsCookie(readAdminSecrets());
        delete saved.token;
        migratedConfiguration = true;
      }
    }
    if (saved?.autoConnectEditor === true) {
      autoConnectEditor.checked = true;
    }
    if (migratedConfiguration) {
      saved.tokenConfigured = Boolean(homeAssistantToken.value.trim());
      localStorage.setItem(adminStorageKey, JSON.stringify(saved));
    }
  } catch {
    localStorage.removeItem(adminStorageKey);
  }
}

function persistPluginRepositories() {
  if (sharedPluginManagement?.initialized) { sharedPluginManagement.changed(); return; }
  try {
    localStorage.setItem(adminPluginRepositoryStorageKey, JSON.stringify(pluginRepositories));
  } catch {
    // Repository previews are optional local Admin state.
  }
}

function restorePluginRepositories() {
  try {
    const saved = localStorage.getItem(adminPluginRepositoryStorageKey);
    if (!saved) {
      return;
    }
    const parsed = saved.trim().startsWith("[") ? JSON.parse(saved) : saved;
    pluginRepositories = normalizeStoredPluginRepositories(Array.isArray(parsed)
      ? parsed
      : [{ url: parsed, type: "plugin" }]);
  } catch {
    localStorage.removeItem(adminPluginRepositoryStorageKey);
  }
}

function normalizeStoredPluginRepositories(repositories) {
  const seen = new Set();
  return repositories
    .map((repository, index) => normalizeStoredPluginRepository(repository, index))
    .filter(Boolean)
    .filter(repository => {
      const key = repository.url.toLowerCase();
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
}

function normalizeStoredPluginRepository(repository, index) {
  const url = typeof repository?.url === "string" ? repository.url.trim() : "";
  if (!url) {
    return undefined;
  }
  return {
    id: typeof repository.id === "string" && repository.id.trim()
      ? repository.id.trim()
      : createPluginRepositoryId(url, index),
    name: typeof repository.name === "string" && repository.name.trim() ? repository.name.trim() : "",
    url,
    type: pluginRepositoryTypeValues.includes(repository.type) ? repository.type : "plugin",
    status: typeof repository.status === "string" ? repository.status : "unknown",
    lastChecked: typeof repository.lastChecked === "string" ? repository.lastChecked : "",
    pluginCount: Number.isInteger(repository.pluginCount) ? repository.pluginCount : 0,
    error: typeof repository.error === "string" ? repository.error : "",
  };
}

function createPluginRepositoryId(url, index) {
  const normalizedUrl = url
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64);
  return normalizedUrl ? `repository-${normalizedUrl}` : `repository-${index + 1}`;
}

function normalizeRepositoryType(value) {
  return pluginRepositoryTypeValues.includes(value) ? value : "plugin";
}

function openPluginRepositoryAddDialog() {
  pendingRepositoryPreview = undefined;
  pluginRepositoryPreviewStatus.textContent = t("message.pluginRepositoryPreviewEmpty");
  pluginRepositoryPreviewList.replaceChildren();
  pluginRepositoryType.value = "plugin";
  if (typeof pluginRepositoryDialog.showModal === "function") {
    pluginRepositoryDialog.showModal();
  } else {
    pluginRepositoryDialog.setAttribute("open", "");
  }
  pluginRepositoryUrl.focus();
}

function closePluginRepositoryAddDialog() {
  if (typeof pluginRepositoryDialog.close === "function") {
    pluginRepositoryDialog.close();
  } else {
    pluginRepositoryDialog.removeAttribute("open");
  }
}

function addPluginRepositoryEntry() {
  const url = normalizePluginRepositoryInputUrl(pluginRepositoryUrl.value);
  if (!url) {
    pluginRepositoryPreviewStatus.textContent = t("message.pluginRepositoryEmpty");
    return;
  }

  if (isPluginRepositoryDuplicateInput(url)) {
    pluginRepositoryPreviewStatus.textContent = t("message.pluginRepositoryDuplicate");
    return;
  }

  const previewMatchesInput = pendingRepositoryPreview
    && normalizePluginRepositoryInputUrl(pendingRepositoryPreview.inputUrl).toLowerCase() === url.toLowerCase()
    && pendingRepositoryPreview.type === normalizeRepositoryType(pluginRepositoryType.value);
  if (!previewMatchesInput) {
    pluginRepositoryPreviewStatus.textContent = t("message.pluginRepositoryPreviewEmpty");
    return;
  }

  pluginRepositories = [
    ...pluginRepositories,
    normalizeStoredPluginRepository({
      url: pendingRepositoryPreview.url,
      type: normalizeRepositoryType(pluginRepositoryType.value),
      name: pendingRepositoryPreview.name,
      pluginCount: pendingRepositoryPreview.plugins.length,
      status: "ready",
      lastChecked: pendingRepositoryPreview.lastChecked,
    }, pluginRepositories.length),
  ].filter(Boolean);
  pluginRepositoryUrl.value = "";
  pendingRepositoryPreview = undefined;
  persistPluginRepositories();
  persistConfiguration();
  renderPluginRepositories();
  pluginRepositoryStatus.textContent = t("message.pluginRepositoryAdded");
  closePluginRepositoryAddDialog();
  void loadPluginRepositoriesPreview();
}

async function previewPluginRepositoryEntry() {
  const inputUrl = pluginRepositoryUrl.value.trim();
  const url = normalizePluginRepositoryInputUrl(inputUrl);
  const type = normalizeRepositoryType(pluginRepositoryType.value);
  pendingRepositoryPreview = undefined;
  pluginRepositoryPreviewList.replaceChildren();

  if (!url) {
    pluginRepositoryPreviewStatus.textContent = t("message.pluginRepositoryEmpty");
    return;
  }

  if (isPluginRepositoryDuplicateInput(url)) {
    pluginRepositoryPreviewStatus.textContent = t("message.pluginRepositoryDuplicate");
    return;
  }

  pluginRepositoryPreviewStatus.textContent = t("message.pluginRepositoryLoading");
  try {
    const { repository, repositoryUrl } = await fetchAtlasPluginRepository(inputUrl);
    const repositoryEntry = normalizeStoredPluginRepository({ url: repositoryUrl, type }, pluginRepositories.length);
    const plugins = normalizePluginRepository(repository, repositoryEntry);
    pendingRepositoryPreview = {
      inputUrl,
      url: repositoryUrl,
      type,
      name: typeof repository.name === "string" && repository.name.trim() ? repository.name.trim() : url,
      lastChecked: new Date().toLocaleString(languageLocale()),
      plugins,
    };
    renderPluginRepositoryDialogPreview(plugins);
    pluginRepositoryPreviewStatus.textContent = t("message.pluginRepositoryPreviewLoaded", {
      count: plugins.length,
      name: pendingRepositoryPreview.name,
    });
  } catch (error) {
    pluginRepositoryPreviewStatus.textContent = t(error?.message === "home-assistant-add-on-repository" || isHomeAssistantAddOnRepositoryUrl(inputUrl)
      ? "message.pluginRepositoryWrongType"
      : "message.pluginRepositoryFailed");
  }
}

function renderPluginRepositoryDialogPreview(plugins) {
  pluginRepositoryPreviewList.replaceChildren();
  if (!plugins.length) {
    const empty = document.createElement("p");
    empty.textContent = t("message.pluginRepositoryEmpty");
    pluginRepositoryPreviewList.append(empty);
    return;
  }

  for (const plugin of plugins) {
    const item = document.createElement("article");
    const title = document.createElement("h3");
    const description = document.createElement("p");
    const meta = document.createElement("p");
    const media = document.createElement("div");

    item.className = "repository-preview-card";
    media.className = "repository-preview-media";
    title.textContent = localizedPluginText(plugin, "name", plugin.id);
    description.textContent = localizedPluginText(plugin, "description", plugin.id);
    meta.textContent = [plugin.version, plugin.packageUrl ? "Package" : "Manifest"].filter(Boolean).join(" · ");
    if (plugin.logoUrl || plugin.iconUrl) {
      const icon = document.createElement("img");
      icon.src = plugin.logoUrl || plugin.iconUrl;
      icon.alt = "";
      media.append(icon);
    }
    item.append(media, title, description, meta);
    pluginRepositoryPreviewList.append(item);
  }
}

function removePluginRepositoryEntry(repositoryId) {
  pluginRepositories = pluginRepositories.filter(repository => repository.id !== repositoryId);
  persistPluginRepositories();
  persistConfiguration();
  renderPluginRepositories();
  void loadPluginRepositoriesPreview();
  pluginRepositoryStatus.textContent = t("message.pluginRepositoryRemoved");
}

function renderPluginRepositories() {
  pluginRepositoryList.replaceChildren();
  if (!pluginRepositories.length) {
    const empty = document.createElement("p");
    empty.textContent = t("message.pluginRepositoryNoEntries");
    pluginRepositoryList.append(empty);
    return;
  }

  for (const repository of pluginRepositories) {
    const item = document.createElement("article");
    const details = document.createElement("div");
    const title = document.createElement("h3");
    const url = document.createElement("p");
    const meta = document.createElement("p");
    const actions = document.createElement("div");
    const removeButton = document.createElement("button");

    item.className = "repository-card";
    details.className = "repository-details";
    actions.className = "action-grid";
    title.textContent = repository.name || t(`type.${repository.type}`);
    url.textContent = repository.url;
    meta.textContent = [
      t(`type.${repository.type}`),
      repository.pluginCount ? `${repository.pluginCount} plugins` : "",
      repository.lastChecked ? repository.lastChecked : "",
      repository.error,
    ].filter(Boolean).join(" · ");
    removeButton.type = "button";
    removeButton.className = "danger-icon-button";
    removeButton.textContent = "🗑";
    removeButton.title = t("button.removeRepository");
    removeButton.setAttribute("aria-label", t("button.removeRepository"));
    removeButton.addEventListener("click", () => removePluginRepositoryEntry(repository.id));

    details.append(title, url, meta);
    actions.append(removeButton);
    item.append(details, actions);
    pluginRepositoryList.append(item);
  }
}

async function loadPluginRepositoriesPreview() {
  repositoryPluginDescriptors = [];
  pluginRepositoryPluginList.replaceChildren();
  renderPluginUpdateStatus({ checking: true });

  if (!pluginRepositories.length) {
    renderPluginRepositories();
    pluginRepositoryStatus.textContent = t("message.pluginRepositoryEmpty");
    renderPluginUpdateStatus();
    renderAdministration();
    return;
  }

  pluginRepositoryStatus.textContent = t("message.pluginRepositoryLoading");
  const nextRepositories = [];
  for (const repositoryEntry of pluginRepositories) {
    try {
      const { repository, repositoryUrl } = await fetchAtlasPluginRepository(repositoryEntry.url);
      const normalizedRepositoryEntry = {
        ...repositoryEntry,
        url: repositoryUrl,
      };
      const plugins = normalizePluginRepository(repository, normalizedRepositoryEntry);
      repositoryPluginDescriptors.push(...plugins);
      nextRepositories.push({
        ...normalizedRepositoryEntry,
        name: typeof repository.name === "string" && repository.name.trim() ? repository.name.trim() : repositoryEntry.name,
        status: "ready",
        lastChecked: new Date().toLocaleString(languageLocale()),
        pluginCount: plugins.length,
        error: "",
      });
    } catch (error) {
      nextRepositories.push({
        ...repositoryEntry,
        status: "failed",
        lastChecked: new Date().toLocaleString(languageLocale()),
        pluginCount: 0,
        error: t(error?.message === "home-assistant-add-on-repository" || isHomeAssistantAddOnRepositoryUrl(repositoryEntry.url)
          ? "message.pluginRepositoryWrongType"
          : "message.pluginRepositoryFailed"),
      });
    }
  }

  repositoryPluginDescriptors = deduplicateRepositoryPlugins(repositoryPluginDescriptors);
  pluginRepositories = nextRepositories;
  persistPluginRepositories();
  persistConfiguration();
  renderPluginRepositories();
  renderPluginRepositoryPreview();
  renderPluginUpdateStatus();
  renderAdministration();
  pluginRepositoryStatus.textContent = t("message.pluginRepositoryLoaded", {
    count: repositoryPluginDescriptors.length,
    countRepositories: pluginRepositories.length,
  });
}

function deduplicateRepositoryPlugins(plugins) {
  const pluginsById = new Map();
  for (const plugin of plugins) {
    const existing = pluginsById.get(plugin.id);
    if (!existing) {
      pluginsById.set(plugin.id, plugin);
      continue;
    }
    const preferred = comparePluginVersions(plugin.version, existing.version) >= 0 ? plugin : existing;
    const fallback = preferred === plugin ? existing : plugin;
    pluginsById.set(plugin.id, {
      ...preferred,
      repositoryName: [...new Set([
        ...String(fallback.repositoryName ?? "").split(",").map(value => value.trim()).filter(Boolean),
        ...String(preferred.repositoryName ?? "").split(",").map(value => value.trim()).filter(Boolean),
      ])].join(", "),
    });
  }
  return [...pluginsById.values()]
    .sort((left, right) => left.name.localeCompare(right.name, currentLanguage, { sensitivity: "base" }));
}

function normalizePluginRepository(repository, repositoryEntry) {
  if (
    !isAtlasPluginRepositoryDocument(repository)
    || !Array.isArray(repository.plugins)
  ) {
    throw new Error(t("message.pluginRepositoryInvalid"));
  }

  return repository.plugins
    .map((plugin, index) => normalizeRepositoryPlugin(plugin, repositoryEntry, index))
    .filter(Boolean);
}

function normalizeRepositoryPlugin(plugin, repositoryEntry, index) {
  if (!isAtlasPluginRepositoryPlugin(plugin)) {
    return undefined;
  }
  const id = typeof plugin.id === "string" && plugin.id.trim()
    ? plugin.id.trim()
    : `repository-plugin-${index + 1}`;
  return {
    id,
    slug: typeof plugin.slug === "string" && plugin.slug.trim() ? plugin.slug.trim() : "",
    name: typeof plugin.name === "string" && plugin.name.trim() ? plugin.name.trim() : id,
    nameI18n: normalizeLocalizedPluginText(plugin.nameI18n),
    version: typeof plugin.version === "string" ? plugin.version : "",
    description: typeof plugin.description === "string" ? plugin.description : "",
    descriptionI18n: normalizeLocalizedPluginText(plugin.descriptionI18n),
    repositoryId: `${repositoryEntry.type}:${repositoryEntry.url}`,
    repositoryName: repositoryEntry.name || repositoryEntry.url,
    repositoryType: repositoryEntry.type,
    repositoryUrl: repositoryEntry.url,
    iconUrl: resolveRepositoryUrl(repositoryEntry.url, plugin.icon),
    logoUrl: resolveRepositoryUrl(repositoryEntry.url, plugin.logo),
    previewUrl: resolveRepositoryUrl(repositoryEntry.url, plugin.preview),
    entry: typeof plugin.entry === "string" ? plugin.entry.trim() : "",
    manifestUrl: resolveRepositoryUrl(repositoryEntry.url, plugin.manifest),
    packageUrl: resolveRepositoryUrl(repositoryEntry.url, plugin.package),
    capabilities: Array.isArray(plugin.capabilities)
      ? plugin.capabilities.filter(capability => typeof capability === "string")
      : [],
    compatibility: normalizeRepositoryPluginCompatibility(plugin.compatibility),
  };
}

function normalizeRepositoryPluginCompatibility(compatibility) {
  // Preserve declarations for the server instead of silently dropping invalid fields.
  return compatibility === undefined ? {} : compatibility;
}

function formatRepositoryPluginCompatibility(compatibility) {
  const values = [
    compatibility?.atlas ? `ATLAS ${compatibility.atlas}` : "",
    compatibility?.host ? `Host ${compatibility.host}` : "",
    compatibility?.homeAssistant ? `Home Assistant ${compatibility.homeAssistant}` : "",
  ].filter(Boolean);

  return values.length ? values : ["-"];
}

function normalizePluginRepositoryInputUrl(value) {
  return typeof value === "string" ? value.trim() : "";
}

function isPluginRepositoryDuplicateInput(value) {
  const candidates = createPluginRepositoryUrlCandidates(value).map(candidate => candidate.toLowerCase());
  return pluginRepositories.some(repository => candidates.includes(repository.url.toLowerCase()));
}

async function fetchAtlasPluginRepository(inputUrl) {
  const candidates = createPluginRepositoryUrlCandidates(inputUrl);
  for (const repositoryUrl of candidates) {
    try {
      const response = await fetch(createNoCacheUrl(repositoryUrl), {
        cache: "no-store",
      });
      if (!response.ok) {
        continue;
      }
      const repository = await response.json();
      if (isAtlasPluginRepositoryDocument(repository) && Array.isArray(repository.plugins)) {
        return { repository, repositoryUrl };
      }
    } catch {
      // Try the next normalized repository candidate.
    }
  }

  if (await hasHomeAssistantAddOnRepositoryMetadata(inputUrl)) {
    throw new Error("home-assistant-add-on-repository");
  }

  throw new Error("atlas-plugin-repository-not-found");
}

function isAtlasPluginRepositoryDocument(repository) {
  return Boolean(
    repository
    && typeof repository === "object"
    && repository.kind === "atlas.plugin.repository"
    && repository.atlas
    && typeof repository.atlas === "object"
    && repository.atlas.type === "plugin-repository"
    && repository.atlas.schemaVersion === 1,
  );
}

function isAtlasPluginRepositoryPlugin(plugin) {
  return Boolean(
    plugin
    && typeof plugin === "object"
    && plugin.atlas
    && typeof plugin.atlas === "object"
    && plugin.atlas.type === "plugin"
    && plugin.atlas.schemaVersion === 1,
  );
}

function createPluginRepositoryUrlCandidates(inputUrl) {
  const values = [];
  const trimmed = normalizePluginRepositoryInputUrl(inputUrl);
  if (!trimmed) {
    return values;
  }

  const githubRepositoryJsonUrl = createGitHubRawRepositoryJsonUrl(trimmed);
  if (githubRepositoryJsonUrl) {
    values.push(githubRepositoryJsonUrl);
  }
  const refQualifiedRawUrl = createRefQualifiedRawUrl(trimmed);
  if (refQualifiedRawUrl) {
    values.push(refQualifiedRawUrl);
  }
  values.push(trimmed);

  return [...new Set(values)];
}

function createRefQualifiedRawUrl(value) {
  try {
    const url = new URL(value);
    if (url.hostname.toLowerCase() !== "raw.githubusercontent.com") {
      return "";
    }

    const parts = url.pathname.split("/").filter(Boolean);
    if (parts.length < 4 || parts[2] === "refs" || /^[a-f0-9]{40}$/i.test(parts[2])) {
      return "";
    }

    const [owner, repository, branch, ...pathParts] = parts;
    url.pathname = `/${owner}/${repository}/refs/heads/${branch}/${pathParts.join("/")}`;
    return url.toString();
  } catch {
    return "";
  }
}

function createGitHubRawRepositoryJsonUrl(value) {
  try {
    const url = new URL(value);
    if (url.hostname.toLowerCase() !== "github.com") {
      return "";
    }

    const [owner, repository, view, branch, ...pathParts] = url.pathname
      .split("/")
      .filter(Boolean);
    if (!owner || !repository) {
      return "";
    }

    const repositoryName = repository.replace(/\.git$/i, "");
    if (view === "blob" && branch && pathParts.length) {
      return `https://raw.githubusercontent.com/${owner}/${repositoryName}/refs/heads/${branch}/${pathParts.join("/")}`;
    }
    if (view === "tree" && branch) {
      return `https://raw.githubusercontent.com/${owner}/${repositoryName}/refs/heads/${branch}/repository.json`;
    }
    if (!view) {
      return `https://raw.githubusercontent.com/${owner}/${repositoryName}/refs/heads/main/repository.json`;
    }
  } catch {
    return "";
  }

  return "";
}

async function hasHomeAssistantAddOnRepositoryMetadata(inputUrl) {
  for (const metadataUrl of createHomeAssistantRepositoryYamlCandidates(inputUrl)) {
    try {
      const response = await fetch(createNoCacheUrl(metadataUrl), {
        cache: "no-store",
      });
      if (response.ok) {
        const text = await response.text();
        if (/^\s*name\s*:/m.test(text) && /^\s*(url|maintainer)\s*:/m.test(text)) {
          return true;
        }
      }
    } catch {
      // A missing metadata file just means this is not recognized as a Home Assistant add-on repository.
    }
  }
  return false;
}

function createHomeAssistantRepositoryYamlCandidates(inputUrl) {
  const candidates = [];
  const trimmed = normalizePluginRepositoryInputUrl(inputUrl);
  if (!trimmed) {
    return candidates;
  }

  try {
    const url = new URL(trimmed);
    if (url.hostname.toLowerCase() === "github.com") {
      const [owner, repository, view, branch] = url.pathname.split("/").filter(Boolean);
      if (owner && repository) {
        const repositoryName = repository.replace(/\.git$/i, "");
        candidates.push(`https://raw.githubusercontent.com/${owner}/${repositoryName}/refs/heads/${view === "tree" && branch ? branch : "main"}/repository.yaml`);
      }
    } else if (url.hostname.toLowerCase() === "raw.githubusercontent.com") {
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts.length >= 3) {
        candidates.push(`https://raw.githubusercontent.com/${parts[0]}/${parts[1]}/refs/heads/${parts[2]}/repository.yaml`);
      }
    } else {
      candidates.push(new URL("repository.yaml", url).toString());
    }
  } catch {
    return candidates;
  }

  return [...new Set(candidates)];
}

function isHomeAssistantAddOnRepositoryUrl(value) {
  try {
    const url = new URL(value);
    return url.hostname.toLowerCase() === "github.com"
      && url.pathname.replace(/\/+$/u, "").toLowerCase() === "/rockbaer2007/atlas-homeassistant-addon-repository";
  } catch {
    return false;
  }
}

function resolveRepositoryUrl(repositoryUrl, value) {
  if (typeof value !== "string" || !value.trim()) {
    return "";
  }
  try {
    return new URL(value, repositoryUrl).toString();
  } catch {
    return "";
  }
}

function createNoCacheUrl(value) {
  try {
    const url = new URL(value, window.location.href);
    url.searchParams.set("_atlasCacheBust", String(Date.now()));
    return url.toString();
  } catch {
    return value;
  }
}

function findInstalledPlugin(pluginId) {
  return currentPluginDescriptors().find(plugin => plugin.id === pluginId);
}

function findImportedPlugin(pluginId) {
  return importedPluginDescriptors.find(plugin => plugin.id === pluginId);
}

function isRepositoryInstalledPlugin(pluginId) {
  return importedPluginDescriptors.some(plugin => plugin.id === pluginId && plugin.source === "repository");
}

function comparePluginVersions(left, right) {
  const leftValue = typeof left === "string" ? left : "";
  const rightValue = typeof right === "string" ? right : "";

  if (!leftValue && !rightValue) return 0;
  if (leftValue && !rightValue) return 1;
  if (!leftValue && rightValue) return -1;

  return leftValue.localeCompare(rightValue, undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

function repositoryPluginInstallState(plugin) {
  const imported = findImportedPlugin(plugin.id);
  const installed = imported?.source === "repository"
    ? imported
    : findInstalledPlugin(plugin.id);
  const bundled = Boolean(installed && bundledPluginIds.has(plugin.id) && imported?.source !== "repository");
  const installedVersion = installed?.version ?? "";
  const updateAvailable = Boolean(
    installed
    && !bundled
    && imported
    && comparePluginVersions(plugin.version, installedVersion) > 0,
  );

  return {
    installed,
    bundled,
    installedVersion,
    updateAvailable,
    removable: imported?.source === "repository",
  };
}

function readLastPluginUpdateCheck() {
  try {
    const saved = JSON.parse(localStorage.getItem(adminPluginUpdateCheckStorageKey) ?? "null");
    return saved && typeof saved.checkedAt === "string" ? saved : undefined;
  } catch {
    localStorage.removeItem(adminPluginUpdateCheckStorageKey);
    return undefined;
  }
}

function persistLastPluginUpdateCheck(updates) {
  const checkedAt = new Date().toISOString();
  const summary = {
    checkedAt,
    updateCount: updates.length,
    updates: updates.map(update => ({
      id: update.id,
      name: update.name,
      installedVersion: update.installedVersion,
      availableVersion: update.availableVersion,
      repositoryName: update.repositoryName,
    })),
  };
  localStorage.setItem(adminPluginUpdateCheckStorageKey, JSON.stringify(summary));
  return summary;
}

function collectPluginUpdates() {
  return repositoryPluginDescriptors
    .map(plugin => {
      const installState = repositoryPluginInstallState(plugin);
      if (!installState.updateAvailable) {
        return undefined;
      }
      return {
        id: plugin.id,
        name: localizedPluginText(plugin, "name", plugin.id),
        installedVersion: installState.installedVersion,
        availableVersion: plugin.version || "-",
        repositoryName: plugin.repositoryName,
        plugin,
      };
    })
    .filter(Boolean);
}

function renderPluginUpdateStatus(options = {}) {
  if (options.checking) {
    pluginUpdateSummary.textContent = t("message.pluginUpdatesChecking");
    return;
  }

  if (!pluginRepositories.length) {
    pluginUpdateSummary.textContent = t("message.pluginUpdatesNoRepositories");
    return;
  }

  if (pluginRepositories.every(repository => repository.status === "failed")) {
    pluginUpdateSummary.textContent = t("message.pluginUpdatesFailed");
    return;
  }

  const updates = collectPluginUpdates();
  const savedCheck = persistLastPluginUpdateCheck(updates);
  const checkedAt = formatRuntimeDate(savedCheck.checkedAt);
  pluginUpdateSummary.textContent = updates.length
    ? t("message.pluginUpdatesFound", { count: updates.length, checkedAt })
    : t("message.pluginUpdatesNone", { checkedAt });
}

function renderPersistedPluginUpdateStatus() {
  if (!pluginRepositories.length) {
    pluginUpdateSummary.textContent = t("message.pluginUpdatesNoRepositories");
    return;
  }
  const savedCheck = readLastPluginUpdateCheck();
  if (!savedCheck) {
    pluginUpdateSummary.textContent = t("message.pluginUpdatesPending");
    return;
  }

  const checkedAt = formatRuntimeDate(savedCheck.checkedAt);
  pluginUpdateSummary.textContent = savedCheck.updateCount
    ? t("message.pluginUpdatesFound", { count: savedCheck.updateCount, checkedAt })
    : t("message.pluginUpdatesNone", { checkedAt });
}

async function fetchRepositoryPluginInstallPackage(plugin) {
  if (plugin.packageUrl) {
    const response = await fetch(createNoCacheUrl(plugin.packageUrl), {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error("Repository plugin package could not be loaded.");
    }
    return parseRuntimePluginInstallPackage(await response.text());
  }

  if (plugin.manifestUrl) {
    const response = await fetch(createNoCacheUrl(plugin.manifestUrl), {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error("Repository plugin manifest could not be loaded.");
    }
    return {
      plugin: normalizeRepositoryPluginManifest(await response.json(), plugin),
      files: [],
    };
  }

  throw new Error("Repository plugin has no installable package or manifest.");
}

function normalizeRepositoryPluginManifest(manifest, fallbackPlugin) {
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
    throw new Error("Repository plugin manifest is invalid.");
  }

  const id = typeof manifest.id === "string" && manifest.id.trim() ? manifest.id.trim() : fallbackPlugin.id;
  const name = typeof manifest.name === "string" && manifest.name.trim() ? manifest.name.trim() : fallbackPlugin.name;
  const nameI18n = normalizeLocalizedPluginText(manifest.nameI18n) ?? fallbackPlugin.nameI18n;
  const version = typeof manifest.version === "string" && manifest.version.trim()
    ? manifest.version.trim()
    : fallbackPlugin.version;
  const description = typeof manifest.description === "string" && manifest.description.trim()
    ? manifest.description.trim()
    : fallbackPlugin.description;
  const descriptionI18n = normalizeLocalizedPluginText(manifest.descriptionI18n) ?? fallbackPlugin.descriptionI18n;
  const dependencies = Array.isArray(manifest.dependencies) ? manifest.dependencies : [];
  const extensionPoints = Array.isArray(manifest.extensionPoints)
    ? manifest.extensionPoints.filter(value => typeof value === "string")
    : [];
  const providesSource = Array.isArray(manifest.provides)
    ? manifest.provides
    : Array.isArray(manifest.capabilities)
      ? manifest.capabilities
      : fallbackPlugin.capabilities;

  return {
    id,
    name,
    nameI18n,
    version,
    description,
    descriptionI18n,
    icon: typeof manifest.icon === "string" ? manifest.icon : "",
    logo: typeof manifest.logo === "string" ? manifest.logo : "",
    preview: typeof manifest.preview === "string" ? manifest.preview : "",
    dependencies,
    extensionPoints,
    provides: Array.isArray(providesSource)
      ? providesSource.filter(value => typeof value === "string")
      : [],
  };
}

async function installRepositoryPluginPackage(plugin, { button, status } = {}) {
  const existing = findInstalledPlugin(plugin.id);
  const imported = findImportedPlugin(plugin.id);

  if (existing && !bundledPluginIds.has(plugin.id) && !imported) {
    adminSaveState.textContent = t("message.pluginPackageDuplicate", { name: existing.name });
    return;
  }

  const progressMessage = t(imported?.source === "repository"
    ? "message.pluginRepositoryUpdating"
    : "message.pluginRepositoryInstalling", {
    name: localizedPluginText(plugin, "name", plugin.id),
  });
  pluginRepositoryStatus.textContent = progressMessage;
  if (status) {
    status.classList.remove("is-error");
    status.textContent = progressMessage;
  }
  if (button) {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
  }
  let completed = false;
  try {
    const installPackage = await fetchRepositoryPluginInstallPackage(plugin);
    const descriptor = installPackage.plugin;
    if (descriptor.id !== plugin.id || descriptor.version !== plugin.version) {
      throw new Error("Repository plugin identity/version does not match descriptor.");
    }
    const applied = await persistPluginPackageOnServer(installPackage, plugin.compatibility);
    if (applied.managed) {
      await loadServerPluginCatalog(); await sharedPluginManagement?.refresh();
      completed = true;
      const message = t("message.pluginRepositoryPluginUpdated", { name: descriptor.name });
      adminSaveState.textContent = message; pluginRepositoryStatus.textContent = message; pluginUpdateSummary.textContent = message;
      if (status) status.textContent = message;
      return;
    }

    const installedPlugin = {
      ...descriptor,
      source: "repository",
      repositoryId: plugin.repositoryId,
      repositoryName: plugin.repositoryName,
      repositoryType: plugin.repositoryType,
      repositoryUrl: plugin.repositoryUrl,
      manifestUrl: plugin.manifestUrl,
      packageUrl: plugin.packageUrl,
      iconUrl: plugin.iconUrl,
      logoUrl: plugin.logoUrl,
      previewUrl: plugin.previewUrl,
      entry: plugin.entry,
      slug: plugin.slug,
      compatibility: plugin.compatibility,
      installedAt: new Date().toISOString(),
    };
    const wasInstalled = Boolean(imported);

    importedPluginDescriptors = [
      ...importedPluginDescriptors.filter(entry => entry.id !== descriptor.id),
      installedPlugin,
    ];
    selectedPluginManagerTab = descriptor.id;
    activePluginIds.add(descriptor.id);
    persistImportedPlugins();
    persistPluginState();
    renderPluginRepositoryPreview();
    renderAdministration();
    const message = t(
      wasInstalled ? "message.pluginRepositoryPluginUpdated" : "message.pluginRepositoryPluginInstalled",
      { name: descriptor.name },
    );
    completed = true;
    adminSaveState.textContent = message;
    pluginRepositoryStatus.textContent = message;
    pluginUpdateSummary.textContent = message;
  } catch (error) {
    const message = t("message.pluginRepositoryInstallFailed", {
      name: localizedPluginText(plugin, "name", plugin.id),
      error: error instanceof Error ? error.message : String(error),
    });
    adminSaveState.textContent = message;
    pluginRepositoryStatus.textContent = message;
    if (status) {
      status.classList.add("is-error");
      status.textContent = message;
    }
  } finally {
    if (button) {
      button.removeAttribute("aria-busy");
      if (!completed && button.isConnected) button.disabled = false;
    }
  }
}

async function removeRepositoryPluginPackage(plugin) {
  if (!isRepositoryInstalledPlugin(plugin.id)) {
    return;
  }
  const settingsChoice = await choosePluginUninstallSettings(plugin);
  if (!settingsChoice) return;
  try {
    await uninstallPluginFromServer(plugin.id);
    const settingsDeleted = settingsChoice !== "delete" || await removePluginLocalSettings(plugin.id);
    importedPluginDescriptors = importedPluginDescriptors.filter(entry =>
      !(entry.id === plugin.id && entry.source === "repository"),
    );
    activePluginIds.delete(plugin.id);
    persistImportedPlugins();
    persistPluginState();
    serverCatalogPluginIds?.delete(plugin.id);
    renderPluginRepositoryPreview();
    renderAdministration();
    adminSaveState.textContent = settingsDeleted
      ? t("message.pluginRepositoryPluginRemoved", { name: localizedPluginText(plugin, "name", plugin.id) })
      : t("message.pluginSettingsDeletePartial");
  } catch (error) {
    const message = t("message.pluginRepositoryInstallFailed", {
      name: localizedPluginText(plugin, "name", plugin.id),
      error: error instanceof Error ? error.message : String(error),
    });
    adminSaveState.textContent = message;
    pluginRepositoryStatus.textContent = message;
  }
}

function compatibilityDetails(report) {
  return report.checks.filter(check => check.status !== "supported").map(check =>
    `${t(`compatibility.${check.reason}`)} ${check.field}: ${JSON.stringify(check.required ?? "-")} / ${check.actual ?? "?"}`,
  ).join("\n");
}

async function persistPluginPackageOnServer(installPackage, catalogCompatibility) {
  const preview = await fetch(createAdminApiUrl("api/plugins/check-compatibility"), {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ installPackage, catalogCompatibility }),
  });
  const inspected = await preview.json();
  if (!preview.ok || !inspected.compatibility) throw new Error(inspected.error || "Compatibility check unavailable.");
  const report = inspected.compatibility;
  if (report.status === "unsupported") throw new Error(`${t("compatibility.blocked")}\n${compatibilityDetails(report)}`);
  const allowUnknown = report.status === "unknown";
  if (allowUnknown && !window.confirm(`${t("compatibility.review")}\n\n${compatibilityDetails(report)}`)) {
    throw new Error(t("compatibility.cancelled"));
  }
  const response = await fetch(pluginInstallApiPath, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ installPackage, catalogCompatibility, allowUnknown, expected: inspected.replacement?.expected }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.compatibility ? `${t("compatibility.blocked")}\n${compatibilityDetails(result.compatibility)}`
      : result.error || "Plugin package could not be installed on the Atlas server.");
  }
  const result = await response.json();
  serverCatalogPluginIds?.add(result.pluginId);
  return result;
}

async function uninstallPluginFromServer(pluginId) {
  const response = await fetch(pluginUninstallApiPath, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ pluginId }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error || "Plugin could not be removed from the Atlas server.");
  }
  return response.json();
}

function choosePluginUninstallSettings(plugin) {
  if (!pluginUninstallDialog || !pluginUninstallMessage) {
    return Promise.resolve(window.confirm(t("message.confirmUninstallPlugin", {
      name: localizedPluginText(plugin, "name", plugin.id),
    })) ? "keep" : null);
  }
  pluginUninstallMessage.textContent = t("message.confirmUninstallPlugin", {
    name: localizedPluginText(plugin, "name", plugin.id),
  });
  pluginUninstallDialog.returnValue = "";
  pluginUninstallDialog.showModal();
  return new Promise(resolve => {
    pluginUninstallDialog.addEventListener("close", () => {
      const choice = pluginUninstallDialog.returnValue;
      resolve(choice === "keep" || choice === "delete" ? choice : null);
    }, { once: true });
  });
}

async function removePluginLocalSettings(pluginId) {
  const pluginSlug = pluginId.split(".").at(-1)?.toLowerCase().replace(/[^a-z0-9-]/g, "-");
  if (!pluginSlug) return;
  const prefixes = [`atlas.${pluginSlug}.`, `atlas.plugin.${pluginSlug}.`];
  try {
    for (let index = localStorage.length - 1; index >= 0; index -= 1) {
      const key = localStorage.key(index);
      if (key && prefixes.some(prefix => key.startsWith(prefix))) localStorage.removeItem(key);
    }
  } catch {
    // Storage can be unavailable in restricted browser contexts.
  }

  const bridgeUrl = createAdminApiUrl("api/plugins/settings-bridge");
  const bridgeOrigin = new URL(bridgeUrl, window.location.href).origin;
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.title = "Plugin settings cleanup";
  const cleaned = new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => finish(new Error("settings cleanup timed out")), 5000);
    const finish = error => {
      window.clearTimeout(timeout);
      window.removeEventListener("message", onMessage);
      frame.remove();
      error ? reject(error) : resolve();
    };
    const onMessage = event => {
      if (event.source !== frame.contentWindow || event.origin !== bridgeOrigin) return;
      if (event.data?.type === "atlas.plugin-settings-cleared" && event.data.pluginId === pluginId) finish();
    };
    window.addEventListener("message", onMessage);
    frame.addEventListener("load", () => {
      frame.contentWindow?.postMessage({ type: "atlas.clear-plugin-settings", pluginId }, bridgeOrigin);
    }, { once: true });
    frame.addEventListener("error", () => finish(new Error("settings cleanup frame could not load")), { once: true });
    frame.src = bridgeUrl;
    document.body.append(frame);
  });
  try {
    await cleaned;
    return true;
  } catch {
    return false;
  }
}

async function loadServerPluginCatalog() {
  try {
    const response = await fetch(createAdminApiUrl("api/plugins"), { cache: "no-store" });
    if (!response.ok) return;
    const catalog = await response.json();
    if (!Array.isArray(catalog.plugins)) return;
    serverCatalogPluginIds = new Set(catalog.plugins.map(plugin => plugin.id).filter(Boolean));
    serverCatalogPlugins = new Map(catalog.plugins.map(plugin => [plugin.id, plugin]));
  } catch {
    serverCatalogPluginIds = undefined;
  }
}

function renderPluginRepositoryPreview() {
  pluginRepositoryPluginList.replaceChildren();
  for (const plugin of repositoryPluginDescriptors) {
    const installState = repositoryPluginInstallState(plugin);
    const item = document.createElement("article");
    const header = document.createElement("div");
    const media = document.createElement("div");
    const titleGroup = document.createElement("div");
    const title = document.createElement("h3");
    const description = document.createElement("p");
    const status = document.createElement("span");
    const details = document.createElement("div");
    const actions = document.createElement("div");
    const installButton = document.createElement("button");
    const removeButton = document.createElement("button");
    const actionStatus = document.createElement("output");

    item.className = "plugin-card";
    header.className = "plugin-header";
    media.className = "plugin-media";
    status.className = "plugin-status";
    details.className = "plugin-details";
    actions.className = "action-grid";
    actionStatus.className = "plugin-action-status";
    actionStatus.setAttribute("aria-live", "polite");

    title.textContent = localizedPluginText(plugin, "name", plugin.id);
    description.textContent = localizedPluginText(plugin, "description", plugin.id);
    if (installState.updateAvailable) {
      status.textContent = t("message.pluginRepositoryUpdateAvailable", {
        installed: installState.installedVersion,
        available: plugin.version || "-",
      });
    } else if (installState.bundled) {
      status.textContent = t("message.pluginRepositoryBundledVersion", {
        version: installState.installedVersion || "-",
      });
    } else if (installState.installed) {
      status.textContent = t("message.pluginRepositoryInstalledVersion", {
        version: installState.installedVersion || "-",
      });
    } else {
      status.textContent = t("message.pluginRepositoryNotInstalled");
    }
    if (plugin.logoUrl || plugin.iconUrl) {
      const icon = document.createElement("img");
      icon.src = plugin.logoUrl || plugin.iconUrl;
      icon.alt = "";
      media.append(icon);
    }
    titleGroup.append(title, description);
    header.append(media, titleGroup, status);
    details.append(
      createDetail(t("label.availableVersion"), [plugin.version || "-"]),
      createDetail(t("label.installedVersion"), [
        installState.installed ? installState.installedVersion || "-" : t("message.pluginRepositoryNotInstalled"),
      ]),
      createDetail(t("label.pluginRepositories"), [plugin.repositoryName]),
      createDetail(t("label.pluginRepositoryType"), [t(`type.${plugin.repositoryType}`)]),
      createDetail(t("label.compatibility"), formatRepositoryPluginCompatibility(plugin.compatibility)),
      createDetail(t("label.icon"), [plugin.iconUrl || "-"]),
      createDetail(t("label.logo"), [plugin.logoUrl || "-"]),
      createDetail("Manifest", [plugin.manifestUrl || "-"]),
      createDetail("Package", [plugin.packageUrl || "-"]),
      createDetail(t("label.capabilities"), plugin.capabilities),
    );
    installButton.type = "button";
    installButton.className = "accent";
    installButton.textContent = installState.updateAvailable
      ? t("button.updateRepositoryPackage")
      : installState.bundled
        ? t("button.bundledRepositoryPackage")
        : t("button.installRepositoryPackage");
    installButton.disabled = installState.bundled
      || Boolean(installState.installed && !installState.updateAvailable)
      || (!plugin.packageUrl && !plugin.manifestUrl);
    if (!plugin.packageUrl && !plugin.manifestUrl) {
      installButton.title = t("message.pluginRepositoryNoPackage");
    }
    installButton.addEventListener("click", () => {
      void installRepositoryPluginPackage(plugin, { button: installButton, status: actionStatus });
    });
    actions.append(installButton);
    if (installState.removable) {
      removeButton.type = "button";
      removeButton.className = "secondary";
      removeButton.textContent = t("button.removeRepositoryPackage");
      removeButton.addEventListener("click", () => removeRepositoryPluginPackage(plugin));
      actions.append(removeButton);
    }
    actions.append(actionStatus);
    item.append(header, details, actions);
    pluginRepositoryPluginList.append(item);
  }

  if (!repositoryPluginDescriptors.length) {
    const empty = document.createElement("p");
    empty.textContent = t("message.pluginRepositoryEmpty");
    pluginRepositoryPluginList.append(empty);
  }
}

async function restoreServerConnectionSettings() {
  try {
    const response = await fetch(`${adminConnectionApiPath}?includeSecrets=1`, {
      cache: "no-store",
    });
    if (!response.ok) {
      return;
    }

    const saved = await response.json();
    if (typeof saved.distributionTarget === "string") {
      currentDistributionTarget = normalizeDistributionTarget(saved.distributionTarget);
      applyHomeAssistantConnectionEditMode();
    }
    if (typeof saved.url === "string" && saved.url) {
      homeAssistantUrl.value = saved.url;
    }
    if (
      typeof saved.translationProvider === "string"
      && (normalizeTranslationProvider(saved.translationProvider) !== "none" || currentTranslationProvider() === "none")
    ) {
      setTranslationProvider(saved.translationProvider);
    }
    applyTranslationApiKeys(saved.translationApiKeys);
    applyParcelProviderSettings(saved.parcelProviders);
    applyFileStudioAccessSettings(saved.fileStudioAccess);
    if (typeof saved.token === "string" && saved.token && !homeAssistantToken.value.trim()) {
      homeAssistantToken.value = saved.token;
      rememberAdminToken.checked = true;
    }
    if (typeof saved.rememberToken === "boolean") {
      rememberAdminToken.checked = saved.rememberToken || Boolean(homeAssistantToken.value.trim());
    }
    void persistEncryptedAdminSecretsCookie(readAdminSecrets());
    if (typeof saved.autoConnectEditor === "boolean") {
      autoConnectEditor.checked = saved.autoConnectEditor;
    }
    if (typeof saved.editorStartMode === "string") {
      editorStartMode.value = normalizeEditorStartMode(saved.editorStartMode);
    }
    applyHomeAssistantConnectionEditMode();
    renderAdministration();
  } catch {
    // The Admin server may not have saved settings yet; local settings remain usable.
  }
}

function restoreImportedPlugins() {
  try {
    const saved = JSON.parse(localStorage.getItem(adminPluginStorageKey) ?? "[]");
    const restoredPlugins = Array.isArray(saved)
      ? saved.filter(plugin =>
        plugin
        && typeof plugin.id === "string"
        && typeof plugin.name === "string"
        && typeof plugin.version === "string",
      )
      : [];
    importedPluginDescriptors = removeBundledImportedPlugins(restoredPlugins);
    if (
      importedPluginDescriptors.length !== restoredPlugins.length
      || restoredPlugins.some(plugin => Array.isArray(plugin.files) || typeof plugin.iconDataUrl === "string")
    ) {
      persistImportedPlugins();
    }
  } catch {
    importedPluginDescriptors = [];
    localStorage.removeItem(adminPluginStorageKey);
  }
}

function persistImportedPlugins() {
  if (sharedPluginManagement?.initialized) { sharedPluginManagement.changed(); return; }
  importedPluginDescriptors = importedPluginDescriptors.map(({ files, iconDataUrl, ...plugin }) => plugin);
  localStorage.setItem(adminPluginStorageKey, JSON.stringify(importedPluginDescriptors));
  persistSharedPluginCatalogCookie();
}

function restorePluginState() {
  try {
    const saved = JSON.parse(localStorage.getItem(adminPluginStateStorageKey) ?? "null");
    const savedPluginIds = Array.isArray(saved?.activePluginIds)
      ? saved.activePluginIds.filter(pluginId => typeof pluginId === "string")
      : undefined;
    activePluginIds = new Set(savedPluginIds ?? defaultActivePluginIds);
    for (const pluginId of defaultActivePluginIds) {
      activePluginIds.add(pluginId);
    }
    if (localStorage.getItem(adminPluginStateVersionStorageKey) !== "2") {
      for (const pluginId of [FileStudioPluginId, AutomationExporterPluginId, TerminalPluginId]) {
        activePluginIds.delete(pluginId);
      }
      localStorage.setItem(adminPluginStateVersionStorageKey, "2");
      persistPluginState();
    }
  } catch {
    activePluginIds = new Set(defaultActivePluginIds);
    localStorage.removeItem(adminPluginStateStorageKey);
  }
}

function persistPluginState() {
  if (sharedPluginManagement?.initialized) { sharedPluginManagement.changed(); return; }
  localStorage.setItem(adminPluginStateStorageKey, JSON.stringify({
    activePluginIds: [...activePluginIds],
  }));
  persistSharedPluginCatalogCookie();
}

function currentPluginDescriptors() {
  const pluginsById = new Map();
  for (const plugin of pluginCatalog.list()) {
    if (serverCatalogPluginIds && !serverCatalogPluginIds.has(plugin.id)) continue;
    pluginsById.set(plugin.id, plugin);
  }
  for (const plugin of importedPluginDescriptors) {
    const existing = pluginsById.get(plugin.id);
    if (!existing || comparePluginVersions(plugin.version, existing.version) >= 0 || plugin.source === "repository") {
      pluginsById.set(plugin.id, plugin);
    }
  }
  return [...pluginsById.values()];
}

function removeBundledImportedPlugins(plugins) {
  const seen = new Set();
  return plugins.filter(plugin => {
    if (seen.has(plugin.id)) {
      return false;
    }
    if (bundledPluginIds.has(plugin.id) && plugin.source !== "repository") {
      return false;
    }
    seen.add(plugin.id);
    return true;
  });
}

function persistSharedPluginCatalogCookie() {
  const plugins = importedPluginDescriptors
    .map(plugin => {
      const iconUrl = resolvePluginDisplayAssetUrl(plugin, "icon");
      const logoUrl = resolvePluginDisplayAssetUrl(plugin, "logo");
      const previewUrl = resolvePluginDisplayAssetUrl(plugin, "preview");
      return {
        id: plugin.id,
        name: plugin.name,
        nameI18n: plugin.nameI18n,
        version: plugin.version,
        description: plugin.description,
        descriptionI18n: plugin.descriptionI18n,
        status: activePluginIds.has(plugin.id) ? "active" : "available",
        capabilities: plugin.capabilities ?? plugin.provides ?? [],
        iconUrl: iconUrl.startsWith("data:") ? "" : iconUrl,
        logoUrl: logoUrl.startsWith("data:") ? "" : logoUrl,
        previewUrl: previewUrl.startsWith("data:") ? "" : previewUrl,
        entry: plugin.source === "repository" ? plugin.entry : "",
        slug: plugin.slug || plugin.id.split(".").at(-1),
        source: plugin.source || "package",
      };
    });

  const encodedCatalog = encodeURIComponent(JSON.stringify({ plugins }));
  document.cookie = `${sharedPluginCatalogCookieName}=${encodedCatalog}; Max-Age=${longTermCookieMaxAge}; Path=/; SameSite=Lax`;
}

function resolvePluginDisplayAssetUrl(plugin, kind) {
  if (plugin.iconDataUrl && ["icon", "logo", "preview"].includes(kind)) {
    return plugin.iconDataUrl;
  }
  const directUrl = kind === "logo"
    ? plugin.logoUrl
    : kind === "preview"
      ? plugin.previewUrl
      : plugin.iconUrl;
  if (directUrl) {
    return directUrl;
  }

  const assetPath = plugin?.[kind];
  const directory = localPluginAssetDirectories[plugin.id];
  if (typeof assetPath !== "string" || !assetPath.trim() || !directory) {
    return "";
  }

  return createAppRouteNavigationUrl(`/plugin-assets/${encodeURIComponent(directory)}/${assetPath}`);
}

function isImportedPlugin(pluginId) {
  return importedPluginDescriptors.some(plugin => plugin.id === pluginId);
}

function translatePluginStatus(status) {
  if (status === "active") return t("text.pluginStatusActive");
  if (status === "disabled") return t("text.pluginStatusDisabled");
  return t("text.pluginStatusAvailable");
}

function translateReleaseStatus(status) {
  if (status === "ready") return t("text.releaseStatusReady");
  if (status === "in-progress") return t("text.releaseStatusInProgress");
  return t("text.releaseStatusPlanned");
}

function translatePluginAction(action) {
  if (action === "activate") return t("button.activate");
  if (action === "deactivate") return t("button.deactivate");
  if (action === "export-package") return t("button.exportPackage");
  return t("button.inspect");
}

function createReadinessItem(entry) {
  const item = document.createElement("div");
  const title = document.createElement("div");
  const reason = document.createElement("div");
  const status = document.createElement("span");

  item.className = "readiness-item";
  title.className = "readiness-title";
  reason.className = "readiness-reason";
  status.className = "readiness-status";
  status.dataset.status = entry.status;

  title.textContent = t(`release.${entry.id}.label`) === `release.${entry.id}.label`
    ? entry.label
    : t(`release.${entry.id}.label`);
  reason.textContent = t(`release.${entry.id}.reason`) === `release.${entry.id}.reason`
    ? entry.reason
    : t(`release.${entry.id}.reason`);
  status.textContent = translateReleaseStatus(entry.status);

  item.append(title, reason, status);
  return item;
}

function renderAppReleaseReadiness() {
  const readiness = createHomeAssistantCardEditorAppReleaseReadiness();

  appReleaseSummary.textContent = t("message.appReleaseSummary", readiness.summary);
  appReleaseChecks.replaceChildren(
    ...readiness.checks.map(check => createReadinessItem(check)),
  );
  appReleaseTargets.replaceChildren(
    ...readiness.targets.map(target => createReadinessItem(target)),
  );
}

function formatRuntimeDate(value) {
  if (!value) {
    return "-";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(languageLocale(), {
    dateStyle: "short",
    timeStyle: "medium",
  }).format(date);
}

function translateRuntimeStatus(ready) {
  return ready ? t("text.runtimeReady") : t("text.runtimeUnavailable");
}

function createRuntimeSurfaceItem(id, surface) {
  const item = document.createElement("div");
  const title = document.createElement("div");
  const reason = document.createElement("div");
  const status = document.createElement("span");
  const labelKey = id === "administration" ? "label.adminUrl" : "label.editorUrl";

  item.className = "readiness-item";
  title.className = "readiness-title";
  reason.className = "readiness-reason";
  status.className = "readiness-status";
  status.dataset.status = surface.ready ? "ready" : "planned";

  title.textContent = t(labelKey);
  reason.textContent = surface.ready
    ? t("message.runtimeSurfaceReady", { port: surface.port })
    : t("message.runtimeSurfaceUnavailable", { port: surface.port });
  status.textContent = translateRuntimeStatus(surface.ready);

  item.append(title, reason, status);
  return item;
}

function createRuntimeLink(label, url) {
  const item = document.createElement("div");
  const title = document.createElement("span");
  const link = document.createElement("a");

  item.className = "runtime-link";
  title.textContent = label;
  link.href = url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = url;

  item.append(title, link);
  return item;
}

function renderAppRuntimeStatus(runtime) {
  lastAppRuntime = runtime;

  if (!runtime) {
    appRuntimeSummary.textContent = t("message.appRuntimeUnavailable");
    appRuntimeStatus.textContent = "";
    appRuntimeSurfaces.replaceChildren();
    appRuntimeLinks.replaceChildren();
    appRuntimeDistribution.replaceChildren();
    applyHomeAssistantConnectionEditMode();
    return;
  }

  const surfaces = runtime.surfaces ?? {};
  currentDistributionTarget = normalizeDistributionTarget(runtime.distribution?.current);
  applyHomeAssistantConnectionEditMode();
  appRuntimeSummary.textContent = t("message.appRuntimeSummary", {
    name: runtime.name ?? "ATLAS",
    version: runtime.version ?? "-",
    status: runtime.status ?? "-",
    startedAt: formatRuntimeDate(runtime.startedAt),
  });
  appRuntimeStatus.textContent = "";
  appRuntimeSurfaces.replaceChildren(
    ...Object.entries(surfaces).map(([id, surface]) => createRuntimeSurfaceItem(id, surface)),
  );
  appRuntimeLinks.replaceChildren(
    createRuntimeLink(t("label.appUrl"), runtime.urls?.app ?? appRuntimeApiUrl),
    createRuntimeLink(t("label.adminUrl"), runtime.urls?.admin ?? editorOrigin.replace(":4174", ":4175")),
    createRuntimeLink(t("label.editorUrl"), runtime.urls?.editor ?? editorOrigin),
    createRuntimeLink(t("label.healthUrl"), runtime.urls?.health ?? appRuntimeApiUrl.replace("/app", "/health")),
  );
  appRuntimeDistribution.replaceChildren(
    ...(runtime.distribution?.order ?? []).map(target => {
      const chip = document.createElement("span");
      const translationKey = `release.${target}.label`;
      const translated = t(translationKey);
      chip.textContent = translated === translationKey ? target : translated;
      return chip;
    }),
  );
}

async function loadAppRuntimeStatus() {
  appRuntimeSummary.textContent = t("message.appRuntimeLoading");
  appRuntimeStatus.textContent = "";

  try {
    const response = await fetch(appRuntimeApiUrl, { cache: "no-store" });
    renderAppRuntimeStatus(await response.json());
  } catch {
    renderAppRuntimeStatus(undefined);
  }
}

function createDetail(label, values) {
  const detail = document.createElement("div");
  const caption = document.createElement("div");
  const chips = document.createElement("div");
  caption.className = "detail-label";
  chips.className = "chip-list";
  caption.textContent = label;

  for (const value of values) {
    const chip = document.createElement("span");
    chip.textContent = value;
    chips.append(chip);
  }

  detail.append(caption, chips);
  return detail;
}

function downloadTextFile(filename, content, type) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([content], { type }));
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function buildPluginGeneratorOutput() {
  const id = pluginGeneratorInputs.id.value.trim();
  const name = pluginGeneratorInputs.name.value.trim();
  const description = pluginGeneratorInputs.description.value.trim();
  const version = pluginGeneratorInputs.version.value.trim();
  const entry = pluginGeneratorInputs.entry.value.trim();
  const capabilities = [...new Set(pluginGeneratorInputs.capabilities.value
    .split(/[\n,]+/)
    .map(value => value.trim())
    .filter(Boolean))];
  const iconSource = document.querySelector('input[name="plugin-generator-icon-source"]:checked')?.value ?? "mdi";
  const selectedIcon = iconSource === "mdi"
    ? mdiIconCatalog?.icons.find(icon => icon.name === selectedMdiIconName)
    : undefined;
  const selectedPng = iconSource === "png" ? selectedPluginIconPng : undefined;
  const iconAsset = selectedPng ? "icon.png" : "icon.svg";

  if (
    !/^atlas\.plugin\.[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(id)
    || !name
    || (iconSource === "mdi" && !selectedIcon)
    || (iconSource === "png" && !selectedPng)
    || !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)
    || !entry.startsWith("/")
    || capabilities.some(value => !/^[a-z0-9][a-z0-9._-]*$/.test(value))
  ) {
    return undefined;
  }

  const slug = id.split(".").at(-1).replace(/[^a-z0-9-]/g, "-");
  const localizedName = { de: name, en: name };
  const localizedDescription = { de: description, en: description };
  const manifest = {
    id,
    name,
    nameI18n: localizedName,
    version,
    description,
    descriptionI18n: localizedDescription,
    status: "active",
    order: 100,
    entry,
    icon: iconAsset,
    logo: selectedPng ? iconAsset : "logo.svg",
    preview: selectedPng ? iconAsset : "preview.svg",
    capabilities,
  };
  const documentation = generatePluginDocumentation({
    id,
    name,
    description,
    version,
    entry,
    capabilities,
    icon: iconSource === "mdi" ? `mdi:${selectedIcon.name}` : iconAsset,
    files: ["atlas-plugin.json", "README.md", "index.html", "styles.css", "app.js", iconAsset, ...(!selectedPng ? ["logo.svg", "preview.svg", "LICENSES/mdi-icons.txt", "THIRD-PARTY-NOTICES.md"] : [])],
    language: currentLanguage,
  });
  const xmlName = escapePluginXml(name);
  const htmlName = escapePluginHtml(name);
  const htmlDescription = escapePluginHtml(description);
  const pluginFiles = [
    { path: "atlas-plugin.json", mediaType: "application/json", content: `${JSON.stringify(manifest, null, 2)}\n` },
    {
      path: "README.md",
      mediaType: "text/markdown",
      content: documentation,
    },
    {
      path: "index.html",
      mediaType: "text/html",
      content: `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${htmlName}</title>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <main>\n    <img src="${iconAsset}" alt="" width="56" height="56">\n    <h1>${htmlName}</h1>\n    <p>${htmlDescription}</p>\n    <button id="example-action" type="button">Example action</button>\n    <output id="example-result" aria-live="polite"></output>\n  </main>\n  <script type="module" src="app.js"></script>\n</body>\n</html>\n`,
    },
    {
      path: "styles.css",
      mediaType: "text/css",
      content: `:root { color-scheme: light dark; font: 16px/1.5 system-ui, sans-serif; }\nbody { margin: 0; padding: 24px; background: #111827; color: #f8fafc; }\nmain { max-width: 760px; margin: 8vh auto; padding: 28px; border: 1px solid #334155; border-radius: 16px; background: #1e293b; }\nbutton { padding: 10px 16px; border: 0; border-radius: 8px; background: #0e9fbe; color: white; font: inherit; cursor: pointer; }\noutput { display: block; margin-top: 12px; }\n`,
    },
    {
      path: "app.js",
      mediaType: "text/javascript",
      content: `const button = document.querySelector("#example-action");\nconst result = document.querySelector("#example-result");\nbutton?.addEventListener("click", () => {\n  result.textContent = "Your plugin is ready to customize.";\n});\n`,
    },
    {
      path: iconAsset,
      mediaType: selectedPng ? "image/png" : "image/svg+xml",
      ...(selectedPng ? {
        content: selectedPng.split(",", 2)[1],
        contentEncoding: "base64",
      } : {
        content: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0e9fbe"/><path d="${selectedIcon.path}" fill="#fff" transform="translate(8 8) scale(2)"/></svg>\n`,
      }),
    },
    ...(!selectedPng ? [
    {
      path: "LICENSES/mdi-icons.txt",
      mediaType: "text/plain",
      content: `${mdiIconCatalog.license.trim()}\n`,
    },
    {
      path: "THIRD-PARTY-NOTICES.md",
      mediaType: "text/markdown",
      content: `# Third-party notices\n\nThe plugin icon mdi:${selectedIcon.name} is from [Material Design Icons](https://github.com/Templarian/MaterialDesign) by ${selectedIcon.author}. License and attribution details are included in LICENSES/mdi-icons.txt.\n`,
    },
    ] : []),
    ...(!selectedPng ? [{
      path: "logo.svg",
      mediaType: "image/svg+xml",
      content: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 80"><rect width="80" height="80" rx="18" fill="#0e9fbe"/><path d="${selectedIcon.path}" fill="#fff" transform="translate(16 8) scale(2)"/><text x="100" y="49" font-family="sans-serif" font-size="24" font-weight="700" fill="#f8fafc">${xmlName}</text></svg>\n`,
    }, {
      path: "preview.svg",
      mediaType: "image/svg+xml",
      content: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" rx="24" fill="#111827"/><rect x="28" y="28" width="584" height="304" rx="18" fill="#1e293b" stroke="#334155"/><circle cx="88" cy="88" r="28" fill="#0e9fbe"/><path d="${selectedIcon.path}" fill="#fff" transform="translate(64 64) scale(2)"/><text x="132" y="84" font-family="sans-serif" font-size="24" font-weight="700" fill="#f8fafc">${xmlName}</text><text x="60" y="164" font-family="sans-serif" font-size="16" fill="#cbd5e1">${xmlName}</text><rect x="60" y="202" width="156" height="42" rx="9" fill="#0e9fbe"/><text x="82" y="229" font-family="sans-serif" font-size="15" fill="white">Example action</text></svg>\n`,
    }] : []),
  ];
  const filename = `${slug}.atlas-plugin.json`;
  const plugin = {
    id,
    name,
    nameI18n: localizedName,
    version,
    description,
    descriptionI18n: localizedDescription,
    icon: iconAsset,
    logo: selectedPng ? iconAsset : "logo.svg",
    preview: selectedPng ? iconAsset : "preview.svg",
    dependencies: [],
    extensionPoints: [],
    provides: capabilities,
  };
  const installPackage = {
    kind: "atlas.runtime.plugin.install-package",
    filename,
    plugin,
    files: pluginFiles,
  };
  const repository = {
    kind: "atlas.plugin.repository",
    atlas: { type: "plugin-repository", schemaVersion: 1 },
    name: `${name} Repository`,
    version: "1",
    plugins: [{
      id,
      atlas: { type: "plugin", schemaVersion: 1 },
      name,
      nameI18n: localizedName,
      version,
      description,
      descriptionI18n: localizedDescription,
      icon: `./plugins/${slug}/${iconAsset}`,
      logo: `./plugins/${slug}/${selectedPng ? iconAsset : "logo.svg"}`,
      preview: `./plugins/${slug}/${selectedPng ? iconAsset : "preview.svg"}`,
      entry,
      package: `./plugins/${slug}/${filename}`,
      manifest: `./plugins/${slug}/atlas-plugin.json`,
      capabilities,
      compatibility: { atlas: ">=0.1.0", host: ["administration-local"] },
    }],
  };

  return { filename, installPackage, manifest, pluginFiles, repository, documentation };
}

function generatePluginDocumentation({ id, name, description, version, entry, capabilities, icon, files, language }) {
  const copy = {
    de: {
      details: "Plugin-Details", id: "Plugin-ID", version: "Version", entry: "Einstiegspunkt", icon: "Icon",
      capabilities: "Deklarierte Fähigkeiten", none: "Keine zusätzlichen Fähigkeiten deklariert.", files: "Enthaltene Dateien",
      install: "Installation in ATLAS", installSteps: [
        "Öffne ATLAS Administration und den Plugin-Manager.",
        "Importiere die heruntergeladene `.atlas-plugin.json`-Paketdatei.",
        "Prüfe die Metadaten und Fähigkeiten, bevor du das Plugin aktivierst.",
      ],
      publish: "Veröffentlichung über ein Repository", publishText: "Lege das Paket und die zugehörigen Plugin-Dateien im Repository an den Pfaden ab, die in `repository.json` angegeben sind. Prüfe anschließend Paket- und Manifest-URLs im Plugin-Manager, bevor du das Repository veröffentlichst.",
      maintain: "Weiterentwicklung", maintainText: "Passe `index.html`, `styles.css` und `app.js` an. Aktualisiere bei einer Veröffentlichung die Plugin-Version in Manifest, Paket und Repository-Katalog gemeinsam.",
      generated: "Diese Dokumentation wurde aus den Angaben im ATLAS Plugin-Generator erstellt.",
    },
    en: {
      details: "Plugin details", id: "Plugin ID", version: "Version", entry: "Entry point", icon: "Icon",
      capabilities: "Declared capabilities", none: "No additional capabilities declared.", files: "Included files",
      install: "Install in ATLAS", installSteps: [
        "Open the Plugin Manager in ATLAS Administration.",
        "Import the downloaded `.atlas-plugin.json` package file.",
        "Review the metadata and capabilities before activating the plugin.",
      ],
      publish: "Publish through a repository", publishText: "Place the package and its plugin files at the paths referenced by `repository.json`. Then verify the package and manifest URLs in the Plugin Manager before publishing the repository.",
      maintain: "Development", maintainText: "Customize `index.html`, `styles.css` and `app.js`. When publishing a release, update the plugin version in the manifest, package and repository catalog together.",
      generated: "This documentation was generated from the details entered in the ATLAS Plugin Generator.",
    },
    fr: {
      details: "Détails du plugin", id: "Identifiant du plugin", version: "Version", entry: "Point d’entrée", icon: "Icône",
      capabilities: "Capacités déclarées", none: "Aucune capacité supplémentaire déclarée.", files: "Fichiers inclus",
      install: "Installation dans ATLAS", installSteps: [
        "Ouvrez le gestionnaire de plugins dans l’administration ATLAS.",
        "Importez le fichier de paquet `.atlas-plugin.json` téléchargé.",
        "Vérifiez les métadonnées et les capacités avant d’activer le plugin.",
      ],
      publish: "Publication dans un dépôt", publishText: "Placez le paquet et ses fichiers aux chemins indiqués dans `repository.json`. Vérifiez ensuite les URL du paquet et du manifeste dans le gestionnaire de plugins avant de publier le dépôt.",
      maintain: "Développement", maintainText: "Personnalisez `index.html`, `styles.css` et `app.js`. Lors d’une publication, mettez à jour ensemble la version du plugin dans le manifeste, le paquet et le catalogue du dépôt.",
      generated: "Cette documentation a été générée à partir des informations saisies dans le générateur de plugins ATLAS.",
    },
  }[language] ?? {
    details: "Plugin details", id: "Plugin ID", version: "Version", entry: "Entry point", icon: "Icon",
    capabilities: "Declared capabilities", none: "No additional capabilities declared.", files: "Included files",
    install: "Install in ATLAS", installSteps: ["Open the Plugin Manager in ATLAS Administration.", "Import the downloaded `.atlas-plugin.json` package file.", "Review the metadata and capabilities before activating the plugin."],
    publish: "Publish through a repository", publishText: "Place the package and its plugin files at the paths referenced by `repository.json`. Verify the package and manifest URLs before publishing the repository.",
    maintain: "Development", maintainText: "Customize `index.html`, `styles.css` and `app.js`. Keep the version in the manifest, package and repository catalog in sync.",
    generated: "Generated from the ATLAS Plugin Generator.",
  };
  const tableCell = value => String(value ?? "").replaceAll("|", "\\|").replaceAll("\n", " ");
  const capabilityList = capabilities.length ? capabilities.map(value => `- \`${value}\``).join("\n") : copy.none;
  return [
    `# ${name}`,
    "",
    description,
    "",
    copy.generated,
    "",
    `## ${copy.details}`,
    "",
    `| ${copy.id} | ${copy.version} | ${copy.entry} | ${copy.icon} |`,
    "| --- | --- | --- | --- |",
    `| \`${tableCell(id)}\` | \`${tableCell(version)}\` | \`${tableCell(entry)}\` | \`${tableCell(icon)}\` |`,
    "",
    `## ${copy.capabilities}`,
    "",
    capabilityList,
    "",
    `## ${copy.files}`,
    "",
    ...files.map(file => `- \`${file}\``),
    "",
    `## ${copy.install}`,
    "",
    ...copy.installSteps.map((step, index) => `${index + 1}. ${step}`),
    "",
    `## ${copy.publish}`,
    "",
    copy.publishText,
    "",
    `## ${copy.maintain}`,
    "",
    copy.maintainText,
    "",
  ].join("\n");
}

function escapePluginHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function escapePluginXml(value) {
  return escapePluginHtml(value);
}

function renderPluginGeneratorPreview() {
  const output = buildPluginGeneratorOutput();
  const valid = Boolean(output);
  downloadPluginGeneratorPackage.disabled = !valid;
  downloadPluginGeneratorCatalog.disabled = !valid;
  downloadPluginGeneratorDocumentation.disabled = !valid;
  pluginGeneratorStatus.textContent = t(valid ? "message.pluginGeneratorReady" : "message.pluginGeneratorInvalid");
  pluginGeneratorPreview.textContent = valid
    ? JSON.stringify({ manifest: output.manifest, installPackage: output.installPackage, repository: output.repository }, null, 2)
    : "";
  return output;
}

async function loadMdiIconCatalog() {
  if (mdiIconCatalog) return mdiIconCatalog;
  if (!mdiIconCatalogPromise) {
    mdiIconCatalogPromise = fetch("examples/admin-demo/mdi-icons.json")
      .then(response => {
        if (!response.ok) throw new Error(`MDI catalog request failed (${response.status}).`);
        return response.json();
      })
      .then(data => {
        mdiIconCatalog = data;
        return data;
      });
  }
  return mdiIconCatalogPromise;
}

function renderMdiIconPicker() {
  const selected = mdiIconCatalog?.icons.find(icon => icon.name === selectedMdiIconName);
  pluginGeneratorIconSelection.replaceChildren();
  if (selected) {
    const preview = createMdiIconElement(selected.path);
    const label = document.createElement("span");
    label.textContent = `mdi:${selected.name}`;
    pluginGeneratorIconSelection.append(preview, label);
  }

  const query = pluginGeneratorIconSearch.value.trim().toLowerCase();
  const matches = query
    ? mdiIconCatalog.icons
      .map(icon => ({ icon, rank: icon.name.startsWith(query) ? 0 : icon.name.includes(query) ? 1 : 2 }))
      .filter(({ icon, rank }) => rank < 2 || icon.aliases.some(alias => alias.toLowerCase().includes(query)) || icon.tags.some(tag => tag.toLowerCase().includes(query)))
      .sort((a, b) => a.rank - b.rank || a.icon.name.localeCompare(b.icon.name))
      .slice(0, 24)
      .map(({ icon }) => icon)
    : [];
  pluginGeneratorIconResults.replaceChildren();
  for (const icon of matches) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "mdi-picker-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-pressed", String(icon.name === selectedMdiIconName));
    option.append(createMdiIconElement(icon.path));
    const label = document.createElement("span");
    label.textContent = icon.name;
    option.append(label);
    option.addEventListener("click", () => {
      selectedMdiIconName = icon.name;
      pluginGeneratorIconSearch.value = icon.name;
      renderMdiIconPicker();
      renderPluginGeneratorPreview();
    });
    pluginGeneratorIconResults.append(option);
  }
  if (query && matches.length === 0) {
    pluginGeneratorIconResults.textContent = t("message.generatorIconNoResults");
  }
}

function createMdiIconElement(path) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const pathElement = document.createElementNS("http://www.w3.org/2000/svg", "path");
  pathElement.setAttribute("d", path);
  svg.append(pathElement);
  return svg;
}

async function openPluginGeneratorDialog() {
  pluginGeneratorDialog.showModal();
  renderPluginGeneratorIconSource();
  pluginGeneratorIconResults.textContent = t("message.generatorIconLoading");
  try {
    await loadMdiIconCatalog();
    renderMdiIconPicker();
    renderPluginGeneratorPreview();
  } catch {
    pluginGeneratorIconResults.textContent = t("message.generatorIconLoadFailed");
  }
}

function renderPluginGeneratorIconSource() {
  const source = document.querySelector('input[name="plugin-generator-icon-source"]:checked')?.value ?? "mdi";
  pluginGeneratorMdiPicker.hidden = source !== "mdi";
  pluginGeneratorPngPicker.hidden = source !== "png";
  if (source === "png") {
    renderPluginGeneratorPngPreview();
  }
  renderPluginGeneratorPreview();
}

function renderPluginGeneratorPngPreview() {
  pluginGeneratorPngPreview.replaceChildren();
  if (!selectedPluginIconPng) return;
  const image = document.createElement("img");
  image.src = selectedPluginIconPng;
  image.alt = "";
  image.width = 32;
  image.height = 32;
  image.style.objectFit = "contain";
  const label = document.createElement("span");
  label.textContent = pluginGeneratorIconFile.files?.[0]?.name ?? "icon.png";
  pluginGeneratorPngPreview.append(image, label);
}

async function readPluginGeneratorPng() {
  const file = pluginGeneratorIconFile.files?.[0];
  selectedPluginIconPng = undefined;
  if (!file) {
    renderPluginGeneratorPngPreview();
    renderPluginGeneratorPreview();
    return;
  }
  const signature = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const validPng = signature.length === 8
    && signature[0] === 0x89 && signature[1] === 0x50 && signature[2] === 0x4e && signature[3] === 0x47
    && signature[4] === 0x0d && signature[5] === 0x0a && signature[6] === 0x1a && signature[7] === 0x0a;
  if (!validPng || file.size > 512 * 1024) {
    renderPluginGeneratorPngPreview();
    renderPluginGeneratorPreview();
    pluginGeneratorStatus.textContent = t("message.generatorPngInvalid");
    return;
  }
  selectedPluginIconPng = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(typeof reader.result === "string" ? reader.result : undefined), { once: true });
    reader.addEventListener("error", reject, { once: true });
    reader.readAsDataURL(file);
  });
  renderPluginGeneratorPngPreview();
  renderPluginGeneratorPreview();
}

function downloadGeneratedPluginPackage() {
  const output = renderPluginGeneratorPreview();
  if (!output) return;
  downloadTextFile(output.filename, `${JSON.stringify(output.installPackage, null, 2)}\n`, "application/json");
}

function downloadGeneratedPluginCatalog() {
  const output = renderPluginGeneratorPreview();
  if (!output) return;
  downloadTextFile("repository.json", `${JSON.stringify(output.repository, null, 2)}\n`, "application/json");
  pluginGeneratorStatus.textContent = t("message.pluginGeneratorCatalogDownloaded");
}

function downloadGeneratedPluginDocumentation() {
  const output = renderPluginGeneratorPreview();
  if (!output) return;
  const slug = output.manifest.id.split(".").at(-1).replace(/[^a-z0-9-]/g, "-");
  downloadTextFile(`${slug}-README.md`, output.documentation, "text/markdown;charset=utf-8");
  pluginGeneratorStatus.textContent = t("message.pluginGeneratorDocumentationDownloaded");
}

function createSecretSummary(secrets) {
  return {
    tokenConfigured: Boolean(secrets.token?.trim()),
    translationApiKeyConfiguredByProvider: Object.fromEntries(
      Object.entries(secrets.translationApiKeys ?? {}).map(([provider, key]) => [provider, Boolean(key?.trim())]),
    ),
  };
}

async function createAdminSettingsExport() {
  const secrets = readAdminSecrets();
  const encryptedSecretText = hasAnyAdminSecret(secrets) ? await encryptAdminSecrets(secrets) : "";
  const encryptedSecrets = encryptedSecretText ? JSON.parse(encryptedSecretText) : undefined;
  return {
    kind: "atlas.administration.settings",
    version: 1,
    exportedAt: new Date().toISOString(),
    encryption: {
      secrets: encryptedSecrets
        ? "aes-gcm-browser-local-admin-key"
        : "none",
      deviceBinding: currentAdminDeviceBinding
        ? {
            version: currentAdminDeviceBinding.version,
            fingerprint: currentAdminDeviceBinding.bindingFingerprint,
            source: currentAdminDeviceBinding.source,
          }
        : undefined,
      note: "Encrypted secrets can be restored by the same browser profile while the local Admin encryption key and Atlas Admin instance binding match.",
    },
    settings: {
      language: currentLanguage,
      url: homeAssistantUrl.value.trim(),
      editorStartMode: normalizeEditorStartMode(editorStartMode.value),
      translationProvider: currentTranslationProvider(),
      translationApiEndpoint: defaultTranslationApiEndpoint,
      parcelProviders: readParcelProviderSettings(),
      fileStudioAccess: readFileStudioAccessSettings(),
      rememberToken: rememberAdminToken.checked,
      autoConnectEditor: autoConnectEditor.checked,
    },
    plugins: {
      activePluginIds: [...activePluginIds],
      importedPluginDescriptors,
    },
    secretSummary: createSecretSummary(secrets),
    ...(encryptedSecrets ? { encryptedSecrets } : {}),
  };
}

async function exportAdministrationSettings() {
  persistConfiguration();
  const settingsExport = await createAdminSettingsExport();
  downloadTextFile(
    "atlas-admin-settings.json",
    JSON.stringify(settingsExport, null, 2),
    "application/json",
  );
  adminSaveState.textContent = t("message.settingsExported");
}

function createEditorConnectionHandoff() {
  const provider = currentTranslationProvider();
  const translationApiKeyConfiguredByProvider = createTranslationApiKeyConfiguredByProvider();
  return {
    type: "atlas.admin.connection.v1",
    url: homeAssistantUrl.value.trim(),
    token: homeAssistantToken.value,
    autoConnect: autoConnectEditor.checked,
    editorStartMode: normalizeEditorStartMode(editorStartMode.value),
    translationProvider: provider,
    translationApiEndpoint: defaultTranslationApiEndpoint,
    translationApiKeyConfigured: translationApiKeyConfiguredByProvider[provider] === true,
    translationApiKeyConfiguredByProvider,
    parcelProviders: readParcelProviderSettings(),
    sentAt: new Date().toISOString(),
  };
}

function postEditorConnectionHandoff(editorWindow) {
  if (!editorWindow) {
    return false;
  }

  editorWindow.postMessage(createEditorConnectionHandoff(), editorOrigin);
  return true;
}

function openEditorWithConnectionHandoff() {
  persistConfiguration();
  adminSaveState.textContent = homeAssistantToken.value
    ? t("message.editorOpened")
    : t("message.editorOpenedWithoutToken");
  window.location.assign(createHubNavigationUrl());
}

function createEditorNavigationUrl() {
  const search = new URLSearchParams();
  search.set("atlasAdminHandoff", "1");
  search.set("theme", currentThemePreference);
  search.set("language", currentLanguage);
  return createPortNavigationUrl(4174, "/", search.toString(), `${editorOrigin}/?${search.toString()}`);
}

function createHubNavigationUrl() {
  if (isAppRouteSurface()) {
    return createAppRouteNavigationUrl("/hub", createThemeSearch());
  }
  return appendThemeSearch(lastAppRuntime?.urls?.hub) || createPortNavigationUrl(4176, "/hub", createThemeSearch());
}

function createPluginNavigationUrl(plugin) {
  const entry = typeof plugin?.entry === "string" ? plugin.entry.trim() : "";
  if (plugin.id === HomeAssistantCardEditorPluginId || entry === "editor") {
    return createEditorNavigationUrl();
  }
  if (plugin.id === FileStudioPluginId) {
    return appendThemeSearch(createAppRouteNavigationUrl("/plugin-assets/file-studio/index.html"));
  }
  if (plugin.id === AutomationExporterPluginId) {
    return appendThemeSearch(createAppRouteNavigationUrl("/plugin-assets/automation-exporter-editor/index.html"));
  }
  if (plugin.id === TerminalPluginId) {
    return appendThemeSearch(createAppRouteNavigationUrl("/plugin-assets/terminal/index.html"));
  }
  if (entry === "admin") {
    return appendThemeSearch(lastAppRuntime?.urls?.admin) || createPortNavigationUrl(4175, "/", createThemeSearch());
  }
  if (!entry) {
    return "";
  }

  if (isAppRouteSurface() && !/^[a-z][a-z0-9+.-]*:/i.test(entry) && !entry.startsWith('//')) {
    return appendThemeSearch(createAppRouteNavigationUrl(entry));
  }

  try {
    const appUrl = new URL(lastAppRuntime?.urls?.app ?? createPortNavigationUrl(4176, "/"), window.location.href);
    appUrl.pathname = "/";
    appUrl.search = "";
    appUrl.hash = "";
    const pluginUrl = new URL(entry.replace(/^\/+/, ""), appUrl);
    pluginUrl.searchParams.set("theme", currentThemePreference);
    pluginUrl.searchParams.set("language", currentLanguage);
    return pluginUrl.toString();
  } catch {
    return "";
  }
}

function createPluginPanelIframeUrl(plugin) {
  return sidebarPluginUrl({ runtimeUrl: isAppRouteSurface() ? createAppRouteNavigationUrl('/') : createPortNavigationUrl(4176, '/'), pluginId: plugin?.id,
    addonSlug: document.querySelector('#sidebar-addon-slug')?.value || inferSidebarAddon(window),
    language: currentLanguage, theme: currentThemePreference });
}

function createPluginSidebarIcon(plugin) {
  if (plugin.id === HomeAssistantCardEditorPluginId) return "mdi:view-dashboard-edit";
  if (plugin.id === FileStudioPluginId) return "mdi:file-document-edit";
  if (plugin.id === TerminalPluginId) return "mdi:console";
  return "mdi:puzzle";
}

function openSidebarPluginEntryDialog() {
  renderSidebarPluginEntries();
  if (typeof sidebarPluginDialog.showModal === "function") {
    sidebarPluginDialog.showModal();
  } else {
    sidebarPluginDialog.setAttribute("open", "");
  }
}

function shouldOpenSidebarPluginEntryDialog() {
  try {
    const url = new URL(window.location.href);
    return url.searchParams.get("sidebar") === "plugins"
      || url.searchParams.get("dialog") === "plugin-sidebar"
      || url.hash === "#plugin-sidebar";
  } catch {
    return false;
  }
}

function closeSidebarPluginEntryDialog() {
  sidebarPluginDialog.close?.();
  sidebarPluginDialog.removeAttribute("open");
}

function renderSidebarPluginEntries() {
  sidebarPluginList.replaceChildren();
  const plugins = currentPluginDescriptors()
    .slice()
    .sort((left, right) => (left.order ?? 999) - (right.order ?? 999) || localizedPluginText(left, "name", left.id).localeCompare(localizedPluginText(right, "name", right.id)));

  for (const plugin of plugins) {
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
  const action = document.createElement("button");
  const name = localizedPluginText(plugin, "name", plugin.id);
  const url = createPluginPanelIframeUrl(plugin);
  const panelIframeUrl = url;
  const icon = createPluginSidebarIcon(plugin);
  const panelId = createPanelIframeId(plugin, name);
  const panelIframeYaml = panelIframeUrl ? createPanelIframeYaml({ panelId, name, url: panelIframeUrl, icon }) : "";
  const status = activePluginIds.has(plugin.id) ? t("text.pluginStatusActive") : translatePluginStatus(plugin.status);

  card.className = "sidebar-plugin-card";
  title.className = "sidebar-plugin-title";
  meta.className = "sidebar-plugin-meta";
  yamlLabel.className = "sidebar-plugin-yaml-label";
  yaml.className = "sidebar-plugin-yaml";
  title.textContent = name;
  meta.append(
    createTextLine(`${status} · ${plugin.version}`),
    createTextLine(url || t("message.sidebarPluginUnavailable")),
    createTextLine(icon),
  );
  yamlLabel.textContent = t("label.sidebarYaml");
  yamlCode.textContent = panelIframeYaml;
  yaml.append(yamlCode);
  action.type = "button";
  action.className = "accent";
  action.textContent = t("button.prepareSidebarPlugin");
  action.disabled = !url;
  action.addEventListener("click", () => copySidebarPluginEntry({ name, url, icon, panelId, panelIframeYaml }));

  body.append(title, meta);
  if (panelIframeYaml) {
    body.append(yamlLabel, yaml);
  }
  card.append(body, action);
  return card;
}

function createTextLine(text) {
  const line = document.createElement("span");
  line.textContent = text;
  return line;
}

async function copySidebarPluginEntry({ name, url, icon, panelId, panelIframeYaml }) {
  const text = panelIframeYaml || createPanelIframeYaml({ panelId, name, url, icon });

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const fallback = document.createElement("textarea");
    fallback.value = text;
    fallback.className = "visually-hidden";
    document.body.append(fallback);
    fallback.select();
    document.execCommand("copy");
    fallback.remove();
  }

  adminSaveState.textContent = t("message.sidebarPluginCopied", { name });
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

function createThemeSearch() {
  const search = new URLSearchParams();
  search.set("theme", currentThemePreference);
  search.set("language", currentLanguage);
  return search.toString();
}

function appendThemeSearch(value) {
  if (!value) return undefined;
  try {
    const url = new URL(value, window.location.href);
    url.searchParams.set("theme", currentThemePreference);
    url.searchParams.set("language", currentLanguage);
    return url.toString();
  } catch {
    return value;
  }
}

function createPortOrigin(port) {
  try {
    const url = new URL(window.location.href);
    url.port = String(port);
    url.pathname = "/";
    url.search = "";
    url.hash = "";
    return url.origin;
  } catch {
    return "";
  }
}

function createPortNavigationUrl(port, pathname = "/", search = "", fallback = "") {
  try {
    const navigationUrl = new URL(window.location.href);
    navigationUrl.port = String(port);
    navigationUrl.pathname = pathname;
    navigationUrl.search = search;
    navigationUrl.hash = "";
    return navigationUrl.toString();
  } catch {
    return fallback;
  }
}

function createAppRuntimeApiUrl() {
  if (isAppRouteSurface()) {
    return createAppRouteNavigationUrl("/app");
  }
  return createPortNavigationUrl(4176, "/app");
}

function createAdminApiUrl(path) {
  return isAppRouteSurface()
    ? createAppRouteNavigationUrl(path)
    : createPortNavigationUrl(4176, `/${String(path).replace(/^\/+/, "")}`);
}

function isAppRouteSurface() {
  try {
    const url = new URL(window.location.href);
    return url.port === "4176"
      || /\/(?:editor|admin|hub)\/?$/.test(url.pathname)
      || url.pathname.includes("/api/hassio_ingress/")
      || url.pathname.includes("/ingress/");
  } catch {
    return false;
  }
}

function createAppRouteNavigationUrl(pathname, search = "") {
  try {
    const url = new URL(window.location.href);
    const knownRoutes = ["/admin", "/admin/", "/editor", "/editor/", "/hub", "/hub/"];
    const route = knownRoutes.find(candidate => url.pathname === candidate || url.pathname.endsWith(candidate));
    const routeIndex = route ? url.pathname.lastIndexOf(route) : -1;
    const basePath = routeIndex >= 0 ? url.pathname.slice(0, routeIndex) : "";
    url.pathname = `${basePath}/${String(pathname).replace(/^\/+/, "")}`.replace(/\/{2,}/g, "/");
    url.search = search;
    url.hash = "";
    return url.toString();
  } catch {
    return pathname;
  }
}

function receiveEditorReady(event) {
  const allowedOrigin = isAppRouteSurface() ? window.location.origin : editorOrigin;
  if (event.origin !== allowedOrigin || event.data?.type !== "atlas.editor.ready.v1") {
    return;
  }

  lastEditorWindow = event.source;
  adminSaveState.textContent = t("message.editorReady");
  postEditorConnectionHandoff(lastEditorWindow);
}

function handlePluginAction(action, plugin) {
  const pluginName = localizedPluginText(plugin, "name", plugin.id);
  if (action === "activate") {
    activePluginIds.add(plugin.id);
    persistPluginState();
    adminSaveState.textContent = t("message.pluginActivated", { name: pluginName });
    renderAdministration();
    return;
  }

  if (action === "deactivate") {
    activePluginIds.delete(plugin.id);
    persistPluginState();
    adminSaveState.textContent = t("message.pluginDeactivated", { name: pluginName });
    renderAdministration();
    return;
  }

  if (action === "export-package") {
    const pluginPackage = createPluginInstallPackage(plugin);
    downloadTextFile(pluginPackage.filename, JSON.stringify(pluginPackage, null, 2), "application/json");
    adminSaveState.textContent = t("message.pluginPackageExported", { name: pluginName });
    return;
  }

  adminSaveState.textContent = t("message.pluginInspected", {
    name: pluginName,
    points: plugin.extensionPoints.length,
    capabilities: plugin.provides.length,
  });
}

function createPluginInstallPackage(plugin) {
  if (plugin.id === HomeAssistantCardEditorPluginId) {
    return createHomeAssistantCardEditorPluginInstallPackage();
  }

  if (plugin.id === FileStudioPluginId) {
    return createFileStudioPluginInstallPackage();
  }

  return createRuntimePluginInstallPackage({ plugin });
}

function removeImportedPluginPackage(plugin) {
  if (!isImportedPlugin(plugin.id)) {
    return;
  }
  void (async () => {
    const settingsChoice = await choosePluginUninstallSettings(plugin);
    if (!settingsChoice) return;
    try {
      await uninstallPluginFromServer(plugin.id);
      const settingsDeleted = settingsChoice !== "delete" || await removePluginLocalSettings(plugin.id);
      importedPluginDescriptors = importedPluginDescriptors.filter(entry => entry.id !== plugin.id);
      activePluginIds.delete(plugin.id);
      persistImportedPlugins();
      persistPluginState();
      serverCatalogPluginIds?.delete(plugin.id);
      renderAdministration();
      adminSaveState.textContent = settingsDeleted
        ? t("message.pluginPackageRemoved", { name: localizedPluginText(plugin, "name", plugin.id) })
        : t("message.pluginSettingsDeletePartial");
    } catch {
      adminSaveState.textContent = t("message.pluginPackageImportFailed");
    }
  })();
}

async function uninstallManagedPlugin(plugin) {
  if (plugin.id === HomeAssistantCardEditorPluginId) return;
  const settingsChoice = await choosePluginUninstallSettings(plugin);
  if (!settingsChoice) return;
  try {
    await uninstallPluginFromServer(plugin.id);
    const settingsDeleted = settingsChoice !== "delete" || await removePluginLocalSettings(plugin.id);
    importedPluginDescriptors = importedPluginDescriptors.filter(entry => entry.id !== plugin.id);
    activePluginIds.delete(plugin.id);
    persistImportedPlugins();
    persistPluginState();
    serverCatalogPluginIds?.delete(plugin.id);
    renderPluginRepositoryPreview();
    renderAdministration();
    adminSaveState.textContent = settingsDeleted
      ? t("message.pluginPackageRemoved", { name: localizedPluginText(plugin, "name", plugin.id) })
      : t("message.pluginSettingsDeletePartial");
  } catch {
    adminSaveState.textContent = t("message.pluginPackageImportFailed");
  }
}

async function importSelectedPluginPackage() {
  const file = pluginPackageFile.files?.[0];
  if (!file) {
    return;
  }

  try {
    const installPackage = parseRuntimePluginInstallPackage(await file.text());
    const plugin = installPackage.plugin;
    const existing = currentPluginDescriptors().find(entry => entry.id === plugin.id);

    if (existing) {
      await pluginRecoveryUi.replace(installPackage);
      return;
    }

    await persistPluginPackageOnServer(installPackage);

    const manifestFile = installPackage.files.find(entry => entry.path === "atlas-plugin.json");
    let manifest = {};
    try {
      manifest = manifestFile ? JSON.parse(manifestFile.content) : {};
    } catch {
      manifest = {};
    }
    const slug = plugin.id.split(".").at(-1).toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const assetUrl = assetPath => typeof assetPath === "string" && assetPath.trim()
      ? createAppRouteNavigationUrl(`/plugin-assets/${encodeURIComponent(slug)}/${assetPath.split("/").map(encodeURIComponent).join("/")}`)
      : "";
    importedPluginDescriptors = [...importedPluginDescriptors, {
      ...plugin,
      source: "package",
      capabilities: plugin.provides ?? [],
      slug,
      entry: typeof manifest.entry === "string" ? manifest.entry : "",
      iconUrl: assetUrl(plugin.icon ?? manifest.icon),
      logoUrl: assetUrl(plugin.logo ?? manifest.logo),
      previewUrl: assetUrl(plugin.preview ?? manifest.preview),
    }];
    selectedPluginManagerTab = plugin.id;
    persistImportedPlugins();
    renderAdministration();
    adminSaveState.textContent = t("message.pluginPackageImported", { name: localizedPluginText(plugin, "name", plugin.id) });
  } catch (error) {
    const message = `${t("message.pluginPackageImportFailed")} ${error instanceof Error ? error.message : String(error)}`;
    adminSaveState.textContent = message;
    pluginUpdateSummary.textContent = message;
  } finally {
    pluginPackageFile.value = "";
  }
}

function renderAdministration() {
  const view = createRuntimePluginAdministrationView({
    plugins: currentPluginDescriptors(),
    activePluginIds: [...activePluginIds],
  });
  pluginSummary.textContent = t("message.pluginSummary", view.summary);
  if (pluginManagerSummary) pluginManagerSummary.textContent = pluginSummary.textContent;
  policySummary.textContent = t("message.policySummary", {
    url: homeAssistantUrl.value.trim() || "-",
    websocket: currentWebSocketPath(),
  });
  renderAppReleaseReadiness();
  pluginList.replaceChildren();

  const pluginIds = new Set(view.plugins.map(plugin => plugin.id));
  if (previousPluginManagerIds) {
    const addedPlugin = view.plugins.find(plugin => !previousPluginManagerIds.has(plugin.id));
    if (addedPlugin) selectedPluginManagerTab = addedPlugin.id;
  }
  previousPluginManagerIds = pluginIds;
  if (!pluginIds.has(selectedPluginManagerTab)) {
    selectedPluginManagerTab = view.plugins[0]?.id ?? "";
  }
  pluginManagerTabs.replaceChildren();
  pluginManagerTabs.setAttribute("aria-label", currentLanguage === "de" ? "Installierte Plugins" : currentLanguage === "fr" ? "Plugins installés" : "Installed plugins");

  const createPluginTab = (id, label, availableVersion = "") => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "plugin-manager-tab";
    button.id = `plugin-tab-${pluginManagerTabs.children.length}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "plugin-list");
    button.setAttribute("aria-selected", String(selectedPluginManagerTab === id));
    button.tabIndex = selectedPluginManagerTab === id ? 0 : -1;
    button.append(document.createTextNode(label));
    if (availableVersion) {
      const badge = document.createElement("span");
      badge.className = "plugin-update-badge";
      badge.textContent = t("message.pluginTabUpdate", { version: availableVersion });
      button.append(badge);
      button.setAttribute("aria-label", `${label}, ${badge.textContent}`);
    }
    button.addEventListener("click", () => {
      selectedPluginManagerTab = id;
      renderAdministration();
      pluginManagerTabs.querySelector('[aria-selected="true"]')?.focus();
    });
    pluginManagerTabs.append(button);
  };

  for (const plugin of view.plugins) {
    const repositoryPlugin = repositoryPluginDescriptors.find(entry => entry.id === plugin.id);
    const updateState = repositoryPlugin
      ? repositoryPluginInstallState(repositoryPlugin)
      : undefined;
    createPluginTab(
      plugin.id,
      localizedPluginText(plugin, "name", plugin.id)
        .replace(/^ATLAS\s+/i, "")
        .replace(/\s+ATLAS$/i, ""),
      updateState?.updateAvailable ? repositoryPlugin.version || "-" : "",
    );
  }
  pluginManagerTabs.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const tabs = Array.from(pluginManagerTabs.querySelectorAll('[role="tab"]'));
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex < 0 || !tabs.length) return;
    event.preventDefault();
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? tabs.length - 1
        : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    tabs[nextIndex].click();
  };
  for (const [pluginIndex, plugin] of view.plugins.entries()) {
    const repositoryPlugin = repositoryPluginDescriptors.find(entry => entry.id === plugin.id);
    const updateState = repositoryPlugin
      ? repositoryPluginInstallState(repositoryPlugin)
      : undefined;
    const updateAvailable = Boolean(updateState?.updateAvailable);
    const item = document.createElement("article");
    const header = document.createElement("div");
    const media = document.createElement("div");
    const titleGroup = document.createElement("div");
    const title = document.createElement("h3");
    const description = document.createElement("p");
    const status = document.createElement("span");
    const details = document.createElement("div");
    const actions = document.createElement("div");
    const actionStatus = document.createElement("output");

    item.className = "plugin-card";
    item.id = `plugin-panel-${pluginIndex}`;
    item.setAttribute("role", "group");
    item.hidden = selectedPluginManagerTab !== plugin.id;
    header.className = "plugin-header";
    media.className = "plugin-media";
    status.className = "plugin-status";
    details.className = "plugin-details";
    actions.className = "action-grid";
    actionStatus.className = "plugin-action-status";
    actionStatus.setAttribute("aria-live", "polite");

    title.textContent = localizedPluginText(plugin, "name", plugin.id);
    description.textContent = localizedPluginText(plugin, "description", plugin.id);
    status.textContent = translatePluginStatus(plugin.status);
    const displayAssetUrl = resolvePluginDisplayAssetUrl(plugin, "logo")
      || resolvePluginDisplayAssetUrl(plugin, "icon");
    if (displayAssetUrl) {
      const image = document.createElement("img");
      image.src = displayAssetUrl;
      image.alt = "";
      media.append(image);
    }
    titleGroup.append(title, description);
    header.append(media, titleGroup, status);

    details.append(
      createDetail(t("label.version"), [plugin.version]),
      ...(updateAvailable ? [createDetail(t("label.availableVersion"), [repositoryPlugin.version || "-"])] : []),
      createDetail(t("label.logo"), [resolvePluginDisplayAssetUrl(plugin, "logo") || "-"]),
      createDetail(t("label.extensionPoints"), plugin.extensionPoints),
      createDetail(t("label.capabilities"), plugin.provides),
    );

    if (updateAvailable) {
      const updateButton = document.createElement("button");
      updateButton.type = "button";
      updateButton.className = "accent";
      updateButton.textContent = t("button.updateRepositoryPackage");
      updateButton.addEventListener("click", () => {
        void installRepositoryPluginPackage(repositoryPlugin, { button: updateButton, status: actionStatus });
      });
      actions.append(updateButton);
    }

    for (const action of plugin.actions) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = translatePluginAction(action);
      button.addEventListener("click", () => handlePluginAction(action, plugin));
      actions.append(button);
    }

    if (plugin.id !== HomeAssistantCardEditorPluginId) {
      const recoverButton = document.createElement("button");
      recoverButton.type = "button"; recoverButton.textContent = pluginRecoveryUi.label();
      recoverButton.addEventListener("click", () => void pluginRecoveryUi.restore(plugin.id));
      actions.append(recoverButton);
      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "secondary";
      removeButton.textContent = t("button.uninstallPlugin");
      removeButton.addEventListener("click", () => void uninstallManagedPlugin(plugin));
      actions.append(removeButton);
    }

    if (updateAvailable) actions.append(actionStatus);

    item.append(header, details, actions);
    pluginList.append(item);
  }

  if (!view.plugins.length) {
    const empty = document.createElement("p");
    empty.textContent = t("message.noInstalledPlugins");
    pluginList.append(empty);
  }

  const selectedTab = Array.from(pluginManagerTabs.querySelectorAll('[role="tab"]'))
    .find(tab => tab.getAttribute("aria-selected") === "true");
  if (selectedTab) pluginList.setAttribute("aria-labelledby", selectedTab.id);
}

function setLanguage(language) {
  currentLanguage = ["de", "en", "fr"].includes(language) ? language : "en";
  sharedPluginManagement?.labels();
  saveSharedLanguagePreference(currentLanguage);
  applyTranslations();
  renderParcelProviders();
  renderPluginRepositories();
  renderPluginRepositoryPreview();
  renderPersistedPluginUpdateStatus();
  renderAdministration();
  renderAppRuntimeStatus(lastAppRuntime);
  persistConfiguration();
}

let adminConnectionReady = false;
void initializeAdministration();

async function initializeAdministration() {
  restoreConfiguration();
  restoreThemePreference(currentThemePreference);
  if (!pluginRepositories.length) {
    restorePluginRepositories();
  }
  await restoreAdminDeviceBinding();
  await restoreEncryptedAdminSecretsCookie();
  await restoreServerConnectionSettings();
  adminConnectionReady = true;
  await loadServerPluginCatalog();
  restoreImportedPlugins();
  restorePluginState();
  sharedPluginManagement = createSharedPluginManagement({
    root: document.querySelector("#shared-plugin-management"),
    url: createAdminApiUrl("api/plugins/state"), language: () => currentLanguage,
    getState: () => ({ repositories: pluginRepositories, plugins: importedPluginDescriptors, activePluginIds: [...activePluginIds] }),
    applyState: state => {
      pluginRepositories = normalizeStoredPluginRepositories(state.repositories);
      const withAssets = plugin => {
        const installed = serverCatalogPlugins.get(plugin.id);
        return installed ? { ...plugin, iconUrl: installed.iconUrl, logoUrl: installed.logoUrl,
          previewUrl: installed.previewUrl, entry: installed.entryUrl } : plugin;
      };
      importedPluginDescriptors = state.plugins.map(withAssets);
      activePluginIds = new Set(state.activePluginIds);
      persistSharedPluginCatalogCookie();
      renderPluginRepositories(); renderAdministration();
      void loadPluginRepositoriesPreview();
      void loadServerPluginCatalog().then(() => {
        importedPluginDescriptors = importedPluginDescriptors.map(withAssets);
        renderAdministration();
      });
    },
  });
  await sharedPluginManagement.start();
  persistSharedPluginCatalogCookie();
  if (
    (rememberAdminToken.checked && homeAssistantToken.value.trim())
    || hasAnyTranslationApiKey(readTranslationApiKeys())
  ) {
    persistConfiguration();
  }
  applyTranslations();
  renderParcelProviders();
  renderPluginRepositories();
  renderPluginRepositoryPreview();
  renderPersistedPluginUpdateStatus();
  renderAdministration();
  pluginRepositoryStatus.textContent = t("message.pluginRepositoryEmpty");
  void loadPluginRepositoriesPreview();
  void loadAppRuntimeStatus();
  if (shouldOpenSidebarPluginEntryDialog()) {
    openSidebarPluginEntryDialog();
  }
}

for (const button of languageButtons) {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
}

for (const button of themeButtons) {
  button.addEventListener("click", () => setThemePreference(button.dataset.themeMode));
}

window.matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener("change", () => {
  if (currentThemePreference === "auto") {
    applyThemePreference();
  }
});

homeAssistantUrl.addEventListener("input", () => {
  renderAdministration();
  persistConfiguration();
});

for (const input of translationProviderInputs) {
  input.addEventListener("change", persistConfiguration);
}
for (const input of Object.values(translationApiKeyInputs)) {
  input?.addEventListener("input", persistConfiguration);
}

homeAssistantToken.addEventListener("input", () => {
  if (rememberAdminToken.checked) {
    persistConfiguration();
  }
});

editorStartMode.addEventListener("change", persistConfiguration);
allowAddonsPath.addEventListener("change", persistConfiguration);
for (const input of fileStudioPathAccessInputs) {
  input.addEventListener("change", () => {
    if (input.dataset.fileStudioPathAccess === "addons") {
      allowAddonsPath.checked = input.checked;
    }
    persistConfiguration();
  });
}

rememberAdminToken.addEventListener("change", () => {
  if (!rememberAdminToken.checked) {
    homeAssistantToken.value = "";
    autoConnectEditor.checked = false;
  }
  persistConfiguration();
});

autoConnectEditor.addEventListener("change", () => {
  if (autoConnectEditor.checked) {
    rememberAdminToken.checked = true;
    if (!homeAssistantToken.value.trim()) {
      adminSaveState.textContent = t("message.autoConnectNeedsToken");
    }
  }
  persistConfiguration();
});

window.addEventListener("message", receiveEditorReady);

saveAdminSettings.addEventListener("click", saveConnectionSettings);
refreshAppRuntime.addEventListener("click", () => {
  void loadAppRuntimeStatus();
});

exportAdminSettings.addEventListener("click", () => {
  void exportAdministrationSettings();
});

openCardEditor.addEventListener("click", openEditorWithConnectionHandoff);
openPluginManager?.addEventListener("click", () => pluginManagerDialog?.showModal());
closePluginManager?.addEventListener("click", () => pluginManagerDialog?.close());
openSidebarPluginDialog?.addEventListener("click", openSidebarPluginEntryDialog);
closeSidebarPluginDialog.addEventListener("click", closeSidebarPluginEntryDialog);
openPluginGenerator.addEventListener("click", openPluginGeneratorDialog);
closePluginGenerator.addEventListener("click", () => pluginGeneratorDialog.close());
pluginGeneratorIconSearch.addEventListener("input", renderMdiIconPicker);
pluginGeneratorIconSearch.addEventListener("focus", renderMdiIconPicker);
document.querySelectorAll('input[name="plugin-generator-icon-source"]').forEach(input => {
  input.addEventListener("change", renderPluginGeneratorIconSource);
});
pluginGeneratorIconFile.addEventListener("change", () => {
  void readPluginGeneratorPng().catch(() => {
    selectedPluginIconPng = undefined;
    renderPluginGeneratorPngPreview();
    renderPluginGeneratorPreview();
    pluginGeneratorStatus.textContent = t("message.generatorPngInvalid");
  });
});
for (const input of Object.values(pluginGeneratorInputs)) {
  input.addEventListener("input", () => {
    if (input === pluginGeneratorInputs.id) {
      const previousAutoPath = `/plugin-assets/${pluginGeneratorLastAutoSlug}/index.html`;
      if (pluginGeneratorInputs.entry.value === previousAutoPath) {
        const slug = input.value.trim().split(".").at(-1).replace(/[^a-z0-9-]/g, "-") || "example";
        pluginGeneratorInputs.entry.value = `/plugin-assets/${slug}/index.html`;
        pluginGeneratorLastAutoSlug = slug;
      }
    }
    renderPluginGeneratorPreview();
  });
}
downloadPluginGeneratorPackage.addEventListener("click", downloadGeneratedPluginPackage);
downloadPluginGeneratorCatalog.addEventListener("click", downloadGeneratedPluginCatalog);
downloadPluginGeneratorDocumentation.addEventListener("click", downloadGeneratedPluginDocumentation);
importPluginPackage.addEventListener("click", () => pluginPackageFile.click());
pluginPackageFile.addEventListener("change", importSelectedPluginPackage);
openPluginRepositoryDialog.addEventListener("click", openPluginRepositoryAddDialog);
pluginRepositoryUrl.addEventListener("input", () => {
  persistConfiguration();
});
pluginRepositoryUrl.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    void previewPluginRepositoryEntry();
  }
});
pluginRepositoryType.addEventListener("change", persistConfiguration);
addPluginRepository.addEventListener("click", addPluginRepositoryEntry);
previewPluginRepository.addEventListener("click", () => {
  void previewPluginRepositoryEntry();
});
closePluginRepositoryDialog.addEventListener("click", closePluginRepositoryAddDialog);
refreshPluginRepositories.addEventListener("click", () => {
  void loadPluginRepositoriesPreview();
});
refreshPluginUpdates.addEventListener("click", () => {
  void loadPluginRepositoriesPreview();
});

forgetAdminToken.addEventListener("click", () => {
  homeAssistantToken.value = "";
  rememberAdminToken.checked = false;
  autoConnectEditor.checked = false;
  persistConfiguration();
  adminSaveState.textContent = t("message.tokenForgotten");
});

const sidebarAddonInput = document.querySelector("#sidebar-addon-slug");
if (sidebarAddonInput) {
  sidebarAddonInput.value = inferSidebarAddon(window);
  sidebarAddonInput.addEventListener("input", () => renderSidebarPluginEntries());
}
