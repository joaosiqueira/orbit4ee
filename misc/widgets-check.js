// Orbit — widget check (paste into the Earth Engine Code Editor and Run).
// Builds every ui.* widget Orbit styles, in each of its states, so a theme change can be checked at a
// glance in Orbit Dark, Orbit Light and Orbit Classic. Pick a view in the panel's "View" select:
//   Widgets     every widget and state in a side panel (DS ScriptWidgets, Calendar, Table)
//   Map panels  panels in the 8 map positions, two stacked, a legend (DS MapPanelLayout)
//   Wipe        two linked maps in a wipe ui.SplitPanel (the map divider)
// It prints a chart, a table and an error to the Console too. Nothing is saved or exported.

var VIEWS = ['Widgets', 'Map panels', 'Wipe'];

// ---------- helpers ----------
function section(title) {
  return ui.Label(title, {fontWeight: 'bold', fontSize: '11px', color: '#8b8b8b', margin: '18px 8px 4px'});
}
function row(widgets) {
  return ui.Panel(widgets, ui.Panel.Layout.flow('horizontal'));
}

// a small table: 14 classes, numbers of different widths
var feats = [];
for (var i = 0; i < 14; i++) {
  feats.push(ee.Feature(null, {name: 'Class ' + i, area_km2: i * 3.25, pixels: i * 1031 + 7}));
}
var table = ee.FeatureCollection(feats);

// ---------- view: widgets ----------
function widgetsPanel() {
  var p = ui.Panel({style: {width: '360px', padding: '8px'}});

  p.add(section('LABEL'));
  p.add(ui.Label('Widget check', {fontSize: '20px', fontWeight: 'bold'}));
  p.add(ui.Label('A paragraph long enough to wrap onto a second line, to check the line height and the panel padding.'));
  p.add(ui.Label('A link to the Earth Engine guides', {}, 'https://developers.google.com/earth-engine/guides/ui_widgets'));
  p.add(ui.Label('Script colours survive: a red label on yellow', {color: 'red', backgroundColor: 'yellow'}));

  p.add(section('BUTTON'));
  p.add(row([
    ui.Button('Default', function () { print('Button clicked'); }),
    ui.Button({label: 'Disabled', disabled: true}),
    ui.Button({label: 'With style', style: {color: 'blue', fontWeight: 'bold'}})
  ]));

  p.add(section('CHECKBOX'));
  p.add(ui.Checkbox('Checked', true));
  p.add(ui.Checkbox('Unchecked', false));
  p.add(ui.Checkbox({label: 'Disabled, checked', value: true, disabled: true}));
  p.add(ui.Checkbox({label: 'Disabled', value: false, disabled: true}));

  p.add(section('SELECT'));
  p.add(ui.Select({items: ['Alpha', 'Beta', 'Gamma', 'Delta'], placeholder: 'Placeholder'}));
  p.add(ui.Select({items: ['Alpha', 'Beta', 'Gamma'], value: 'Beta'}));
  p.add(ui.Select({items: ['Alpha'], placeholder: 'Disabled', disabled: true}));

  p.add(section('TEXTBOX'));
  p.add(ui.Textbox({placeholder: 'Placeholder'}));
  p.add(ui.Textbox({value: 'A value'}));
  p.add(ui.Textbox({placeholder: 'Disabled', disabled: true}));

  p.add(section('SLIDER'));
  p.add(ui.Slider({min: 0, max: 100, value: 40, step: 1}));
  p.add(ui.Slider({min: 0, max: 1, value: 0.3, step: 0.01, style: {stretch: 'horizontal'}}));
  p.add(ui.Slider({min: 0, max: 10, value: 7, step: 1, disabled: true}));
  p.add(ui.Slider({min: 0, max: 1, value: 0.6, step: 0.1, direction: 'vertical', style: {height: '100px'}}));

  p.add(section('DATE SLIDER · TIMELINE AND CALENDAR (click the date field)'));
  p.add(ui.DateSlider({start: '2020-01-01', end: '2024-01-01', value: '2022-01-01', period: 30,
    style: {stretch: 'horizontal'}, onChange: function (r) { print('DateSlider', r); }}));
  p.add(ui.DateSlider({start: '2000-01-01', end: '2024-01-01', value: '2010-01-01', period: 365, style: {stretch: 'horizontal'}}));

  p.add(section('THUMBNAIL'));
  p.add(ui.Thumbnail({image: ee.Image.pixelLonLat().select(0), params: {min: -180, max: 180, dimensions: 160, palette: ['0d0887', 'cc4778', 'f0f921']}}));

  p.add(section('CHART'));
  p.add(ui.Chart.array.values(ee.Array([1, 3, 2, 5, 4, 6]), 0).setOptions({title: 'Chart in a panel'}));

  p.add(section('TABLE · paged, sorted (expand opens the modal)'));
  p.add(ui.Chart.feature.byFeature(table, 'name').setChartType('Table').setOptions({pageSize: 5, sortColumn: 1, sortAscending: false}));

  p.add(section('NESTED PANEL'));
  p.add(ui.Panel([ui.Label('A panel with a border'), ui.Button('Inside')], null,
    {border: '1px solid #888', padding: '4px', margin: '8px'}));
  return p;
}

