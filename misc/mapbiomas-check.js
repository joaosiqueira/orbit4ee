// Orbit — MapBiomas screen check (paste into the Earth Engine Code Editor and Run).
// Rebuilds the MapBiomas Pan-Amazon platform's main screen with ui.* widgets only, to see how Orbit
// styles a real app: a themes sidebar, a legend card on the map, a year slider at the map's foot and a
// statistics column (a coverage donut, a stacked time series and a ranking card).
// Data: MapBiomas Amazonía (RAISG) collection 6, 1985–2023. Areas are computed at 5 km, so they are
// approximate. Nothing is saved or exported.

var ASSET = 'projects/mapbiomas-public/assets/amazon/lulc/collection6/mapbiomas_collection60_integration_v1';
var FIRST = 1985, LAST = 2023;
var SCALE = 5000;
var REGION = ee.Geometry.Rectangle([-82, -21, -43, 11], null, false);
var lulc = ee.Image(ASSET);

// ---------- legend (level 1 groups and their level 2 classes) ----------
var LEGEND = [
  {id: 1, name: 'Floresta natural', color: '#1f8d49', natural: true, classes: [
    [3, 'Formação florestal', '#1f8d49'], [4, 'Formação savânica / Floresta aberta', '#7dc975'],
    [5, 'Mangue', '#04381d'], [6, 'Floresta inundável', '#026975']]},
  {id: 10, name: 'Formação natural não florestal', color: '#d6bc74', natural: true, classes: [
    [11, 'Formação natural não florestal inundável', '#519799'], [12, 'Formação campestre', '#d6bc74'],
    [29, 'Afloramento rochoso', '#ffaa5f'], [13, 'Outra formação natural não florestal', '#d89f5c']]},
  {id: 14, name: 'Agropecuária e silvicultura', color: '#ffefc3', natural: false, classes: [
    [15, 'Pastagem', '#edde8e'], [18, 'Agricultura', '#e974ed'], [9, 'Silvicultura', '#7a5900'],
    [35, 'Cultura de palma', '#9065d0'], [21, 'Mosaico de usos', '#ffefc3']]},
  {id: 22, name: 'Área não vegetada', color: '#d4271e', natural: false, classes: [
    [23, 'Praia, duna e areal', '#ffa07a'], [24, 'Área urbanizada', '#d4271e'], [30, 'Mineração', '#9c0027'],
    [68, 'Outras áreas naturais não vegetadas', '#e97a7a'], [25, 'Outras áreas antrópicas não vegetadas', '#db4d4f']]},
  {id: 26, name: 'Corpo d\'água', color: '#2532e4', natural: true, classes: [
    [33, 'Rio, lago e oceano', '#2532e4'], [34, 'Glaciar', '#93dfe6'], [31, 'Aquicultura', '#091077']]},
  {id: 27, name: 'Não observado', color: '#ffffff', natural: true, classes: [[27, 'Não observado', '#ffffff']]}
];

// code → colour palette (0–69) and code → level 1
var palette = [], fromCodes = [], toLevel1 = [];
for (var i = 0; i < 70; i++) palette.push('000000');
LEGEND.forEach(function (g) {
  g.classes.forEach(function (c) {
    palette[c[0]] = c[2].slice(1);
    fromCodes.push(c[0]);
    toLevel1.push(g.id);
  });
});

// state: the year, the view (Cobertura | Natural e Antrópico) and the classes that are on
var state = {year: LAST, mode: 'Cobertura', on: {}};
fromCodes.forEach(function (c) { state.on[c] = true; });

