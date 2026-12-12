# Changelog

All notable changes to Orbit for Earth Engine are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- **Timelapse** (map palette, or right-click > Timelapse of this view): select a rectangle, animate a layer that is an image collection, an image with a band per year (MapBiomas-style) or a collection by ID, with the date, title, scale bar, north arrow, legend and attribution drawn on each frame; play it, download MP4 or GIF, or copy an `Export.video` script. See [Map > Timelapse](docs/map.md#timelapse).
- Layer visualization editor: a colour ramp under the palette's swatches.

### Fixed

- Layer visualization editor: the dialog no longer opens off screen to the left of the Layers card.

- Layers card: opacity sliders are no longer drawn at 0 when layers are added while the card is closed.
- Revision history: a script with no history no longer shows a squeezed footer and empty diff; the footer note shortens instead of wrapping in a narrow pane.
- Measure: the running distance moves to the left of the last point when it would sit under the map controls.

### Changed

- Removed the unmaintained Stylus theme (`google-earth-engine-dark-mode.user.css`), its `misc/processing.gif` and the old `darker.png` screenshot.
- The Orbit menu's and the extension popup's **What's new** open this changelog.
- The default dark editor colour scheme is now called Orbit Dark (it was labelled Cursor Dark); your choice is kept.

## [0.0.1] – 2026-12-11 (beta)

The first public beta, and the first release as a Chrome extension. Version numbers restart here (see [Before 0.0.1](#before-001)).

### Workspace

- Activity rail on the left (Editor, Scripts, Docs, Assets, Geometries, Inspector, Console, Tasks), with count badges and a running dot; the Orbit button and your account at the bottom.
- A 40px title bar with the Earth Engine mark, the search (⌘K on macOS) and the map position switcher.
- Four map positions: below, above, right or left of the code.
- Editor tabs: one per script, unsaved text kept per tab across reloads, a confirm step before closing an unsaved tab.
- Orbit menu: theme, map position, editor colours, editor settings, opening animation, links to the project.
- Account menu in the rail, built from GEE's own (project, Help, Feedback, Sign out).
- Opening animation while the Code Editor loads (can be turned off).
- Minimize and restore for the bottom panel from the Console, Tasks and Inspector bars.

### Editor

- A toolbar with Find, Save (with an unsaved dot) and Run (a spinner while running), and a ⋯ menu with GEE's other actions.
- Find and replace as a card with a match count and a replace row.
- Editor settings: font (eight choices), size, line height, ligatures, tab size, spaces or tabs, wrap, line numbers, indent guides, active line, invisibles, auto-close brackets.
- Editor colour schemes for dark and light themes, previewed on hover, all at 4.5:1 contrast or more.

### Side panels

- Scripts, Docs and Assets as navigators, screen by screen, with filters and loading states that don't flicker.
- Saves of new scripts, files and folders go to the Scripts workspace (the writable folder on show), with a tidier save dialog.
- Script row actions: revision history, copy `require(…)`, import, copy link, open in Google Source, duplicate, rename, delete; git clone command for repositories.
- Revision history as an editor tab, with the diff from any version to the latest, Copy and Restore.
- Docs: methods open in a doc tab with the signature, arguments, Copy signature and Insert into script.
- Assets: row actions (import, copy ID, copy as `ee.*(…)`, share, rename, delete) and asset IDs in Earth Engine's form.
- Geometries panel: the script's imports in their own panel, with show / hide, copy as GeoJSON, configure and delete.

### Map

- A map kit: north arrow, zoom, full screen, maps, base maps, saved views, info and scale in one column.
- Orbit Dark and Orbit Light base maps; each theme remembers its base map.
- A drawing palette with Draw and Measure groups; the Geometry Imports list as a compact icon that opens on hover; the drawing status as a pill.
- One look for drawn geometries and measurements.
- Measure distance (multi-segment paths) and area (with perimeter).
- Coordinates bar (DD or DMS), right-click menu, latitude / longitude grid, overview map, saved views, go to coordinates from the search.
- Labels for geometry imports and for FeatureCollection features.
- Several maps at once: add to, replace, or open a new map when running; Run and keep layers.
- Script panels on the map as glass cards, placed clear of Orbit's controls.

### Layers and legends

- The Layers card at the top left, with an open / close chevron and a loading glint per layer.
- Legends for every layer: gradients, grey, RGB, classes (lookup palettes and `<band>_class_*` properties, with names), and vector layers (geometry types, counts, styles, per-feature styles with Label by).
- Long class lists folded to eight, and "Only classes in view".
- Legends follow the visualization editor's Apply, and hidden layers get legends too.
- The visualization editor restyled, with segmented controls.

### Console and charts

- Console toolbar (Help, Guides, API reference, Clear) and a welcome screen.
- Printed objects in the Inspector's style; errors and warnings as tinted blocks.
- Charts drawn with ECharts where possible, Google Charts with Orbit's defaults otherwise; redrawn when the theme changes.
- A large chart view with CSV, SVG and PNG download and a text size control.
- `ui.Chart` tables as cards.
- Modern script widgets: sliders, date slider, Orbit's calendar for date fields, checkboxes, the wipe divider.

### Inspector

- The Inspector as a table: point card, filter, All / Pixels / Objects, Copy table (pastes into spreadsheets).
- Earth Engine's own view restyled, one click away.

### Tasks

- Tasks toolbar: filter, state segments with counts, Task Manager and Cloud Console links.
- 36px rows with state icons and kinds; a details card with Copy task ID.
- Load more (100 / 500 / 1,000) with progress and Stop.
- Cancel the filtered tasks, with a confirmation and progress.
- Notices for new tasks, with Run / Run all / Run N new.
- The Task Manager page with Orbit's rail, toolbar and rows.

### Dialogs

- One dialog layout throughout: a 48px header, the body, a footer with the actions; destructive confirmations get a red Delete.
- Restyled: save, upload, asset details, share, Manage Apps, project picker, task configuration, Configure geometry import.

### Themes

- Orbit Dark, Orbit Light (neutral greys, burnt-orange accent) and Orbit Classic (the Code Editor's own colours in Orbit's layout).
- Colours you set in your own widgets and charts are kept; only GEE's default white is replaced.

### Extension

- A Manifest V3 Chrome extension built from the same source as the userscript, with ECharts bundled (no remote code).
- A toolbar popup: on / off switch, theme, map position, editor colours, and shortcuts; settings picked with no Code Editor open are applied when one opens.
- Commands for turning Orbit on or off and switching the theme (no default keys).
- No data collected: see the [privacy policy](PRIVACY.md).

## Before 0.0.1

The project began in 2020 as a dark theme for the Code Editor written for the Stylus extension (`google-earth-engine-dark-mode.user.css`). Stylus can't reach the Shadow DOM parts of today's Code Editor, so in December 2026 it was rewritten as a userscript, soon named Orbit for Earth Engine. The userscript had its own version numbers, up to 3.2.0; the beta restarted the numbering at 0.0.1. The repository was renamed from `dark-mode-gee` to `orbit4ee`. The Stylus file is no longer maintained and was removed after 0.0.1; the v0.0.1 tag still has it.
