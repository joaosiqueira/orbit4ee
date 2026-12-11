[![Install with Tampermonkey](https://img.shields.io/badge/Install%20with-Tampermonkey-00485b.svg?style=for-the-badge&logo=tampermonkey)](https://raw.githubusercontent.com/joaosiqueira/orbit4ee/master/orbit.user.js)

# Orbit for Earth Engine

## About

A modern dark workspace for the [Earth Engine Code Editor](https://code.earthengine.google.com), inspired by the [Cursor](https://cursor.com) editor: flat dark surfaces, thin borders, uppercase panel tabs, and Cursor Dark syntax colours.

It themes the whole interface, not just the code editor:

- the code editor (Ace): syntax colours, gutter, selection, brackets and indent guides
- the Scripts / Docs / Assets and Inspector / Console / Tasks / Ask panels, with one type scale: printed values and pixel data in JetBrains Mono, titles, hints, errors and tasks in Geist
- a compact 40px title bar (the GEE mark in its original colours; search centred like Cursor's command bar, focused with ⌘K on macOS), menus, dialogs and tooltips. Dialogs share one layout: a header, a form with a label column, and a footer with the actions; destructive confirmations (for example deleting an import) get a red **Delete** button
- `ui.*` widgets in apps and map panels: glassy floating panels, labels, buttons, selects, textboxes, checkboxes, sliders, date sliders and charts
- the controls floating on the map, as dark cards with modern icons: drawing tools as a compact palette at the top right (one button for pan, point, line, polygon and rectangle that opens to the left and shows the tool in use, and one for measuring), the Geometry Imports list right below it as an icon that takes the colour and type (point, line, polygon, rectangle) of the geometry being edited and expands into the full list on hover (colour dot, name, description, lock and edit, and a **New layer** button), the drawing status as a pill at the top centre (dot in the geometry's colour, mode, the geometry's name and vertex count, lock, and an × to exit), the Layers panel (top left) with its checkboxes and opacity sliders, opened and closed with its chevron (the choice is remembered), and the layer visualization editor (a label column, segmented band / gamma-palette switches, clean fields, sliders and palette tools). The map tiles stay the same.
- **Measure**: the palette's measure button opens to the left to pick **distance** (a path of as many segments as you click, double-click to finish: the total at its end) or **area** (click the vertices, double-click to close: area and perimeter), in the scale's units (Esc stops).
- **Map tools**: the coordinates under the cursor at the bottom of the map (click to copy, DD or DMS); a **right-click menu** on the map (copy the coordinates, or as `ee.Geometry.Point`, copy the view as `ee.Geometry.Rectangle`, measure from there, centre the map, save the view); a **latitude / longitude grid**, an **overview map** and a decorative **north arrow** at the top of the map kit (for screenshots), turned on in the base map menu (Show on map); **legends** in the Layers panel: a chevron on each layer opens its style (a colour ramp with its range, the RGB bands, the classes with their names when the dataset has them, and for vector layers a swatch per geometry type with the feature count; long class lists can show only the classes in view); **labels**: drawn geometries show their names, and the tag button on a FeatureCollection layer in the Layers panel labels its features with a property you pick; **saved views** (the bookmark button in the map kit); and **go to coordinates** from the search (type `-15.8, -47.9`; it also offers the Earth Engine order, longitude first).
- **Map kit** (bottom right, from the top): the north arrow, **zoom**, **full screen**, and a **base map** button with a menu (Map, Terrain, Satellite, Satellite with labels, each with its icon, plus any custom map types). It replaces Google's Map / Satellite switch. Under the base map button, an **info** button lists the keyboard shortcuts and opening the area in Google Maps, and a **scale** button opens into the map scale on hover (click it to switch km / miles); Google's logo and the map data credits stay visible as a small strip.

It also reorganises the workspace like Cursor:

- **Activity rail** on the left: large icons (with tooltips) replace the Scripts / Docs / Assets / AI and Inspector / Console / Tasks / Ask tabs. The first icon is the editor: it hides the side panel to give the code more room. Clicking the active side icon hides the panel too.
- **Editor toolbar**: an icon-only **▶ Run** button (the tooltip shows the shortcut; it turns into a spinning loader while results are still loading) and a **⋯** menu with the other actions, grouped in cascading submenus: Save, Save as, Save with a description; Run with profiler; Get Link (snapshot link, manage links, copy script path); Reset (clear map/inspector/console, clear script); Apps; Settings. Keyboard shortcuts (Ctrl/⌘+Enter, Ctrl/⌘+S) still work.
- **Side panels like Cursor's explorer**: Scripts, Docs and Assets have a slim header with icon buttons in place of GEE's NEW and refresh buttons (Scripts: new file, folder and repository, refresh, collapse folders; Assets: a + menu with GEE's uploads, add a project, refresh, collapse; Docs: collapse all), and a compact filter field under it.
- **Geometries in the rail**: the script's imports (geometries drawn on the map, and imported datasets) no longer sit above the code. A **Geometries** icon in the rail (with a count) opens them as a side panel: type icon in the layer's colour, name and vertex count. Click a geometry to edit it on the map, and use the eye (show/hide on the map), copy (the geometry as GeoJSON), gear (Configure) and trash (Delete, with GEE's confirmation) on each row. Drawn geometries share the measure's look: a 3px outline, a light fill, and points and vertices as dots in the layer's colour. The header adds a new geometry layer and shows the generated code.
- **Account in the rail**: your avatar sits at the bottom of the activity rail. Its menu shows the account and the Cloud project, Project info / Change / Register, Help and Feedback (GEE's own entries, as submenus) and Sign out. The title bar keeps only the search and the layout switch.
- **Orbit menu**: the Orbit mark in the rail, above your avatar, opens the theme's own menu: the map position, the editor colours, what's new, reporting a problem and the source code.
- **Editor settings**: Orbit menu > Editor settings… sets the code font (Menlo, JetBrains Mono, Fira Code, Source Code Pro, IBM Plex Mono, Roboto Mono, Ubuntu Mono, Courier New), its size, the line height, ligatures, the tab size, spaces or tabs, word wrap, line numbers, indent guides, the active line, invisible characters and auto-closing brackets. Changes show in the editor as you make them and are remembered.
- **Editor colours**: Orbit menu > Editor colours switches the syntax colours between Cursor Dark (default), One Dark, Tokyo Night, GitHub Dark, Dracula, Monokai and Nord. Hovering an option previews it in the editor, and the choice is remembered.
- **Maps**: running a script while the map shows another script's layers asks first: **add** to this map (keep its layers and put these on top), **replace** its layers, or open a **new map**. Shift-click Run (or ⇧⌘↵ / Ctrl+Shift+Enter, or ⋯ > Run and keep layers) adds without asking. The **Maps** button on the map (above the base map) lists your maps by name: pick one to show it (with its own view), rename or close it on hover, or start an empty one; the Layers panel names the map on show. A map keeps showing its layers when you switch editor tabs. Layers from earlier scripts are real layers (visualization editor, Inspector and opacity work): the scripts run again silently, without console output, recentring or duplicate export tasks. Maps last until the page is reloaded.
- **Themes**: Orbit menu > Theme switches between **Orbit Dark** (default), **Orbit Light** (neutral, Apple-like greys: a near-white editor, white menus and cards on soft shadows, and a burnt-orange accent) and **Orbit Classic** (the Code Editor's own look: white editor, grey chrome, GEE's blue, Roboto, and its syntax colours, with bold keywords and green comments, in Orbit's layout). Each theme remembers its own editor colours (the light themes offer Earth Engine, Orbit Light, GitHub Light, One Light and Solarized Light) and its own base map.
- **Orbit Dark and Orbit Light base maps**: two base maps in the themes' greys, at the top of the base map menu. Orbit Dark opens on the Orbit Dark map, Orbit Light on the Orbit Light map, and Orbit Classic on Google's Map, like the Code Editor. Choosing another base map is remembered.
- **Editor tabs**: every script you open from the Scripts tree gets its own tab, and **+** opens a blank script. Unsaved changes are kept per tab (a dot marks them) and survive a page reload. The close button shows on hover; closing a tab with unsaved changes asks for a second click (the button turns red). Save, Run and Get Link act on the active tab. GEE runs one script at a time, so running a tab replaces the previous run's map layers and console output.

- **Panels that explain themselves**: the Console opens on a welcome with the Earth Engine mark and the run shortcuts, under a toolbar with Help, Guides, API reference and Clear; Tasks get a toolbar with the Task Manager and the Cloud Console; the Inspector shows the clicked point (copy it, or copy it as `ee.Geometry.Point`) and a table of every layer's pixel values and objects (feature properties included), with a filter, an All / Pixels / Objects switch and Copy table (it pastes as a table in a spreadsheet); Earth Engine's own tree is one click away, restyled; and Geometries without imports offers a **New layer** button. The Manage Apps dialog (⋯ > Apps) shows each project as a card with a compact table: the app name, a blue eye for apps in your public gallery, the ID, and edit / delete buttons that appear on hover. Errors and warnings in the Console are tinted blocks, charts are cards drawn in Orbit's style (ECharts: a tooltip that follows the cursor, a legend that hides series, zoom on long series, rounded columns, donuts with their total; anything it can't draw stays on Google Charts with the same colours and type), Tasks show a state icon (to start, running, done, failed) and a ▶ button to start an unsubmitted task, and Docs show a method's summary as a card (signature, description, arguments, return type).

It also adds a **map position switch** to the title bar (four buttons at the right end, also in the Orbit menu > Map position): map below the code (GEE's default), above it, to the right or to the left. Side by side, the console docks under the editor, like Cursor's bottom panel. Your choice is remembered, and the dividers can still be dragged.

Colours you set yourself in code (for example `ui.Label` backgrounds in a legend, or chart series colours) are kept. Only GEE's default white is replaced.

![Darker Theme for Google Earth Engine code editor](https://raw.githubusercontent.com/joaosiqueira/orbit4ee/master/darker.png)

## How to use it

1. Install a userscript manager: **Tampermonkey** ([Chrome](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo), [Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/), [Edge](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)) or **Violentmonkey**.
   - In Chrome, Tampermonkey requires **Developer mode** (or "Allow user scripts") to be enabled in `chrome://extensions`.
2. Install the theme: [click to install `orbit.user.js`](https://raw.githubusercontent.com/joaosiqueira/orbit4ee/master/orbit.user.js).
3. Reload the Code Editor.

### As a Chrome extension (development)

Run `node scripts/build-extension.mjs` (Node 18 or later). Then open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick `dist/extension`. Turn the Tampermonkey copy off while the extension is on, so the theme doesn't load twice. The build also writes `dist/orbit-for-earth-engine-<version>.zip` for the Chrome Web Store.

The extension's button in Chrome's toolbar opens a popup: a switch that turns Orbit on or off (the open Code Editor tabs reload), the theme, map position and editor colours, and shortcuts to open the Code Editor, Find and replace, Editor settings and Chrome's keyboard shortcuts page, where you can give keys to "Turn Orbit on or off" and "Switch the theme". After changing the build, click the extension's reload button in `chrome://extensions`.

Orbit has no server and collects nothing: see the [privacy policy](PRIVACY.md).

If you use another extension that also darkens the Code Editor (for example the eeol dark mode), turn its dark mode off so the two themes don't conflict.

## Customising

Open the script in your userscript manager and edit:

- `CONFIG`: UI font (default [Geist](https://fonts.google.com/specimen/Geist)), editor font (default Menlo, Monaco, "Courier New"), panel data font (default [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)), editor font size and line height. The fonts are loaded from Google Fonts; set `webFonts: ''` to use only fonts installed on your machine.
- `PALETTE`, `PALETTE_LIGHT` and `PALETTE_CLASSIC`: every colour of Orbit Dark, Orbit Light and Orbit Classic (`--cur-*` variables), including the syntax colours.

## Why a userscript (and not Stylus)?

Most of the current Code Editor is built from Web Components whose styles live inside Shadow DOM, which a stylesheet extension such as Stylus cannot reach. A userscript can inject the theme into each component as it is created.

The previous Stylus theme ([`google-earth-engine-dark-mode.user.css`](https://raw.githubusercontent.com/joaosiqueira/orbit4ee/master/google-earth-engine-dark-mode.user.css)) is still in the repository, but it is no longer maintained.

## Disclaimer

If the theme is broken, don't hesitate to open an issue.

Obs.: I'm not a web designer :).

## Contributions

Contributions are very welcome! Feel free to suggest changes in a new issue.

Orbit is an independent project. It is not affiliated with or endorsed by Google or Anysphere (Cursor).
