// Use HA's authenticated WebSocket API. Never read, persist or forward HA tokens.
const locales = {
  de: { loading: 'ATLAS-Sitzung wird hergestellt …', error: 'ATLAS konnte nicht geöffnet werden. Prüfe, ob die App läuft und dein Benutzer darauf zugreifen darf. Starte diesen Link als Webseiten-Dashboard innerhalb von Home Assistant.', retry: 'Erneut versuchen', open: 'ATLAS öffnen' },
  en: { loading: 'Establishing the ATLAS session…', error: 'Could not open ATLAS. Check that the app is running and your user may access it. Open this link as a Webpage dashboard inside Home Assistant.', retry: 'Retry', open: 'Open ATLAS' },
  fr: { loading: 'Connexion à ATLAS…', error: 'Impossible d’ouvrir ATLAS. Vérifiez que l’application fonctionne et que votre utilisateur peut y accéder. Ouvrez ce lien dans un tableau de bord Page Web de Home Assistant.', retry: 'Réessayer', open: 'Ouvrir ATLAS' },
};

export function launchRequest(search) {
  const params = new URLSearchParams(search);
  const addon = params.get('addon') || '';
  const plugin = params.get('plugin') || '';
  if (!/^[a-z0-9][a-z0-9_-]{1,127}$/.test(addon) || !/^[a-z0-9][a-z0-9.-]{0,127}$/.test(plugin)) throw new Error('Invalid launch request');
  for (const key of params.keys()) if (!['addon', 'plugin', 'language', 'theme'].includes(key) || params.getAll(key).length !== 1) throw new Error('Invalid launch request');
  return { addon, plugin, language: Object.hasOwn(locales, params.get('language')) ? params.get('language') : 'en', theme: ['auto', 'light', 'dark'].includes(params.get('theme')) ? params.get('theme') : 'auto' };
}

export function pluginIngressTarget(info, request, origin) {
  // Only Supervisor-provided same-origin Ingress paths may receive a session.
  if (!/^\/api\/hassio_ingress\/[A-Za-z0-9_-]+\/?$/.test(info?.ingress_url || '')) throw new Error('Invalid Ingress path');
  if (info.state !== 'started') throw new Error('ATLAS is not started');
  const url = new URL(`${info.ingress_url.replace(/\/$/, '')}/launch/${encodeURIComponent(request.plugin)}`, origin);
  url.searchParams.set('language', request.language);
  url.searchParams.set('theme', request.theme);
  return url.href;
}

export async function establishIngress(hass, request, { origin, writeCookie, showFrame }) {
  const info = await hass.callWS({ type: 'supervisor/ingress/info', slug: request.addon });
  const target = pluginIngressTarget(info, request, origin);
  let session;
  async function createSession() {
    const result = await hass.callWS({ type: 'supervisor/ingress/session', slug: request.addon });
    if (!/^[A-Za-z0-9_-]+$/.test(result?.session || '')) throw new Error('Invalid Ingress session');
    session = result.session;
    writeCookie(`ingress_session=${session};path=/api/hassio_ingress/;SameSite=Strict${new URL(origin).protocol === 'https:' ? ';Secure' : ''}`);
  }
  await createSession();
  showFrame(target);
  return async () => {
    try { await hass.callWS({ type: 'supervisor/ingress/validate_session', session }); }
    catch { await createSession(); }
  };
}

function findHomeAssistant(windowObject) {
  let current = windowObject;
  for (let depth = 0; depth < 6; depth++) {
    try {
      const hass = current.document.querySelector('home-assistant')?.hass;
      if (typeof hass?.callWS === 'function') return hass;
      if (current.parent === current) break;
      current = current.parent;
    } catch { break; }
  }
  throw new Error('Open inside Home Assistant');
}

export function mountSidebar(windowObject, doc) {
  const status = doc.querySelector('#status');
  const main = doc.querySelector('main');
  const retry = doc.querySelector('#retry');
  const open = doc.querySelector('#open');
  const frame = doc.querySelector('iframe');
  let renew, timer, busy = false;
  const request = launchRequest(windowObject.location.search);
  const text = locales[request.language];
  doc.documentElement.lang = request.language;
  retry.textContent = text.retry; open.textContent = text.open;
  open.href = `/${request.addon}`;
  async function refresh() {
    if (!renew || busy) return;
    busy = true;
    try { await renew(); main.hidden = true; }
    catch { status.textContent = text.error; main.hidden = false; retry.hidden = false; open.hidden = false; }
    finally { busy = false; }
  }
  async function start() {
    if (busy) return;
    busy = true;
    windowObject.clearInterval(timer); renew = undefined;
    status.textContent = text.loading; main.hidden = false; retry.hidden = true; open.hidden = true;
    try {
      renew = await establishIngress(findHomeAssistant(windowObject), request, {
        origin: windowObject.location.origin,
        writeCookie: value => { doc.cookie = value; },
        showFrame: target => { frame.src = target; frame.hidden = false; main.hidden = true; },
      });
      timer = windowObject.setInterval(refresh, 240000);
    } catch { status.textContent = text.error; retry.hidden = false; open.hidden = false; }
    finally { busy = false; }
  }
  retry.addEventListener('click', start);
  doc.addEventListener('visibilitychange', () => { if (!doc.hidden) void refresh(); });
  windowObject.addEventListener('pagehide', () => { windowObject.clearInterval(timer); });
  windowObject.addEventListener('pageshow', event => {
    if (event.persisted && renew) {
      windowObject.clearInterval(timer);
      timer = windowObject.setInterval(refresh, 240000);
      void refresh();
    }
  });
  return start();
}

if (typeof document !== 'undefined' && document.querySelector('#status')) {
  try { void mountSidebar(window, document); }
  catch { document.querySelector('#status').textContent = locales.en.error; }
}
