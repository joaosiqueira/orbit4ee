[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install-1a73e8.svg?style=for-the-badge)](https://chromewebstore.google.com/detail/aajdncfegmgofdbekjadddeimbcnjfbb) [![Install with Tampermonkey](https://img.shields.io/badge/Install%20with-Tampermonkey-00485b.svg?style=for-the-badge&logo=tampermonkey)](https://raw.githubusercontent.com/joaosiqueira/orbit4ee/master/orbit.user.js)

# Orbit for Earth Engine

Orbit turns the [Earth Engine Code Editor](https://code.earthengine.google.com) into a modern workspace, in a dark theme or two light ones. It adds an activity rail, editor tabs, navigators for your scripts, docs and assets, a tidy map kit with legends and measuring tools, cleaner charts, an Inspector table and better task management. Your scripts, assets and tasks are untouched: Orbit changes only how the Code Editor looks and is organised, and GEE's own features keep working.

Orbit is an independent project, not affiliated with or endorsed by Google. Earth Engine is a trademark of Google LLC.

![Orbit Dark: the Code Editor with a land-cover map and its class legend open](store/screenshots/1-dark-legend.png)

## Highlights

- **Three themes**: Orbit Dark, Orbit Light and Orbit Classic, each with its own editor colour schemes and base map. [Workspace](docs/workspace.md#themes)
- **Activity rail and editor tabs**: one tab per script, unsaved changes kept per tab. [Workspace](docs/workspace.md#editor-tabs)
- **Four map positions**: below, above, right or left of the code. [Workspace](docs/workspace.md#map-position)
- **Find and replace** with a match count, and **editor settings** (font, size, line height, wrap…). [Workspace](docs/workspace.md#find-and-replace)
- **Navigators** for Scripts, Docs and Assets, with filters, and saves that go to your current folder. [Side panels](docs/side-panels.md)
- **Revision history as a tab**, with the diff from any version. [Side panels](docs/side-panels.md#revision-history)
- **Map kit**: zoom, full screen, base maps (Orbit Dark and Orbit Light included), saved views, scale. [Map](docs/map.md)
- **Measure** distance and area, a coordinate grid, an overview map, go to coordinates. [Map](docs/map.md#measure)
- **Timelapse** of an area with dates and labels drawn on each frame, saved as MP4 or GIF. [Map](docs/map.md#timelapse)
- **Layer legends**: gradients, RGB, classes with names, and vector styles. [Layers and legends](docs/layers.md)
- **Several maps** at once, and runs that keep the previous script's layers. [Map](docs/map.md#multiple-maps)
- **Charts** redrawn with ECharts, opened in a large view with CSV, SVG and PNG download. [Console and charts](docs/console.md)
- **Inspector as a table** you can filter and paste into a spreadsheet. [Inspector](docs/inspector.md)
- **Tasks** filtered by state and name, bulk cancel, and Run from a notice. [Tasks](docs/tasks.md)

## Install

### Chrome Web Store

[Install Orbit for Earth Engine from the Chrome Web Store](https://chromewebstore.google.com/detail/aajdncfegmgofdbekjadddeimbcnjfbb) (beta), then open or reload the [Code Editor](https://code.earthengine.google.com). If you also have the userscript in Tampermonkey, turn one of them off.

### Chrome extension from source

1. Install [Node.js](https://nodejs.org) 18 or later, and clone this repository.
2. Run `node scripts/build-extension.mjs`. It writes the extension to `dist/extension`.
3. Open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick `dist/extension`.
4. Open or reload the [Code Editor](https://code.earthengine.google.com).

After you rebuild, click the extension's reload button in `chrome://extensions`.

### Userscript (Tampermonkey or Violentmonkey)

1. Install a userscript manager: **Tampermonkey** ([Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo), [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/), [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)) or **Violentmonkey**. In Chrome, Tampermonkey needs **Developer mode** (or "Allow user scripts") turned on in `chrome://extensions`.
2. Open [orbit.user.js](https://raw.githubusercontent.com/joaosiqueira/orbit4ee/master/orbit.user.js) and confirm the installation.
3. Reload the Code Editor.

The userscript manager keeps Orbit up to date from this repository.

**Use one or the other.** If you have both the extension and the userscript, turn the userscript off while the extension is on, so Orbit doesn't load twice.

## Documentation

- [Documentation index](docs/README.md): every feature, area by area.
- [Writing scripts that get the most out of Orbit](docs/scripting.md): legends, charts, map panels and widgets, with examples.
- [Changelog](CHANGELOG.md)

## Privacy

Orbit has no server and collects nothing; your settings stay in your browser. See the [privacy policy](PRIVACY.md).

## Compatibility

- Orbit runs only on `code.earthengine.google.com`.
- Other extensions that also darken or restyle the Code Editor (for example the eeol dark mode) conflict with Orbit. Turn their dark mode off.

## Reporting problems and contributing

Found something broken, or have an idea? [Open an issue](https://github.com/joaosiqueira/orbit4ee/issues). The Orbit menu's **Report a problem** opens the same page. Contributions are welcome.

## The old Stylus theme

Orbit began as a Stylus theme, `google-earth-engine-dark-mode.user.css`. It is no longer maintained and has left the repository; the last copy is in the [v0.0.1 tag](https://github.com/joaosiqueira/orbit4ee/blob/v0.0.1/google-earth-engine-dark-mode.user.css).

## Licence

Orbit is released under the [Unlicense](https://unlicense.org) (public domain). The bundled [Apache ECharts](https://echarts.apache.org) library in `vendor/echarts` is under the Apache License 2.0; see its `LICENSE` and `NOTICE` files.
