// Shared by the popup and the service worker (importScripts): Code Editor tabs and Orbit's page API.
/* exported GEE_URL, ORBIT_SCRIPT, geeTabs, targetTab, orbitCall, orbitCallAll, isEnabled, applyEnabled, paintAction, remember */
const GEE_URL = 'https://code.earthengine.google.com/*';
const ORBIT_SCRIPT = {
  id: 'orbit', matches: [GEE_URL], js: ['vendor/echarts.min.js', 'orbit.js'],
  runAt: 'document_start', world: 'MAIN', persistAcrossSessions: true,
};

const geeTabs = () => chrome.tabs.query({ url: GEE_URL });

// the active tab when it is the Code Editor, else the Code Editor tab used last
const targetTab = async () => {
  const [active] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  const tabs = await geeTabs();
  if (active && tabs.some((t) => t.id === active.id)) return active;
  return tabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0))[0] || null;
};

// window.__orbit.ext[method](arg) in the tab's page; null when Orbit is not running there
const orbitCall = async (tabId, method, arg) => {
  try {
    const [r] = await chrome.scripting.executeScript({
      target: { tabId }, world: 'MAIN', args: [method, arg === undefined ? null : arg],
      func: (m, a) => {
        const api = window.__orbit && window.__orbit.ext;
        if (!api || !api[m]) return null;
        const out = api[m](a === null ? undefined : a);
        return out === undefined ? true : out;
      },
    });
    return r ? r.result : null;
  } catch (_) {
    return null; // the tab is loading, crashed or not ours any more
  }
};
const orbitCallAll = async (method, arg) => Promise.all((await geeTabs()).map((t) => orbitCall(t.id, method, arg)));

const isEnabled = async () => (await chrome.storage.local.get('enabled')).enabled !== false;

// what the popup shows without a tab: the last state read from Orbit (schemes per theme)
const remember = async (state) => {
  if (!state) return;
  const { last = {} } = await chrome.storage.local.get('last');
  const schemes = { ...(last.schemes || {}), [state.theme]: state.schemes };
  await chrome.storage.local.set({ last: { ...last, theme: state.theme, layout: state.layout, syntax: state.syntax, schemes } });
};

// the toolbar button: the Orbit mark, or a grey mark with a red OFF badge
let greyMark = null;
const paintAction = async (on) => {
  await chrome.action.setBadgeText({ text: on ? '' : 'OFF' });
  await chrome.action.setBadgeBackgroundColor({ color: '#c42b2b' });
  if (chrome.action.setBadgeTextColor) await chrome.action.setBadgeTextColor({ color: '#ffffff' });
  await chrome.action.setTitle({ title: on ? 'Orbit for Earth Engine' : 'Orbit for Earth Engine (off)' });
  if (on) { await chrome.action.setIcon({ path: { 16: 'icons/orbit-16.png', 32: 'icons/orbit-32.png' } }); return; }
  if (!greyMark) {
    greyMark = {};
    for (const s of [16, 32]) {
      const blob = await (await fetch(chrome.runtime.getURL(`icons/orbit-${s}.png`))).blob();
      const c = new OffscreenCanvas(s, s);
      const x = c.getContext('2d');
      x.drawImage(await createImageBitmap(blob), 0, 0, s, s);
      const img = x.getImageData(0, 0, s, s);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const g = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];
        d[i] = d[i + 1] = d[i + 2] = g;
        d[i + 3] *= 0.55;
      }
      greyMark[s] = img;
    }
  }
  await chrome.action.setIcon({ imageData: greyMark });
};

// Orbit cannot be taken out of a page it has themed: the content script is registered or
// unregistered, and the open Code Editor tabs are reloaded
const applyEnabled = async (on, { reload = true } = {}) => {
  await chrome.storage.local.set({ enabled: on });
  const had = (await chrome.scripting.getRegisteredContentScripts({ ids: [ORBIT_SCRIPT.id] })).length > 0;
  if (had) await chrome.scripting.unregisterContentScripts({ ids: [ORBIT_SCRIPT.id] });
  if (on) await chrome.scripting.registerContentScripts([ORBIT_SCRIPT]);
  await paintAction(on);
  if (reload) for (const t of await geeTabs()) chrome.tabs.reload(t.id);
};
