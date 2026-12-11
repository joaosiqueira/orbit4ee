// The extension's popup (design system: ExtensionPopup): on/off, appearance and quick actions.
// Settings go to every open Code Editor tab through Orbit's page API (window.__orbit.ext);
// with none open they wait in storage (`pending`) and the worker applies them to the next one.
/* global targetTab, geeTabs, orbitCall, orbitCallAll, isEnabled, remember */
const $ = (id) => document.getElementById(id);
const REPO = chrome.runtime.getManifest().homepage_url;
const LIGHT_DEFAULT = { dark: 'cursor', light: 'orbitlight', classic: 'earthengine' };

let view = { on: true, tab: null, tabs: 0, theme: 'dark', layout: 'map-bottom', syntax: 'cursor', schemes: [] };

const render = () => {
  const { on, tab, tabs, theme, layout, syntax, schemes } = view;
  document.documentElement.dataset.theme = theme;
  const xp = $('xp');
  xp.classList.toggle('is-off', !on);
  xp.classList.toggle('is-none', on && !tab);
  $('enabled').setAttribute('aria-checked', String(on));
  const st = $('status');
  st.className = `xp-status${on ? (tab ? '' : ' is-none') : ' is-off'}`;
  st.textContent = !on ? 'Off. The Code Editor opens without Orbit.'
    : tab ? `On in ${tabs} Code Editor tab${tabs === 1 ? '' : 's'}` : 'No Code Editor tab open';
  $('open-big').hidden = !(on && !tab);
  $('open').hidden = on && !tab;
  for (const b of $('theme').children) b.setAttribute('aria-checked', String(b.dataset.v === theme));
  for (const b of $('layout').children) b.setAttribute('aria-pressed', String(b.dataset.v === layout));
  const cur = schemes.find((s) => s.key === syntax);
  $('syntax-label').textContent = cur ? cur.label : '—';
  $('syntax-sw').innerHTML = '';
  for (const c of (cur ? cur.swatches : [])) { const i = document.createElement('i'); i.style.background = c; $('syntax-sw').append(i); }
  $('syntax').disabled = !schemes.length;
  for (const id of ['find', 'settings']) $(id).disabled = !on || !tab;
};

const fromState = (s) => { if (s) Object.assign(view, { theme: s.theme, layout: s.layout, syntax: s.syntax, schemes: s.schemes || [] }); };

const load = async () => {
  view.on = await isEnabled();
  const tabs = await geeTabs();
  const tab = view.on ? await targetTab() : null;
  const state = tab ? await orbitCall(tab.id, 'state') : null;
  view.tab = state ? tab : null;
  view.tabs = tabs.length;
  const { last = {}, pending = {} } = await chrome.storage.local.get(['last', 'pending']);
  if (state) { fromState(state); await remember(state); } else {
    const theme = pending.theme || last.theme || 'dark';
    Object.assign(view, {
      theme, layout: pending.layout || last.layout || 'map-bottom',
      syntax: pending.syntax || (theme === last.theme && last.syntax) || LIGHT_DEFAULT[theme],
      schemes: (last.schemes || {})[theme] || [],
    });
  }
  $('version').textContent = `Version ${chrome.runtime.getManifest().version}`;
  $('find-key').textContent = /Mac/.test(navigator.platform) ? '⌘F' : 'Ctrl+F';
  render();
};

// a setting: every Orbit tab now, or the next Code Editor tab to open
const apply = async (p) => {
  if (view.tab) {
    const [first] = (await orbitCallAll('apply', p)).filter(Boolean);
    if (first) { fromState(first); await remember(first); }
  } else {
    const { pending = {}, last = {} } = await chrome.storage.local.get(['pending', 'last']);
    const next = { ...pending, ...p };
    if (p.theme) { next.syntax = undefined; view.schemes = (last.schemes || {})[p.theme] || []; view.syntax = LIGHT_DEFAULT[p.theme]; }
    await chrome.storage.local.set({ pending: next });
    Object.assign(view, Object.fromEntries(Object.entries(p).filter(([, v]) => v)));
  }
  render();
};

const focusTab = async (tab) => {
  await chrome.tabs.update(tab.id, { active: true });
  await chrome.windows.update(tab.windowId, { focused: true });
};
const openEditor = async () => {
  const [tab] = (await geeTabs()).sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0));
  if (tab) await focusTab(tab); else await chrome.tabs.create({ url: 'https://code.earthengine.google.com/' });
  window.close();
};
const inTab = async (method) => {
  if (!view.tab) return;
  await focusTab(view.tab);
  await orbitCall(view.tab.id, method);
  window.close();
};

$('enabled').addEventListener('click', async () => {
  view.on = !view.on;
  render();
  await chrome.runtime.sendMessage({ type: 'setEnabled', on: view.on });
  setTimeout(load, 1500); // the tabs reload
});
$('theme').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b.dataset.v !== view.theme) apply({ theme: b.dataset.v }); });
$('layout').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b.dataset.v !== view.layout) apply({ layout: b.dataset.v }); });

const menu = $('syntax-menu');
const closeMenu = () => { menu.hidden = true; $('syntax').setAttribute('aria-expanded', 'false'); };
$('syntax').addEventListener('click', (e) => {
  e.stopPropagation();
  if (!menu.hidden) { closeMenu(); return; }
  menu.innerHTML = '';
  for (const s of view.schemes) {
    const b = document.createElement('button');
    b.className = 'item';
    b.setAttribute('role', 'menuitemradio');
    b.setAttribute('aria-checked', String(s.key === view.syntax));
    const sw = document.createElement('span');
    sw.className = 'swatches';
    for (const c of s.swatches) { const i = document.createElement('i'); i.style.background = c; sw.append(i); }
    b.append(sw, document.createTextNode(s.label));
    if (s.key === view.syntax) { const ic = document.createElement('span'); ic.className = 'ic'; ic.style.setProperty('--i', 'var(--i-check)'); b.append(ic); }
    b.addEventListener('click', () => { closeMenu(); if (s.key !== view.syntax) apply({ syntax: s.key }); });
    menu.append(b);
  }
  menu.hidden = false;
  $('syntax').setAttribute('aria-expanded', 'true');
});
document.addEventListener('click', closeMenu);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { e.preventDefault(); closeMenu(); } });

$('open').addEventListener('click', openEditor);
$('open-big').addEventListener('click', openEditor);
$('find').addEventListener('click', () => inTab('find'));
$('settings').addEventListener('click', () => inTab('editorSettings'));
$('shortcuts').addEventListener('click', () => { chrome.tabs.create({ url: 'chrome://extensions/shortcuts' }); window.close(); });
const link = (url) => () => { chrome.tabs.create({ url }); window.close(); };
$('news').addEventListener('click', link(`${REPO}/blob/master/CHANGELOG.md`));
$('report').addEventListener('click', link(`${REPO}/issues/new`));
$('source').addEventListener('click', link(REPO));

load();
