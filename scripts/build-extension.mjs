#!/usr/bin/env node
// Builds the Chrome extension (Manifest V3) from orbit.user.js, the single source.
//
//   node scripts/build-extension.mjs
//
// Output: dist/extension/ (load it with chrome://extensions > Load unpacked) and
// dist/orbit-for-earth-engine-<version>.zip (for the Chrome Web Store).
//
// The userscript runs in the page (@grant none, @inject-into page), so the extension's content
// scripts run in the MAIN world at document_start, ECharts first (Manifest V3 allows no remote
// code, so the @require'd copy is bundled from vendor/echarts). They are registered by the
// service worker (extension/background.js) rather than declared, so the popup can turn Orbit off.
// The popup's icons are the userscript's own ICONS, written into icons.css.
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(join(root, 'orbit.user.js'), 'utf8');

const END = '// ==/UserScript==';
const at = src.indexOf(END);
if (at < 0) throw new Error('orbit.user.js: no userscript header');
const header = src.slice(0, at);
const meta = (key) => {
  const m = new RegExp(`^//\\s*@${key}\\s+(.+)$`, 'm').exec(header);
  return m ? m[1].trim() : null;
};
const version = meta('version');
if (!/^\d+(\.\d+){0,3}$/.test(version || '')) throw new Error(`@version "${version}" is not a Chrome version`);
const name = meta('name');
const homepage = meta('homepageURL');
// shown by Chrome and the store instead of the version; drop " beta" for the stable release
const versionName = `${version} beta`;

// the store's limit is 132 characters
const description = 'A modern dark workspace for the Earth Engine Code Editor: activity rail, editor tabs, map kit and editor colour schemes.';
if (description.length > 132) throw new Error(`description is ${description.length} characters (max 132)`);

const MARK = "const BUILD_VERSION = '';";
let body = src.slice(at + END.length).replace(/^\s*\n/, '');
if (!body.includes(MARK)) throw new Error(`orbit.user.js: "${MARK}" not found`);
body = body.replace(MARK, `const BUILD_VERSION = ${JSON.stringify(version)};`);
const banner = `// ${name} ${version}, built from orbit.user.js (${homepage}). Unlicense.\n`;

const manifest = {
  manifest_version: 3,
  name,
  version,
  version_name: versionName,
  description,
  homepage_url: homepage,
  minimum_chrome_version: '111', // content scripts in the MAIN world
  icons: { 16: 'icons/orbit-16.png', 32: 'icons/orbit-32.png', 48: 'icons/orbit-48.png', 128: 'icons/orbit-128.png' },
  // the content script (MAIN world, document_start) is registered by background.js: see shared.js
  background: { service_worker: 'background.js' },
  action: {
    default_popup: 'popup.html',
    default_title: name,
    default_icon: { 16: 'icons/orbit-16.png', 32: 'icons/orbit-32.png' },
  },
  permissions: ['storage', 'scripting'],
  host_permissions: ['https://code.earthengine.google.com/*'],
  commands: {
    _execute_action: { description: 'Open the Orbit popup' },
    'toggle-orbit': { description: 'Turn Orbit on or off' },
    'cycle-theme': { description: 'Switch the theme: Orbit Dark, Light, Classic' },
  },
};

// the popup's icons: Lucide bodies from the userscript's ICONS, as CSS mask variables
const POPUP_ICONS = ['orbit', 'external-link', 'moon', 'sun', 'app-window', 'panel-bottom', 'panel-top', 'panel-right', 'panel-left',
  'chevron-down', 'check', 'search', 'type', 'keyboard', 'sparkles', 'bug', 'code-xml'];
const iconBody = (key) => {
  const m = new RegExp(`^\\s+'?${key}'?: \`([^\`]+)\`,$`, 'm').exec(body);
  if (!m) throw new Error(`orbit.user.js: icon "${key}" not found in ICONS`);
  return m[1];
};
const iconUrl = (b) => `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'>${b}</svg>`)}")`;
const iconsCss = `/* built from orbit.user.js ICONS (Lucide, ISC) */\n:root {\n${POPUP_ICONS.map((k) => `  --i-${k}: ${iconUrl(iconBody(k))};`).join('\n')}\n}\n`;

const dist = join(root, 'dist');
const out = join(dist, 'extension');
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'icons'), { recursive: true });
mkdirSync(join(out, 'vendor'), { recursive: true });

writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
writeFileSync(join(out, 'orbit.js'), banner + body);
writeFileSync(join(out, 'icons.css'), iconsCss);
for (const f of ['background.js', 'shared.js', 'popup.html', 'popup.css', 'popup.js']) copyFileSync(join(root, 'extension', f), join(out, f));
for (const s of [16, 32, 48, 128]) copyFileSync(join(root, 'icons', `orbit-${s}.png`), join(out, 'icons', `orbit-${s}.png`));
copyFileSync(join(root, 'vendor/echarts/echarts.min.js'), join(out, 'vendor/echarts.min.js'));
copyFileSync(join(root, 'vendor/echarts/LICENSE'), join(out, 'vendor/ECHARTS-LICENSE.txt'));
copyFileSync(join(root, 'vendor/echarts/NOTICE'), join(out, 'vendor/ECHARTS-NOTICE.txt'));

for (const f of ['orbit.js', 'background.js', 'shared.js', 'popup.js']) execFileSync(process.execPath, ['--check', join(out, f)], { stdio: 'inherit' });

const zip = join(dist, `orbit-for-earth-engine-${version}.zip`);
if (existsSync(zip)) rmSync(zip);
execFileSync('zip', ['-qr', '-X', zip, '.'], { cwd: out, stdio: 'inherit' });

console.log(`${name} ${version}\n  ${out}\n  ${zip}`);
