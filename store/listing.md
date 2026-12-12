# Chrome Web Store listing: Orbit for Earth Engine (beta)

Paste these into the developer dashboard (https://chrome.google.com/webstore/devconsole).

## Store listing

- **Name** (from the manifest): Orbit for Earth Engine
- **Summary** (from the manifest, 132 characters at most): A modern dark workspace for the Earth Engine Code Editor: activity rail, editor tabs, map kit and editor colour schemes.
- **Category**: Developer Tools
- **Language**: English
- **Homepage URL**: https://github.com/joaosiqueira/orbit4ee
- **Support URL**: https://github.com/joaosiqueira/orbit4ee/issues
- **Visibility**: Unlisted (beta: only people with the link can install it)

### Description

```
Orbit turns the Google Earth Engine Code Editor into a modern workspace, in a dark theme or two light ones.

BETA: this is an early version. Please report problems on GitHub.

Workspace
• Activity rail, editor tabs, a title bar with search, and four map positions (right, left, above or below the code)
• Scripts, Docs and Assets as navigators you browse screen by screen, with filters
• Revision history as a tab, with the diff from any version
• Find and replace with a match count; editor settings (font, size, line height, wrap…)

Map
• A tidy map kit: zoom, full screen, base maps (Orbit Dark and Orbit Light included), saved views, scale
• Layer legends: gradients, classes with names, and vector styles
• Measure distance and area, a coordinate grid, an overview map, go to coordinates
• Timelapse of an area, with dates and labels on each frame, saved as MP4 or GIF
• Drawing tools in one palette, with the geometries in their own panel

Console, Inspector and Tasks
• Charts redrawn with a cleaner look, opened in a large view with CSV, SVG and PNG download
• The Inspector as a table you can copy into a spreadsheet
• Tasks filtered by state and name, with bulk cancel, and the Task Manager page restyled

Themes
• Orbit Dark, Orbit Light and Orbit Classic, plus several editor colour schemes
• The toolbar button turns Orbit on or off and switches the theme

Privacy: Orbit has no server and collects nothing. It runs only on code.earthengine.google.com.

Orbit is an independent project, not affiliated with or endorsed by Google. Earth Engine is a trademark of Google LLC.
```

## Privacy practices tab

- **Single purpose**: Orbit restyles and reorganises the Google Earth Engine Code Editor (code.earthengine.google.com) into a modern workspace with dark and light themes.
- **Permission justifications**
  - `scripting`: registers Orbit's content script on code.earthengine.google.com, so the toolbar switch can turn it on and off, and lets the popup apply the theme and settings to an open Code Editor tab.
  - `storage`: keeps the user's settings (theme, editor colours, map position) and settings chosen while no Code Editor tab is open.
  - Host permission `https://code.earthengine.google.com/*`: the only site Orbit changes.
- **Remote code**: No, I am not using remote code. (The chart library is bundled; the only remote resources are Google Fonts stylesheets and font files.)
- **Data usage**: tick none of the data types. Orbit does not collect or transmit user data.
- **Certifications**: tick all three (no selling, no unrelated use, no creditworthiness use).
- **Privacy policy URL**: https://github.com/joaosiqueira/orbit4ee/blob/master/PRIVACY.md

## Graphics

- Icon: `icons/orbit-128.png` (already in the package)
- Screenshots: 1280×800 PNG, from 1 to 5 (`store/screenshots/`)
- Small promo tile: 440×280 PNG (`store/promo-440x280.png`)

## Package

`node scripts/build-extension.mjs`, then upload `dist/orbit-for-earth-engine-<version>.zip`.
