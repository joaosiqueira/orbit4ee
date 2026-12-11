# Layers and legends

The Layers card lists your script's map layers. Orbit moves it to the map's top left, gives it 36px rows, and adds a legend under each layer.

![Orbit Dark with a land-cover map and its class legend open](../store/screenshots/1-dark-legend.png)

*A class legend open under its layer in the Layers card.*

- [The Layers card](#the-layers-card)
- [Legends](#legends)
- [Long class lists](#long-class-lists)
- [Label by](#label-by)
- [Visualization editor](#visualization-editor)

## The Layers card

**What it does.** A header with the layers icon and a chevron, then one row per layer: a legend chevron, the visibility checkbox, the name, the opacity slider and GEE's settings (gear) button.

**How to use it.**

- The header's chevron opens and closes the card. Orbit remembers the choice.
- While a layer is computing or its tiles are loading, a thin accent glint slides under its name and slider. It replaces GEE's small loading bars in the header.
- GEE's "lock layer list" pin is hidden.

## Legends

**How to use it.** Click the small chevron before a layer's checkbox to open its legend under the row. The header's **Expand all styles** / **Collapse all styles** button opens or closes every legend. The card widens a little while a legend is open.

The first time a legend opens, Orbit asks Earth Engine for what it needs (band names, class properties, feature counts), so it may show "Loading…" for a moment.

**What you see** depends on how the layer is styled:

| Layer | Legend |
| --- | --- |
| One band with a palette | A colour bar with the band name and the min and max at its ends |
| One band, no palette | A black-to-white bar with the range |
| Three bands (RGB) | One row per band (red, green, blue) with its name and range, and the gamma if set |
| Categorical image | One row per class: a swatch, the value and, when known, its name |
| FeatureCollection with a colour | A swatch per geometry type (point, line, polygon) and the number of features |
| `fc.style({...})` | The swatch in that style, and a summary such as "width 2 · dashed · fill 20%" |
| `fc.style({styleProperty})` | One row per distinct style, named by a property |
| Image styled in the script with `.visualize()` | "Styled in the script" |
| Image with no visualization parameters | "No visualization parameters", unless it has class properties |

Hidden layers (unchecked, or added with `shown` set to `false`) get legends too. Legends stay in step when you change a layer in the visualization editor and click Apply.

How to get a class legend instead of a gradient, and how to give classes names, is explained in [Writing scripts](scripting.md#legends-for-categorical-images).

![A vector legend with one row per style](images/legend-vector.png)

*A vector layer styled per feature, with "Label by" naming each style.*

## Long class lists

When a legend has more than 12 classes, it shows the first 8 and a **+N classes** button. Click it to see every class; **Show fewer** folds them again. (Style legends do the same, with **+N values**.)

**Only classes in view** (a switch at the top of such a legend) lists only the classes present in the map's current view. Orbit counts the pixels in view with a frequency histogram, and counts again when you pan or zoom. The legend then reads "N of M classes in this view".

## Label by

There are two "Label by" menus:

- **In a style legend** (`styleProperty`): the header reads "N styles · labels: ‹property›". Click the property to choose which one names each style, or None to show the colours. Orbit pre-selects the first property that looks like a name (`name`, `label`, `class`, `title`, `*_name` and similar).
- **On the map**: FeatureCollection layers have a tag button in their row. Pick a property, and the features are labelled with it at their centroids (from the first 1,000 features, only inside the view, without overlaps).

Choices, like legend open states, are remembered per layer name until you reload the page. Give layers unique names so they don't share them.

## Visualization editor

GEE's layer visualization editor (the gear on a layer's row) keeps all its behaviour, with Orbit's look: a 520px dialog with a label column, segmented controls for its choices (1 band or 3 bands, Palette or Gamma), clean fields and sliders, and the palette colour picker shown above the dialog.
