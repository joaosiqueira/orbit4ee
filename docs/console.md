# Console and charts

The Console shows what your script prints: values, objects, errors, charts and tables. Orbit gives it a toolbar, a welcome screen, and redraws charts in the theme's style.

- [Toolbar and welcome](#toolbar-and-welcome)
- [Printed values and objects](#printed-values-and-objects)
- [Errors and warnings](#errors-and-warnings)
- [Charts](#charts)
- [The large chart view](#the-large-chart-view)
- [Tables](#tables)
- [Minimizing the bottom panel](#minimizing-the-bottom-panel)

## Toolbar and welcome

**What it does.** A 36px bar at the top of the Console with links to **Help**, **Guides** and the **API reference**, and **Clear** (a broom: it empties the Console, it does not delete anything). When nothing is printed, the Console shows a welcome with the Earth Engine mark, a `print(…)` hint, and the keys for Run and Run and keep layers.

## Printed values and objects

Printed objects look like the Inspector's Earth Engine view: keys in the interface font, values in a monospaced font (strings and numbers in the editor's colours), the top line in bold, and a guide line for each nested level. Printed strings and numbers on their own stay plain.

## Errors and warnings

Errors and warnings are blocks with a thin tinted border, so they stand out from the output around them.

## Charts

Charts printed with `ui.Chart` become cards. Orbit draws most of them with ECharts:

- a tooltip that follows the cursor;
- a legend you can click to hide a series;
- zoom inside the plot for long series (over 200 rows);
- rounded columns, and donuts with their total for pie charts;
- the theme's colours, redrawn when you switch themes.

Charts ECharts can't reproduce (trend lines, two value axes, mixed series types, percent stacking, columns with roles) stay on Google Charts, with Orbit's colours, fonts and defaults. Clicking a chart works the same either way, so `chart.onClick` callbacks keep working.

A chart card is 268px tall unless the script sets a height. Details, and how to write charts that get the ECharts look, are in [Writing scripts](scripting.md#charts).

## The large chart view

![A chart opened in the large view, with download buttons and a text size control](images/chart-expanded.png)

*The large view: the chart's title in the header, downloads, text size and close.*

**What it does.** Instead of opening the chart in a new browser window, the **Expand chart** button (top right of each card) opens it in a large dialog.

**How to use it.**

- **Download CSV** (the chart's data), **SVG** or **PNG**.
- **Text size**: the stepper in the header, from 75% to 200% (it opens at 125% and remembers your last choice). On the keyboard: − and + to step, 0 to reset.
- Close with Esc, the × button, or a click outside the dialog. Focus returns to the expand button.

The expand button can be reached with Tab and pressed with Enter or Space.

## Tables

`ui.Chart` tables (chart type `Table`) are cards with a "Table · N rows" header, a sticky column header with sort arrows, and numbers in aligned figures. Their expand button opens the large view with every row and a CSV download.

## Minimizing the bottom panel

Every bottom-panel bar (Console, Tasks, Inspector) ends with **Minimize panel**. It shrinks the panel to its bar (or to a thin strip beside the editor when the map is to the side); **Restore panel** brings it back to its size. Dragging the divider out of the minimized size also restores it. The state is not kept across reloads.
