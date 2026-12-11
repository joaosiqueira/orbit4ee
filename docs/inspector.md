# Inspector

Click the map with the Inspector open to see the values under that point. Orbit shows them as a table you can filter and copy, with GEE's own tree one click away.

![Orbit Light with the Inspector showing a point and a table of values](../store/screenshots/2-light-inspector.png)

*Orbit Light: the point card and the table of every layer's values.*

## What it does

Orbit reads GEE's Inspector (which stays in the page, out of sight) and shows:

- **The point card**: longitude and latitude (in Earth Engine's order), zoom and scale, with **Copy coordinates** and **Copy as ee.Geometry.Point**.
- **The table**: a NAME / VALUE header and rows grouped by layer. Images show their pixel values; FeatureCollections show each feature's properties (Orbit opens up to 20 features).

The table updates when you click another point, or when GEE finishes loading values.

## How to use it

- **Filter**: the field in the toolbar keeps the rows whose name or value matches, or whole layers whose name matches. Matches are highlighted.
- **All / Pixels / Objects**: show every layer, only image layers, or only vector layers.
- **Copy table** (the icon at the right of the table header): copies the visible rows as tab-separated text, with columns for layer, kind, feature, name, value, longitude and latitude. It pastes as a table into a spreadsheet.
- **View toggle**: switches between the table and **Earth Engine's view**. The icon shows the view you will switch to.

## Earth Engine's view

This is GEE's own Inspector tree, with all its behaviour, in Orbit's style: section headings, each layer as a card, keys in the interface font, values in a monospaced font (strings and numbers in the editor's colours), and a guide line per nested level. The band charts lose their white text halo.

## Minimize

The Inspector's bar ends with **Minimize panel**, like the Console's. See [Console](console.md#minimizing-the-bottom-panel).
