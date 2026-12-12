# Map

Orbit redraws the map's controls as cards in the theme's colours and adds tools for measuring, navigating and keeping several maps. The map tiles themselves are unchanged. For the Layers card and legends, see [Layers and legends](layers.md).

- [Map kit](#map-kit)
- [Base maps](#base-maps)
- [Drawing palette](#drawing-palette)
- [Measure](#measure)
- [Timelapse](#timelapse)
- [Coordinates bar](#coordinates-bar)
- [Right-click menu](#right-click-menu)
- [Grid, overview and north arrow](#grid-overview-and-north-arrow)
- [Saved views](#saved-views)
- [Go to coordinates](#go-to-coordinates)
- [Labels](#labels)
- [Multiple maps](#multiple-maps)
- [Panels from scripts](#panels-from-scripts)

## Map kit

**What it does.** A single column of 38px tiles at the map's bottom right replaces Google's separate controls. From the top:

1. **North arrow** (decorative: the map never rotates);
2. **Zoom** in and out;
3. **Full screen**;
4. **Maps**: your [maps](#multiple-maps);
5. **Base map**: the base map menu;
6. **Saved views**;
7. **Info**: Keyboard shortcuts, Map data (when Google offers it), switch the scale between kilometres and miles, and Open in Google Maps;
8. **Scale**: click to open it into the map scale; click again to close it. Orbit remembers whether it is open.

Google's logo and the map data attribution with Terms stay visible at the bottom, as Google's terms require.

The map is a raster map created by GEE, so tilt and rotation are not available.

## Base maps

![The base map menu with the Show on map section](../store/screenshots/4-dark-basemaps.png)

*The base map menu: Orbit's two maps, Google's types, and Show on map.*

**What it does.** The menu lists **Orbit Dark** and **Orbit Light** (two base maps in the themes' greys; the current theme's own comes first), then Google's **Map**, **Terrain**, **Satellite** and **Satellite with labels**, then any custom map types. Each theme remembers its own choice: Orbit Dark opens on the Orbit Dark map, Orbit Light on the Orbit Light map, and Orbit Classic on Google's Map.

GEE switches back to the road map every time it opens a script; Orbit puts your saved base map back.

**Show on map** (in the same menu) toggles **Coordinates**, **Grid**, **Overview map**, **North arrow** and **Geometry names**. Coordinates, north arrow and geometry names are on by default. The menu stays open while you toggle.

## Drawing palette

**What it does.** GEE's drawing toolbar becomes a palette at the map's top right with two grouped buttons, **Draw** and **Measure**, and the **Timelapse** button. A click on a group opens it to the left:

- Draw: hand (pan), point, line, polygon, rectangle;
- Measure: distance, area.

Picking a tool closes the flyout, and the group's button takes the tool's icon. [Timelapse](#timelapse) has no flyout: a click turns it on or off.

**Geometry Imports** sits under the palette. At rest it is a small icon in the colour and shape of the geometry you are editing; hover it to open the full list (colour dot, name, description, lock and edit, and **New layer**). While you draw, a pill at the top centre shows the geometry's colour, the mode ("Polygon drawing."), its name and vertex count, lock, and an × to stop.

Drawn geometries have a 3px outline, a light fill, and vertices drawn as dots in the layer's colour with a white ring. Points are drawn as dots too.

Note that selecting a drawing tool makes GEE create an (empty) geometry import in your script, as it always has.

## Measure

![Measuring a distance on the map](images/measure.png)

*Measuring a path: the running total sits at its end.*

**How to use it.**

- **Distance**: click the points of a path (any number of segments). Double-click, press Enter, or click the last point again to finish. The total sits at the end of the path.
- **Area**: click the vertices. Double-click, press Enter, or click the first vertex to close it. The area and perimeter show at the centre.
- Esc or the × in the pill at the top stops measuring. Picking a drawing tool stops it too.

Measurements are geodesic (on the sphere) and use the scale's units (kilometres or miles). Double-click zoom is off while you measure.

## Timelapse

![Selecting an area for a timelapse, with the settings card](images/timelapse-area.png)

*Selecting the area: the rectangle, its size, and the settings card in Layer mode.*

**What it does.** Animates an area of the map through time, with labels drawn on each frame, and saves it as a video or a GIF.

**How to use it.**

1. Click **Timelapse** in the palette (or right-click the map > **Timelapse of this view**) and drag a rectangle. Its corners and sides stay adjustable; a chip shows its size in km.
2. In the card that opens, pick the **source**:
   - **Layer**: a layer on the map that is an image collection (`Map.addLayer(collection, vis)`), or an image with one band per year, such as MapBiomas' `classification_1985` … `classification_2023` (one frame per band). The frames use the layer's visualization. Layers that are neither are listed but disabled, with the reason.
   - **Collection**: a collection ID, a start and end date, and the visualization (bands, min, max, an optional palette).
3. For a collection, choose the **step** (Year, Month, Week or Each image) and how each frame's images are **combined** (Mosaic, Median or Mean). The card counts the frames over the rectangle.
4. Set the **size** (480, 720 or 1000 px on the longest side) and the **speed** (1–30 frames per second).
5. Choose the **labels**: the date (2020, 2020-06, Jun 2020 or 2020-06-15), a title, a scale bar, a north arrow and the legend (for a palette), and the corner for the date and title.
6. Click **Create**. Orbit asks Earth Engine for one thumbnail per frame (four at a time, with Stop) and opens the player.

![The timelapse player with a labelled frame](images/timelapse-player.png)

*The player: a monthly NDVI frame with its title, date, scale bar, north arrow, legend and attribution.*

**The player** plays, pauses (Space), steps frame by frame (← →), scrubs, changes speed (0.5×, 1×, 2×) and loops. **Download MP4** records the video in the browser (WebM where MP4 is not available); **Download GIF** encodes an animated GIF. **Copy as script** copies a script with the same frames: `ui.Thumbnail` to preview them and `Export.video.toDrive` to export them at full size. Earth Engine's video export has no text, so the labels appear only in Orbit's own timelapse.

A preview makes at most 120 frames; for more, use a longer step or Copy as script. The frames are in Web Mercator, like the map. Areas with no data in a frame show black.

## Coordinates bar

A small bar at the bottom centre shows the coordinates under the cursor. Click them to copy. The **DD / DMS** button switches between decimal degrees and degrees, minutes, seconds; the choice is remembered. The bar also confirms other copies with "Copied".

## Right-click menu

Right-click the map for:

- the point's coordinates (as a header);
- **Copy coordinates**, **Copy as ee.Geometry.Point** (longitude first);
- **Copy view as ee.Geometry.Rectangle**;
- **Measure distance from here**, **Measure area from here**;
- **Timelapse of this view** (the view, inset 10%);
- **Center map here**;
- **Save this view**.

Your browser's own menu is suppressed only over the map itself; panels and fields on the map keep theirs.

## Grid, overview and north arrow

Turn them on in the base map menu > Show on map.

- **Grid**: latitude and longitude lines, at least 90px apart, labelled on the top and left edges.
- **Overview map**: a small map at the bottom left, five zoom levels out, with the current view as a rectangle. It sits under the other controls.
- **North arrow**: the first tile of the map kit, for screenshots.

## Saved views

The bookmark tile in the map kit opens **Saved views**: **Save current view** (you name it), click a view to go there, delete views on hover. Views are kept in your browser.

## Go to coordinates

Type two numbers into the title bar's search (for example `-15.8, -47.9`). A **Coordinates** section appears above the results with the point as latitude, longitude and, when that reading is also valid, as longitude, latitude (Earth Engine's order). N, S, E and W fix the order (`15.8S 47.9W`). Enter goes to the first; the map pulses at the point.

GEE's own Places result for the same text reads the numbers as longitude, latitude.

## Labels

- **Geometry names**: your geometry imports are labelled with their names on the map. Turn this off in Show on map.
- **Feature labels**: FeatureCollection layers get a tag button in their row in the Layers card. Pick a property to label the features with it. See [Layers and legends](layers.md#label-by).

Labels are drawn only inside the view, and labels that would overlap are dropped.

## Multiple maps

GEE has one map, but Orbit lets you keep several.

**When you run.** If the map shows layers from another script, Run asks first:

- **Add to ‹map›** (↵): keep its layers and add this script's on top;
- **Replace layers in ‹map›** (R): clear the map, then add these;
- **New map** (N): open these in a new map; the current one stays as it is.

Shift-click Run, Ctrl+Shift+Enter / ⇧⌘↵, or ⋯ > Run and keep layers adds without asking.

**The Maps button** (in the map kit) lists your maps by name. Click one to show it (each map keeps its own view), rename or close it on hover, or start a **New map**. The Layers card names the map on show when there are several, or "N scripts" when one map holds several scripts.

Layers from earlier scripts are real layers: the Inspector, opacity and the visualization editor work on them. To bring them back, Orbit runs those scripts again silently: no console output, no export tasks, and no re-centring. A map keeps its layers when you switch editor tabs. Maps last until you reload the page.

## Panels from scripts

Panels your script adds with `Map.add(panel)` and a `style.position` become glassy cards and are placed clear of Orbit's controls. See [Writing scripts](scripting.md#panels-on-the-map).

![Script widgets on the map as glass cards](images/map-panels.png)

*A script's panels on the map.*
