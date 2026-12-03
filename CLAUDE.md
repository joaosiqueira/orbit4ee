# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Cursor-style dark theme for the Google Earth Engine Code Editor (`code.earthengine.google.com`), distributed as a userscript (Tampermonkey/Violentmonkey). There is no build, lint or test tooling. `node --check gee-cursor-theme.user.js` is the only automated check (syntax).

- `gee-cursor-theme.user.js`: the theme (current).
- `google-earth-engine-dark-mode.user.css`: the old Stylus theme. It is no longer maintained, and Stylus cannot reach the Shadow DOM parts of today's editor.
- `misc/processing.gif`: used only by the legacy CSS, through an absolute raw.githubusercontent.com URL.

## Architecture of the userscript

The GEE editor mixes three styling worlds, and the script handles each one differently:

1. **Light DOM**: Closure `goog-*` / `jfk-*` widgets, Ace editor, `ui.*` widgets, `.tree-manager`, `.explorer` console output. Styled by `PAGE_CSS`, which is pushed onto `document.adoptedStyleSheets`. Adopted sheets cascade after every `<style>`/`<link>`, so they win ties against `playground.css` and the styles Ace injects at runtime.
2. **Shadow DOM**: Lit/Polymer components such as `ee-tab-panel`, `ee-console`, `ee-console-log`, `ee-task-pane`, `ee-remote-task-list`, `ee-search-box`, `user-box`, `ee-docs-list`, `ee-node-summary`, `ee-gemini-panel`, `paper-*` and `mwc-*`. The script patches `Element.prototype.attachShadow` (runs at `document-start`) and adopts one shared `SHADOW_CSS` sheet into every root. It re-adds the sheet a tick later because Lit overwrites `adoptedStyleSheets` right after `attachShadow`, and a 2 s interval re-checks the roots, held as `WeakRef` (the Docs tab creates more than 3,000 roots). Rules are scoped per component with `:host(<tag>) ...`.
3. **CSS custom properties** on `<html>` (`--ee-legacy-blue`, `--google-material-grey-*`, `--paper-grey-*`, `--mdc-theme-*`, ...). They pierce shadow boundaries and are remapped in `GEE_VARS`. The grey scales are **inverted**: low numbers become surfaces, high numbers become text.

**Fonts and icons.** `CONFIG.webFonts` injects a Google Fonts `<link>` (Geist for the UI, JetBrains Mono for data in the panels: `CONFIG.codeFont` → `--cur-font-code`). The code editor (Ace) uses the system stack `CONFIG.editorFont` (Menlo, Monaco, "Courier New") → `--cur-font-editor`. fonts.googleapis.com is already allowed by GEE's CSP. `tuneAce` re-measures Ace after `document.fonts.ready`, because Ace caches glyph metrics, and the line height comes from CSS `line-height` on `.ace_editor`. Icons are Lucide SVGs turned into `--cur-icon-*` data-URI variables and drawn as CSS masks (`background-color: currentColor`). `IRON_ICONS` maps GEE `iron-icon[icon=...]` names to an icon and a colour; the original SVG is hidden inside each iron-icon's shadow root. Tree chevrons replace GEE's `zippy-tab.svg` on `.zippy > .header::before` / `ee-zippy > [slot=header]::before`. The GEE logo must keep its original colours: only its coloured mark is shown, cropped from GEE's own `/images/GoogleEarthEngine_v2.png` with a background-position, and the name is plain text (the dark wordmark would vanish on the dark bar).

**Layout switcher** (`LAYOUTS`, `applyLayout`). The editor is three nested Closure `goog.ui.SplitPane`s sized in px: outer (code group / `.ui-root` map), code group (`[scripts | editor] | console`), and scripts | editor. The script finds each SplitPane instance through the `closure_lm_*` listeners on its handle, moves the map and code group between the outer containers, and calls the (unminified) `setOrientation`. GEE's resize handler sizes the inner panes as if the default layout were active, so their minified `setSize` (found by regex on the prototype) is wrapped to use the real container size; for the rotated code group it also drops GEE's second argument (a first-pane px size computed for the default layout, which otherwise snaps the console back). Initial splits are set by synthetic mouse drags on the handles (`goog.fx.Dragger` needs `screenX/Y` as well as `clientX/Y`). The mode is stored in `localStorage` (`geeCursorTheme.layout`). Hot reload does not re-run the layout code.

