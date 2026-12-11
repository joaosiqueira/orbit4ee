# Privacy policy: Orbit for Earth Engine

Last updated: 11 December 2026

Orbit for Earth Engine ("Orbit") is a browser extension and userscript that restyles the Google Earth Engine Code Editor (`code.earthengine.google.com`). It is an independent project, not affiliated with or endorsed by Google.

## What Orbit collects

Nothing. Orbit has no server, no analytics, no telemetry and no advertising. It never sends your data to its author or to any third party.

## What Orbit keeps on your computer

To remember your choices, Orbit stores the following in your browser's local storage (`localStorage` on the Code Editor's site and the extension's `chrome.storage.local`). None of it leaves your computer:

- settings: theme, editor colours, editor settings, map position, base map, map overlays, the opening animation switch;
- the editor tabs you have open (each script's path) and, for tabs in the background, their unsaved text;
- the screens the Scripts, Docs and Assets panels were on, and your saved map views.

Removing the extension (or clearing the site's data) deletes all of it.

## What Orbit does inside the Code Editor

Orbit runs only on `https://code.earthengine.google.com/*`. Inside that page it:

- changes the page's look and layout;
- calls Earth Engine's own services, from the page and as the signed-in user, to do what you ask: for example reading a script's revision history, listing tasks, cancelling the tasks you choose or fetching the values for a layer's legend. For the Code Editor's script services it reuses the security tokens the Code Editor itself sends. These requests go only to Google's Earth Engine servers, exactly as the Code Editor's own requests do.

## Network requests to others

- **Google Fonts** (`fonts.googleapis.com`, `fonts.gstatic.com`): Orbit loads its fonts from Google Fonts, which receives the usual request information (such as your IP address). See Google's privacy policy.
- **Links you click**: the menu's What's new, Report a problem and Source code open this project's GitHub pages.

No code is downloaded at run time: the chart library (Apache ECharts) is bundled with the extension.

## Permissions (Chrome extension)

- `scripting` and access to `code.earthengine.google.com`: to run Orbit in the Code Editor, and to turn it on or off from the toolbar button.
- `storage`: to keep the settings above.

## Contact

Questions or problems: https://github.com/joaosiqueira/orbit4ee/issues
