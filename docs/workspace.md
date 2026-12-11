# Workspace

Orbit rearranges the Code Editor's frame: a slim title bar, an activity rail on the left, tabs over the editor, and a choice of where the map goes. This page covers the frame, the editor and Orbit's own settings.

- [Title bar](#title-bar)
- [Activity rail](#activity-rail)
- [Editor tabs](#editor-tabs)
- [Editor toolbar](#editor-toolbar)
- [Find and replace](#find-and-replace)
- [Map position](#map-position)
- [Orbit menu](#orbit-menu)
- [Themes](#themes)
- [Editor colours](#editor-colours)
- [Editor settings](#editor-settings)
- [Account menu](#account-menu)
- [Opening animation](#opening-animation)
- [Chrome extension popup](#chrome-extension-popup)
- [Keyboard shortcuts](#keyboard-shortcuts)

## Title bar

**What it does.** A 40px bar with the Earth Engine mark, the search field, and the map position switcher.

**How to use it.**

- Search works like GEE's: datasets, places and your scripts. On macOS, ⌘K focuses it (on other systems Ctrl+K stays Ace's "find next").
- Type two numbers, such as `-15.8, -47.9`, and the results start with **Coordinates**: "Go to" the point as latitude, longitude, and, when both readings are valid, as longitude, latitude (Earth Engine's order). N/S/E/W letters fix the order. Enter goes to the first one.
- The search result's import action is an icon button ("Import into script").

## Activity rail

**What it does.** The rail replaces GEE's panel tabs with icons. From the top: **Editor**, then Scripts, Docs and Assets, then **Geometries**, then Inspector, Console and Tasks. At the bottom are the Orbit button and your avatar.

**How to use it.**

- Click a side panel's icon to open it; click it again to close the side panel. **Editor** closes the side panel and puts the cursor in the code.
- Inspector, Console and Tasks switch the bottom panel.
- An accent bar marks the open panel. Badges show counts: open editor tabs (on Editor, when more than one), geometry imports, and unsubmitted tasks. A dot shows while tasks run.
- Hover an icon to see its name.

## Editor tabs

![Editor tabs over the code, with Find, Save and Run in the toolbar](images/editor-tabs.png)

*Editor tabs, and the toolbar with Find, Save and Run.*

**What it does.** Each script you open from the Scripts panel gets its own tab. GEE still has a single editor: Orbit stores each tab's script path and, for tabs in the background, their unsaved text, and opens the script again when you switch.

**How to use it.**

- Open a script from the Scripts panel to add a tab. **+** opens a blank script.
- A dot marks unsaved changes. Unsaved text in background tabs survives a page reload.
- The close button shows on hover. On a tab with unsaved changes, the first click turns the button red; click again to close.
- Save, Run and Get link act on the active tab.
- Tabs are remembered across reloads.

Two special tabs can sit after your script tabs: a **doc tab** (a method's documentation, see [Side panels](side-panels.md#doc-tabs)) and a **history tab** (a script's revision history, see [Side panels](side-panels.md#revision-history)). Clicking a script tab, + or Esc brings the code back.

## Editor toolbar

**What it does.** Over the code, on the right: **Find**, **Save**, **Run** and a **⋯** menu.

- **Save** clicks GEE's Save. It shows an accent dot while the script has unsaved changes and is dimmed when there is nothing to save. It is hidden on doc and history tabs.
- **Run** is an icon button. While the script runs (including printed values still computing), the play icon becomes a spinning loader.
- **⋯** holds GEE's other actions: Save, Save as…, Save with a description…; Find and replace…; Run and keep layers, Run with profiler; Get link (shareable snapshot, Manage links, Copy script path); Reset (Clear map, inspector and console; Clear script); Apps; Settings.

GEE's own shortcuts (Ctrl/⌘+Enter to run, Ctrl/⌘+S to save) still work.

## Find and replace

**What it does.** Ace's search box, regrouped as a card at the editor's top right, with a match count ("3 of 12", "No results") and a replace row.

**How to use it.** Press Ctrl+F / ⌘F, click Find in the toolbar, or use ⋯ > Find and replace…. The first row has the replace toggle, the search field with its options inside it (match case, whole word, regular expression), the count, previous / next, and close. The second row (shown with the toggle) has the replace field, **Replace** and **Replace all**.

## Map position

**What it does.** Moves the map relative to the code: below it (GEE's default), above it, to the right or to the left. Side by side, the Console docks under the editor.

**How to use it.** Click one of the four buttons at the right of the title bar, or use the Orbit menu > Map position. The choice is remembered, and you can still drag the dividers.

## Orbit menu

![The Orbit menu with the Theme submenu open](images/orbit-menu.png)

*The Orbit menu, opened from the Orbit mark in the rail.*

The Orbit mark in the rail, above your avatar, opens:

- the version card ("Orbit for Earth Engine", version);
- **Theme**: Orbit Dark, Orbit Light, Orbit Classic;
- **Map position**: the four layouts;
- **Editor colours**: the syntax colour schemes;
- **Editor settings…**;
- **Opening animation**: on or off;
- **What's new**, **Report a problem**, **Source code**: links to this project on GitHub;
- a note that Orbit is an independent project, not affiliated with Google.

## Themes

| Theme | Look |
| --- | --- |
| **Orbit Dark** (default) | Dark greys, a blue accent, the Orbit Dark base map |
| **Orbit Light** | Neutral light greys, white menus and cards, a burnt-orange accent, the Orbit Light base map |
| **Orbit Classic** | The Code Editor's own colours (white editor, grey chrome, GEE's blue, Roboto) in Orbit's layout, on Google's road map |

Switch in the Orbit menu > Theme, or from the extension's popup. Each theme remembers its own editor colours and base map. Charts are redrawn in the new theme's colours.

## Editor colours

**What it does.** Sets the code's syntax colours.

- With Orbit Dark: Orbit Dark (the default), One Dark, Tokyo Night, GitHub Dark, Dracula, Monokai and Nord.
- With Orbit Light and Orbit Classic: Orbit Light, GitHub Light, One Light, Solarized Light and Earth Engine (the Code Editor's own colours, with bold keywords; Classic's default).

**How to use it.** Orbit menu > Editor colours. Hovering a row previews it in the editor; clicking keeps it. Every scheme meets a 4.5:1 contrast ratio on its editor background, comments included.

## Editor settings

**What it does.** A small card over the editor's top right with the code editor's options. Changes apply as you make them and are remembered.

| Setting | Options |
| --- | --- |
| Font | Menlo (System), JetBrains Mono, Fira Code, Source Code Pro, IBM Plex Mono, Roboto Mono, Ubuntu Mono, Courier New |
| Size | 10 to 24 px (default 14) |
| Line height | 1.4 to 2.0 × the size (default 1.6) |
| Ligatures | on / off |
| Tab size, spaces or tabs | default 2 spaces |
| Word wrap, line numbers, indent guides, active line, invisible characters, auto-close brackets | on / off |

**How to use it.** Orbit menu > Editor settings…. Close it with Esc, × or a click outside. **Reset** goes back to the defaults. Web fonts are loaded from Google Fonts the first time you pick them.

## Account menu

Your avatar at the bottom of the rail opens a menu built from GEE's own: your account and Cloud project, the project actions, **Help** and **Feedback** as submenus, and **Sign out**.

## Opening animation

While the Code Editor loads, Orbit shows the Earth Engine mark with a satellite drawing an orbit around it, and Orbit's name below. It leaves when the editor, map and rail are ready (after at least 3.5 seconds, or 1.2 seconds with reduced motion), or after 15 seconds. Click or press any key to skip it. Turn it off in the Orbit menu > Opening animation.

## Chrome extension popup

With the Chrome extension, Orbit's button in Chrome's toolbar opens a popup:

- a switch that turns Orbit on or off (open Code Editor tabs reload);
- **Theme** (Dark, Light, Classic), **Map position** and **Editor colours**;
- **Open the Code Editor**, **Find and replace**, **Editor settings…**, and **Keyboard shortcuts** (Chrome's shortcuts page);
- What's new, Report a problem and Source code.

Settings picked while no Code Editor tab is open are applied when one opens.

On Chrome's shortcuts page (`chrome://extensions/shortcuts`) you can give keys to **Turn Orbit on or off** and **Switch the theme**. They have no keys by default.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Ctrl+Enter / ⌘+Enter | Run (asks first when the map shows another script's layers) |
| Ctrl+Shift+Enter / ⇧⌘↵ | Run and keep layers |
| Ctrl+S / ⌘+S | Save (GEE's shortcut) |
| Ctrl+F / ⌘F | Find and replace |
| ⌘K (macOS) | Focus the search |
| Esc | Close menus, dialogs and cards; from a doc or history tab, back to the code |