// ---------- view: map panels ----------
function mapPanels(map) { // map: GEE's own Map, so Orbit's controls are there to keep clear of
  map.addLayer(ee.Image.pixelLonLat().select(0), {min: -180, max: 180, palette: ['0d0887', 'f0f921']}, 'longitude');
  ['top-left', 'top-center', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-center', 'bottom-right']
    .forEach(function (pos) {
      map.add(ui.Panel([ui.Label(pos, {fontWeight: 'bold'}), ui.Label('second row')], null, {position: pos}));
    });
  map.add(ui.Label('2nd top-right (stacked)', {position: 'top-right'}));
  var legend = ui.Panel({style: {position: 'bottom-left', padding: '8px 12px'}});
  legend.add(ui.Label('Legend', {fontWeight: 'bold'}));
  [['0d0887', 'West'], ['cc4778', 'Centre'], ['f0f921', 'East']].forEach(function (c) {
    legend.add(row([
      ui.Label('', {backgroundColor: '#' + c[0], padding: '8px', margin: '0 6px 4px 0'}),
      ui.Label(c[1], {margin: '0 0 4px 0'})
    ]));
  });
  map.add(legend);
  map.add(ui.Panel([ui.Select({items: ['One', 'Two'], placeholder: 'Choose'}), ui.Button('Apply'), ui.Checkbox('Option', true)],
    null, {position: 'top-right'}));
}

// ---------- view: wipe ----------
function wipe() {
  var left = ui.Map(), right = ui.Map();
  left.add(ui.Label('2000', {position: 'top-left', fontWeight: 'bold'}));
  right.add(ui.Label('2024', {position: 'top-right', fontWeight: 'bold'}));
  right.addLayer(ee.Image.pixelLonLat().select(0), {min: -180, max: 180, palette: ['0d0887', 'f0f921']}, 'longitude');
  ui.Map.Linker([left, right]);
  return ui.SplitPanel({firstPanel: left, secondPanel: right, wipe: true, style: {stretch: 'both'}});
}

// ---------- the view switch ----------
// GEE's own Map (the one with Orbit's map kit) must stay in ui.root: once removed it never renders again.
// So the side panel is swapped at index 0, and the wipe view hides Map (style shown) and adds the split.
var split = null;
function show(view) {
  var bar = ui.Panel([
    ui.Label('View', {fontWeight: 'bold'}),
    ui.Select({items: VIEWS, value: view, onChange: show})
  ], ui.Panel.Layout.flow('horizontal'));
  var side;
  if (view === 'Widgets') {
    side = widgetsPanel();
    side.insert(0, bar);
  } else {
    side = ui.Panel([bar], null, {width: '220px'});
  }
  if (ui.root.widgets().length() > 1 && ui.root.widgets().get(0) !== Map) ui.root.widgets().set(0, side);
  else ui.root.insert(0, side);
  Map.widgets().reset();
  Map.layers().reset();
  if (split) { ui.root.remove(split); split = null; }
  Map.style().set('shown', view !== 'Wipe');
  if (view === 'Map panels') mapPanels(Map);
  if (view === 'Wipe') { split = wipe(); ui.root.add(split); }
}
show('Widgets');

// ---------- the Console ----------
print('Widget check: a chart, a table and an error follow.');
print(ui.Chart.feature.byFeature(table, 'name', ['area_km2']).setChartType('ColumnChart').setOptions({title: 'Area by class'}));
print(ui.Chart.feature.byFeature(table, 'name').setChartType('Table'));
print(ee.Number('not a number').add(1)); // an error on purpose
