# Writing scripts that get the most out of Orbit

Orbit works with any Earth Engine script: you don't have to change your code. But a few habits make legends, charts and map panels come out better. This page shows them with code you can paste into the Code Editor.

Everything here is plain Earth Engine JavaScript. Scripts written this way still run the same without Orbit.

- [Layer names](#layer-names)
- [Legends for categorical images](#legends-for-categorical-images)
- [Gradient, RGB and grey legends](#gradient-rgb-and-grey-legends)
- [Legends for vector layers](#legends-for-vector-layers)
- [Charts](#charts)
- [Tables](#tables)
- [Panels on the map](#panels-on-the-map)
- [Widgets](#widgets)
- [Running scripts and multiple maps](#running-scripts-and-multiple-maps)
- [Exports](#exports)

## Layer names

Give every layer a name, and make the names unique:

```js
Map.addLayer(image2020, vis, 'Land cover 2020');
Map.addLayer(image2023, vis, 'Land cover 2023');
```

Orbit remembers a few things per layer **name**: whether its legend is open, whether it shows every class, "Only classes in view", and the property chosen in "Label by". Two layers with the same name share these choices. Layers without a name get GEE's default ("Layer 1", "Layer 2", …), which changes when you reorder your code.

Layers you add hidden still get a legend:

```js
Map.addLayer(image, vis, 'Slope', false); // shown = false: unchecked, the legend still works
```

## Legends for categorical images

Each row in the Layers card has a chevron that opens its legend (see [Layers and legends](layers.md)). For an image, Orbit reads the visualization parameters you passed to `Map.addLayer` and, when it needs them, the image's band names and properties.

Orbit shows a **class legend** (one swatch per value) in these cases.

### (a) A lookup palette

Use integer `min` and `max`, and a palette with exactly `max − min + 1` colours. Each colour then belongs to one value, and Orbit lists the values with their colours.

```js
// ESA WorldCover classes 10, 20, ... 100, remapped to 1 ... 11
var wc = ee.ImageCollection('ESA/WorldCover/v200').first();
var classes = wc.remap([10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100],
                       [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).rename('class');

Map.addLayer(classes, {
  min: 1,
  max: 11,                     // 11 - 1 + 1 = 11 colours
  palette: ['006400', 'ffbb22', 'ffff4c', 'f096ff', 'fa0000', 'b4b4b4',
            'f0f0f0', '0064c8', '0096a0', '00cf75', 'fae6a0']
}, 'WorldCover (codes)');
```

This legend shows the codes 1 to 11 with their colours, but no names: `remap` returns a new image without the original's properties.

If `min`/`max` are not integers, or the palette has a different number of colours, you get a gradient instead (see below). Lookup palettes are read up to 256 colours.

### (b) Class properties on the image

Earth Engine datasets often describe their classes with three image properties, named after the band:

- `<band>_class_values`: the codes, for example `[10, 20, 30]`
- `<band>_class_names`: one name per code
- `<band>_class_palette`: one colour per code (hex, with or without `#`)

Orbit reads them. Without any visualization parameters, they are enough for a full legend with names:

```js
// ESA WorldCover carries Map_class_values / _names / _palette
var wc = ee.ImageCollection('ESA/WorldCover/v200').first();
Map.addLayer(wc, {}, 'WorldCover');
```

You can set them yourself on any image. For example, to give the remapped image above its names:

```js
var names = ['Tree cover', 'Shrubland', 'Grassland', 'Cropland', 'Built-up',
             'Bare / sparse vegetation', 'Snow and ice', 'Permanent water bodies',
             'Herbaceous wetland', 'Mangroves', 'Moss and lichen'];
var codes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

var named = classes.set({
  class_class_values: codes,   // the band is called "class"
  class_class_names: names
});
Map.addLayer(named, {min: 1, max: 11, palette: [/* the same 11 colours */]}, 'WorldCover (named)');
```

How the pieces combine:

| Visualization parameters | Image properties | Legend |
| --- | --- | --- |
| none | values + palette (+ names) | one row per value, in the property colours, with names if given |
| lookup palette (integer min/max, max − min + 1 colours) | none | every code from min to max, no names |
| lookup palette | values (+ names), every value an integer between min and max | **only the listed values**, each in its code's colour from the lookup palette, with names |
| a palette with as many colours as there are values | values (+ names) | one row per value, paired with the palette in order |

Notes:

- The property names use the band the layer shows: the first of `bands` in your visualization parameters, or else the image's first band. If you rename the band, rename the properties too.
- Image operations (arithmetic, `remap`, `rename` on a new image, and so on) usually drop properties. Call `.set()` on the image you add to the map.
- Keep the three lists in the same order and of the same length.

### A MapBiomas-style legend

Land-cover products like MapBiomas use codes from 0 up to about 69, but only some of them appear, each with its own name and colour. Write the legend once as a list, then build the arrays and a lookup palette from it:

```js
// MapBiomas Brazil, Collection 9 (replace with your own asset and band)
var asset = 'projects/mapbiomas-public/assets/brazil/lulc/collection9/mapbiomas_collection90_integration_v1';

// code, name, colour (an excerpt; the colours here are only an example)
var legend = [
  {code: 3,  name: 'Forest Formation',        color: '1f8d49'},
  {code: 4,  name: 'Savanna Formation',       color: '7dc975'},
  {code: 9,  name: 'Forest Plantation',       color: '7a5900'},
  {code: 15, name: 'Pasture',                 color: 'edde8e'},
  {code: 21, name: 'Mosaic of Uses',          color: 'ffefc3'},
  {code: 24, name: 'Urban Area',              color: 'd4271e'},
  {code: 33, name: 'River, Lake and Ocean',   color: '2532e4'},
  {code: 39, name: 'Soybean',                 color: 'f5b3c8'}
];

var values  = legend.map(function (c) { return c.code; });
var names   = legend.map(function (c) { return c.name; });
var palette = legend.map(function (c) { return c.color; });

// A lookup palette: one colour per code from 0 to 69 (70 colours).
// Codes not in the legend get a neutral colour.
var lookup = [];
for (var i = 0; i <= 69; i++) lookup.push('d5d5e5');
legend.forEach(function (c) { lookup[c.code] = c.color; });

var lulc = ee.Image(asset)
  .select(['classification_2023'], ['classification'])
  .set({
    classification_class_values: values,
    classification_class_names: names,
    classification_class_palette: palette
  });

Map.addLayer(lulc, {min: 0, max: 69, palette: lookup}, 'MapBiomas 2023');
```

The map is drawn with the 70-colour lookup palette, and the legend lists only the eight classes in `values`, with their names, in the colours the map uses. Without the properties, the legend would list all 70 codes.

![Orbit Dark with a MapBiomas map and its class legend open](../store/screenshots/1-dark-legend.png)

*A class legend built from `classification_class_values` and `classification_class_names`.*

### Long class lists

When a legend has more than 12 classes, it shows the first 8 and a **+N classes** button (then **Show fewer**). It also offers **Only classes in view**: Orbit counts the pixels in the current view (a frequency histogram at the map's scale) and lists only the classes found there. The count is refreshed when you pan or zoom.

## Gradient, RGB and grey legends

**Gradient.** A single band with a palette that is not a lookup palette gives a colour bar with the band name and the `min` and `max` at its ends:

```js
var dem = ee.Image('USGS/SRTMGL1_003');
Map.addLayer(dem, {min: 0, max: 3000, palette: ['006633', 'e5ffcc', '662a00', 'd8d8d8', 'f5f5f5']}, 'Elevation');
```

Watch out for small integer ranges: `{min: 0, max: 1, palette: ['white', 'green']}` has exactly `max − min + 1` colours, so it is read as two classes (0 and 1), not a gradient. That is usually what you want for a mask. For a continuous 0–1 index, use three or more colours, or non-integer limits.

**Grey.** A single band without a palette shows a black-to-white bar with the range:

```js
Map.addLayer(dem, {min: 0, max: 3000}, 'Elevation (grey)');
```

**RGB.** Three bands show three rows (red, green, blue) with each band's name and range, plus the gamma when you set one:

```js
var s2 = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterDate('2024-06-01', '2024-09-01')
  .filterBounds(ee.Geometry.Point([-47.9, -15.8]))
  .median();
Map.addLayer(s2, {bands: ['B4', 'B3', 'B2'], min: 0, max: 3000, gamma: 1.2}, 'Sentinel-2 RGB');
```

**Other cases.**

- An image added with no visualization parameters and no class properties shows "No visualization parameters".
- An image you styled yourself with `.visualize()` before adding it shows "Styled in the script": Orbit can't see the original values.

## Legends for vector layers

**Plain colour.** `Map.addLayer(fc, {color: ...})` gives one swatch per geometry type (point, line, polygon) in the layer's colour, with the number of features:

```js
var countries = ee.FeatureCollection('USDOS/LSIB_SIMPLE/2017')
  .filter(ee.Filter.eq('wld_rgn', 'South America'));
Map.addLayer(countries, {color: 'ff7f0e'}, 'Countries');
```

Collections that mix geometry types list one row per type with its count (exact up to 5,000 features).

**`style()`.** With `fc.style({...})`, the swatch follows the style (fill, dashes, point shape), and a line under it summarises it, for example "width 2 · dashed · fill 20%":

```js
Map.addLayer(countries.style({color: '1e88e5', fillColor: '1e88e533', width: 2, lineType: 'dashed'}), {}, 'Countries (styled)');
```

**One style per feature.** With `styleProperty`, each feature carries its own style dictionary. The legend then lists the distinct styles (up to 64):

```js
var zones = ee.FeatureCollection([
  ee.Feature(ee.Geometry.Rectangle([-48.2, -16.0, -47.6, -15.5]),
             {name: 'Core', style: {color: 'd62728', fillColor: 'd6272844', width: 2}}),
  ee.Feature(ee.Geometry.Rectangle([-48.8, -16.5, -47.0, -15.0]),
             {name: 'Buffer', style: {color: 'ff7f0e', fillColor: '00000000', width: 2, lineType: 'dashed'}})
]);
Map.addLayer(zones.style({styleProperty: 'style'}), {}, 'Zones');
```

![A vector legend with one row per style, named by a property](images/legend-vector.png)

*A per-feature style legend: "2 styles · labels: name".*

The legend's header reads "N styles · labels: ‹property›". Click the property to open **Label by** and pick which property names each style (or None, which shows the colour). Orbit pre-selects the first property whose name looks like a name: `name`, `nome`, `label`, `class`, `classe`, `title`, `titulo`, or anything ending in `_name` / `_nome` or starting with `name_` / `nm_` (case does not matter). So a `name` property, as above, is picked for you. Orbit reads the styles and names from the first 5,000 features.

**Labels on the map.** Layers drawn from a FeatureCollection (`Map.addLayer(fc, ...)` or `fc.style(...)`) also get a tag button in their row. It opens a "Label by" menu of the first feature's properties; pick one to write that property at the features' centroids. Orbit reads the first 1,000 features, draws only the labels inside the view, and drops labels that would overlap. This choice is also kept per layer name, until you reload the page.

## Charts

Orbit redraws `ui.Chart` charts in its own style. Most charts are drawn with ECharts; the rest stay on Google Charts with Orbit's colours and fonts. Either way, the chart keeps working with `ui.Chart` events such as `onClick`.

### Which charts are redrawn with ECharts

A chart is drawn with ECharts when all of these hold:

- its type is `LineChart`, `AreaChart`, `SteppedAreaChart`, `ColumnChart`, `BarChart`, `ScatterChart`, `PieChart` or `Histogram`;
- every column after the first (the x axis, or the slice names) holds numbers;
- no column has a role (tooltip, interval, annotation, style, …);
- no `trendlines`;
- no series has `targetAxisIndex` (a second value axis) or its own `type`;
- `isStacked` is not `'percent'` or `'relative'`, and `orientation` is not `'vertical'`.

Anything else (for example `ComboChart`, a chart with a trend line, or a chart with two y axes) is drawn by Google Charts, with Orbit's defaults for the options you did not set.

The usual `ui.Chart.image.*` and `ui.Chart.feature.*` charts are line, scatter, column and pie charts over numbers, so they get ECharts:

```js
var ndvi = ee.ImageCollection('MODIS/061/MOD13Q1').select('NDVI')
  .filterDate('2020-01-01', '2024-01-01');
var point = ee.Geometry.Point([-47.9, -15.8]);

var chart = ui.Chart.image.series(ndvi, point, ee.Reducer.mean(), 250)
  .setOptions({
    title: 'NDVI at the point',
    vAxis: {title: 'NDVI (× 10,000)'},
    colors: ['2e7d32']
  });
print(chart);
```

### Options

Options you set win over Orbit's defaults: title, `colors` and per-series colours, axis titles, `viewWindow`, log scales, legend position, line width, point size, curve type and stacking are all carried over. Two of GEE's own defaults are dropped: `ui.Chart`'s legend at the top right (Orbit puts it at the top left), and a width or height equal to the card's size (the chart fills its card instead).

In the Console, a chart card is 268px tall unless you give the chart a height:

```js
chart.style().set({height: '400px'});
```

With ECharts, line charts have no point marks at rest; clicking in the plot picks the nearest row and series, which is what `chart.onClick` receives. Histograms are binned by Orbit (`histogram.bucketSize` if you set it). Series longer than 200 rows can be zoomed inside the plot (scroll or pinch).

### The large view

Every chart card has an **Expand chart** button at its top right (GEE's pop-out, which used to open a new window). It opens the chart in a large dialog with **Download CSV / SVG / PNG**, and a text size control (75% to 200%; − / + / 0 on the keyboard). Esc closes it. See [Console and charts](console.md).

## Tables

`ui.Chart` with the `Table` chart type is drawn as a card with a "Table · N rows" header and a sticky header row:

```js
var fc = ee.FeatureCollection([
  ee.Feature(null, {site: 'A', ndvi: 0.61, area_ha: 120}),
  ee.Feature(null, {site: 'B', ndvi: 0.44, area_ha: 85}),
  ee.Feature(null, {site: 'C', ndvi: 0.72, area_ha: 240})
]);
var table = ui.Chart.feature.byFeature(fc, 'site', ['ndvi', 'area_ha'])
  .setChartType('Table');
print(table);
```

Its expand button opens the large view with every row and a CSV download.

## Panels on the map

Panels you add to the map with a position float as glassy cards:

```js
var panel = ui.Panel({
  widgets: [ui.Label('Land cover 2023', {fontWeight: 'bold'}), ui.Label('Source: MapBiomas')],
  style: {position: 'bottom-left', padding: '8px 12px'}
});
Map.add(panel);
```

![Script widgets on the map as glass cards](images/map-panels.png)

*Panels added with `style.position`, placed clear of Orbit's map controls.*

**Placement.** The positions are `top-left`, `top-center`, `top-right`, `middle-left`, `middle-right`, `bottom-left`, `bottom-center` and `bottom-right`. Orbit moved some of the map's controls (Layers to the top left, the drawing palette and map kit to the right, the overview at the bottom left, the coordinates at the bottom centre), so it places script panels itself:

- 10px from the map's edges, 8px apart when several share a position;
- right-side panels sit left of the map kit;
- a panel that would cover one of Orbit's controls moves past it, along its stack. If moving would push it off the map (a very tall panel, for example), it stays where it is.

**Backgrounds and colours.** GEE gives every widget a white background by default. Orbit replaces only that default, so colours you set yourself are kept: legend swatches, coloured labels, and so on. A map panel with GEE's default background becomes a glass card in the current theme.

This has one consequence: if you set a light `backgroundColor` on a panel, Orbit keeps it, but text without its own colour uses the theme's text colour, which is light in Orbit Dark. Either leave `backgroundColor` unset (recommended: the panel then follows the theme), or set a matching text colour too:

```js
// follows the theme
var a = ui.Panel({style: {position: 'top-right'}});

// your own colours: set both
var b = ui.Panel({style: {position: 'top-right', backgroundColor: '#fafafa'}});
b.add(ui.Label('Legend', {color: '#222222', backgroundColor: '#fafafa'}));
```

Note that `backgroundColor: 'white'` is the same value GEE writes by default, so Orbit treats it as the default and replaces it. Use another light value such as `#fafafa` if you really want white.

**Borders.** A panel you give a border is drawn as a card with rounded corners:

```js
ui.Panel({style: {border: '1px solid #888', padding: '8px'}});
```

A legend built from `ui.Label` swatches keeps its colours:

```js
function row(color, name) {
  return ui.Panel([
    ui.Label('', {backgroundColor: color, padding: '8px', margin: '4px 8px 4px 0'}),
    ui.Label(name, {margin: '4px 0'})
  ], ui.Panel.Layout.flow('horizontal'));
}
Map.add(ui.Panel([row('#1f8d49', 'Forest'), row('#edde8e', 'Pasture')], null,
                 {position: 'bottom-right'}));
```

## Widgets

All `ui.*` widgets use the theme's fonts and colours. A few behave a little differently:

- **`ui.DateSlider`** is drawn like a slider: a thin track filled up to the chosen period, labels under it (years in bold, the chosen one in the accent colour), and ◀ ▶ buttons. The readout repeats the period ("Dec 21, 2021 – Jan 20, 2022") and is hidden when it would only repeat the label.
- **Date fields** (the DateSlider's, or any `input[type=date]` in a widget) open Orbit's calendar instead of the browser's: arrow keys, Page Up / Page Down (month), Home / End (week), Today, Esc. Dates outside the field's range are struck out, and the DateSlider's period is shown as a band. Dates are in UTC.
- **`ui.Slider`** has a thin track filled in the accent colour up to the thumb.
- **`ui.Checkbox`** is a 28px row; its label and box highlight together on hover.
- **`ui.SplitPanel` with `wipe: true`** draws a single accent line down the map with a grip in the middle.
- Disabled widgets are dimmed.

Building widgets works as usual: no Orbit-specific API is needed.

## Running scripts and multiple maps

- **Run** (or Ctrl+Enter / ⌘+Enter) runs the script. If the map already shows layers from **another** script, Orbit asks first: **Add** to this map (↵), **Replace** its layers (R), or open a **New map** (N).
- **Run and keep layers**: Shift-click Run, press Ctrl+Shift+Enter / ⇧⌘↵, or use ⋯ > Run and keep layers. This adds without asking.

When layers are kept, Orbit runs the earlier scripts again, quietly, each time you run: their layers are real layers (Inspector, opacity and the visualization editor work), but those re-runs don't print, don't create export tasks, and their `Map.centerObject`, `Map.setCenter`, `Map.setZoom` and `Map.setOptions` calls are ignored. Only the script you are running moves the map. An error in an earlier script does not stop the current one.

Maps (created with New map or the map kit's Maps button) live until you reload the page. See [Map](map.md#multiple-maps).

## Exports

`Export.*` calls work as usual. When a run creates new tasks, the Tasks button in the rail shows a badge and, unless the Tasks panel is open, a notice appears at the bottom left with **Run** (one task), **Run all**, or **Run N new** (when older tasks are waiting too), and **Open Tasks**. Run opens each task's configuration dialog in turn; closing a dialog without submitting stops the sequence. See [Tasks](tasks.md).