**Activity rail and editor tabs** (`initWorkbench`). The rail is a proxy: its buttons click the original `ee-tab-panel` buttons (the panels get a `cur-railed` attribute that hides their own strips) and mirror their `selected`/`error`/`processing` classes. `#main` gets a 48px margin, and the outer SplitPane's setSize is wrapped to use `#main`'s width. GEE ignores synthetic resize events, so `relayout()` calls the panes' setSize directly; it builds the `goog.math.Size` from the Dragger's limits Rect (`getSize` keeps its name). The side panel is collapsed with the SplitPane's own double-click on the divider. Editor tabs rely on GEE's single editor: a tab stores the script's tree path (repo + folders + file) and, in the background, its unsaved text. Switching tabs works like this: open the script by clicking its tree item (expanding folders as needed), answer GEE's "Unsaved changes, abandon?" `ee-dialog.popup-alert` (its buttons are in the dialog's shadow root and need pointer events), then `setValue` the stashed text. Blank tabs use Reset > "Clear script". The current script comes from `document.title` (`*Name - Earth Engine Code Editor`). Tabs persist in `localStorage` (`geeCursorTheme.tabs`).

**Editor toolbar** (`initToolbar`, `MENU`). GEE's own toolbar buttons stay in the DOM but are made invisible and inert (class `cur-gee-tools`), because the "⋯" menu drives them: buttons via `.click()`, dropdown items via `pickFrom` (opens the `goog-flat-menu-button` next to a button with mousedown/mouseup and presses the matching `goog-menuitem`; `html.cur-proxy` hides the menu meanwhile). Settings clicks the hidden gear inside `settings-menu`'s shadow root (`[cur-hidden]`), so GEE's settings dropdown still anchors at the top right.

**Map controls** (PAGE_CSS "controls floating on the map"). These are CSS only; the map tiles stay untouched. Google Maps' own controls get the same treatment: a `--cur-glass` card (on `.ui-root`) with a `backdrop-filter`, their sprite `<img>`s hidden and Lucide masks drawn instead. The controls are:
- zoom: `.gm-bundled-control`;
- full screen: `button.gm-fullscreen-control`;
- Map/Satellite: `.gm-style-mtc-bbw`, turned into one segmented control;
- the drawing toolbar: `.gmnoprint[role=menubar]`. Its buttons are styled by position (`nth-child`: hand, marker, line, polygon, rectangle), and the active one has `aria-checked`.

The GEE Layers panel is `.map-control-list.layer-list > .inner`. The layer visualization editor is the Closure `.modal-dialog.visualization-popup`, laid out as a 2-column grid. Its radio groups (`.radio-legend > legend`) become segmented controls; GEE fixes the legend's height inline, so the theme overrides it.

**Typography of the bottom panels.** Data (printed values, pixel values, `.explorer` trees, task times) uses `--cur-font-code`. Everything else uses `--cur-font-ui`: titles, section labels, hints, errors, task names and buttons. The rules exist twice, in PAGE_CSS for the slotted light DOM (Inspector) and in SHADOW_CSS for `ee-console-log` / `ee-task-pane` / `ee-remote-task-list`, so change both.

**Editor colour schemes** (`SYNTAX_THEMES`). Each scheme is a list of the 10 `--cur-syn-*` values. `paintSyntax` writes them inline on `<html>`, which beats `PALETTE`, at startup and while you hover a menu row (preview); `setSyntax` also stores the choice in `localStorage` (`geeCursorTheme.syntax`). Closing the menu repaints the saved scheme. Syntax colours must stay in `--cur-syn-*` variables, or the schemes will not reach them.

**Account in the rail** (`geeUser`, `accountMenu`, `accountButton`). GEE's `user-box` stays rendered but is moved out of sight (`html.cur-account`). Its shadow root has three `ee-menu-button`s: help, feedback and project/avatar. Each one wraps a `paper-menu-button` and a `paper-listbox`. The rail's avatar button opens a `.cur-menu` built each time from those listboxes: the account card (email and picture from the project list and `img.user-picture`), the project actions, Help and Feedback as submenus, and Sign out. In the Help and Feedback submenus, disabled rows become section headers and `.divider` rows become separators. Entries run GEE's item by finding it by text at click time and calling `paper-item.click()`, which works while its menu is closed.

All colours derive from the `--cur-*` variables in `PALETTE`. Change colours there rather than hard-coding them in rules.

## Gotchas learned from the live DOM

- Never set `font-family` on a bare `:host` in `SHADOW_CSS`. Icon components (`mwc-icon`, `iron-icon`) get their ligature font from `:host`, so icons would render as text (for example "error_outline").
- GEE writes `background-color: white` **inline** on every `ui.*` widget. Only that default is overridden (attribute selectors on `[style*="background-color: white"]` etc.), so user-set colours (legend swatches) survive. Google Charts defaults are remapped the same way, by `fill` attribute value.
- GEE's own Ace token rules use `!important`, so token rules need `.ace_editor .ace_line ...` specificity plus `!important`. JS token classes in GEE include `ace_ee_static`, `ace_ee_instance` and `ace_ee_constructor`.
- Never force `display: ... !important` on GEE/Closure widgets: GEE hides parts (gamma slider, palette, RGB band selects in the layer visualization editor, the dialog close button) with an inline `display: none`, which only `!important` can beat.
- Popups opened from a dialog can stack below it: the palette colour picker (`.jfk-bubble.ee-colorpicker`, z-index 15) sat under the visualization dialog (z-index 20), so the theme raises it.
- Layer checkboxes in the Layers panel show/hide a sprite `<img>` (inline `display`); the theme draws the box with `:has()` on that img.
- `ee-console`'s intro line ("Use print(...) to write to this console.") is made of bare text nodes in its shadow root, plus a `<code>`. Only `:host(ee-console)` can style the text, and anything set there is inherited by the printed output, so the output's own rules must set their font explicitly.
- Closure radio buttons (`.jfk-radiobutton`) and `goog-flat-menu-button` react to mousedown/mouseup, not to `.click()` alone. Send the full sequence when you drive them from script.
- `.map-control-list .layer .name` also carries the class `expand`; don't filter/invert `.expand`.
- GEE has a native light/dark toggle (`#toogleModeButton` in `user-box`, adds `.dark`). Third-party extensions (for example eeol) also inject dark CSS that is invisible in `document.styleSheets`. Test with them disabled.

## Testing changes

No automated tests beyond the syntax check. Verify in a logged-in Code Editor tab. Re-running the script on an already-themed page only hot-swaps `PAGE_CSS`/`SHADOW_CSS` (see `window.__geeCursorTheme`), so CSS can be iterated without a reload. For example, serve the file on localhost and run `(0,eval)(await fetch(url).then(r => r.text()))` in the page. JS changes (layout, rail, tabs, toolbar) need a page reload with the userscript manager's copy updated. Open every tab (Scripts/Docs/Assets, Inspector/Console/Tasks) and run a script that prints objects, a chart and an error, and that adds a `ui.Panel` with widgets to the map. Also check the map controls, open a layer's visualization editor in both modes (1 band + Palette with the colour picker, 3 bands + Gamma) and click the map to fill the Inspector. The person testing is working in their own account. Restore any editor text you replace, never click Save, and close dialogs without Apply.

Bump `@version` in the userscript header when releasing; userscript managers update from `@updateURL` (raw file on `master`).
