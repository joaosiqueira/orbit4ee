// The extension's service worker: registers Orbit's content script (so it can be turned off),
// paints the toolbar button, applies settings chosen while no Code Editor tab was open, and
// runs the keyboard commands.
importScripts('shared.js');

// install and update: (re)register the content script as the stored on/off says; no reload
chrome.runtime.onInstalled.addListener(async () => { await applyEnabled(await isEnabled(), { reload: false }); });
chrome.runtime.onStartup.addListener(async () => { await paintAction(await isEnabled()); });

// settings picked in the popup with no Code Editor open wait for the next one
chrome.tabs.onUpdated.addListener(async (tabId, info, tab) => {
  if (info.status !== 'complete' || !tab.url || !tab.url.startsWith('https://code.earthengine.google.com/')) return;
  const { pending } = await chrome.storage.local.get('pending');
  if (!pending || !(await isEnabled())) return;
  const state = await orbitCall(tabId, 'apply', pending);
  if (state) { await chrome.storage.local.remove('pending'); await remember(state); }
});

const THEME_ORDER = ['dark', 'light', 'classic'];
chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'toggle-orbit') { await applyEnabled(!(await isEnabled())); return; }
  if (command === 'cycle-theme') {
    const tab = await targetTab();
    const state = tab && await orbitCall(tab.id, 'state');
    if (!state) return;
    const theme = THEME_ORDER[(THEME_ORDER.indexOf(state.theme) + 1) % THEME_ORDER.length];
    const [first] = (await orbitCallAll('apply', { theme })).filter(Boolean);
    await remember(first);
  }
});

// the popup asks the worker to turn Orbit on or off, so the reload outlives the popup
chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
  if (msg && msg.type === 'setEnabled') {
    applyEnabled(!!msg.on).then(() => reply(true));
    return true;
  }
  return false;
});
