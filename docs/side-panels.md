# Side panels

Scripts, Docs and Assets open in the side panel from the [activity rail](workspace.md#activity-rail). Orbit shows each one as a **navigator**: you move through it screen by screen, like a file browser, instead of expanding a long tree. GEE's own tree stays in the page, hidden, and Orbit drives it, so everything GEE does still happens the same way.

- [How the navigators work](#how-the-navigators-work)
- [Scripts](#scripts)
- [Revision history](#revision-history)
- [Docs](#docs)
- [Doc tabs](#doc-tabs)
- [Assets](#assets)
- [Geometries](#geometries)

## How the navigators work

- The first screen lists everything at the top level: repositories, API groups or projects.
- Click a row to open it on its own screen. The title block has **back**, a **house** (back to the first screen), the path as breadcrumbs, and the name.
- Each screen has a **filter** field. Esc clears it; in Docs, Enter opens the first match.
- Each navigator remembers the screen you were on across reloads.
- While GEE loads a repository, project or folder, a thin glint runs along the top of the panel. If it takes a moment, the list shows "Opening ‹name›…" with placeholder rows.

## Scripts

![The Scripts panel showing a repository's folders and scripts](images/scripts-navigator.png)

*The Scripts navigator: repositories first, then one repository or folder per screen.*

**What it does.** The first screen lists your repositories by access (Owner, Writer, Reader, Archive), then Examples. A repository or folder screen lists its **Folders** and **Scripts**. Each script row shows when it last changed.

**How to use it.**

- Click a script to open it in an [editor tab](workspace.md#editor-tabs).
- Hover a script row for **Revision history** and **More actions**: Open, Copy require(…), Import into script, Copy link, Open in Google Source, Duplicate…, Rename, Delete.
- The header's buttons create a new file, folder or repository, and refresh.
- A repository or folder screen has tools for **Copy git clone command**, **Open in Google Source**, **Revision history** and **Configure**.

### Saving into a workspace

When the screen you are on belongs to a repository you can write to, it is your **workspace**: a line reads "New scripts are saved here". On the first screen, the workspace is the last writable screen you visited.

The first save of a new script, and New file / New folder, open GEE's save dialog already pointed at the workspace. The repository and folders are shown before the name field ("default / project /"), and you only type the name. **Change location** under the field unlocks the full path and the repository picker; **Use workspace (…)** locks it again.

The dialog itself is tidied up: a title ("Save script", "New script", "New folder", "Save as"), short labels (Location, Description · optional), the full path under the field, and Save or Create as the main button. The description becomes the commit message: Earth Engine script repositories are git repositories, and every save is a commit.

## Revision history

![A script's revision history in an editor tab, with a diff](images/revision-history.png)

*Revision history as a tab: the commit timeline and the diff from the chosen version to the latest.*

**What it does.** Revision history opens in a special editor tab instead of GEE's dialog. For a script, it lists every commit (newest first) and shows the diff from the version you pick to the latest; unchanged lines are folded. For a repository, it lists the commits without diffs.

**How to use it.**

- Open it from a script row's hover action, or from the Revision history tool on a repository or folder screen.
- Pick a version in the timeline to see its diff.
- **Copy this version** copies its text.
- **Restore this version** puts the old text in the editor, unsaved. Nothing changes on the server until you save.
- A script tab, + or Esc brings the code back. The history tab is not kept across reloads.

## Docs

![Orbit Classic with the Docs navigator and a doc tab](../store/screenshots/3-classic-docs.png)

*Orbit Classic: the Docs navigator on the left, a method's documentation in a doc tab.*

**What it does.** The API reference as screens: every group first, then one group per screen with sections for **Groups**, **Constructor**, **Static methods** (or Functions) and **Methods**. The method open in the doc tab is marked.

**How to use it.** Click a group to open it, or type in the filter. On the first screen the filter searches every member. Click a member to open it in the doc tab.

## Doc tabs

**What it does.** A method's documentation opens in a doc tab after your script tabs (a book icon and the member's name), instead of GEE's popup. There is one doc tab: each method you open replaces what it shows. The script stays loaded underneath.

The page shows the breadcrumb and kind, the signature in the editor's colours, the description, an **Arguments** table and **Returns**. Its buttons are:

- **Copy signature**;
- **Insert into script**: the call, with its required arguments, at the cursor;
- a link to the method's page on developers.google.com.

Click the breadcrumb to open the group in the Docs navigator. A script tab, a click in the Scripts panel, + or Esc brings the code back.

## Assets

**What it does.** The first screen has two sections: **Cloud projects** and **Legacy assets**. A project or folder screen lists **Folders**, **Image collections**, **Images** and **Tables**, with the asset path in the title (its prefix muted). The filter searches the loaded assets at any depth.

**How to use it.**

- Click an asset to open GEE's asset details.
- Hover an asset for **Import into script** and **More actions**: Open details, Import, Copy asset ID, Copy as `ee.Image(…)` / `ee.ImageCollection(…)` / `ee.FeatureCollection(…)`, Share…, Rename, Delete.
- The title row's tools run GEE's own (quota, share, the Cloud project's home) plus **Copy asset path**.
- The header's **+** opens GEE's upload menu. **Add a project** shows while GEE offers it. Refresh reloads the list.

Asset IDs are built the way Earth Engine expects them: `projects/<id>/assets/<path>` for Cloud projects; legacy roots (`users/…` or `projects/…`) as they are.

### Upload dialog

GEE's upload dialog (images, shapefiles, CSV) gets a clearer layout: a drop zone for your files (Upload waits until there is one), the asset ID as one field locked to the Assets navigator's workspace (the project and folder you are on), the full ID under it, properties as a small table, and **Advanced options** as a collapsible section with a one-line summary. **Change location** unlocks the root and path; **Use workspace** locks them again.

### Asset details

The details dialog is 1040px wide: a metadata column on the left (thumbnail, a world locator with the asset's extent, the asset ID with copy, dates and other fields) and Description / Images / Properties tabs on the right. The header shows the asset's kind and name, and its buttons (Delete, Share, Import) are compact icon buttons with labels.

### Share dialog

Sharing an asset uses the same dialog layout: a header with the asset's path, labelled rows for people and apps, the public checkbox, and the share link.

## Geometries

**What it does.** The script's imports (geometries you draw, and imported datasets) move from above the code to their own side panel, opened with the **Geometries** icon in the rail. Each row has a tile in the layer's colour, the name and its description ("Polygon, 6 vertices").

**How to use it.**

- Click a row to select the geometry and edit it on the map.
- Row buttons: **eye** (show or hide on the map), **copy** (the geometry as GeoJSON), **gear** (Configure), **trash** (Delete, with GEE's confirmation).
- The panel's header adds a new geometry layer and shows the imports as code.
- With no imports, the panel offers **New layer**.
- Opening another side panel closes Geometries.

Drawing tools are on the map; see [Map > Drawing palette](map.md#drawing-palette).
