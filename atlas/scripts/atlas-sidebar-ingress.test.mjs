import assert from 'node:assert/strict';
import test from 'node:test';
import { sidebarPluginUrl, inferSidebarAddon } from '../examples/plugin-hub/sidebar-links.js';
import { launchRequest, pluginIngressTarget, establishIngress } from '../custom_components/atlas_frontend/frontend/atlas-sidebar.js';

const origin = 'https://ha.example';
const plugins = ['homeassistant-card-editor', 'file-studio', 'automation-exporter-editor', 'terminal', 'icon-library', 'icon-studio'];
const request = launchRequest('?addon=local_atlas&plugin=atlas.plugin.icon-library&language=de&theme=auto');

test('every sidebar plugin uses a stable HA URL without a stored Ingress prefix or port override', () => {
  for (const slug of plugins) {
    const url = new URL(sidebarPluginUrl({ runtimeUrl: `${origin}/api/hassio_ingress/old-session/`, addonSlug: 'local_atlas', pluginId: `atlas.plugin.${slug}`, language: 'fr', theme: 'dark' }));
    assert.equal(url.origin, origin);
    assert.equal(url.pathname, '/atlas_frontend/frontend/atlas-sidebar.html');
    assert.equal(url.searchParams.get('addon'), 'local_atlas');
    assert.equal(url.searchParams.get('plugin'), `atlas.plugin.${slug}`);
    assert.equal(url.searchParams.get('language'), 'fr');
    assert.equal(url.searchParams.get('theme'), 'dark');
    assert.ok(!url.href.includes('old-session'));
  }
});

test('standalone URLs retain mapped ports and reverse proxy prefixes for every plugin', () => {
  for (const slug of plugins) {
    const url = new URL(sidebarPluginUrl({ runtimeUrl: 'http://atlas.example:4195/proxy/atlas/', pluginId: `atlas.plugin.${slug}` }));
    assert.equal(url.port, '4195');
    assert.equal(url.pathname, `/proxy/atlas/launch/atlas.plugin.${slug}`);
  }
});

test('Ingress copies are disabled without an explicit or detected app slug', () => {
  assert.equal(sidebarPluginUrl({ runtimeUrl: `${origin}/api/hassio_ingress/current/`, pluginId: 'atlas.plugin.terminal' }), '');
  for (const pluginId of [undefined, null, '../admin', 'x/y', 'x?token=secret']) assert.equal(sidebarPluginUrl({ runtimeUrl: origin, pluginId }), '');
  assert.equal(inferSidebarAddon({ parent: { location: { pathname: '/a5967f93_atlas' } } }), 'a5967f93_atlas');
  assert.equal(inferSidebarAddon({ parent: { location: { pathname: '/local_atlas' } } }), 'local_atlas');
  assert.equal(inferSidebarAddon({ parent: { location: { pathname: '/atlas-icon-bibliothek/0' } } }), '');
  assert.equal(inferSidebarAddon({ parent: { location: { pathname: '/atlas_frontend/frontend/atlas-sidebar.html', search: '?addon=a5967f93_atlas' } } }), 'a5967f93_atlas');
  assert.equal(inferSidebarAddon({ parent: { location: { pathname: '/foreign.html', search: '?addon=untrusted' } } }), '');
});

test('reject injection, extra credentials, duplicate arguments and foreign Ingress targets', () => {
  for (const search of ['', '?addon=../bad&plugin=x', '?addon=local_atlas&plugin=x/y', '?addon=local_atlas&plugin=x&token=secret', '?addon=local_atlas&plugin=x&plugin=y']) assert.throws(() => launchRequest(search));
  for (const ingress_url of ['https://foreign.example/api/hassio_ingress/test', '//foreign.example/x', '/api/hassio_ingress/test/../bad', '/api/hassio_ingress/test?token=secret', '/api/hassio_ingress/test#bad']) assert.throws(() => pluginIngressTarget({ ingress_url, state: 'started' }, request, origin));
  assert.throws(() => pluginIngressTarget({ ingress_url: '/api/hassio_ingress/new', state: 'stopped' }, request, origin));
});

test('obtain the current path and establish the native session before any plugin navigation', async () => {
  const events = [];
  const hass = { callWS: async message => {
    events.push(message.type);
    return message.type === 'supervisor/ingress/info' ? { ingress_url: '/api/hassio_ingress/current-path', state: 'started' } : { session: 'native-session' };
  } };
  await establishIngress(hass, request, { origin, writeCookie: value => events.push(value), showFrame: value => events.push(value) });
  assert.deepEqual(events.slice(0, 2), ['supervisor/ingress/info', 'supervisor/ingress/session']);
  assert.equal(events[2], 'ingress_session=native-session;path=/api/hassio_ingress/;SameSite=Strict;Secure');
  assert.equal(events[3], `${origin}/api/hassio_ingress/current-path/launch/atlas.plugin.icon-library?language=de&theme=auto`);
});

test('expired sessions renew without reloading the plugin or discarding unsaved work', async () => {
  let sessions = 0, writes = 0, frames = 0, expire = false;
  const hass = { callWS: async message => {
    if (message.type === 'supervisor/ingress/info') return { ingress_url: '/api/hassio_ingress/current-path', state: 'started' };
    if (message.type === 'supervisor/ingress/validate_session') { if (expire) throw new Error('expired'); return; }
    sessions++; return { session: `native-session-${sessions}` };
  } };
  const renew = await establishIngress(hass, request, { origin, writeCookie: () => writes++, showFrame: () => frames++ });
  await renew(); assert.equal(sessions, 1);
  expire = true; await renew();
  assert.equal(sessions, 2); assert.equal(writes, 2); assert.equal(frames, 1);
});

test('permission failures and invalid sessions never set a cookie or open a plugin', async () => {
  for (const mode of ['denied', 'invalid']) {
    const hass = { callWS: async message => {
      if (message.type.endsWith('/info')) return { ingress_url: '/api/hassio_ingress/current-path', state: 'started' };
      if (mode === 'denied') throw new Error('not allowed');
      return { session: 'bad;path=/' };
    } };
    await assert.rejects(establishIngress(hass, request, { origin, writeCookie: () => assert.fail('unexpected cookie'), showFrame: () => assert.fail('unexpected frame') }));
  }
});
