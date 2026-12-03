[![Install with Tampermonkey](https://img.shields.io/badge/Install%20with-Tampermonkey-00485b.svg?style=for-the-badge&logo=tampermonkey)](https://raw.githubusercontent.com/joaosiqueira/dark-mode-gee/master/orbit.user.js)

# Orbit for Earth Engine

## About

A modern dark workspace for the [Earth Engine Code Editor](https://code.earthengine.google.com), inspired by the [Cursor](https://cursor.com) editor: flat dark surfaces, thin borders, uppercase panel tabs, and Cursor Dark syntax colours.

It themes the whole interface, not just the code editor:

- the code editor (Ace): syntax colours, gutter, selection, brackets and indent guides
- the Scripts / Docs / Assets and Inspector / Console / Tasks / Ask panels, with one type scale: printed values and pixel data in JetBrains Mono, titles, hints, errors and tasks in Geist
- the title bar (the GEE mark in its original colours; search centred like Cursor's command bar), menus, dialogs and tooltips
- `ui.*` widgets in apps and map panels: glassy floating panels, labels, buttons, selects, textboxes, checkboxes, sliders, date sliders and charts
- the controls floating on the map, as dark cards with modern icons: drawing tools as a vertical palette on the left (pan, then point / line / polygon / rectangle), the Geometry Imports list right below it as an icon that takes the colour and type (point, line, polygon, rectangle) of the geometry being edited and expands into the full list on hover (colour dot, name, actions on hover), the drawing status as a pill at the top centre (live dot, mode, lock, Exit), the Layers panel (top right) with its checkboxes and opacity sliders, and the layer visualization editor (segmented band / gamma-palette switches, clean fields, sliders and palette tools). The map tiles stay the same.
- **Map kit** (bottom right, from the bottom up): a **base map** button with a menu (Map, Terrain, Satellite, Satellite with labels, plus any custom map types), **full screen**, and **zoom**. It replaces Google's Map / Satellite switch.

It also reorganises the workspace like Cursor:

- **Activity rail** on the left: large icons (with tooltips) replace the Scripts / Docs / Assets / AI and Inspector / Console / Tasks / Ask tabs. The first icon is the editor: it hides the side panel to give the code more room. Clicking the active side icon hides the panel too.
- **Editor toolbar**: an icon-only **▶ Run** button (same style as the map controls; the tooltip shows the shortcut) and a **⋯** menu with the other actions, grouped in cascading submenus: Save, Save as, Save with a description; Run with profiler; Get Link (snapshot link, manage links, copy script path); Reset (clear map/inspector/console, clear script); Editor colours; Apps; Settings. Keyboard shortcuts (Ctrl/⌘+Enter, Ctrl/⌘+S) still work.
- **Geometries in the rail**: the script's imports (geometries drawn on the map, and imported datasets) no longer sit above the code. A **Geometries** icon in the rail (with a count) opens them as a side panel: type icon in the layer's colour, name and vertex count. Click a geometry to edit it on the map, and use the eye (show/hide on the map), gear (Configure) and trash (Delete, with GEE's confirmation) on each row. The header adds a new geometry layer and shows the generated code.
- **Account in the rail**: your avatar sits at the bottom of the activity rail. Its menu shows the account and the Cloud project, Project info / Change / Register, Help and Feedback (GEE's own entries, as submenus) and Sign out. The title bar keeps only the search and the layout switch.
- **Editor colours**: ⋯ > Editor colours switches the syntax colours between Cursor Dark (default), One Dark, Tokyo Night, GitHub Dark, Dracula, Monokai and Nord. Hovering an option previews it in the editor, and the choice is remembered.
- **Editor tabs**: every script you open from the Scripts tree gets its own tab, and **+** opens a blank script. Unsaved changes are kept per tab (a dot marks them) and survive a page reload. Closing a tab with unsaved changes asks for a second click. Save, Run and Get Link act on the active tab. GEE runs one script at a time, so running a tab replaces the previous run's map layers and console output.

It also adds a **map position switch** to the title bar (four buttons next to your account): map below the code (GEE's default), above it, to the right or to the left. Side by side, the console docks under the editor, like Cursor's bottom panel. Your choice is remembered, and the dividers can still be dragged.

Colours you set yourself in code (for example `ui.Label` backgrounds in a legend, or chart series colours) are kept. Only GEE's default white is replaced.

![Darker Theme for Google Earth Engine code editor](https://raw.githubusercontent.com/joaosiqueira/dark-mode-gee/master/darker.png)

## How to use it

1. Install a userscript manager: **Tampermonkey** ([Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo), [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/), [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)) or **Violentmonkey**.
   - In Chrome, Tampermonkey requires **Developer mode** (or "Allow user scripts") to be enabled in `chrome://extensions`.
2. Install the theme: [click to install `orbit.user.js`](https://raw.githubusercontent.com/joaosiqueira/dark-mode-gee/master/orbit.user.js).
3. Reload the Code Editor.

If you use another extension that also darkens the Code Editor (for example the eeol dark mode), turn its dark mode off so the two themes don't conflict.

## Customising

Open the script in your userscript manager and edit:

- `CONFIG`: UI font (default [Geist](https://fonts.google.com/specimen/Geist)), editor font (default Menlo, Monaco, "Courier New"), panel data font (default [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)), editor font size and line height. The fonts are loaded from Google Fonts; set `webFonts: ''` to use only fonts installed on your machine.
- `PALETTE`: every colour of the theme (`--cur-*` variables), including the syntax colours.

## Why a userscript (and not Stylus)?

Most of the current Code Editor is built from Web Components whose styles live inside Shadow DOM, which a stylesheet extension such as Stylus cannot reach. A userscript can inject the theme into each component as it is created.

The previous Stylus theme ([`google-earth-engine-dark-mode.user.css`](https://raw.githubusercontent.com/joaosiqueira/dark-mode-gee/master/google-earth-engine-dark-mode.user.css)) is still in the repository, but it is no longer maintained.

## Disclaimer

If the theme is broken, don't hesitate to open an issue.

Obs.: I'm not a web designer :).

## Contributions

Contributions are very welcome! Feel free to suggest changes in a new issue.

Orbit is an independent project. It is not affiliated with or endorsed by Google or Anysphere (Cursor).