function fmt(n) { // 618838166 → "618.838.166"
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// ---------- the map layer ----------
function layerImage() {
  var img = lulc.select('classification_' + state.year);
  var onCodes = fromCodes.filter(function (c) { return state.on[c]; });
  var shown = img.remap(onCodes.length ? onCodes : [-1], onCodes.length ? onCodes.map(function () { return 1; }) : [1], 0);
  if (state.mode === 'Natural e Antrópico') {
    var natural = img.remap(fromCodes, fromCodes.map(function (c) {
      return LEGEND.filter(function (g) { return g.classes.some(function (x) { return x[0] === c; }); })[0].natural ? 1 : 2;
    }), 0);
    return {img: natural.updateMask(shown).selfMask(), vis: {min: 1, max: 2, palette: ['32a65e', 'e9a53b']}};
  }
  return {img: img.updateMask(shown), vis: {min: 0, max: 69, palette: palette}};
}
function redrawMap() {
  var l = layerImage();
  Map.layers().reset([ui.Map.Layer(l.img, l.vis, 'Cobertura ' + state.year)]);
}

// ---------- left: themes ----------
var C = {muted: '#8b8b8b', line: 'rgba(128, 128, 128, 0.35)'};
function row(widgets, style) { return ui.Panel(widgets, ui.Panel.Layout.flow('horizontal'), style || {}); }

var themes = ui.Panel({style: {width: '264px', padding: '8px'}});
themes.add(ui.Label('MAPBIOMAS · PAN-AMAZÔNIA', {fontWeight: 'bold', fontSize: '14px', margin: '8px 8px 12px'}));
themes.add(row([ui.Button('Temas'), ui.Button('MapBiomas IA')]));
var coverCard = ui.Panel([
  row([ui.Label('Cobertura', {fontWeight: 'bold'}), ui.Label('col. 6', {color: C.muted, fontSize: '12px'})]),
  ui.Checkbox('Cobertura', true),
  ui.Checkbox({label: 'Transição', value: false, disabled: true}),
  ui.Checkbox({label: 'Número de classes', value: false, disabled: true}),
  ui.Checkbox({label: 'Número de mudanças', value: false, disabled: true}),
  ui.Checkbox({label: 'Áreas estáveis', value: false, disabled: true})
], null, {border: '1px solid ' + C.line, margin: '8px'});
themes.add(coverCard);
themes.add(row([ui.Label('Água', {width: '170px'}), ui.Button('+')], {border: '1px solid ' + C.line, margin: '8px'}));
themes.add(ui.Label('', {stretch: 'vertical'}));
themes.add(row([ui.Button('Criar análise'), ui.Button('Downloads')]));

// ---------- the legend card on the map ----------
var legend = ui.Panel({style: {position: 'top-left', width: '320px', maxHeight: '480px', padding: '8px'}});
legend.add(ui.Label('Legenda', {fontWeight: 'bold', fontSize: '14px'}));
legend.add(ui.Label('COBERTURA', {fontWeight: 'bold', fontSize: '11px', color: C.muted, margin: '8px 8px 4px'}));
var modeSelect = ui.Select({items: ['Cobertura', 'Natural e Antrópico'], value: state.mode, onChange: function (v) {
  state.mode = v; redrawMap();
}});
legend.add(modeSelect);
var level2Rows = [];
var level2 = ui.Checkbox('Nível 2', true, function (v) { level2Rows.forEach(function (r) { r.style().set('shown', v); }); });
legend.add(row([ui.Checkbox({label: 'Nível 1', value: true, disabled: true}), level2]));

function swatch(color) {
  // 12px, centred on a 28px checkbox row (8px margin + 14 − 6)
  return ui.Label('', {backgroundColor: color, padding: '5px', margin: '16px 0 0 8px', border: '1px solid rgba(0, 0, 0, 0.2)'});
}
LEGEND.forEach(function (g) {
  var children = [];
  var head = ui.Checkbox({label: g.name, value: true, style: {width: '250px'}, onChange: function (v) {
    g.classes.forEach(function (c) { state.on[c[0]] = v; });
    children.forEach(function (cb) { cb.setValue(v, false); });
    redrawMap();
  }});
  legend.add(row([swatch(g.color), head]));
  var box = ui.Panel({style: {margin: '0 0 0 20px'}});
  g.classes.forEach(function (c) {
    var cb = ui.Checkbox(c[1], true, function (v) { state.on[c[0]] = v; redrawMap(); });
    cb.style().set({fontSize: '12px', width: '230px'}); // a fixed width wraps long names instead of scrolling the row
    children.push(cb);
    box.add(row([swatch(c[2]), cb]));
  });
  level2Rows.push(box);
  legend.add(box);
});
legend.add(ui.Button('+ Camadas adicionais'));

// ---------- the year slider at the map's foot ----------
var yearSlider = ui.Slider({min: FIRST, max: LAST, value: LAST, step: 1, style: {stretch: 'horizontal'}, onChange: function (v) {
  state.year = v; redrawMap(); drawPie();
}});
var timeline = row([ui.Label('Ano', {fontWeight: 'bold', margin: '10px 0 8px 8px'}), yearSlider], {position: 'bottom-center', width: '640px', padding: '2px 8px'});

// ---------- right: statistics ----------
var stats = ui.Panel({style: {width: '400px', padding: '8px'}});
stats.add(ui.Label('RAISG', {fontWeight: 'bold', fontSize: '18px', margin: '8px 8px 0'}));
var totalLabel = ui.Label('Área total: calculando…', {color: C.muted, margin: '2px 8px 8px'});
stats.add(totalLabel);

function card(title) {
  var head = ui.Label(title, {fontWeight: 'bold'});
  var body = ui.Panel();
  var p = ui.Panel([head, ui.Button('Visualizado no mapa'), body], null, {border: '1px solid ' + C.line, margin: '8px'});
  return {panel: p, head: head, body: body};
}
var pieCard = card('Cobertura • Cobertura por classe • ' + state.year);
var seriesCard = card('Série temporal de Cobertura • Cobertura por classe • ' + FIRST + ' – ' + LAST);
var rankCard = ui.Panel([
  ui.Label('Ranking dos territórios por classe', {fontWeight: 'bold'}),
  ui.Label('Selecione uma única classe na legenda para ver o ranking dos territórios pela área dela.', {color: C.muted})
], null, {border: '1px solid ' + C.line, margin: '8px'});
stats.add(pieCard.panel);
stats.add(seriesCard.panel);
stats.add(rankCard);
pieCard.body.add(ui.Label('Calculando…', {color: C.muted}));
seriesCard.body.add(ui.Label('Calculando…', {color: C.muted}));

// ---------- areas: level 1 per year, one request ----------
var years = ee.List.sequence(FIRST, LAST);
var areas = years.map(function (y) {
  var cls = lulc.select(ee.String('classification_').cat(ee.Number(y).format('%d'))).remap(fromCodes, toLevel1);
  var groups = ee.Image.pixelArea().divide(1e4).addBands(cls).reduceRegion({
    reducer: ee.Reducer.sum().group(1, 'cls'), geometry: REGION, scale: SCALE, maxPixels: 1e10, bestEffort: true
  }).get('groups');
  return groups;
});
var AREAS = null; // [{year, byClass: {id: ha}}]

function drawPie() {
  pieCard.head.setValue('Cobertura • Cobertura por classe • ' + state.year);
  if (!AREAS) return;
  var rec = AREAS[state.year - FIRST];
  var rows = [['Classe', 'Área (ha)']], colors = [], total = 0;
  LEGEND.forEach(function (g) {
    var ha = rec[g.id] || 0;
    total += ha;
    rows.push([g.name, ha]);
    colors.push(g.color);
  });
  totalLabel.setValue('Área total: ' + fmt(total) + ' ha');
  var legendRows = LEGEND.map(function (g) {
    var ha = rec[g.id] || 0;
    return row([swatch(g.color), ui.Panel([
      ui.Label(fmt(ha) + ' ha (' + (100 * ha / total).toFixed(1).replace('.', ',') + '%)', {fontWeight: 'bold', fontSize: '12px', margin: '8px 8px 0'}),
      ui.Label(g.name, {fontSize: '12px', color: C.muted, margin: '0 8px 4px', width: '130px'})
    ])], {width: '172px'});
  });
  pieCard.body.clear();
  pieCard.body.add(ui.Chart(rows, 'PieChart', {pieHole: 0.5, colors: colors, legend: {position: 'none'}, height: 240}));
  pieCard.body.add(ui.Panel(legendRows, ui.Panel.Layout.flow('horizontal', true)));
}

function drawSeries() {
  var rows = [['Ano'].concat(LEGEND.map(function (g) { return g.name; }))];
  AREAS.forEach(function (rec, i) {
    rows.push([String(FIRST + i)].concat(LEGEND.map(function (g) { return rec[g.id] || 0; })));
  });
  seriesCard.body.clear();
  seriesCard.body.add(ui.Chart(rows, 'ColumnChart', {
    isStacked: true, colors: LEGEND.map(function (g) { return g.color; }), legend: {position: 'none'},
    vAxis: {title: 'Hectares'}, bar: {groupWidth: '80%'}, height: 260
  }));
}

areas.evaluate(function (list, err) {
  if (err) { pieCard.body.clear(); pieCard.body.add(ui.Label('Erro: ' + err, {color: 'red'})); return; }
  AREAS = list.map(function (groups) {
    var by = {};
    groups.forEach(function (g) { by[g.cls] = g.sum; });
    return by;
  });
  drawPie();
  drawSeries();
});

// ---------- assemble (GEE's Map stays in ui.root: removed, it never renders again) ----------
ui.root.insert(0, themes);
ui.root.add(stats);
Map.widgets().reset([legend, timeline]);
Map.setCenter(-62, -5, 4);
redrawMap();
