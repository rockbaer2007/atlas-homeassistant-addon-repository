/* Shared ATLAS chrome; no tokens, document content or plugin data are stored. */
(() => {
  const header = document.querySelector('.atlas-header-actions');
  if (!header) return;
  const root = document.documentElement;
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Session UI still works. */ } };
  const media = matchMedia('(prefers-color-scheme: dark)');
  let mode = new URLSearchParams(location.search).get('theme') || read('atlas.themePreference') || 'auto';
  if (!['auto', 'light', 'dark'].includes(mode)) mode = 'auto';
  if (!header.querySelector('[data-theme-mode]')) {
    const control = document.createElement('div');
    control.className = 'atlas-theme-toggle'; control.setAttribute('role','group');
    control.setAttribute('aria-label','Design');
    for (const value of ['auto','light','dark']) {
      const button = document.createElement('button'); button.type = 'button'; button.dataset.themeMode = value;
      control.append(button);
    }
    header.prepend(control);
  }
  const labels = {
    de: {auto:'Auto',light:'Hell',dark:'Dunkel',tree:'Dateibaum',folder:'Dateiliste'},
    en: {auto:'Auto',light:'Light',dark:'Dark',tree:'File tree',folder:'File list'},
    fr: {auto:'Auto',light:'Clair',dark:'Sombre',tree:'Arborescence',folder:'Fichiers'},
  };
  function apply() {
    root.dataset.atlasTheme = mode === 'auto' ? (media.matches ? 'dark' : 'light') : mode;
    const words = labels[root.lang] || labels.en;
    header.querySelectorAll('[data-theme-mode]').forEach(button => {
      button.textContent = words[button.dataset.themeMode];
      button.setAttribute('aria-pressed',String(button.dataset.themeMode === mode));
    });
    header.querySelectorAll('[data-atlas-pane]').forEach(button => {
      const pane = button.dataset.atlasPane;
      button.textContent = words[pane];
      button.setAttribute('aria-pressed',String(root.dataset['atlas'+pane[0].toUpperCase()+pane.slice(1)] !== 'hidden'));
    });
  }
  header.querySelectorAll('[data-theme-mode]').forEach(button => button.addEventListener('click',() => {
    mode = button.dataset.themeMode; write('atlas.themePreference',mode); apply();
  }));
  header.querySelectorAll('[data-atlas-pane]').forEach(button => {
    const pane = button.dataset.atlasPane, key = 'atlas'+pane[0].toUpperCase()+pane.slice(1);
    root.dataset[key] = read('atlas.fileStudio.pane.'+pane) || 'visible';
    button.addEventListener('click',() => {
      root.dataset[key] = root.dataset[key] === 'hidden' ? 'visible' : 'hidden';
      write('atlas.fileStudio.pane.'+pane,root.dataset[key]); apply();
      window.dispatchEvent(new Event('resize'));
    });
  });
  new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['lang']});
  media.addEventListener('change',apply); apply();
})();
