const addonPattern = /^[a-z0-9][a-z0-9_-]{1,127}$/;
const pluginPattern = /^[a-z0-9][a-z0-9.-]{0,127}$/;

export function inferSidebarAddon(windowObject) {
  try {
    let current = windowObject.parent;
    for (let depth = 0; current && depth < 6; depth++) {
      const location = current.location;
      const path = location.pathname.split('/')[1];
      if (/^(?:[a-f0-9]{8}|local)_atlas$/.test(path)) return path;
      if (location.pathname === '/atlas_frontend/frontend/atlas-sidebar.html') {
        const addon = new URLSearchParams(location.search || '').get('addon') || '';
        if (addonPattern.test(addon)) return addon;
      }
      if (current.parent === current) break;
      current = current.parent;
    }
    return '';
  } catch { return ''; }
}

export function sidebarPluginUrl({ runtimeUrl, pluginId, addonSlug = '', language = 'en', theme = 'auto' }) {
  if (typeof pluginId !== 'string' || !pluginPattern.test(pluginId)) return '';
  const base = new URL(runtimeUrl);
  if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password) return '';
  const ingress = /^\/api\/hassio_ingress\/[^/]+\/?$/.test(base.pathname);
  let target;
  if (ingress) {
    if (!addonPattern.test(addonSlug)) return '';
    target = new URL('/atlas_frontend/frontend/atlas-sidebar.html', base.origin);
    target.searchParams.set('addon', addonSlug);
    target.searchParams.set('plugin', pluginId);
  } else {
    base.pathname = base.pathname.replace(/\/$/, '') + '/';
    base.search = ''; base.hash = '';
    target = new URL(`launch/${encodeURIComponent(pluginId)}`, base);
  }
  target.searchParams.set('language', ['de', 'en', 'fr'].includes(language) ? language : 'en');
  target.searchParams.set('theme', ['auto', 'light', 'dark'].includes(theme) ? theme : 'auto');
  return target.href;
}
