// ==UserScript==
// @name         Orbit for Earth Engine
// @namespace    https://github.com/joaosiqueira/dark-mode-gee
// @version      0.0.1
// @description  A modern dark workspace for the Earth Engine Code Editor: activity rail, editor tabs, map kit, geometries panel and editor colour schemes.
// @author       Joao Siqueira
// @license      Unlicense
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAGWklEQVR4AZRWSWyVVRQ+/xMooS2tIRqBCgkLYxhapKMCrty6EBLTGFSoUGoZFi5MGl0ZAooiUkpHsQWNGofEyMboRplbccFoSAxBeFRA6EALtZTe6/ed/7//8PpsYnO/e890zzn3nHv/vpTE/io77hVVtt/ZXtE2dLaibdAAtrx1wJa3DNiy5n5F6b4+W7rvtl3WdMsu23vLPtX4t2LpnpuWKPnohi3Zfd0Wf0j8ZZfs6iXMkg96zy5+P729uDFdFAspYQJV+4fXemIuQdngeXYxVk8sZgKLP8gAGD4/2Zww8kTo02swo3Jp4c70WrdTE2BwO247rTVTrbUyOeAqiw02YSBooAODEfGhT2OnijWdC3dc0SRSLLsYaXcZ6Yp9uoZTXBDQwRKakEBwrRrpOLLZera9+L10UUrsg3qrJzdi4SCEyawE9JQRcTvSxojhChhrIj+wNZCpT9BWddArbafefzBWn/I87/kwWWZKJARgEjLw2QYCZRN7ulenpBoixk4ZYxZZbP4/KJ07RcrmTpVSoK4yV+qqcnkx9OSYMDKr5/NQYPg046E6i3gJcUOTySU5pAoBT8KgHasLpWMVgPVjgMHrqvLk9Buz5ZMXZ8mMaZ5Ul+RK9dJcKZhO99icMVxArF6KmVj2hAgrgT6xX5QRkNdWzJD2VQV6cvo7lb4vRMuJYV0pY7i21bPkrecKgEJpBp0zBSdWH0YMVwAn10oYxMAl5FYHnhbAcBKuHQi8sXIGSWntvivrv+mX177uU7ScGJKar25L8a5e+eHiiJTMmaZ2nEi/sATtIZPhkyK+GL8COKFWQle2E1krbWUjTs5ec8P6bwekFSf+9eoojfQUmDAie9rFATehHgQGMoGQ8cC4LyGE4a6AxsJTE1RtQPBTGphcBmBLyffn78mZ3vskFad7R+W7s8NKJyYk4PhYBYxk3gV38taTd6UHwZk1+8ZVEesn9w6PjkvNlzdk20/9su3HPnkwLlJTMVPUFkHdXgPa4ttBOe8NyunySa689ZS0nsQpsIm0Q21VvpzYOltObp0jG5/Od2IZGbPy+W9DitLHc2TTykKpmD/d17NSGX5iFYj6yMzqgkvHm04ex8CABzjYUJknm5fnSx6eHLFlxUypZRLQ0dah58o/QWDfNxxg+D6cDSoAAcz4zrFMGKfSYxNk68rzJshqKqIq4H0n9GEFElKfSVn0kdloX9wJtD++QVkR/nlBrnrY8i3/V8+ooz+1xR4+M3pRUn36lXB62qICNJkIfWoxcfxUnT24EzEdyf3dd7hkRc/lkYQ8qraVFE9PoDkYaAfSJa9PDtvKiqapnDICjLQeH5TGI4MyPGoUew7j+3B0AIXxT0gb2rrSd1++B5GvozyOZAUQ3JUNscNPbD0vGAUxtCGJyt1pqdh9VVqPDcY0IOFny7MPgxDZ+0ufrhMm60v8CqA/ri8G32eXYfOxIbV6/Zl88SuBbwX1uAu0MQjEPpImDHWQlc+bLpuDBOiAOgX3EYEdZVEFsJHGcfAetBz3k+isfkTK5+VE6uAEkQAUZBUI/ukrc8D4p2/8+TZaoywmGGD2h0+n0BwMMEiAGYHBiPq17+igMBFu6qp+VOqXF4R6EBjRXpbdBe/GxWNw+oyAXII4ToYE6DoD8BmXrP3ipjQf82/5phUF8nvDfDmw5jHZvLJQS31wzWy5+PYCpbmv588RWXMgTTKC+uREBGKQKdc3w8zQH33L7BFoy5UA3XSkX1gN93VjqfmZZRLutrvAL3WltTJ6P7A39MMYBGUEaN4B5CESf+eS7Q9WTUcG5NXPrsuT2y8L6abD/UK8fLBXnnjnD5z6mrD08XeezVUoQ6fZgvMWmTggdQxoYrJMHQz0efGJNeKSdU/yzt3erKvY83iG5lD87YfZQRidJJIqheR0nWxCxXx1SOAGQhJjRcyhVCpHmq2YMe0X+00E/XH3wmVvqENwA1h8O5w8XLmPCOwScu4JYQRVHBs30pw6s7Uoba1Xi9ySI5FpoKLMcgp4t4SikIAmTmdhPam9trMkzUsoF94s6rLGrmNWYdYMBJCHHAMOM3jqkuDBrNom5ZEMSvxkkXVX3y3uQlruN6HIhYZ5XVO8hxYgkR2eeOfwLBCRJkSMJJsNasKJCAysCK4SssLsyTkRs2Pc2gUuOK3+BQAA//8YoBLFAAAABklEQVQDAEHx8/pDNeStAAAAAElFTkSuQmCC
// @match        https://code.earthengine.google.com/*
// @run-at       document-start
// @require      https://cdn.jsdelivr.net/npm/echarts@5.5.1/dist/echarts.min.js
// @grant        none
// @inject-into  page
// @homepageURL  https://github.com/joaosiqueira/orbit4ee
// @supportURL   https://github.com/joaosiqueira/orbit4ee/issues
// @updateURL    https://raw.githubusercontent.com/joaosiqueira/orbit4ee/master/orbit.user.js
// @downloadURL  https://raw.githubusercontent.com/joaosiqueira/orbit4ee/master/orbit.user.js
// ==/UserScript==

/*
 * How it works
 * ------------
 * The GEE Code Editor mixes three styling worlds:
 *   1. Classic light-DOM markup (Closure/goog-*, jfk-*, Ace editor, ui.* widgets)
 *      -> styled by PAGE_CSS, adopted by the document so it wins over playground.css.
 *   2. Web Components (Lit / Polymer: ee-tab-panel, ee-console, ee-task-pane, paper-*, mwc-*)
 *      whose internals live in Shadow DOM, unreachable from page CSS
 *      -> attachShadow is patched so every shadow root adopts SHADOW_CSS.
 *   3. CSS custom properties defined on <html> (--ee-legacy-blue, --google-material-grey-*, ...)
 *      which pierce shadow boundaries -> remapped in PAGE_CSS :root.
 * Every colour comes from the --cur-* palette below: edit it to retune the whole theme.
 */
(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // User settings
  // ---------------------------------------------------------------------------
  const CONFIG = {
    // Web fonts loaded from Google Fonts (already allowed by the Code Editor's CSP).
    // Set to '' to rely only on locally installed fonts.
    webFonts: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=JetBrains+Mono:ital,wght@0,400;0,500;1,400&display=swap',
    uiFont: `"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,
    uiFontSize: '13px',
    // Monospace for data in the panels (console, inspector, tasks, numeric fields).
    codeFont: `"JetBrains Mono", "Fira Code", "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace`,
    // The code editor (Ace) itself.
    editorFont: `Menlo, Monaco, "Courier New", monospace`,
    editorFontSize: '14px',
    editorLineHeight: '23px',
  };

  // ---------------------------------------------------------------------------
  // Icons — thin-stroke line icons (Lucide, ISC licence), used as CSS masks so they
  // take the colour of `background-color`. Exposed as --cur-icon-* variables, which
  // inherit into shadow roots.
  // ---------------------------------------------------------------------------
  const svgIcon = (body) => `url("data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'>${body}</svg>`)}")`;
  // the map divider's grip (ui.SplitPanel wipe): a 6×40 rounded pill with ‹ › 5px either side, one mask
  const WIPE_GRIP = `url("data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 48'><rect x='17' y='4' width='6' height='40' rx='3' fill='black'/>`
    + `<path d='M12 18l-6 6 6 6M28 18l6 6-6 6' fill='none' stroke='black' stroke-width='2.25' stroke-linecap='round' stroke-linejoin='round'/></svg>`)}")`;
  const ICONS = {
    chevron: `<path d='m9 18 6-6-6-6'/>`,
    'file-code': `<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><path d='M14 2v6h6'/><path d='m10 13-2 2 2 2'/><path d='m14 17 2-2-2-2'/>`,
    image: `<rect width='18' height='18' x='3' y='3' rx='2'/><circle cx='9' cy='9' r='2'/><path d='m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21'/>`,
    layers: `<path d='m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z'/><path d='m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65'/><path d='m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65'/>`,
    table: `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M3 9h18'/><path d='M3 15h18'/><path d='M12 3v18'/>`,
    upload: `<path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/><path d='m17 8-5-5-5 5'/><path d='M12 3v12'/>`,
    refresh: `<path d='M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8'/><path d='M21 3v5h-5'/><path d='M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16'/><path d='M8 16H3v5'/>`,
    search: `<circle cx='11' cy='11' r='8'/><path d='m21 21-4.3-4.3'/>`,
    help: `<circle cx='12' cy='12' r='10'/><path d='M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3'/><path d='M12 17h.01'/>`,
    feedback: `<path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'/><path d='M12 7v2'/><path d='M12 13h.01'/>`,
    settings: `<path d='M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z'/><circle cx='12' cy='12' r='3'/>`,
    // map position switcher (title bar): a frame and the line that splits off the map
    'panel-bottom': `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M3 15h18'/>`,
    'panel-top': `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M3 9h18'/>`,
    'panel-right': `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M15 3v18'/>`,
    'chevron-left': `<path d='m15 18-6-6 6-6'/>`,
    'chevrons-left-right': `<path d='m9 7-5 5 5 5'/><path d='m15 7 5 5-5 5'/>`,
    'chevron-up': `<path d='m18 15-6-6-6 6'/>`,
    calendar: `<path d='M8 2v4'/><path d='M16 2v4'/><rect width='18' height='18' x='3' y='4' rx='2'/><path d='M3 10h18'/>`,
    'copy-plus': `<line x1='15' x2='15' y1='12' y2='18'/><line x1='12' x2='18' y1='15' y2='15'/><rect width='14' height='14' x='8' y='8' rx='2' ry='2'/><path d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'/>`,
    folder: `<path d='M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'/>`,
    package: `<path d='M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z'/><path d='M12 22V12'/><path d='m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7'/><path d='m7.5 4.27 9 5.15'/>`,
    history: `<path d='M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8'/><path d='M3 3v5h5'/><path d='M12 7v5l4 2'/>`,
    'folder-check': `<path d='M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'/><path d='m9 13 2 2 4-4'/>`,
    'folder-open': `<path d='m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2'/>`,
    house: `<path d='M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8'/><path d='M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/>`,
    'panel-bottom-close': `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M3 15h18'/><path d='m15 8-3 3-3-3'/>`,
    'panel-bottom-open': `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M3 15h18'/><path d='m9 10 3-3 3 3'/>`,
    'panel-right-close': `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M15 3v18'/><path d='m8 9 3 3-3 3'/>`,
    'panel-right-open': `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M15 3v18'/><path d='m10 15-3-3 3-3'/>`,
    'panel-left': `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M9 3v18'/>`,
    'chevron-down': `<path d='m6 9 6 6 6-6'/>`,
    film: `<rect width='18' height='18' x='3' y='3' rx='2'/><path d='M7 3v18'/><path d='M3 7.5h4'/><path d='M3 12h18'/><path d='M3 16.5h4'/><path d='M17 3v18'/><path d='M17 7.5h4'/><path d='M17 16.5h4'/>`,
    'hard-drive': `<path d='M22 12H2'/><path d='M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z'/><path d='M6 16h.01'/><path d='M10 16h.01'/>`,
    'cloud-upload': `<path d='M12 13v8'/><path d='M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2'/><path d='m8 17 4-4 4 4'/>`,
    file: `<path d='M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z'/><path d='M14 2v4a2 2 0 0 0 2 2h4'/>`,
    check: `<path d='M20 6 9 17l-5-5'/>`,
    'land-plot': `<path d='m12 8 6-3-6-3v10'/><path d='m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12'/><path d='m6.49 12.85 11.02 6.3'/><path d='M17.51 12.85 6.5 19.15'/>`,
    'navigation-2': `<path d='M12 2 19 21 12 17 5 21 12 2' fill='black' stroke='none'/>`,
    crosshair: `<circle cx='12' cy='12' r='10'/><path d='M22 12h-4'/><path d='M6 12H2'/><path d='M12 6V2'/><path d='M12 22v-4'/>`,
    copy: `<rect width='14' height='14' x='8' y='8' rx='2' ry='2'/><path d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'/>`,
    bookmark: `<path d='m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z'/>`,
    'bookmark-plus': `<path d='m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z'/><path d='M12 7v6'/><path d='M15 10H9'/>`,
    'locate-fixed': `<path d='M2 12h3'/><path d='M19 12h3'/><path d='M12 2v3'/><path d='M12 19v3'/><circle cx='12' cy='12' r='7'/><circle cx='12' cy='12' r='3'/>`,
    // activity rail
    'code-xml': `<path d='m18 16 4-4-4-4'/><path d='m6 8-4 4 4 4'/><path d='m14.5 4-5 16'/>`,
    files: `<path d='M20 7h-3a2 2 0 0 1-2-2V2'/><path d='M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z'/><path d='M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8'/>`,
    'book-open': `<path d='M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z'/><path d='M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z'/>`,
    database: `<ellipse cx='12' cy='5' rx='9' ry='3'/><path d='M3 5v14a9 3 0 0 0 18 0V5'/><path d='M3 12a9 3 0 0 0 18 0'/>`,
    sparkles: `<path d='M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z'/><path d='M20 3v4'/><path d='M22 5h-4'/>`,
    'scan-search': `<path d='M3 7V5a2 2 0 0 1 2-2h2'/><path d='M17 3h2a2 2 0 0 1 2 2v2'/><path d='M21 17v2a2 2 0 0 1-2 2h-2'/><path d='M7 21H5a2 2 0 0 1-2-2v-2'/><circle cx='12' cy='12' r='3'/><path d='m16 16-1.9-1.9'/>`,
    terminal: `<path d='m4 17 6-6-6-6'/><path d='M12 19h8'/>`,
    'brush-cleaning': `<path d='m16 22-1-4'/><path d='M19 13.99a1 1 0 0 0 1-1V12a2 2 0 0 0-2-2h-3a1 1 0 0 1-1-1V4a2 2 0 0 0-4 0v5a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2v.99a1 1 0 0 0 1 1'/><path d='M5 14h14l1.973 6.767A1 1 0 0 1 20 22H4a1 1 0 0 1-.973-1.233z'/><path d='m8 22 1-4'/>`,
    type: `<polyline points='4 7 4 4 20 4 20 7'/><line x1='9' x2='15' y1='20' y2='20'/><line x1='12' x2='12' y1='4' y2='20'/>`,
    sheet: `<rect width='18' height='18' x='3' y='3' rx='2' ry='2'/><line x1='3' x2='21' y1='9' y2='9'/><line x1='3' x2='21' y1='15' y2='15'/><line x1='9' x2='9' y1='9' y2='21'/><line x1='15' x2='15' y1='9' y2='21'/>`,
    'chevrons-up-down': `<path d='m7 15 5 5 5-5'/><path d='m7 9 5-5 5 5'/>`,
    'list-tree': `<path d='M21 12h-8'/><path d='M21 6H8'/><path d='M21 18h-8'/><path d='M3 6v4c0 1.1.9 2 2 2h3'/><path d='M3 10v6c0 1.1.9 2 2 2h3'/>`,
    'life-buoy': `<circle cx='12' cy='12' r='10'/><path d='m4.93 4.93 4.24 4.24'/><path d='m14.83 9.17 4.24-4.24'/><path d='m14.83 14.83 4.24 4.24'/><path d='m9.17 14.83-4.24 4.24'/><circle cx='12' cy='12' r='4'/>`,
    'list-checks': `<path d='m3 17 2 2 4-4'/><path d='m3 7 2 2 4-4'/><path d='M13 6h8'/><path d='M13 12h8'/><path d='M13 18h8'/>`,
    'messages-square': `<path d='M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z'/><path d='M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1'/>`,
    circle: `<circle cx='12' cy='12' r='9'/>`,
    clock: `<circle cx='12' cy='12' r='10'/><path d='M12 6v6l4 2'/>`,
    list: `<path d='M3 12h.01'/><path d='M3 18h.01'/><path d='M3 6h.01'/><path d='M8 12h13'/><path d='M8 18h13'/><path d='M8 6h13'/>`,
    'circle-slash': `<circle cx='12' cy='12' r='10'/><path d='m4.9 4.9 14.2 14.2'/>`,
    'circle-alert': `<circle cx='12' cy='12' r='10'/><path d='M12 8v4'/><path d='M12 16h.01'/>`,
    x: `<path d='M18 6 6 18'/><path d='m6 6 12 12'/>`,
    download: `<path d='M12 15V3'/><path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4'/><path d='m7 10 5 5 5-5'/>`,
    plus: `<path d='M5 12h14'/><path d='M12 5v14'/>`,
    // find and replace (Ace's search box)
    replace: `<path d='M14 4a2 2 0 0 1 2-2'/><path d='M16 10a2 2 0 0 1-2-2'/><path d='M20 2a2 2 0 0 1 2 2'/><path d='M22 8a2 2 0 0 1-2 2'/><path d='m3 7 3 3 3-3'/><path d='M6 10V5a3 3 0 0 1 3-3h1'/><rect x='2' y='14' width='8' height='8' rx='2'/>`,
    'replace-all': `<path d='M14 14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2'/><path d='M14 4a2 2 0 0 1 2-2'/><path d='M16 10a2 2 0 0 1-2-2'/><path d='M20 14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2'/><path d='M20 2a2 2 0 0 1 2 2'/><path d='M22 8a2 2 0 0 1-2 2'/><path d='m3 7 3 3 3-3'/><path d='M6 10V5a3 3 0 0 1 3-3h1'/><rect x='2' y='14' width='8' height='8' rx='2'/>`,
    'a-large-small': `<path d='M21 14h-5'/><path d='M16 16v-3.5a2.5 2.5 0 0 1 5 0V16'/><path d='M4.5 13h6'/><path d='m3 16 4.5-9 4.5 9'/>`,
    import: `<path d='M12 3v12'/><path d='m8 11 4 4 4-4'/><path d='M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4'/>`,
    // editor toolbar
    play: `<path d='M6 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L7.5 3.64A1 1 0 0 0 6 4.5z' fill='black'/>`,
    ellipsis: `<circle cx='12' cy='12' r='1.6' fill='black'/><circle cx='19' cy='12' r='1.6' fill='black'/><circle cx='5' cy='12' r='1.6' fill='black'/>`,
    save: `<path d='M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z'/><path d='M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7'/><path d='M7 3v4a1 1 0 0 0 1 1h7'/>`,
    link: `<path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71'/><path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'/>`,
    'rotate-ccw': `<path d='M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8'/><path d='M3 3v5h5'/>`,
    'layout-grid': `<rect width='7' height='7' x='3' y='3' rx='1'/><rect width='7' height='7' x='14' y='3' rx='1'/><rect width='7' height='7' x='14' y='14' rx='1'/><rect width='7' height='7' x='3' y='14' rx='1'/>`,
    gauge: `<path d='m12 14 4-4'/><path d='M3.34 19a10 10 0 1 1 17.32 0'/>`,
    // map controls
    minus: `<path d='M5 12h14'/>`,
    'maximize-2': `<path d='M15 3h6v6'/><path d='M9 21H3v-6'/><path d='M21 3l-7 7'/><path d='M3 21l7-7'/>`,
    maximize: `<path d='M8 3H5a2 2 0 0 0-2 2v3'/><path d='M21 8V5a2 2 0 0 0-2-2h-3'/><path d='M3 16v3a2 2 0 0 0 2 2h3'/><path d='M16 21h3a2 2 0 0 0 2-2v-3'/>`,
    hand: `<path d='M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2'/><path d='M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2'/><path d='M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8'/><path d='M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15'/>`,
    'map-pin': `<path d='M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0'/><circle cx='12' cy='10' r='3'/>`,
    spline: `<circle cx='19' cy='5' r='2'/><circle cx='5' cy='19' r='2'/><path d='M5 17A12 12 0 0 1 17 5'/>`,
    pentagon: `<path d='M3.5 8.7c-.7.5-1 1.4-.7 2.2l2.8 8.7c.3.8 1 1.4 1.9 1.4h9.1c.9 0 1.6-.6 1.9-1.4l2.8-8.7c.3-.8 0-1.7-.7-2.2l-7.4-5.3a2.1 2.1 0 0 0-2.4 0Z'/>`,
    square: `<rect width='18' height='18' x='3' y='3' rx='2'/>`,
    pencil: `<path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z'/><path d='m15 5 4 4'/>`,
    palette: `<path d='M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z'/><circle cx='13.5' cy='6.5' r='.5' fill='black'/><circle cx='17.5' cy='10.5' r='.5' fill='black'/><circle cx='6.5' cy='12.5' r='.5' fill='black'/><circle cx='8.5' cy='7.5' r='.5' fill='black'/>`,
    'circle-user': `<circle cx='12' cy='12' r='10'/><circle cx='12' cy='10' r='3'/><path d='M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662'/>`,
    'log-out': `<path d='m16 17 5-5-5-5'/><path d='M21 12H9'/><path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4'/>`,
    cloud: `<path d='M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z'/>`,
    code: `<path d='m16 18 6-6-6-6'/><path d='m8 6-6 6 6 6'/>`,
    info: `<circle cx='12' cy='12' r='10'/><path d='M12 16v-4'/><path d='M12 8h.01'/>`,
    'scale-bar': `<path d='M3 9v6h18V9'/>`,
    ruler: `<path d='M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z'/><path d='m14.5 12.5 2-2'/><path d='m11.5 9.5 2-2'/><path d='m8.5 6.5 2-2'/><path d='m17.5 15.5 2-2'/>`,
    keyboard: `<path d='M10 8h.01'/><path d='M12 12h.01'/><path d='M14 8h.01'/><path d='M16 12h.01'/><path d='M18 8h.01'/><path d='M6 8h.01'/><path d='M7 16h10'/><path d='M8 12h.01'/><rect width='20' height='16' x='2' y='4' rx='2'/>`,
    'external-link': `<path d='M15 3h6v6'/><path d='M10 14 21 3'/><path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3'/>`,
    'arrow-left-right': `<path d='M8 3 4 7l4 4'/><path d='M4 7h16'/><path d='m16 21 4-4-4-4'/><path d='M20 17H4'/>`,
    'circle-plus': `<circle cx='12' cy='12' r='10'/><path d='M8 12h8'/><path d='M12 8v8'/>`,
    lock: `<rect width='18' height='11' x='3' y='11' rx='2' ry='2'/><path d='M7 11V7a5 5 0 0 1 10 0v4'/>`,
    'lock-open': `<rect width='18' height='11' x='3' y='11' rx='2' ry='2'/><path d='M7 11V7a5 5 0 0 1 9.9-1'/>`,
    map: `<path d='M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z'/><path d='M15 5.764v15'/><path d='M9 3.236v15'/>`,
    mountain: `<path d='m8 3 4 8 5-5 5 15H2L8 3z'/>`,
    minimize: `<path d='M8 3v3a2 2 0 0 1-2 2H3'/><path d='M21 8h-3a2 2 0 0 1-2-2V3'/><path d='M3 16h3a2 2 0 0 1 2 2v3'/><path d='M16 21v-3a2 2 0 0 1 2-2h3'/>`,
    globe: `<circle cx='12' cy='12' r='10'/><path d='M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20'/><path d='M2 12h20'/>`,
    tag: `<path d='M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z'/><circle cx='7.5' cy='7.5' r='.5' fill='black'/>`,
    eye: `<path d='M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0'/><circle cx='12' cy='12' r='3'/>`,
    'eye-off': `<path d='M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49'/><path d='M14.084 14.158a3 3 0 0 1-4.242-4.242'/><path d='M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143'/><path d='m2 2 20 20'/>`,
    trash: `<path d='M3 6h18'/><path d='M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6'/><path d='M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2'/><path d='M10 11v6'/><path d='M14 11v6'/>`,
    braces: `<path d='M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1'/><path d='M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1'/>`,
    shapes: `<path d='M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z'/><rect x='3' y='14' width='7' height='7' rx='1'/><circle cx='17.5' cy='17.5' r='3.5'/>`,
    // workbench chrome: Run while running, account menu, ⋯ menu
    loader: `<path d='M21 12a9 9 0 1 1-6.219-8.56'/>`,
    users: `<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M22 21v-2a4 4 0 0 0-3-3.87'/><path d='M16 3.13a4 4 0 0 1 0 7.75'/>`,
    user: `<path d='M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'/><circle cx='12' cy='7' r='4'/>`,
    moon: `<path d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'/>`,
    sun: `<circle cx='12' cy='12' r='4'/><path d='M12 2v2'/><path d='M12 20v2'/><path d='m4.93 4.93 1.41 1.41'/><path d='m17.66 17.66 1.41 1.41'/><path d='M2 12h2'/><path d='M20 12h2'/><path d='m6.34 17.66-1.41 1.41'/><path d='m19.07 4.93-1.41 1.41'/>`,
    'square-stack': `<path d='M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2'/><path d='M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2'/><rect width='8' height='8' x='14' y='14' rx='2'/>`,
    'layers-plus': `<path d='m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z'/><path d='M16 17h6'/><path d='M19 14v6'/><path d='M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 .825.178'/><path d='M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l2.116-.962'/>`,
    'map-plus': `<path d='m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12'/><path d='M15 5.764V12'/><path d='M18 15v6'/><path d='M21 18h-6'/><path d='M9 3.236v15'/>`,
    'arrow-up': `<path d='m5 12 7-7 7 7'/><path d='M12 19V5'/>`,
    'arrow-down': `<path d='M12 5v14'/><path d='m19 12-7 7-7-7'/>`,
    'arrow-up-down': `<path d='m21 16-4 4-4-4'/><path d='M17 20V4'/><path d='m3 8 4-4 4 4'/><path d='M7 4v16'/>`,
    'file-plus': `<path d='M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z'/><path d='M14 2v4a2 2 0 0 0 2 2h4'/><path d='M9 15h6'/><path d='M12 18v-6'/>`,
    'folder-plus': `<path d='M12 10v6'/><path d='M9 13h6'/><path d='M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'/>`,
    'package-plus': `<path d='M16 16h6'/><path d='M19 13v6'/><path d='M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14'/><path d='m7.5 4.27 9 5.15'/><path d='M3.29 7 12 12l8.71-5'/><path d='M12 22V12'/>`,
    'rotate-cw': `<path d='M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8'/><path d='M21 3v5h-5'/>`,
    'copy-minus': `<path d='M12 15h6'/><rect width='14' height='14' x='8' y='8' rx='2' ry='2'/><path d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'/>`,
    // the Orbit mark: an orbit with a satellite riding a gap, the Earth at its centre
    orbit: `<path d='M20.03 8.92A8.6 8.6 0 1 1 15.08 3.97'/><circle cx='18.08' cy='5.92' r='2.5' fill='black' stroke='none'/><circle cx='12' cy='12' r='3' fill='black' stroke='none'/>`,
    bug: `<rect x='8' y='6' width='8' height='14' rx='4'/><path d='M12 20v-9M8 13H4M20 13h-4M8 17l-3 2M16 17l3 2M8 9 5 7M16 9l3-2M9.5 6.5 8 4M14.5 6.5 16 4'/>`,
    repeat: `<path d='m17 2 4 4-4 4'/><path d='M3 11v-1a4 4 0 0 1 4-4h14'/><path d='m7 22-4-4 4-4'/><path d='M21 13v1a4 4 0 0 1-4 4H3'/>`,
    'badge-plus': `<path d='M12 5v14'/><path d='M5 12h14'/><rect x='2' y='2' width='20' height='20' rx='5'/>`,
    message: `<path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'/>`,
    'app-window': `<rect x='2' y='4' width='20' height='16' rx='2'/><path d='M10 4v4'/><path d='M2 8h20'/><path d='M6 4v4'/>`,
    sliders: `<path d='M14 17H5'/><path d='M19 7h-9'/><circle cx='17' cy='17' r='3'/><circle cx='7' cy='7' r='3'/>`,
    'sun-moon': `<path d='M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4'/><path d='M12 2v2'/><path d='M12 20v2'/><path d='m4.9 4.9 1.4 1.4'/><path d='m17.7 17.7 1.4 1.4'/><path d='M2 12h2'/><path d='M20 12h2'/><path d='m6.3 17.7-1.4 1.4'/><path d='m19.1 4.9-1.4 1.4'/>`,
  };
  Object.assign(ICONS, {
    // timelapse (DS Timelapse)
    clapperboard: `<path d='M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z'/><path d='m6.2 5.3 3.1 3.9'/><path d='m12.4 3.4 3.1 4'/><path d='M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z'/>`,
    'square-dashed': `<path d='M5 3a2 2 0 0 0-2 2'/><path d='M19 3a2 2 0 0 1 2 2'/><path d='M21 19a2 2 0 0 1-2 2'/><path d='M5 21a2 2 0 0 1-2-2'/><path d='M9 3h1'/><path d='M9 21h1'/><path d='M14 3h1'/><path d='M14 21h1'/><path d='M3 9v1'/><path d='M21 9v1'/><path d='M3 14v1'/><path d='M21 14v1'/>`,
    pause: `<rect x='6' y='4' width='4' height='16' rx='1' fill='black'/><rect x='14' y='4' width='4' height='16' rx='1' fill='black'/>`,
    'corner-tl': `<rect x='3' y='3' width='18' height='18' rx='2'/><rect x='6.5' y='6.5' width='6' height='4' rx='1' fill='black'/>`,
    'corner-tr': `<rect x='3' y='3' width='18' height='18' rx='2'/><rect x='11.5' y='6.5' width='6' height='4' rx='1' fill='black'/>`,
    'corner-bl': `<rect x='3' y='3' width='18' height='18' rx='2'/><rect x='6.5' y='13.5' width='6' height='4' rx='1' fill='black'/>`,
    'corner-br': `<rect x='3' y='3' width='18' height='18' rx='2'/><rect x='11.5' y='13.5' width='6' height='4' rx='1' fill='black'/>`,
    alert: `<path d='m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3'/><path d='M12 9v4'/><path d='M12 17h.01'/>`,
    'circle-check': `<circle cx='12' cy='12' r='10'/><path d='m9 12 2 2 4-4'/>`,
    'circle-x': `<circle cx='12' cy='12' r='10'/><path d='m15 9-6 6'/><path d='m9 9 6 6'/>`,
    loader: `<path d='M12 2v4'/><path d='m16.2 7.8 2.9-2.9'/><path d='M18 12h4'/><path d='m16.2 16.2 2.9 2.9'/><path d='M12 18v4'/><path d='m4.9 19.1 2.9-2.9'/><path d='M2 12h4'/><path d='m4.9 4.9 2.9 2.9'/>`,
  });
  // map position -> icon (title bar switcher and Orbit menu)
  const LAYOUT_ICONS = { 'map-bottom': 'panel-bottom', 'map-top': 'panel-top', 'map-right': 'panel-right', 'map-left': 'panel-left' };
  const ICON_VARS = Object.entries(ICONS).map(([k, v]) => `--cur-icon-${k}: ${svgIcon(v)};`).join('\n')
    // the search glyph drawn as a background (not a mask) inside filter fields, in --cur-fg-muted
    + `\n--cur-icon-search-muted: ${svgIcon(ICONS.search).replace(/'black'/g, "'%238b8b8b'")};`;

  // GEE iron-icon names -> [icon, colour]. Applied in the page and in every shadow root.
  const IRON_ICONS = {
    'icons:description': ['file-code', '#cbcb41'],          // script file (Seti JS yellow)
    'editor:insert-photo': ['mountain', 'var(--cur-syn-type)'],     // Image asset
    'image:collections': ['layers', 'var(--cur-syn-type)'],         // ImageCollection asset
    'image:view-compact': ['table', 'var(--cur-syn-keyword)'],      // Table asset
    'file-upload': ['upload', 'var(--cur-fg-muted)'],
    'autorenew': ['refresh', 'var(--cur-fg-muted)'],
    'search': ['search', 'var(--cur-fg-muted)'],
    'icons:help': ['help', 'var(--cur-fg-muted)'],
    'icons:feedback': ['feedback', 'var(--cur-fg-muted)'],
    // Manage Apps (and any other place GEE uses them): colour comes from the ee-icon host
    'icons:close': ['x', 'inherit !important'],
    'icons:sort': ['arrow-up-down', 'inherit !important'],
    'icons:arrow-upward': ['arrow-up', 'inherit !important'],
    'icons:arrow-downward': ['arrow-down', 'inherit !important'],
    'icons:visibility': ['eye', 'inherit !important'],
    'icons:create': ['pencil', 'inherit !important'],
    'icons:delete': ['trash', 'inherit !important'],
  };
  const maskCss = (icon, size = '16px') =>
    `-webkit-mask: var(--cur-icon-${icon}) center / ${size} ${size} no-repeat; mask: var(--cur-icon-${icon}) center / ${size} ${size} no-repeat;`;
  const IRON_ICON_CSS = Object.entries(IRON_ICONS).map(([name, [icon, color]]) => `
    iron-icon[icon="${name}"] {
      width: var(--cur-iron-size, 16px) !important; height: var(--cur-iron-size, 16px) !important; color: ${color};
      background-color: currentColor !important; ${maskCss(icon, 'var(--cur-iron-size, 16px)')}
    }`).join('\n');
  // ...and hide the original SVG drawn inside each iron-icon's own shadow root.
  const IRON_ICON_HIDE_CSS = Object.keys(IRON_ICONS)
    .map((name) => `:host(iron-icon[icon="${name}"]) svg`).join(',\n') + ' { visibility: hidden !important; }';

  // Chevron for every tree/zippy header (scripts, assets, docs, console objects).
  const CHEVRON_CSS = `
    .zippy > .header::before, ee-zippy > [slot="header"]::before {
      content: '' !important; position: absolute; width: 16px !important; height: 16px !important;
      left: 1px !important; top: 50% !important; margin-top: -8px; opacity: 1 !important; filter: none !important;
      background: var(--cur-fg-muted) !important; ${maskCss('chevron', '14px')}
      transform-origin: 50% 50%; transition: transform .12s ease;
    }
  `;

  // ---------------------------------------------------------------------------
  // Palette (Orbit Dark)
  // ---------------------------------------------------------------------------
  // Orbit Light: neutral Apple-like greys, cool and never yellow (#f5f5f7 chrome, a #fbfbfd editor,
  // white menus and cards on soft shadows), with a burnt-orange accent. Only the values change;
  // html[cur-theme="light"] overrides PALETTE and the grey scales of GEE_VARS.
  const PALETTE_LIGHT = `
    --cur-bg:            #fbfbfd;
    --cur-bg-side:       #f5f5f7;
    --cur-bg-elev:       #ffffff;
    --cur-bg-hover:      #ebebef;
    --cur-bg-active:     #e3e3e8;
    --cur-border:        #e5e5ea;
    --cur-border-strong: #d2d2d7;
    --cur-fg:            #1d1d1f;
    --cur-fg-strong:     #0b0b0c;
    --cur-fg-muted:      #68686d;
    --cur-fg-subtle:     #aeaeb2;
    --cur-accent:        #a84d14;  /* burnt orange: 5.6:1 under white, 5.4:1 on the editor */
    --cur-accent-hover:  #933f0c;
    --cur-accent-strong: #a84d14;
    --cur-accent-strong-hover: #933f0c;
    --cur-danger-strong: #c0322e;
    --cur-accent-soft:   rgba(168, 77, 20, .10);
    --cur-selection:     rgba(168, 77, 20, .14);
    --cur-error:         #c0322e;
    --cur-error-soft:    rgba(192, 50, 46, .07);
    --cur-warning:       #8f6400;
    --cur-warning-soft:  rgba(143, 100, 0, .08);
    --cur-success:       #0f7d68;
    --cur-chart-1:     #a84d14;
    --cur-chart-2:     #2b6cd9;
    --cur-chart-3:     #107563;
    --cur-chart-4:     #d0508f;
    --cur-chart-5:     #3e20cd;
    --cur-chart-6:     #b4860f;
    --cur-chart-7:     #8e2339;
    --cur-chart-8:     #3d4a5c;
    --cur-dialog-bg:     rgba(255, 255, 255, .92);
    --cur-field-bg:      #ffffff;
    --cur-field-border:  #d2d2d7;
    --cur-field-border-hover: #b8b8bf;
    --cur-ov-04:         rgba(0, 0, 0, .035);
    --cur-ov-06:         rgba(0, 0, 0, .05);
    --cur-ov-08:         rgba(0, 0, 0, .07);
    --cur-ov-12:         rgba(0, 0, 0, .10);
    --cur-ov-18:         rgba(0, 0, 0, .16);
    --cur-hairline:      rgba(0, 0, 0, .10);
    --cur-bracket:       #c7c7cc;
    --cur-active-line:   #f2f2f5;
    --cur-indent:        #ececf0;
    --cur-indent-active: #c7c7cc;
    --cur-invisible:     #d1d1d6;
    --cur-tree-guide:    #e8e8ed;
    --cur-tree-guide-hover: #d2d2d7;
    --cur-js-icon:       #9a8f12;
    --cur-syn-param:     #8a5a00;
    --cur-thumb:         #ffffff;
    --cur-tooltip-bg:    #1d1d1f;
    --cur-scrim:         .2;
    --cur-shadow:        0 8px 24px rgba(0, 0, 0, .12), 0 0 0 .5px rgba(0, 0, 0, .06);
    --cur-shadow-lg:     0 24px 64px rgba(0, 0, 0, .18);
    --cur-shadow-panel:  0 10px 30px rgba(0, 0, 0, .10);
    --cur-scrollbar:     rgba(0, 0, 0, .2);
    --cur-scrollbar-hover: rgba(0, 0, 0, .35);

    --google-material-grey-50:  #f5f5f7;
    --google-material-grey-100: #ebebef;
    --google-material-grey-200: #e3e3e8;
    --google-material-grey-300: #d2d2d7;
    --google-material-grey-500: #aeaeb2;
    --google-material-grey-600: #68686d;
    --google-material-grey-700: #48484a;
    --google-material-grey-800: #3a3a3c;
    --google-material-grey-900: #1d1d1f;
    --google-grey-100: #ebebef;
    --google-grey-300: #d2d2d7;
    --google-grey-500: #aeaeb2;
    --google-grey-700: #48484a;
    --google-grey-800: #3a3a3c;
    --google-grey-900: #1d1d1f;
    --paper-grey-50:  #f5f5f7;
    --paper-grey-100: #ebebef;
    --paper-grey-200: #e3e3e8;
    --paper-grey-300: #d2d2d7;
    --paper-grey-400: #c7c7cc;
    --paper-grey-500: #aeaeb2;
    --paper-grey-600: #68686d;
    --paper-grey-700: #48484a;
    --paper-grey-800: #3a3a3c;
    --paper-grey-900: #1d1d1f;
    --google-material-green-100: rgba(15, 125, 104, .12);
    --google-green-100: rgba(15, 125, 104, .08);
    --google-material-yellow-100: rgba(143, 100, 0, .14);
  `;

  // Orbit Classic: the Code Editor's own look (white editor, #f1f1f1 chrome, GEE's blue, Roboto),
  // with Orbit's layout. Applied after PALETTE_LIGHT, so it only lists what differs.
  const PALETTE_CLASSIC = `
    --cur-bg:            #ffffff;
    --cur-bg-side:       #f1f1f1;
    --cur-bg-elev:       #ffffff;
    --cur-bg-hover:      #ebebeb;
    --cur-bg-active:     #e3e3e3;
    --cur-border:        #e0e0e0;
    --cur-border-strong: #cccccc;
    --cur-fg:            #333333;
    --cur-fg-strong:     #202124;
    --cur-fg-muted:      #666666;
    --cur-fg-subtle:     #b8b8b8;
    --cur-accent:        #2b6cd9;
    --cur-accent-hover:  #1f5bbf;
    --cur-accent-strong: #2b6cd9;
    --cur-accent-strong-hover: #1f5bbf;
    --cur-danger-strong: #c53929;
    --cur-accent-soft:   rgba(72, 136, 239, .14);
    --cur-selection:     rgba(72, 136, 239, .24);
    --cur-error:         #bb0000;
    --cur-error-soft:    rgba(187, 0, 0, .06);
    --cur-warning:       #9e5600;
    --cur-warning-soft:  #f9edbe;
    --cur-success:       #2e7d00;
    --cur-chart-1:     #2b6cd9;
    --cur-chart-2:     #a84d14;
    --cur-chart-3:     #107563;
    --cur-chart-4:     #d0508f;
    --cur-chart-5:     #3e20cd;
    --cur-chart-6:     #b4860f;
    --cur-chart-7:     #8e2339;
    --cur-chart-8:     #3d4a5c;
    --cur-dialog-bg:     rgba(255, 255, 255, .98);
    --cur-field-bg:      #ffffff;
    --cur-field-border:  #c6c6c6;
    --cur-field-border-hover: #b8b8b8;
    --cur-ov-04:         rgba(0, 0, 0, .04);
    --cur-ov-06:         rgba(0, 0, 0, .06);
    --cur-ov-08:         rgba(0, 0, 0, .08);
    --cur-ov-12:         rgba(0, 0, 0, .12);
    --cur-ov-18:         rgba(0, 0, 0, .18);
    --cur-hairline:      rgba(0, 0, 0, .12);
    --cur-bracket:       #b8b8b8;
    --cur-active-line:   #f5f5f5;
    --cur-indent:        #ebebeb;
    --cur-indent-active: #c6c6c6;
    --cur-invisible:     #d0d0d0;
    --cur-tree-guide:    #e6e6e6;
    --cur-tree-guide-hover: #cccccc;
    --cur-js-icon:       #8f8a1c;
    --cur-syn-param:     #333333;
    --cur-thumb:         #ffffff;
    --cur-tooltip-bg:    #333333;
    --cur-scrim:         .4;
    --cur-shadow:        0 8px 24px rgba(0, 0, 0, .18);
    --cur-shadow-lg:     0 24px 64px rgba(0, 0, 0, .25);
    --cur-shadow-panel:  0 10px 30px rgba(0, 0, 0, .16);
    --cur-scrollbar:     rgba(0, 0, 0, .22);
    --cur-scrollbar-hover: rgba(0, 0, 0, .38);
    --cur-font-ui:       Roboto, Arial, sans-serif;

    --google-material-grey-50:  #f8f8f8;
    --google-material-grey-100: #f1f1f1;
    --google-material-grey-200: #ebebeb;
    --google-material-grey-300: #e0e0e0;
    --google-material-grey-500: #999999;
    --google-material-grey-600: #666666;
    --google-material-grey-700: #555555;
    --google-material-grey-800: #444444;
    --google-material-grey-900: #333333;
    --google-grey-100: #f1f1f1;
    --google-grey-300: #e0e0e0;
    --google-grey-500: #999999;
    --google-grey-700: #555555;
    --google-grey-800: #444444;
    --google-grey-900: #333333;
    --paper-grey-50:  #f8f8f8;
    --paper-grey-100: #f1f1f1;
    --paper-grey-200: #ebebeb;
    --paper-grey-300: #e0e0e0;
    --paper-grey-400: #cccccc;
    --paper-grey-500: #999999;
    --paper-grey-600: #666666;
    --paper-grey-700: #555555;
    --paper-grey-800: #444444;
    --paper-grey-900: #333333;
    --google-material-green-100: rgba(46, 125, 0, .12);
    --google-green-100: rgba(46, 125, 0, .08);
    --google-material-yellow-100: #f9edbe;
  `;

  const PALETTE = `
    --cur-bg:            #181818;  /* editor surface                 */
    --cur-bg-side:       #141414;  /* sidebars, title bar, panels    */
    --cur-bg-elev:       #1f1f1f;  /* popovers, inputs, cards        */
    --cur-bg-hover:      #2a2a2a;
    --cur-bg-active:     #333333;  /* selected list row              */
    --cur-border:        #2b2b2b;
    --cur-border-strong: #3c3c3c;
    --cur-fg:            #d6d6dd;
    --cur-fg-strong:     #ffffff;
    --cur-fg-muted:      #8b8b8b;
    --cur-fg-subtle:     #5f5f5f;
    --cur-accent:        #228df2;
    --cur-accent-hover:  #3a9bf4;
    --cur-accent-strong: #1b74cf;  /* fills under white text (4.7:1) */
    --cur-accent-strong-hover: #1866b8;
    --cur-danger-strong: #c42b2b;  /* destructive fills under white text */
    --cur-accent-soft:   rgba(34, 141, 242, .18);
    --cur-selection:     rgba(64, 120, 192, .38);
    --cur-error:         #f14c4c;
    --cur-error-soft:    rgba(241, 76, 76, .12);
    --cur-warning:       #e5c07b;
    --cur-warning-soft:  rgba(229, 192, 123, .12);
    --cur-success:       #4ec9b0;
    --cur-chart-1:     #228df2;
    --cur-chart-2:     #f37306;
    --cur-chart-3:     #2d9189;
    --cur-chart-4:     #e98bba;
    --cur-chart-5:     #9dd47f;
    --cur-chart-6:     #ce3c2b;
    --cur-chart-7:     #faf53e;
    --cur-chart-8:     #e4cdfe;
    --cur-dialog-bg:     rgba(28, 28, 28, .96);
    --cur-field-bg:      #161616;
    --cur-field-border:  #3a3a3a;
    --cur-field-border-hover: #4a4a4a;
    --cur-ov-04:         rgba(255, 255, 255, .04);  /* overlays: white on dark, ink on light */
    --cur-ov-06:         rgba(255, 255, 255, .06);
    --cur-ov-08:         rgba(255, 255, 255, .08);
    --cur-ov-12:         rgba(255, 255, 255, .12);
    --cur-ov-18:         rgba(255, 255, 255, .18);
    --cur-hairline:      rgba(255, 255, 255, .09);  /* dialog and card outlines */
    --cur-bracket:       #6b6b6b;
    --cur-active-line:   #1f1f1f;
    --cur-indent:        #2a2a2a;
    --cur-indent-active: #4b4b4b;
    --cur-invisible:     #3b3b3b;
    --cur-tree-guide:    #262626;
    --cur-tree-guide-hover: #383838;
    --cur-js-icon:       #cbcb41;
    --cur-syn-param:     #f8c762;
    --cur-scrim:         .55;
    --cur-thumb:         #ffffff;                   /* slider thumbs, check marks on the map */
    --cur-tooltip-bg:    #252526;
    --cur-shadow-lg:     0 24px 64px rgba(0, 0, 0, .6);
    --cur-shadow-panel:  0 10px 30px rgba(0, 0, 0, .45), 0 1px 0 rgba(255, 255, 255, .04) inset;
    --cur-scrollbar:     rgba(121, 121, 121, .35);
    --cur-scrollbar-hover: rgba(121, 121, 121, .6);

    /* syntax */
    --cur-syn-keyword:   #83d6c5;
    --cur-syn-string:    #e394dc;
    --cur-syn-number:    #ebc88d;
    --cur-syn-comment:   #8b8b8b;
    --cur-syn-function:  #efb080;
    --cur-syn-type:      #87c3ff;
    --cur-syn-constant:  #82d2ce;
    --cur-syn-property:  #aa9bf5;
    --cur-syn-text:      #d6d6dd;
    --cur-syn-punct:     #9a9aa2;

    --cur-radius:        6px;
    --cur-radius-sm:     4px;
    --cur-shadow:        0 8px 24px rgba(0, 0, 0, .45);
    --cur-font-ui:       ${CONFIG.uiFont};
    --cur-font-code:     ${CONFIG.codeFont};
    --cur-font-editor:   ${CONFIG.editorFont};
  `;

  // GEE's own variables, remapped. Grey scales are inverted (Material dark style):
  // low numbers are used as surfaces, high numbers as text.
  const GEE_VARS = `
    --ee-legacy-blue: var(--cur-accent);
    --ee-legacy-darkblue: var(--cur-accent-hover);
    --ee-legacy-darkestblue: var(--cur-accent-hover);
    --ee-legacy-alert: #b5832a;
    --ee-legacy-red: var(--cur-accent);
    --ee-legacy-header-color: var(--cur-bg-side);
    --ee-legacy-button-border: var(--cur-border);
    --ee-legacy-button-border-shadow: var(--cur-border-strong);
    --ee-color-hover-bg: var(--cur-bg-hover);
    --color-hover-bg: var(--cur-bg-hover);
    --ee-button-action-color: #fff;
    --ee-button-menu-color: #fff;
    --ee-button-hover-bg-color: var(--cur-bg-hover);
    --ee-button-disabled-bg-color: var(--cur-bg-elev);
    --ee-button-disabled-color: var(--cur-fg-subtle);
    --ee-button-cancel-color: var(--cur-fg);
    --ee-icon-color: var(--cur-fg-muted);
    --ee-icon-color-hover: var(--cur-fg-strong);
    --ee-link-color: var(--cur-accent);
    --oeel-color: var(--cur-fg);

    --primary-text-color: var(--cur-fg);
    --secondary-text-color: var(--cur-fg-muted);
    --disabled-text-color: var(--cur-fg-subtle);
    --primary-background-color: var(--cur-bg-elev);
    --primary-color: var(--cur-accent);
    --divider-color: var(--cur-border);
    --hairline-color: var(--cur-border-strong);
    --focus-hairline-color: var(--cur-accent);
    --highlight-background-color: var(--cur-bg-hover);
    --error-color: var(--cur-error);
    --color-error: var(--cur-error);
    --tonal-color: var(--cur-bg-active);
    --md-sys-color-surface-container: var(--cur-error-soft);

    --paper-listbox-background-color: var(--cur-bg-elev);
    --paper-listbox-color: var(--cur-fg);
    --paper-menu-button-dropdown-background: var(--cur-bg-elev);
    --paper-tooltip-background: var(--cur-tooltip-bg);
    --paper-tooltip-text-color: var(--cur-fg);

    --mdc-theme-primary: var(--cur-accent);
    --mdc-theme-on-primary: #fff;
    --mdc-theme-surface: var(--cur-bg-elev);
    --mdc-theme-on-surface: var(--cur-fg);
    --mdc-theme-text-primary-on-background: var(--cur-fg);
    --mdc-theme-text-secondary-on-background: var(--cur-fg-muted);
    --mdc-theme-text-hint-on-background: var(--cur-fg-muted);
    --mdc-theme-text-icon-on-background: var(--cur-fg-muted);
    --mdc-theme-text-disabled-on-light: var(--cur-fg-subtle);
    --mdc-button-disabled-ink-color: var(--cur-fg-subtle);

    --google-material-grey-50:  #1b1b1b;
    --google-material-grey-100: #232323;
    --google-material-grey-200: #2a2a2a;
    --google-material-grey-300: #333333;
    --google-material-grey-500: #6b6b6b;
    --google-material-grey-600: #8b8b8b;
    --google-material-grey-700: #a5a5a5;
    --google-material-grey-800: #c4c4c4;
    --google-material-grey-900: #d6d6dd;
    --google-grey-100: #232323;
    --google-grey-300: #333333;
    --google-grey-500: #6b6b6b;
    --google-grey-700: #a5a5a5;
    --google-grey-800: #c4c4c4;
    --google-grey-900: #d6d6dd;
    --paper-grey-50:  #1b1b1b;
    --paper-grey-100: #232323;
    --paper-grey-200: #2a2a2a;
    --paper-grey-300: #333333;
    --paper-grey-400: #3c3c3c;
    --paper-grey-500: #6b6b6b;
    --paper-grey-600: #8b8b8b;
    --paper-grey-700: #a5a5a5;
    --paper-grey-800: #c4c4c4;
    --paper-grey-900: #d6d6dd;
    --google-material-blue-50: var(--cur-accent-soft);
    --google-material-blue-700: var(--cur-accent);
    --google-material-green-100: rgba(78, 201, 176, .16);
    --google-green-100: rgba(78, 201, 176, .10);
    --google-green-700: var(--cur-success);
    --google-material-yellow-100: rgba(229, 192, 123, .25);
  `;

  // ---------------------------------------------------------------------------
  // Light-DOM CSS
  // ---------------------------------------------------------------------------
  // ---------------------------------------------------------------------------
  // Editor colour schemes (Orbit menu > Editor colours). Each one only overrides the
  // --cur-syn-* variables, inline on <html>, so every rule that uses them follows.
  // ---------------------------------------------------------------------------
  // Settings saved under the old name ("geeCursorTheme.*") move to "orbit.*" once.
  try {
    for (const k of ['syntax', 'layout', 'tabs']) {
      const old = localStorage.getItem(`geeCursorTheme.${k}`);
      if (old !== null && localStorage.getItem(`orbit.${k}`) === null) localStorage.setItem(`orbit.${k}`, old);
    }
  } catch (e) { /* storage blocked */ }
  const SYNTAX_KEYS = ['keyword', 'string', 'number', 'comment', 'function', 'type', 'constant', 'property', 'text', 'punct'];
  // Every colour passes 4.5:1 on its themes' editor and active line (comments included): the
  // schemes' own values were lightened (dark) or darkened (light), hue kept.
  const SYNTAX_THEMES = {
    cursor:   { label: 'Orbit Dark',  colors: ['#83d6c5', '#e394dc', '#ebc88d', '#8b8b8b', '#efb080', '#87c3ff', '#82d2ce', '#aa9bf5', '#d6d6dd', '#9a9aa2'] },
    onedark:  { label: 'One Dark',    colors: ['#c678dd', '#98c379', '#d19a66', '#828790', '#61afef', '#e5c07b', '#56b6c2', '#e06c75', '#abb2bf', '#abb2bf'] },
    tokyo:    { label: 'Tokyo Night', colors: ['#bb9af7', '#9ece6a', '#ff9e64', '#7c85ad', '#7aa2f7', '#2ac3de', '#7dcfff', '#73daca', '#c0caf5', '#89ddff'] },
    github:   { label: 'GitHub Dark', colors: ['#ff7b72', '#a5d6ff', '#79c0ff', '#8b949e', '#d2a8ff', '#ffa657', '#79c0ff', '#7ee787', '#e6edf3', '#c9d1d9'] },
    dracula:  { label: 'Dracula',     colors: ['#ff79c6', '#f1fa8c', '#bd93f9', '#7785b0', '#50fa7b', '#8be9fd', '#bd93f9', '#ffb86c', '#f8f8f2', '#f8f8f2'] },
    monokai:  { label: 'Monokai',     colors: ['#f9327a', '#e6db74', '#ae81ff', '#8c8770', '#a6e22e', '#66d9ef', '#ae81ff', '#fd971f', '#f8f8f2', '#f8f8f2'] },
    nord:     { label: 'Nord',        colors: ['#81a1c1', '#a3be8c', '#b48ead', '#7a86a0', '#88c0d0', '#8fbcbb', '#81a1c1', '#d08770', '#d8dee9', '#eceff4'] },
    // light schemes (Orbit Light and Orbit Classic)
    orbitlight: { light: true, label: 'Orbit Light',     colors: ['#0e7466', '#ad3479', '#955b00', '#68686d', '#1c68b9', '#8a3f99', '#0d7372', '#5b55c2', '#1d1d1f', '#5a5a5f'] },
    githublight: { light: true, label: 'GitHub Light',   colors: ['#c8212d', '#0a3069', '#0550ae', '#616972', '#7a45dd', '#953800', '#0550ae', '#116329', '#1f2328', '#1f2328'] },
    onelight:   { light: true, label: 'One Light',       colors: ['#a626a4', '#397338', '#8b5f01', '#67686d', '#175bef', '#895e01', '#016f9e', '#c62b1d', '#383a42', '#383a42'] },
    solarized:  { light: true, label: 'Solarized Light', colors: ['#5f6e00', '#1e726c', '#be2a72', '#5b6a6c', '#1d6ca2', '#826200', '#b44214', '#585ebc', '#566b72', '#586b72'] },
    // the Code Editor's own colours: bold keywords and ee constructors, green upright comments,
    // purple ee methods (Orbit Classic's default; listed for the light themes)
    earthengine: { light: true, label: 'Earth Engine', colors: ['#333333', '#bd3727', '#2463cb', '#2b7500', '#7b1fa2', '#7b1fa2', '#2463cb', '#333333', '#333333', '#333333'],
      extra: { 'keyword-weight': '700', 'comment-style': 'normal', constructor: '#202124' } },
  };
  // Theme (Orbit menu > Theme): Orbit Dark (default), Orbit Light or Orbit Classic, kept in orbit.theme
  const THEME_KEY = 'orbit.theme';
  const THEMES = ['dark', 'light', 'classic'];
  const savedTheme = () => { try { const t = localStorage.getItem(THEME_KEY); return THEMES.includes(t) ? t : 'dark'; } catch (e) { return 'dark'; } };
  let currentTheme = savedTheme();
  const isLight = () => currentTheme !== 'dark'; // light surfaces: Orbit Light and Orbit Classic
  document.documentElement.setAttribute('cur-theme', currentTheme);
  // each theme keeps its own editor colours: orbit.syntax (dark) and orbit.syntax.light
  const SYNTAX_KEY = 'orbit.syntax';
  const syntaxKey = () => (currentTheme === 'dark' ? SYNTAX_KEY : `${SYNTAX_KEY}.${currentTheme}`);
  const themeSchemes = () => Object.entries(SYNTAX_THEMES).filter(([, t]) => !!t.light === isLight())
    .sort(([a], [b]) => (currentTheme === 'classic') * ((b === 'earthengine') - (a === 'earthengine')));
  const savedSyntax = () => {
    const def = { dark: 'cursor', light: 'orbitlight', classic: 'earthengine' }[currentTheme];
    try { const k = localStorage.getItem(syntaxKey()); return SYNTAX_THEMES[k] && !!SYNTAX_THEMES[k].light === isLight() ? k : def; } catch (e) { return def; }
  };
  const paintSyntax = (key) => {
    const t = SYNTAX_THEMES[key] || SYNTAX_THEMES.cursor;
    const st = document.documentElement.style;
    SYNTAX_KEYS.forEach((k, i) => st.setProperty(`--cur-syn-${k}`, t.colors[i]));
    for (const k of ['keyword-weight', 'comment-style', 'constructor']) {
      if (t.extra && t.extra[k]) st.setProperty(`--cur-syn-${k}`, t.extra[k]); else st.removeProperty(`--cur-syn-${k}`);
    }
  };
  const setSyntax = (key) => {
    try { localStorage.setItem(syntaxKey(), key); } catch (e) { /* private mode */ }
    paintSyntax(key);
  };
  paintSyntax(savedSyntax());

  const PAGE_CSS = `
  :root, html { ${PALETTE} ${GEE_VARS} ${ICON_VARS} color-scheme: dark; }
  html:is([cur-theme="light"], [cur-theme="classic"]) { ${PALETTE_LIGHT} --cur-icon-search-muted: ${svgIcon(ICONS.search).replace(/'black'/g, "'%2368686d'")}; color-scheme: light; }
  html[cur-theme="classic"] { ${PALETTE_CLASSIC} --cur-icon-search-muted: ${svgIcon(ICONS.search).replace(/'black'/g, "'%23666666'")}; }
  ${IRON_ICON_CSS}
  ${CHEVRON_CSS}

  html, body { background: var(--cur-bg-side) !important; color: var(--cur-fg); }
  body, .ui-widget, .goog-menu, .modal-dialog, .jfk-bubble, input, button, select, textarea {
    font-family: var(--cur-font-ui) !important;
  }
  ::selection { background: var(--cur-selection); }
  a { color: var(--cur-accent); }

  /* ---------- scrollbars (thin, overlay-like) ---------- */
  * { scrollbar-color: var(--cur-scrollbar) transparent; scrollbar-width: thin; }
  ::-webkit-scrollbar { width: 10px; height: 10px; background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--cur-scrollbar); border: 2px solid transparent; background-clip: padding-box; border-radius: 10px; }
  ::-webkit-scrollbar-thumb:hover { background-color: var(--cur-scrollbar-hover); }
  ::-webkit-scrollbar-corner, ::-webkit-scrollbar-track { background: transparent; }

  /* ---------- title bar: GEE mark + name left, centred search, map position right ---------- */
  #head {
    background: var(--cur-bg-side) !important; background-image: none !important;
    border-bottom: 1px solid var(--cur-border) !important;
    display: flex !important; align-items: center; gap: 12px; position: relative;
    z-index: 30; /* the search results open over the panes below */
  }
  /* The GEE mark keeps its original colours: only the coloured mark is shown, cropped out of
     GEE's own logo image (1240x202, mark at x 29-137 / y 36-153) and scaled into a 20px box
     centred over the rail (14px + 10px = 24px, the rail's centre). The dark wordmark would
     vanish on a dark bar, so the name is set as plain text instead. */
  #head { padding-left: 14px !important; padding-right: 8px !important; }
  /* 40px bar, as on the board (GEE's is 61px); GEE sizes #main from the space left below it */
  #head { height: 40px !important; padding-top: 0 !important; padding-bottom: 0 !important; box-sizing: border-box; }
  #head #logo {
    flex: none; display: flex; align-items: center; gap: 8px; height: 30px; padding: 0; margin: 0 !important;
    width: auto !important; box-sizing: border-box; background: none;
  }
  #head #logo img { display: none !important; }
  #head #logo::before {
    content: ''; flex: none; width: 20px; height: 20px;
    background: url("/images/GoogleEarthEngine_v2.png") -4.19px -6.15px / 211.97px 34.53px no-repeat;
  }
  #head #logo::after {
    content: 'Earth Engine'; font: 500 13px/18px var(--cur-font-ui); color: var(--cur-fg); white-space: nowrap;
  }
  /* pinned 6px from the top (not centred: the results would push a centred box up) */
  #head #search-container {
    position: absolute !important; left: 50%; top: 6px; transform: translateX(-50%); height: 28px;
    width: min(480px, 38vw) !important; margin: 0 !important; float: none !important;
  }
  #head user-box { margin-left: auto !important; float: none !important; }
  #head > .version { color: var(--cur-fg-muted); }

  /* map position switcher (added by this script): a bordered group of four 26px buttons */
  #cur-layout-switch {
    display: flex; align-items: center; gap: 2px; padding: 2px; margin-left: auto;
    border: 1px solid var(--cur-border); border-radius: var(--cur-radius); background: transparent;
  }
  #cur-layout-switch + user-box { margin-left: 4px !important; }
  /* the account lives at the bottom of the rail: GEE's user-box stays rendered (its menu
     items are driven from the rail's account menu) but leaves the title bar */
  html.cur-account #head user-box {
    position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important;
    opacity: 0 !important; pointer-events: none !important; right: 0; top: 0;
  }
  #cur-layout-switch button {
    all: unset; box-sizing: border-box; width: 26px; height: 26px; border-radius: var(--cur-radius-sm); cursor: pointer;
    display: grid; place-items: center; color: var(--cur-fg-muted); transition: color .12s, background .12s;
  }
  #cur-layout-switch button::before { content: ''; width: 15px; height: 15px; background: currentColor; }
  ${Object.entries(LAYOUT_ICONS)
    .map(([mode, icon]) => `#cur-layout-switch button[data-mode="${mode}"]::before { ${maskCss(icon, '15px')} }`).join('\n  ')}
  #cur-layout-switch button:hover { color: var(--cur-fg-strong); background: var(--cur-bg-hover); }
  #cur-layout-switch button[aria-pressed="true"] { color: var(--cur-fg-strong); background: var(--cur-bg-active); }
  #cur-layout-switch button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }

  /* ---------- activity rail (added by this script) ---------- */
  html.cur-rail #main { margin-left: 48px !important; }
  html.cur-tm { --cur-head-h: 40px; } /* the Task Manager page's title bar */
  #cur-rail {
    position: fixed; left: 0; top: var(--cur-head-h, 61px); bottom: 0; width: 48px; z-index: 60;
    display: flex; flex-direction: column; align-items: center; padding: 4px 0; box-sizing: border-box;
    background: var(--cur-bg-side); border-right: 1px solid var(--cur-border);
  }
  #cur-rail .cur-rail-sep { width: 24px; height: 1px; background: var(--cur-border-strong); margin: 6px 0; flex: none; }
  #cur-rail .cur-rail-spacer { flex: 1; }
  /* full-width 44px buttons with a 20px icon and no fill: the open panel gets the strong
     icon and a 2px accent bar on the left edge */
  #cur-rail button {
    all: unset; position: relative; flex: none; width: 100%; height: 44px; cursor: pointer;
    display: grid; place-items: center; color: var(--cur-fg-muted); transition: color .12s;
  }
  #cur-rail button::before {
    content: ''; width: 20px; height: 20px; background: currentColor;
    -webkit-mask: var(--cur-rail-icon) center / 20px 20px no-repeat; mask: var(--cur-rail-icon) center / 20px 20px no-repeat;
  }
  #cur-rail button:hover, #cur-rail button[aria-pressed="true"] { color: var(--cur-fg-strong); }
  #cur-rail button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -4px; border-radius: var(--cur-radius); }
  #cur-rail button .cur-rail-bar {
    position: absolute; left: 0; top: 10px; bottom: 10px; width: 2px; border-radius: 0 2px 2px 0; background: transparent;
  }
  #cur-rail button[aria-pressed="true"] .cur-rail-bar { background: var(--cur-accent); }
  #cur-rail button.error, #cur-rail button.highlight { color: var(--cur-warning); }
  /* counts: a 16px pill at the top right, ringed with the rail's colour */
  #cur-rail .cur-rail-badge {
    position: absolute; top: 6px; right: 7px; min-width: 16px; height: 16px; padding: 0 4px; box-sizing: border-box;
    border: 2px solid var(--cur-bg-side); border-radius: 999px; background: var(--cur-accent-strong); color: #fff;
    font: 600 11px/12px var(--cur-font-ui); text-align: center;
  }
  #cur-rail .cur-rail-badge:empty { display: none; }
  #cur-rail button.processing:has(> .cur-rail-badge:not(:empty))::after { display: none; }
  /* a new task: the Tasks button's badge pops and a ring pulses once */
  #cur-rail button.cur-rail-pulse .cur-rail-badge { animation: cur-badge-pop .5s cubic-bezier(.3, 1.6, .5, 1); }
  #cur-rail .cur-rail-ring { position: absolute; left: 50%; top: 50%; width: 32px; height: 32px; margin: -16px 0 0 -16px; border-radius: 999px;
    box-shadow: 0 0 0 2px var(--cur-accent); animation: cur-rail-ring .9s ease-out both; pointer-events: none; }
  @keyframes cur-badge-pop { 0% { transform: scale(.4); } 100% { transform: none; } }
  @keyframes cur-rail-ring { 0% { opacity: .9; transform: scale(.6); } 100% { opacity: 0; transform: scale(1.3); } }
  @media (prefers-reduced-motion: reduce) { #cur-rail button.cur-rail-pulse .cur-rail-badge { animation: none; } #cur-rail .cur-rail-ring { display: none; } }
  /* toast: bottom left, beside the rail (a new task) */
  .cur-toast { position: fixed; left: 56px; bottom: 16px; z-index: 100000; display: flex; align-items: center; gap: 10px; max-width: 420px; box-sizing: border-box;
    padding: 8px 8px 8px 12px; border-radius: 10px; border: 1px solid var(--cur-border-strong); background: var(--cur-bg-elev); box-shadow: var(--cur-shadow-lg);
    font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); animation: cur-toast-in .2s ease-out both; }
  .cur-toast.is-out { opacity: 0; transform: translateY(6px); transition: opacity .2s, transform .2s; }
  @keyframes cur-toast-in { from { opacity: 0; transform: translateY(6px); } }
  .cur-toast-ic { flex: none; width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center; background: var(--cur-accent-soft); }
  .cur-toast-ic::before { content: ''; width: 16px; height: 16px; background: var(--cur-accent); ${maskCss('list-checks', '16px')} }
  .cur-toast-txt { min-width: 0; display: flex; flex-direction: column; }
  .cur-toast-txt b { font-weight: 600; color: var(--cur-fg-strong); }
  .cur-toast-txt span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; line-height: 16px; color: var(--cur-fg-muted); }
  .cur-toast-btn { all: unset; flex: none; height: 28px; padding: 0 10px; border-radius: 6px; font: 500 13px/28px var(--cur-font-ui); color: #fff; background: var(--cur-accent-strong); cursor: pointer; }
  .cur-toast-btn:hover { background: var(--cur-accent-strong-hover); }
  .cur-toast-run { display: inline-flex; align-items: center; gap: 6px; padding: 0 10px 0 8px; }
  .cur-toast-run::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('play', '14px')} }
  .cur-toast-btn.is-ghost { background: none; color: var(--cur-fg); }
  .cur-toast-btn.is-ghost:hover { background: var(--cur-bg-hover); }
  .cur-toast-x { all: unset; flex: none; width: 24px; height: 24px; border-radius: 4px; display: grid; place-items: center; color: var(--cur-fg-muted); cursor: pointer; }
  .cur-toast-x::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('x', '14px')} }
  .cur-toast-x:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  :is(.cur-toast-btn, .cur-toast-x):focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  /* something runs in that panel (tasks, a script): a dot instead of a count */
  #cur-rail button.processing::after {
    content: ''; position: absolute; top: 10px; right: 11px; width: 12px; height: 12px; box-sizing: border-box;
    border: 2px solid var(--cur-bg-side); border-radius: 999px; background: var(--cur-accent);
  }
  /* tooltip */
  #cur-rail button .cur-rail-tip {
    position: absolute; left: calc(100% + 6px); top: 50%; transform: translate(-4px, -50%);
    white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .12s, transform .12s;
    padding: 4px 8px; border-radius: var(--cur-radius); background: var(--cur-bg-elev); border: 1px solid var(--cur-border-strong);
    color: var(--cur-fg); font: 400 12px/16px var(--cur-font-ui);
  }
  #cur-rail button:hover .cur-rail-tip { opacity: 1; transform: translate(0, -50%); transition-delay: .25s; }
  /* account (bottom of the rail) */
  /* Geometries panel: the script's imports, moved out of the editor (GEE's .env-list stays
     in the DOM, hidden, and the panel drives its buttons) */
  /* off-screen rather than display: none, so GEE's own buttons there (Show generated code) still work */
  html.cur-geo .editor-panel .env-list {
    position: fixed !important; left: -10000px !important; top: 0 !important; visibility: hidden !important; pointer-events: none !important;
  }
  #cur-geo-panel {
    position: fixed; z-index: 6; box-sizing: border-box; display: flex; flex-direction: column;
    background: var(--cur-bg-side); border-right: 1px solid var(--cur-border); color: var(--cur-fg); font: 400 13px var(--cur-font-ui);
  }
  #cur-geo-panel[hidden] { display: none; }
  #cur-geo-panel .cur-geo-head {
    display: flex; align-items: center; gap: 8px; height: 36px; padding: 0 6px 0 14px; flex: none; box-sizing: border-box;
    border-bottom: 1px solid var(--cur-border);
    font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted);
  }
  #cur-geo-panel .cur-geo-head .cur-geo-count {
    font: 500 11px/16px var(--cur-font-code); letter-spacing: 0; color: var(--cur-fg-muted);
    background: var(--cur-bg-elev); border-radius: 999px; padding: 0 6px;
  }
  #cur-geo-panel .cur-geo-head .cur-geo-count:empty { display: none; }
  #cur-geo-panel .cur-geo-head .cur-geo-grow { flex: 1; }
  #cur-geo-panel button {
    all: unset; box-sizing: border-box; width: 24px; height: 24px; border-radius: 4px; display: grid; place-items: center;
    cursor: pointer; color: var(--cur-fg-muted); flex: none;
  }
  #cur-geo-panel .cur-geo-head button { width: 24px; height: 24px; border-radius: 4px; }
  #cur-geo-panel button::before {
    content: ''; width: 14px; height: 14px; background: currentColor;
    -webkit-mask: var(--i) center / 14px 14px no-repeat; mask: var(--i) center / 14px 14px no-repeat;
  }
  #cur-geo-panel .cur-geo-head button::before { width: 16px; height: 16px; -webkit-mask-size: 16px 16px; mask-size: 16px 16px; }
  #cur-geo-panel button[hidden] { display: none; }
  #cur-geo-panel button:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  #cur-geo-panel button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  #cur-geo-panel button.danger:hover { color: var(--cur-error); }
  #cur-geo-panel .cur-geo-list { flex: 1; overflow: auto; padding: 6px; display: flex; flex-direction: column; gap: 2px; }
  #cur-geo-panel .cur-geo-row {
    --c: var(--cur-fg-muted);
    display: flex; align-items: center; gap: 10px; height: 44px; padding: 0 6px 0 8px; border-radius: 6px; cursor: pointer;
    box-sizing: border-box; flex: none;
  }
  #cur-geo-panel .cur-geo-row:hover { background: var(--cur-bg-hover); }
  #cur-geo-panel .cur-geo-row.is-selected { background: var(--cur-accent-soft); }
  #cur-geo-panel .cur-geo-kind {
    width: 28px; height: 28px; border-radius: 6px; flex: none; display: grid; place-items: center;
    background: color-mix(in srgb, var(--c) 16%, transparent);
  }
  #cur-geo-panel .cur-geo-kind::before {
    content: ''; width: 16px; height: 16px; background: var(--c);
    -webkit-mask: var(--i) center / 16px 16px no-repeat; mask: var(--i) center / 16px 16px no-repeat;
  }
  #cur-geo-panel .cur-geo-text { flex: 1; min-width: 0; }
  #cur-geo-panel .cur-geo-name {
    color: var(--cur-fg-strong); font: 500 13px/18px var(--cur-font-ui); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  #cur-geo-panel .cur-geo-desc {
    color: var(--cur-fg-muted); font: 400 12px/16px var(--cur-font-ui); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  /* hidden layers: muted icon on a neutral tint, muted name */
  #cur-geo-panel .cur-geo-row.is-hidden .cur-geo-kind { background: var(--cur-ov-04); }
  #cur-geo-panel .cur-geo-row.is-hidden .cur-geo-kind::before { background: var(--cur-fg-muted); }
  #cur-geo-panel .cur-geo-row.is-hidden .cur-geo-name { color: var(--cur-fg-muted); }
  #cur-geo-panel .cur-geo-actions { display: flex; gap: 2px; opacity: 0; transition: opacity .12s; }
  #cur-geo-panel .cur-geo-row:hover .cur-geo-actions, #cur-geo-panel .cur-geo-row.is-selected .cur-geo-actions,
  #cur-geo-panel .cur-geo-row:focus-within .cur-geo-actions { opacity: 1; }
  #cur-geo-panel .cur-geo-row.is-hidden .cur-geo-actions { opacity: 1; }
  #cur-geo-panel .cur-geo-hint {
    margin: 0; padding: 8px 14px 14px; flex: none; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  #cur-geo-panel .cur-geo-hint[hidden] { display: none; }
  #cur-geo-panel .cur-geo-empty {
    flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
    padding: 24px; text-align: center; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  #cur-geo-panel .cur-geo-empty-icon {
    width: 40px; height: 40px; border-radius: 10px; background: var(--cur-bg-elev); display: grid; place-items: center;
  }
  #cur-geo-panel .cur-geo-empty-icon::before {
    content: ''; width: 20px; height: 20px; background: var(--cur-fg-muted);
    -webkit-mask: var(--cur-icon-shapes) center / 20px 20px no-repeat; mask: var(--cur-icon-shapes) center / 20px 20px no-repeat;
  }
  #cur-geo-panel .cur-geo-empty b { color: var(--cur-fg); font: 500 13px/18px var(--cur-font-ui); display: block; margin-top: 4px; }
  #cur-geo-panel .cur-geo-empty p { margin: 0; max-width: 260px; }
  #cur-geo-panel .cur-geo-empty button {
    all: unset; box-sizing: border-box; margin-top: 8px; height: 28px; padding: 0 12px; border-radius: 6px; width: auto;
    border: 1px solid var(--cur-field-border); color: var(--cur-fg); display: inline-flex; align-items: center; gap: 6px;
    font: 500 13px/18px var(--cur-font-ui); cursor: pointer;
  }
  #cur-geo-panel .cur-geo-empty button::before { width: 14px; height: 14px; }
  #cur-geo-panel .cur-geo-empty button:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  #cur-geo-panel .cur-geo-empty button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  /* the Orbit button: the mark, above the avatar; it opens the Orbit menu */
  #cur-rail button.cur-rail-orbit { width: 36px; height: 32px; margin: 0 auto 4px; border-radius: var(--cur-radius); transition: color .12s, background .12s; }
  #cur-rail button.cur-rail-orbit:hover { background: var(--cur-bg-hover); }
  #cur-rail button.cur-rail-orbit[aria-expanded="true"] { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  #cur-rail button.cur-rail-orbit[aria-expanded="true"] .cur-rail-tip { display: none; }
  #cur-rail button.cur-rail-account { height: 48px; }
  #cur-rail button.cur-rail-account::before { display: none; }
  #cur-rail button.cur-rail-account img, #cur-rail button.cur-rail-account .cur-rail-initial {
    width: 28px; height: 28px; border-radius: 50%; object-fit: cover; box-sizing: border-box; transition: box-shadow .15s;
  }
  /* no picture: a person icon on a neutral disc (also used in the account card) */
  .cur-rail-initial { display: grid; place-items: center; background: var(--cur-bg-active); color: var(--cur-fg); }
  .cur-rail-initial::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('user', '16px')} }
  #cur-rail button.cur-rail-account:hover img, #cur-rail button.cur-rail-account:hover .cur-rail-initial {
    box-shadow: 0 0 0 2px var(--cur-bg-side), 0 0 0 3px var(--cur-border-strong);
  }
  #cur-rail button.cur-rail-account[aria-expanded="true"] img, #cur-rail button.cur-rail-account[aria-expanded="true"] .cur-rail-initial {
    box-shadow: 0 0 0 2px var(--cur-bg-side), 0 0 0 3px var(--cur-accent);
  }
  #cur-rail button.cur-rail-account[aria-expanded="true"] .cur-rail-tip { display: none; }

  /* ---------- editor tabs (added by this script) ---------- */
  html.cur-tabs .editor-panel > .header > span { display: none !important; }
  #cur-editor-tabs {
    display: flex; align-items: stretch; align-self: stretch; flex: 0 1 auto; min-width: 0;
    margin: -4px 0 -3px -4px; overflow-x: auto; scrollbar-width: none;
  }
  #cur-editor-tabs::-webkit-scrollbar { display: none; }
  /* a tab: script icon, name, then a 20px slot holding the unsaved dot or the close button */
  #cur-editor-tabs .cur-etab {
    display: flex; align-items: center; gap: 8px; flex: none; max-width: 220px; padding: 0 6px 0 12px; cursor: pointer;
    color: var(--cur-fg-muted); font: 400 13px/18px var(--cur-font-ui); white-space: nowrap;
    border-right: 1px solid var(--cur-border); user-select: none;
  }
  #cur-editor-tabs .cur-etab::before {
    content: ''; flex: none; width: 15px; height: 15px; background: var(--cur-js-icon); ${maskCss('file-code', '15px')}
  }
  #cur-editor-tabs .cur-etab[data-kind="new"]::before { background: var(--cur-fg-muted); }
  #cur-editor-tabs .cur-etab[data-kind="doc"]::before { background: var(--cur-syn-type); ${maskCss('book-open', '15px')} }
  #cur-editor-tabs .cur-etab[data-kind="hist"]::before { background: var(--cur-accent); ${maskCss('history', '15px')} }
  /* a doc tab is not a script: the editor's find has nothing to search */
  .editor-panel.cur-doc-on #cur-find { display: none; }
  /* doc tabs (DS DocsPage): a method's reference over the editor; GEE's own popup is never shown */
  html.cur-tabs body > ee-docs-popup { visibility: hidden !important; }
  .editor-panel.cur-doc-on > .content { display: none !important; }
  #cur-doc { display: none; }
  .editor-panel.cur-doc-on > #cur-doc {
    display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); flex: 1 1 auto; min-height: 0; height: 100%;
    background: var(--cur-bg); color: var(--cur-fg); font: 400 13px/20px var(--cur-font-ui);
  }
  #cur-doc .cur-doc-main { overflow: auto; padding: 20px 32px 40px; min-width: 0; }
  #cur-doc .cur-doc-inner { max-width: 760px; }
  #cur-doc .cur-doc-ov { margin: 0; font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  #cur-doc .cur-doc-head { display: flex; align-items: center; gap: 4px; height: 28px; }
  #cur-doc .cur-doc-crumbs { flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; }
  #cur-doc .cur-doc-crumbs .cur-doc-ov { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  #cur-doc .cur-doc-crumb { all: unset; box-sizing: border-box; padding: 0 4px; margin-left: -4px; border-radius: 4px; cursor: pointer; font: 600 11px/20px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  #cur-doc .cur-doc-crumb:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  #cur-doc .cur-doc-crumb:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  /* Docs navigator (DS DocsNavigator): GEE's tree stays in the DOM, hidden */
  .cur-dnav-host > ee-docs-list { display: none !important; }
  .cur-dnav-host { display: flex; flex-direction: column; height: 100%; min-height: 0; }
  .cur-dnav { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; background: var(--cur-bg-side); color: var(--cur-fg); font: 400 13px/18px var(--cur-font-ui); }
  .cur-dnav.cur-dnav-in .cur-dnav-title, .cur-dnav.cur-dnav-in .cur-dnav-list { animation: cur-dnav-in .16s ease-out; }
  @keyframes cur-dnav-in { from { opacity: 0; transform: translateX(8px); } }
  @media (prefers-reduced-motion: reduce) { .cur-dnav.cur-dnav-in .cur-dnav-title, .cur-dnav.cur-dnav-in .cur-dnav-list { animation: none; } }
  .cur-dnav-title { flex: none; padding: 4px 8px 12px; border-bottom: 1px solid var(--cur-border); }
  .cur-dnav-crumbs { display: flex; align-items: center; gap: 2px; height: 24px; min-width: 0; overflow: hidden; }
  .cur-dnav-crumbs i { font-style: normal; font-size: 11px; color: var(--cur-fg-subtle); }
  .cur-dnav-back { all: unset; box-sizing: border-box; flex: none; width: 24px; height: 24px; border-radius: 4px; display: grid; place-items: center; color: var(--cur-fg-muted); cursor: pointer; }
  .cur-dnav-back::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('chevron-left', '16px')} }
  .cur-dnav-back:hover, .cur-dnav-home:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .cur-dnav-home { all: unset; box-sizing: border-box; flex: none; width: 24px; height: 24px; border-radius: 4px; display: grid; place-items: center; color: var(--cur-fg-muted); cursor: pointer; }
  .cur-dnav-home::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('house', '14px')} }
  .cur-dnav-home:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  .cur-dnav-crumb { all: unset; box-sizing: border-box; padding: 0 4px; border-radius: 4px; font: 600 11px/24px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); white-space: nowrap; cursor: pointer; }
  .cur-dnav-crumb:hover:not(.is-text) { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-dnav-crumb.is-text { cursor: default; }
  .cur-dnav-back:focus-visible, .cur-dnav-crumb:focus-visible, .cur-dnav-row:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  .cur-dnav-head { display: flex; align-items: center; gap: 10px; margin: 8px 4px 0; min-width: 0; }
  .cur-dnav-tile { flex: none; width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; background: var(--cur-accent-soft); color: var(--cur-accent); }
  .cur-dnav-tile-ic { width: 16px; height: 16px; background: currentColor; -webkit-mask: var(--i) center / 16px no-repeat; mask: var(--i) center / 16px no-repeat; }
  .cur-dnav-name { min-width: 0; }
  .cur-dnav-name b { display: block; font: 600 14px/20px var(--cur-font-code); color: var(--cur-fg-strong); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cur-dnav-name b span { font-weight: 400; color: var(--cur-fg-muted); }
  .cur-dnav-name small { display: block; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-dnav-filter { flex: none; display: block; padding: 8px; }
  .cur-dnav .cur-dnav-filter input { box-sizing: border-box; width: 100%; height: 28px; padding: 0 8px 0 28px; border-radius: 6px; outline: none;
    border: 1px solid var(--cur-field-border); color: var(--cur-fg); font: 400 13px/18px var(--cur-font-ui);
    -webkit-appearance: none; appearance: none; background-color: var(--cur-field-bg) !important;
    background-image: var(--cur-icon-search-muted) !important; background-position: 8px center !important; background-size: 14px !important; background-repeat: no-repeat !important; }
  .cur-dnav-filter input:hover { border-color: var(--cur-field-border-hover); }
  .cur-dnav-filter input:focus { border-color: var(--cur-accent); }
  .cur-dnav-filter input::placeholder { color: var(--cur-fg-muted); }
  .cur-dnav-list { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 0 6px 12px; }
  .cur-dnav-sec { display: flex; align-items: center; gap: 6px; height: 28px; padding: 6px 8px 0; box-sizing: border-box; font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  .cur-dnav-sec span { font-weight: 500; letter-spacing: 0; }
  .cur-dnav-row { all: unset; box-sizing: border-box; position: relative; width: 100%; display: flex; align-items: center; gap: 8px; height: 28px; padding: 0 8px; border-radius: 4px; color: var(--cur-fg); cursor: pointer; white-space: nowrap; }
  .cur-dnav-row:hover { background: var(--cur-bg-hover); }
  .cur-dnav-row[aria-current] { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  .cur-dnav-row[aria-current]::before { content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px; border-radius: 1px; background: var(--cur-accent); }
  .cur-dnav-row code { min-width: 0; overflow: hidden; text-overflow: ellipsis; font: 400 12px/28px var(--cur-font-code); }
  .cur-dnav-row code span { color: var(--cur-fg-muted); }
  .cur-dnav-row code mark { background: none; color: var(--cur-fg-strong); font-weight: 600; }
  .cur-dnav-row.is-group code { flex: 1; font-size: 13px; }
  .cur-dnav-hit code { flex: 1; }
  .cur-dnav-row small { flex: none; margin-left: auto; font: 400 11px/1 var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-dnav-hit small { font-family: var(--cur-font-code); max-width: 45%; overflow: hidden; text-overflow: ellipsis; }
  .cur-dnav-ic, .cur-dnav-go { flex: none; width: 14px; height: 14px; background: currentColor; -webkit-mask: var(--i) center / 14px no-repeat; mask: var(--i) center / 14px no-repeat; }
  .cur-dnav-ic { color: var(--cur-syn-type); }
  .cur-dnav-go { color: var(--cur-fg-muted); }
  .cur-dnav-empty { padding: 8px; font-size: 12px; color: var(--cur-fg-muted); }
  /* Revision history (DS RevisionHistory) */
  html.cur-hist-taking body > ee-history-dialog, html.cur-hist-taking iron-overlay-backdrop { opacity: 0 !important; }
  .cur-hist-scrim { position: fixed; inset: 0; z-index: 10050; display: grid; place-items: center; background: var(--cur-scrim); }
  /* revision history tab (DS RevisionHistory): the history fills the editor pane, opaque, no card */
  #cur-hist-view { display: none; }
  .editor-panel.cur-hist-on > .content, .editor-panel.cur-hist-on > #cur-doc { display: none !important; }
  .editor-panel.cur-hist-on #cur-find { display: none; }
  .editor-panel.cur-hist-on > #cur-hist-view { display: flex; flex: 1 1 auto; min-height: 0; height: 100%; background: var(--cur-bg); }
  #cur-hist-view > .cur-hist.is-tab { width: 100%; height: 100%; border: 0; border-radius: 0; box-shadow: none; background: var(--cur-bg); }
  #cur-hist-view > .cur-hist.is-tab .cur-hist-head { height: 36px; padding: 0 16px; border-bottom-color: var(--cur-border); }
  #cur-hist-view > .cur-hist.is-tab .cur-hist-list { width: 320px; }
  #cur-hist-view > .cur-hist.is-tab.is-repo .cur-hist-list { width: 100%; max-width: 720px; }
  #cur-hist-view > .cur-hist.is-tab .cur-hist-foot { border-top-color: var(--cur-border); }
  #cur-hist-view .cur-hist-dot { background: var(--cur-bg); }
  .cur-hist { width: min(960px, calc(100vw - 64px)); height: min(640px, calc(100vh - 64px)); display: flex; flex-direction: column; overflow: hidden;
    background: var(--cur-dialog-bg); border: 1px solid var(--cur-border); border-radius: 12px; box-shadow: var(--cur-shadow-lg); color: var(--cur-fg); font: 400 13px/18px var(--cur-font-ui); }
  .cur-hist.is-repo { width: min(560px, calc(100vw - 64px)); }
  .cur-hist-head { flex: none; display: flex; align-items: center; gap: 8px; height: 48px; padding: 0 8px 0 16px; border-bottom: 1px solid var(--cur-hairline); }
  .cur-hist-ic, .cur-hist-empty-ic { flex: none; background: currentColor; -webkit-mask: var(--i) center / 100% no-repeat; mask: var(--i) center / 100% no-repeat; }
  .cur-hist-ic { width: 16px; height: 16px; color: var(--cur-fg-muted); }
  .cur-hist-head b { font: 600 14px/20px var(--cur-font-ui); color: var(--cur-fg-strong); }
  .cur-hist-head code { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 400 13px/20px var(--cur-font-code); color: var(--cur-fg-muted); }
  .cur-hist-x { all: unset; box-sizing: border-box; margin-left: auto; width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center; color: var(--cur-fg-muted); cursor: pointer; }
  .cur-hist-x::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('x', '16px')} }
  .cur-hist-x:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .cur-hist-body { flex: 1 1 auto; min-height: 0; display: flex; }
  .cur-hist-list { flex: none; width: 300px; overflow: auto; padding: 8px 0; outline: none; }
  .cur-hist.is-repo .cur-hist-list { width: 100%; }
  .cur-hist:not(.is-repo) .cur-hist-list { border-right: 1px solid var(--cur-border); }
  .cur-hist-row { position: relative; padding: 8px 12px 8px 36px; cursor: default; }
  .cur-hist:not(.is-repo) .cur-hist-row { cursor: pointer; }
  .cur-hist-row::after { content: ''; position: absolute; left: 20px; top: 0; bottom: 0; width: 1px; background: var(--cur-border); }
  .cur-hist-row:first-child::after { top: 14px; }
  .cur-hist-row:last-child::after { bottom: calc(100% - 14px); }
  .cur-hist-dot { position: absolute; left: 16px; top: 10px; width: 9px; height: 9px; box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--cur-fg-muted); background: var(--cur-dialog-bg); z-index: 1; }
  .cur-hist-row:first-child .cur-hist-dot { border-color: var(--cur-accent); background: var(--cur-accent); }
  .cur-hist:not(.is-repo) .cur-hist-row:hover { background: var(--cur-bg-hover); }
  .cur-hist-row[aria-selected="true"] { background: var(--cur-bg-active) !important; }
  .cur-hist-row[aria-selected="true"]::before { content: ''; position: absolute; left: 0; top: 6px; bottom: 6px; width: 2px; border-radius: 1px; background: var(--cur-accent); }
  .cur-hist.is-repo .cur-hist-row[aria-selected="true"] { background: none !important; }
  .cur-hist.is-repo .cur-hist-row[aria-selected="true"]::before { display: none; }
  .cur-hist-msg { font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .cur-hist-row[aria-selected="true"] .cur-hist-msg { color: var(--cur-fg-strong); }
  .cur-hist-meta { display: flex; align-items: center; gap: 6px; margin-top: 2px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-hist-latest { padding: 0 6px; border-radius: 4px; background: var(--cur-accent-soft); color: var(--cur-accent); font: 500 11px/16px var(--cur-font-ui); }
  .cur-hist-diff { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
  .cur-hist-bar { flex: none; display: flex; align-items: center; gap: 8px; height: 36px; padding: 0 12px; border-bottom: 1px solid var(--cur-border); font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-hist-bar:empty { display: none; }
  .cur-hist-add { font: 500 12px/16px var(--cur-font-code); color: var(--cur-success); }
  .cur-hist-del { font: 500 12px/16px var(--cur-font-code); color: var(--cur-error); }
  .cur-hist-toggle { all: unset; margin-left: auto; height: 24px; padding: 0 8px; border-radius: 4px; font: 500 12px/24px var(--cur-font-ui); color: var(--cur-fg-muted); cursor: pointer; }
  .cur-hist-toggle:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-hist-toggle[aria-pressed="true"] { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  .cur-hist-lines { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 4px 0 12px; font: 400 12px/20px var(--cur-font-code); }
  .cur-hist-line { display: grid; grid-template-columns: 44px 44px 20px max-content; min-width: max-content; }
  .cur-hist-n { padding-right: 8px; text-align: right; font-size: 11px; color: var(--cur-fg-subtle); user-select: none; }
  .cur-hist-sign { text-align: center; user-select: none; }
  .cur-hist-code { white-space: pre; padding-right: 16px; color: var(--cur-fg); }
  .cur-hist-line.is-add { background: color-mix(in srgb, var(--cur-success) 14%, transparent); }
  .cur-hist-line.is-add .cur-hist-sign { color: var(--cur-success); }
  .cur-hist-line.is-del { background: color-mix(in srgb, var(--cur-error) 14%, transparent); }
  .cur-hist-line.is-del .cur-hist-sign { color: var(--cur-error); }
  .cur-hist-fold { all: unset; box-sizing: border-box; display: block; width: 100%; height: 28px; padding-left: 108px; font: 400 12px/28px var(--cur-font-ui); color: var(--cur-fg-muted); background: var(--cur-ov-04); cursor: pointer; }
  .cur-hist-fold:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-hist-empty, .cur-hist-loading { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 48px 16px; text-align: center; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-hist-list .cur-hist-empty, .cur-hist-list .cur-hist-loading { padding: 16px; }
  .cur-hist-empty-ic { width: 20px; height: 20px; color: var(--cur-fg-muted); }
  .cur-hist-foot { flex: none; display: flex; align-items: center; gap: 8px; height: 52px; padding: 0 16px; border-top: 1px solid var(--cur-hairline); }
  .cur-hist-note { flex: 1; min-width: 0; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cur-hist-foot > :not(.cur-hist-note) { flex: none; }
  .cur-hist-foot[hidden], .cur-hist-diff[hidden] { display: none !important; }
  .cur-hist-btn { all: unset; box-sizing: border-box; height: 28px; padding: 0 12px; border-radius: 6px; font: 500 13px/28px var(--cur-font-ui); cursor: pointer; }
  .cur-hist-btn.is-ghost { border: 1px solid var(--cur-border); color: var(--cur-fg); }
  .cur-hist-btn.is-ghost:hover { background: var(--cur-bg-hover); }
  .cur-hist-btn.is-primary { background: var(--cur-accent-strong); color: #fff; }
  .cur-hist-btn.is-primary:hover { background: var(--cur-accent-strong-hover); }
  .cur-hist-btn:disabled { opacity: .45; cursor: default; pointer-events: none; }
  .cur-hist-btn:focus-visible, .cur-hist-x:focus-visible, .cur-hist-toggle:focus-visible, .cur-hist-fold:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 2px; }
  /* Scripts navigator (DS ScriptsNavigator): GEE's tree hidden, the .cur-dnav look */
  .repo-manager.cur-snav-host { display: flex; flex-direction: column; height: 100%; min-height: 0; }
  .repo-manager.cur-snav-host > :is(.repo-list, .zippy.tree) { display: none !important; }
  .repo-manager.cur-snav-host > .top-elements input.search { display: none !important; }
  .cur-snav.is-loading .cur-dnav-list:not(:has(> .cur-dnav-skel)) { opacity: .5; }
  /* loading: a glint under the panel header while a screen opens, skeleton rows before GEE lists anything */
  .cur-dnav { position: relative; }
  .cur-dnav.is-loading::before { content: ''; position: absolute; z-index: 2; left: 0; right: 0; top: 0; height: 2px; pointer-events: none;
    background: linear-gradient(90deg, transparent, var(--cur-accent), transparent) no-repeat -100% 0 / 40% 100%;
    animation: cur-row-load 1.1s ease-in-out infinite, cur-row-load-in .15s ease .15s both; }
  .cur-dnav.is-loading .cur-dnav-list { pointer-events: none; }
  .cur-dnav-skel { display: flex; flex-direction: column; gap: 4px; padding: 4px 0; }
  .cur-dnav-skel-label { display: flex; align-items: center; gap: 8px; height: 28px; padding: 0 8px; font: 600 11px/16px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  .cur-dnav-skel-ic { width: 14px; height: 14px; flex: none; background: currentColor; -webkit-mask: var(--i) center / 100% no-repeat; mask: var(--i) center / 100% no-repeat; animation: cur-spin 1s linear infinite; }
  .cur-dnav-skel-row { height: 24px; margin: 0 8px; display: flex; align-items: center; gap: 8px; }
  .cur-dnav-skel-row::before { content: ''; width: 16px; height: 16px; border-radius: 4px; flex: none; background: var(--cur-ov-08); }
  .cur-dnav-skel-row::after { content: ''; width: var(--w); height: 10px; border-radius: 4px;
    background: linear-gradient(90deg, var(--cur-ov-06), var(--cur-ov-12), var(--cur-ov-06)) 0 0 / 200% 100%; animation: cur-skel 1.4s ease-in-out infinite; }
  @keyframes cur-skel { from { background-position: 100% 0; } to { background-position: -100% 0; } }
  @media (prefers-reduced-motion: reduce) { .cur-dnav-skel-ic, .cur-dnav-skel-row::after, .cur-dnav.is-loading::before { animation: none; } .cur-dnav.is-loading::before { background-position: 30% 0; } }
  .cur-dnav-ic.cur-snav-folder { color: var(--cur-syn-type); }
  .cur-dnav-ic.cur-snav-repo { color: var(--cur-fg-muted); }
  .cur-dnav-ic.cur-snav-file { color: var(--cur-js-icon); }
  .cur-snav .cur-dnav-row:not(.is-group) code { flex: 1; }
  .cur-snav .cur-dnav-row.is-dirty code::after { content: ''; display: inline-block; width: 6px; height: 6px; margin-left: 6px; border-radius: 50%; background: var(--cur-fg); vertical-align: middle; }
  .cur-snav-item { position: relative; }
  .cur-snav-acts { position: absolute; top: 2px; right: 4px; display: none; gap: 2px; padding-left: 8px; border-radius: 4px; background: var(--cur-bg-hover); }
  .cur-snav-item:is(:hover, :focus-within) .cur-snav-acts { display: flex; }
  .cur-snav-item:has(> .cur-dnav-row[aria-current]) .cur-snav-acts { background: var(--cur-bg-active); }
  .cur-snav-item:hover > .cur-dnav-row:not([aria-current]) { background: var(--cur-bg-hover); }
  .cur-snav-act { all: unset; box-sizing: border-box; width: 24px; height: 24px; border-radius: 4px; display: grid; place-items: center; color: var(--cur-fg-muted); cursor: pointer; }
  .cur-snav-act::before { content: ''; width: 14px; height: 14px; background: currentColor; -webkit-mask: var(--i) center / 14px no-repeat; mask: var(--i) center / 14px no-repeat; }
  .cur-snav-act:hover { background: var(--cur-ov-08); color: var(--cur-fg-strong); }
  .cur-snav-act.is-danger:hover { color: var(--cur-error); }
  .cur-snav-act:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  .cur-snav-ws { display: flex; align-items: center; gap: 6px; margin: 8px 4px 0; font: 500 12px/16px var(--cur-font-ui); color: var(--cur-accent); }
  .cur-snav-ws-ic { flex: none; width: 14px; height: 14px; background: currentColor; -webkit-mask: var(--i) center / 14px no-repeat; mask: var(--i) center / 14px no-repeat; }
  body > .ee-renamer.cur-snav-renamer { position: fixed !important; z-index: 1000; display: flex; align-items: center; gap: 4px; height: 28px; box-sizing: border-box; }
  body > .ee-renamer.cur-snav-renamer input { flex: 1; min-width: 0; height: 28px !important; box-sizing: border-box; padding: 0 8px !important; border-radius: 6px !important;
    border: 1px solid var(--cur-accent) !important; background: var(--cur-field-bg) !important; color: var(--cur-fg) !important; font: 400 12px/18px var(--cur-font-code) !important; box-shadow: none !important; }
  .cur-snav-when { flex: none; margin-left: auto; font: 400 11px/1 var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-snav-item:is(:hover, :focus-within) .cur-snav-when { visibility: hidden; }
  .cur-snav-tools { display: flex; gap: 2px; margin-left: auto; }
  .cur-snav-act[aria-expanded="true"] { background: var(--cur-ov-08); color: var(--cur-fg-strong); }
  .cur-snav-empty { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
  .cur-snav-new { all: unset; box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border-radius: 6px; border: 1px solid var(--cur-border); font: 500 12px/1 var(--cur-font-ui); color: var(--cur-fg); cursor: pointer; }
  .cur-snav-new:hover { background: var(--cur-bg-hover); }
  /* Assets navigator (DS AssetsNavigator): GEE's project lists hidden, the .cur-snav look */
  .asset-manager.cur-anav-host { display: flex; flex-direction: column; height: 100%; min-height: 0; }
  .asset-manager.cur-anav-host > .project-list { display: none !important; }
  .cur-dnav-ic.cur-anav-image-collection { color: var(--cur-syn-property); }
  .cur-dnav-ic.cur-anav-image { color: var(--cur-syn-constant); }
  .cur-dnav-ic.cur-anav-table { color: var(--cur-syn-function); }
  .cur-anav .cur-dnav-row:not(.is-group) code { flex: 1; }
  /* script and asset names and paths are interface text (DS ScriptsNavigator, AssetsNavigator): the UI font,
     not the code font Docs uses for API names */
  :is(.cur-snav, .cur-anav) .cur-dnav-name b { font-family: var(--cur-font-ui); letter-spacing: -.01em; }
  :is(.cur-snav, .cur-anav) .cur-dnav-row code { font: 400 13px/28px var(--cur-font-ui); }
  :is(.cur-snav, .cur-anav) .cur-dnav-hit small { font-family: var(--cur-font-ui); }
  #cur-doc .cur-doc-kind { flex: none; display: inline-flex; align-items: center; height: 20px; padding: 0 8px; border-radius: 999px;
    background: var(--cur-bg-hover); color: var(--cur-fg-muted); font: 500 11px/1 var(--cur-font-ui); }
  #cur-doc .cur-doc-btn { all: unset; box-sizing: border-box; flex: none; width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center;
    color: var(--cur-fg-muted); cursor: pointer; }
  #cur-doc .cur-doc-btn::before { content: ''; width: 16px; height: 16px; background: currentColor;
    -webkit-mask: var(--i) center / 16px no-repeat; mask: var(--i) center / 16px no-repeat; }
  #cur-doc .cur-doc-btn:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  #cur-doc .cur-doc-btn:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  #cur-doc .cur-doc-title { margin: 12px 0 10px; font: 600 14px/20px var(--cur-font-code); color: var(--cur-fg-strong); overflow-wrap: anywhere; }
  #cur-doc .cur-doc-sig { margin: 0; padding: 12px 14px; background: var(--cur-bg-side); border: 1px solid var(--cur-border); border-radius: 10px;
    font: 400 13px/20px var(--cur-font-code); color: var(--cur-syn-punct); white-space: pre-wrap; overflow-wrap: anywhere; user-select: text; }
  #cur-doc .cur-doc-sig .f { color: var(--cur-syn-function); }
  #cur-doc .cur-doc-sig .p { color: var(--cur-syn-param); }
  #cur-doc .cur-doc-sig .t { color: var(--cur-syn-type); }
  #cur-doc .cur-doc-sig .v { color: var(--cur-syn-number); }
  #cur-doc .cur-doc-sig .s { color: var(--cur-syn-string); }
  #cur-doc .cur-doc-desc { margin-top: 16px; user-select: text; }
  #cur-doc .cur-doc-desc p { margin: 0 0 8px; }
  #cur-doc .cur-doc-sec { margin-top: 24px; }
  #cur-doc .cur-doc-sec > .cur-doc-ov { display: flex; align-items: center; gap: 8px; height: 28px; }
  #cur-doc .cur-doc-sec > .cur-doc-ov span { font-weight: 500; letter-spacing: 0; }
  /* one grid for the table (columns as wide as their content, up to 200 / 140px), rows as subgrids */
  #cur-doc .cur-doc-args { display: grid; grid-template-columns: fit-content(200px) fit-content(140px) minmax(0, 1fr); column-gap: 16px;
    border-top: 1px solid var(--cur-border); }
  #cur-doc .cur-doc-arg { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid;
    padding: 8px 0; border-bottom: 1px solid var(--cur-border); font: 400 12px/18px var(--cur-font-code); user-select: text; }
  #cur-doc .cur-doc-arg .n { color: var(--cur-syn-param); overflow-wrap: anywhere; }
  #cur-doc .cur-doc-arg .n small { display: block; font: 400 11px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  #cur-doc .cur-doc-arg .t { color: var(--cur-syn-type); overflow-wrap: anywhere; }
  #cur-doc .cur-doc-arg .d { font: 400 12px/18px var(--cur-font-ui); color: var(--cur-fg-muted); }
  #cur-doc .cur-doc-arg .d code { font: 400 12px var(--cur-font-code); color: var(--cur-syn-number); }
  #cur-doc .cur-doc-arg.is-head { padding: 0; height: 28px; align-items: center; }
  #cur-doc .cur-doc-arg.is-head > span { font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  #cur-doc .cur-doc-ret { padding: 8px 0; border-top: 1px solid var(--cur-border); font: 400 12px/18px var(--cur-font-code); color: var(--cur-syn-type); }
  #cur-doc .cur-doc-empty { padding: 8px 0; border-top: 1px solid var(--cur-border); font-size: 12px; color: var(--cur-fg-muted); }
  #cur-doc .cur-doc-more { display: inline-flex; align-items: center; gap: 6px; margin-top: 24px; color: var(--cur-accent); font: 500 12px/16px var(--cur-font-ui); text-decoration: none; }
  #cur-doc .cur-doc-more::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('external-link', '14px')} }
  #cur-doc .cur-doc-more:hover { text-decoration: underline; }
  /* a narrow editor: tighter margins (cur-doc-narrow, from a ResizeObserver) */
  #cur-doc.cur-doc-narrow .cur-doc-main { padding: 16px 20px 32px; }
  #cur-editor-tabs .cur-etab .cur-etab-label { overflow: hidden; text-overflow: ellipsis; }
  #cur-editor-tabs .cur-etab:hover { color: var(--cur-fg); background: var(--cur-bg-hover); }
  #cur-editor-tabs .cur-etab[aria-selected="true"] { color: var(--cur-fg-strong); background: var(--cur-bg); }
  #cur-editor-tabs .cur-etab[data-busy] { opacity: .6; cursor: progress; }
  #cur-editor-tabs .cur-etab-close {
    all: unset; flex: none; width: 20px; height: 20px; border-radius: var(--cur-radius-sm); display: grid; place-items: center;
    color: var(--cur-fg); cursor: pointer; visibility: hidden;
  }
  #cur-editor-tabs .cur-etab-close::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('x', '14px')} }
  #cur-editor-tabs .cur-etab:hover .cur-etab-close { visibility: visible; }
  #cur-editor-tabs .cur-etab-close:hover { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  #cur-editor-tabs .cur-etab-close:focus-visible { visibility: visible; outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  /* unsaved: an 8px dot that turns into the close button while the tab is hovered */
  #cur-editor-tabs .cur-etab[data-dirty] .cur-etab-close { visibility: visible; }
  #cur-editor-tabs .cur-etab[data-dirty]:not(:hover):not([data-confirm]) .cur-etab-close::before {
    width: 8px; height: 8px; border-radius: 50%; background: var(--cur-fg); -webkit-mask: none; mask: none;
  }
  /* closing a tab with unsaved changes: the first click arms a filled danger button */
  #cur-editor-tabs .cur-etab[data-confirm] .cur-etab-close,
  #cur-editor-tabs .cur-etab[data-confirm] .cur-etab-close:hover { visibility: visible; background: var(--cur-danger-strong); color: #fff; }
  #cur-editor-tabs .cur-etab[data-confirm] .cur-etab-close::before {
    width: 14px; height: 14px; border-radius: 0; background: currentColor; ${maskCss('x', '14px')}
  }
  #cur-editor-tabs .cur-etab-new {
    all: unset; flex: none; width: 36px; display: grid; place-items: center; cursor: pointer; color: var(--cur-fg-muted);
  }
  #cur-editor-tabs .cur-etab-new::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('plus', '16px')} }
  #cur-editor-tabs .cur-etab-new:hover { color: var(--cur-fg-strong); background: var(--cur-bg-hover); }
  #cur-editor-tabs .cur-etab-new:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }

  /* ---------- editor toolbar: Run + "more" cascade menu (added by this script) ---------- */
  /* GEE's own buttons stay in the DOM (the menu drives them) but are invisible and inert */
  html.cur-toolbar .editor-panel > .header { position: relative; }
  html.cur-toolbar .editor-panel > .header > .cur-gee-tools {
    position: absolute !important; right: 8px; top: 0; bottom: 0; margin: 0 !important;
    display: flex; align-items: center; pointer-events: none;
  }
  html.cur-toolbar .cur-gee-tools > :not(:last-child) { opacity: 0 !important; }
  html.cur-toolbar .cur-gee-tools settings-menu { pointer-events: auto; }
  html.cur-proxy .goog-menu { opacity: 0 !important; }
  #cur-toolbar {
    display: flex; align-items: center; gap: 4px; margin-left: auto !important; padding: 0 6px 0 12px;
    position: relative; z-index: 1; flex: none;
  }
  /* icon buttons, 28px: Run is the accent play icon, ⋯ is muted */
  #cur-run, #cur-more {
    all: unset; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 6px;
    min-width: 28px; height: 28px; border-radius: var(--cur-radius); cursor: pointer; transition: background .12s, color .12s;
  }
  #cur-run { color: var(--cur-accent); }
  #cur-run::before { content: ''; flex: none; width: 14px; height: 14px; background: currentColor; ${maskCss('play', '14px')} }
  #cur-run .cur-run-label { display: none; font: 500 12px/16px var(--cur-font-ui); }
  #cur-run:hover { background: var(--cur-bg-hover); }
  /* while the script runs (the Console tab is "processing"): the play turns into a spinning loader, icon only */
  #cur-run[data-running]::before { ${maskCss('loader', '14px')} animation: cur-spin .8s linear infinite; }
  @keyframes cur-spin { to { transform: rotate(360deg); } }
  #cur-run:focus-visible, #cur-more:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  #cur-more { color: var(--cur-fg-muted); }
  #cur-more::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('ellipsis', '16px')} }
  /* find (left of Run): opens Ace's search box; pressed while it is open */
  #cur-find {
    all: unset; box-sizing: border-box; display: flex; align-items: center; justify-content: center; width: 28px; height: 28px;
    border-radius: var(--cur-radius); cursor: pointer; color: var(--cur-fg-muted); transition: background .12s, color .12s;
  }
  #cur-find::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('search', '16px')} }
  #cur-find:hover, #cur-find[aria-pressed="true"] { background: var(--cur-bg-hover); color: var(--cur-fg); }
  #cur-find:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  /* save (between find and Run): GEE's Save; a dot in the accent while there are unsaved changes */
  #cur-save {
    all: unset; position: relative; box-sizing: border-box; display: flex; align-items: center; justify-content: center; width: 28px; height: 28px;
    border-radius: var(--cur-radius); cursor: pointer; color: var(--cur-fg-muted); transition: background .12s, color .12s;
  }
  #cur-save::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('save', '16px')} }
  #cur-save::after { content: ''; position: absolute; top: 4px; right: 4px; width: 6px; height: 6px; border-radius: 50%; background: var(--cur-accent);
    box-shadow: 0 0 0 2px var(--cur-bg); opacity: 0; transform: scale(.4); transition: opacity .15s, transform .15s; }
  #cur-save[data-dirty] { color: var(--cur-fg); }
  #cur-save[data-dirty]::after { opacity: 1; transform: none; }
  #cur-save:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  #cur-save[aria-disabled] { opacity: .45; cursor: default; }
  #cur-save[aria-disabled]:hover { background: none; }
  #cur-save:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  .editor-panel:is(.cur-doc-on, .cur-hist-on) #cur-save { display: none; }

  /* Opening animation (initIntro, DS OpeningAnimation, board 1.3): the vignette over the page while the Code
     Editor loads. Earth Engine's own mark in its own colours at the centre, an orbit drawn round it by a
     satellite that then keeps going round, slowly; Orbit's mark and name below; the not-affiliated note at the bottom.
     Orbit menu > Opening animation turns it off */
  #cur-intro {
    position: fixed; inset: 0; z-index: 2147483000; display: grid; place-items: center; cursor: default;
    background: radial-gradient(circle at 50% 44%, rgba(58, 158, 246, .12), transparent 32%), var(--cur-bg-side);
    opacity: 1; transition: opacity .6s ease, visibility 0s linear .6s; -webkit-font-smoothing: antialiased;
  }
  #cur-intro.is-out { opacity: 0; visibility: hidden; }
  #cur-intro .cur-intro-stage { position: relative; display: flex; flex-direction: column; align-items: center; transition: transform .6s cubic-bezier(.2, .8, .2, 1); }
  #cur-intro.is-out .cur-intro-stage { transform: scale(1.04); }

  /* Earth Engine's own mark, in its own colours, cropped from GEE's image like the console's welcome */
  #cur-intro .cur-intro-gee { position: relative; width: 64px; height: 64px;
    background: url("/images/GoogleEarthEngine_v2.png") -13.41px -19.68px / 678.3px 110.5px no-repeat;
    opacity: 0; transform: scale(.86); animation: cur-intro-in .8s cubic-bezier(.2, .8, .2, 1) .1s forwards; }
  /* the orbit is drawn round it, then a satellite keeps going round, slowly, while the editor loads */
  #cur-intro .cur-intro-orbit { position: absolute; left: 50%; top: 32px; width: 148px; height: 148px; margin: -74px 0 0 -74px; overflow: visible; }
  #cur-intro .cur-intro-orbit circle { fill: none; stroke: rgba(58, 158, 246, .32); stroke-width: 1; stroke-dasharray: 1; stroke-dashoffset: 1;
    transform: rotate(-90deg); transform-origin: 74px 74px; animation: cur-intro-draw 1.4s cubic-bezier(.65, 0, .35, 1) .5s forwards; }
  #cur-intro .cur-intro-sat { position: absolute; left: 50%; top: 32px; width: 148px; height: 148px; margin: -74px 0 0 -74px; opacity: 0;
    animation: cur-intro-fade .15s ease .5s forwards, cur-intro-spin 1.4s cubic-bezier(.65, 0, .35, 1) .5s, cur-intro-spin 10s linear 1.9s infinite; }
  #cur-intro .cur-intro-sat::after { content: ''; position: absolute; left: 50%; top: -3.5px; width: 7px; height: 7px; margin-left: -3.5px; border-radius: 50%;
    background: #3a9ef6; box-shadow: 0 0 8px rgba(58, 158, 246, .85); }

  /* Orbit, below: its mark on the brand tile and the name */
  #cur-intro .cur-intro-brand { display: flex; align-items: center; gap: 10px; margin-top: 76px;
    opacity: 0; transform: translateY(8px); filter: blur(4px); animation: cur-intro-up .9s cubic-bezier(.2, .8, .2, 1) 1.5s forwards; }
  #cur-intro .cur-intro-tile { flex: none; width: 28px; height: 28px; border-radius: 7px; display: grid; place-items: center;
    background: linear-gradient(145deg, #3a9ef6 0%, #1b74cf 100%); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .12); }
  #cur-intro .cur-intro-tile svg { width: 21px; height: 21px; }
  #cur-intro .cur-intro-name { font: 600 17px/24px var(--cur-font-ui); color: var(--cur-fg-strong); white-space: nowrap; }
  #cur-intro .cur-intro-name span { font-weight: 400; color: var(--cur-fg-muted); }
  /* still loading: a 2px glint, like a Layers row's */
  #cur-intro .cur-intro-load { width: 120px; height: 2px; margin-top: 22px; border-radius: 1px; opacity: 0; transition: opacity .4s ease;
    background: linear-gradient(90deg, transparent, #3a9ef6, transparent) no-repeat -100% 0 / 40% 100%; animation: cur-intro-load 1.3s ease-in-out infinite; }
  #cur-intro.is-waiting .cur-intro-load { opacity: .8; }
  #cur-intro .cur-intro-note { position: absolute; left: 0; right: 0; bottom: 28px; text-align: center; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
    opacity: 0; animation: cur-intro-fade .8s ease 2s forwards; }

  @keyframes cur-intro-in { to { opacity: 1; transform: none; } }
  @keyframes cur-intro-draw { to { stroke-dashoffset: 0; } }
  @keyframes cur-intro-fade { to { opacity: 1; } }
  @keyframes cur-intro-spin { to { transform: rotate(360deg); } }
  @keyframes cur-intro-up { to { opacity: 1; transform: none; filter: none; } }
  @keyframes cur-intro-load { from { background-position: -100% 0; } to { background-position: 200% 0; } }
  @media (prefers-reduced-motion: reduce) {
    #cur-intro *, #cur-intro *::after { animation: none !important; opacity: 1 !important; filter: none !important; stroke-dashoffset: 0 !important; }
    #cur-intro .cur-intro-gee, #cur-intro .cur-intro-brand { transform: none !important; }
    #cur-intro .cur-intro-load { opacity: 0 !important; }
  }

  /* Easter egg ee-1 (initCreatorMark, DS CreatorMark): the creator's name, wherever it is written in the
     code, becomes a mention chip in the Orbit mark's blue: the name in UI type (600), blue on an 18%
     blue ground, radius 6; the mark's moon orbits the chip once every 14 s. An Ace front marker: the box covers
     the name's own characters with the editor's ground (or the active line's), the chip fits the name's width */
  .ace_editor .ace_marker-layer .cur-ee1 { position: absolute; background: var(--cur-bg); --cur-ee1-fg: #6cb6ff; --cur-ee1-bg: rgba(58, 158, 246, .18); }
  html:is([cur-theme="light"], [cur-theme="classic"]) .ace_editor .ace_marker-layer .cur-ee1 { --cur-ee1-fg: #1b6ac0; --cur-ee1-bg: rgba(58, 158, 246, .14); }
  .ace_editor .ace_marker-layer .cur-ee1.is-active { background: var(--cur-active-line); }
  .ace_editor .ace_marker-layer .cur-ee1 > b {
    position: absolute; left: 0; right: 0; top: 50%; height: 22px; margin-top: -11px; box-sizing: border-box;
    display: flex; align-items: center; justify-content: center; border-radius: 6px;
    background: var(--cur-ee1-bg); color: var(--cur-ee1-fg);
    font: 600 13px/1 var(--cur-font-ui) !important; white-space: nowrap; overflow: visible;
  }
  .ace_editor .ace_marker-layer .cur-ee1 > b::after {
    content: ''; position: absolute; left: 0; top: 0; width: 5px; height: 5px; border-radius: 50%; background: #3a9ef6;
    box-shadow: 0 0 5px rgba(58, 158, 246, .7);
    offset-path: inset(0 round 6px); offset-anchor: 50% 50%; offset-rotate: 0deg;
    animation: cur-ee1 14s linear infinite; animation-delay: var(--cur-ee1-delay, 0s);
  }
  @keyframes cur-ee1 { from { offset-distance: 0%; } to { offset-distance: 100%; } }
  @media (prefers-reduced-motion: reduce) { .ace_editor .ace_marker-layer .cur-ee1 > b::after { animation: none; offset-distance: 62%; } }

  /* Find and replace (DS FindWidget): Ace's .ace_search as a card at the editor's top right.
     initFindWidget moves Ace's own elements into rows (they keep their action attributes). */
  .ace_editor .ace_search.cur-find {
    position: absolute; top: 8px; right: 18px; left: auto; z-index: 99; width: 420px; max-width: calc(100% - 32px);
    display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 6px; box-sizing: border-box; overflow: visible;
    background: var(--cur-bg-elev); border: 1px solid var(--cur-border-strong); border-radius: 8px; box-shadow: var(--cur-shadow);
    font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); white-space: nowrap; animation: cur-pop .14s ease-out;
  }
  .ace_editor .ace_search.cur-find[style*="display: none"] { display: none; }
  .ace_search.cur-find .ace_search_form, .ace_search.cur-find .ace_replace_form {
    float: none; display: flex; align-items: center; gap: 2px; height: 28px; margin: 0; padding: 0;
    border: 0; border-radius: 0; overflow: visible; outline: 0; background: none;
  }
  .ace_search.cur-find .ace_replace_form { padding-left: 22px; }
  .ace_search.cur-find .ace_replace_form[style*="display: none"] { display: none; }
  .ace_search.cur-find .cur-find-field {
    position: relative; flex: 1; min-width: 0; height: 28px; display: flex; align-items: center; box-sizing: border-box;
    background: var(--cur-field-bg); border: 1px solid var(--cur-field-border); border-radius: 6px; transition: border-color .12s, box-shadow .12s;
  }
  .ace_search.cur-find .cur-find-field:hover { border-color: var(--cur-field-border-hover); }
  .ace_search.cur-find .cur-find-field:focus-within { border-color: var(--cur-accent); box-shadow: 0 0 0 2px var(--cur-accent-soft); }
  .ace_search.cur-find[cur-nomatch] .ace_search_form .cur-find-field { border-color: color-mix(in srgb, var(--cur-error) 60%, transparent); }
  .ace_search.cur-find .ace_search_field {
    float: none; flex: 1; min-width: 0; width: auto; height: 26px; margin: 0; padding: 0 8px; box-sizing: border-box;
    background: none !important; border: 0 !important; outline: 0 !important; box-shadow: none !important; border-radius: 0;
    color: var(--cur-fg); font: 400 12px/26px var(--cur-font-code);
  }
  .ace_search.cur-find .ace_search_field::placeholder { color: var(--cur-fg-muted); font-family: var(--cur-font-ui); }
  /* Aa, ab, .* inside the find field's right end */
  .ace_search.cur-find .ace_search_options {
    flex: none; display: flex; gap: 2px; margin: 0 3px 0 0; padding: 0; text-align: left; float: none; clear: none;
  }
  .ace_search.cur-find .ace_search_options .ace_button {
    all: unset; box-sizing: border-box; width: 22px; height: 20px; display: grid; place-items: center; border-radius: 4px; cursor: pointer;
    font: 600 11px/1 var(--cur-font-code); color: var(--cur-fg-muted); opacity: 1;
  }
  .ace_search.cur-find .ace_search_options .ace_button:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .ace_search.cur-find .ace_search_options .ace_button.checked {
    background: var(--cur-accent-soft); color: var(--cur-accent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--cur-accent) 45%, transparent);
  }
  .ace_search.cur-find .ace_search_options .ace_button[action="toggleWholeWords"] { text-decoration: underline; text-underline-offset: 2px; }
  .ace_search.cur-find .cur-find-count {
    flex: none; min-width: 64px; padding: 0 4px; box-sizing: border-box; text-align: center;
    font: 400 12px/16px var(--cur-font-ui); font-variant-numeric: tabular-nums; color: var(--cur-fg-muted);
  }
  .ace_search.cur-find[cur-nomatch] .cur-find-count { color: var(--cur-error); }
  /* 24px ghost icon buttons; the toggle is 20px wide */
  .ace_search.cur-find .ace_searchbtn, .ace_search.cur-find .ace_replacebtn,
  .ace_search.cur-find .ace_searchbtn_close, .ace_search.cur-find .cur-find-toggle {
    all: unset; box-sizing: border-box; flex: none; width: 24px; height: 24px; display: grid; place-items: center;
    border-radius: 6px; cursor: pointer; color: var(--cur-fg-muted); font-size: 0; background: none; transition: background .12s, color .12s;
  }
  .ace_search.cur-find .cur-find-toggle { width: 20px; height: 28px; border-radius: 4px; }
  .ace_search.cur-find .ace_searchbtn::before, .ace_search.cur-find .ace_replacebtn::before,
  .ace_search.cur-find .ace_searchbtn_close::before, .ace_search.cur-find .cur-find-toggle::before {
    content: ''; width: 14px; height: 14px; background: currentColor; pointer-events: none;
  }
  .ace_search.cur-find .ace_searchbtn.prev::before { ${maskCss('arrow-up', '14px')} }
  .ace_search.cur-find .ace_searchbtn.next::before { ${maskCss('arrow-down', '14px')} }
  .ace_search.cur-find .ace_searchbtn_close::before { ${maskCss('x', '14px')} }
  .ace_search.cur-find .ace_replacebtn[action="replaceAndFindNext"]::before { ${maskCss('replace', '14px')} }
  .ace_search.cur-find .ace_replacebtn[action="replaceAll"]::before { ${maskCss('replace-all', '14px')} }
  .ace_search.cur-find .cur-find-toggle::before { ${maskCss('chevron', '14px')} transition: transform .12s; }
  .ace_search.cur-find[cur-replace] .cur-find-toggle::before { transform: rotate(90deg); }
  .ace_search.cur-find .ace_searchbtn:hover, .ace_search.cur-find .ace_replacebtn:hover,
  .ace_search.cur-find .ace_searchbtn_close:hover, .ace_search.cur-find .cur-find-toggle:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .ace_search.cur-find .ace_searchbtn:focus-visible, .ace_search.cur-find .ace_replacebtn:focus-visible,
  .ace_search.cur-find .ace_searchbtn_close:focus-visible, .ace_search.cur-find .cur-find-toggle:focus-visible,
  .ace_search.cur-find .ace_button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -1px; }
  .ace_search.cur-find[cur-nomatch] :is(.ace_searchbtn, .ace_replacebtn), .ace_search.cur-find[cur-empty] :is(.ace_searchbtn, .ace_replacebtn) { opacity: .4; pointer-events: none; }
  /* the replace row's buttons sit under the counter, the field ends where the find field ends */
  .ace_search.cur-find .ace_replace_form .cur-find-spacer { flex: none; width: 90px; }
  #cur-more:hover, #cur-more[aria-expanded="true"] { color: var(--cur-fg-strong); background: var(--cur-bg-hover); }

  /* ---------- menus (⋯, account, editor colours, base map) ---------- */
  .cur-menu {
    position: fixed; z-index: 2000; min-width: 208px; padding: 4px; box-sizing: border-box;
    background: var(--cur-bg-elev); border: 1px solid var(--cur-border-strong); border-radius: 8px;
    box-shadow: var(--cur-shadow); font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg);
  }
  .cur-menu:not(.cur-submenu) { animation: cur-pop .14s ease-out; }
  @keyframes cur-pop { from { opacity: 0; transform: translateY(4px) scale(.98); } }
  .cur-menu.cur-more-menu { min-width: 248px; }
  .cur-menu .cur-submenu { position: absolute; right: calc(100% - 2px); top: -5px; display: none; min-width: 220px; }
  /* rows: 28px, a 16px muted icon at 8px, the label at 34px, hints / chevron / swatches at the end */
  .cur-menu-item {
    position: relative; display: flex; align-items: center; gap: 10px; height: 28px; padding: 0 8px 0 34px;
    border-radius: var(--cur-radius-sm); cursor: pointer; white-space: nowrap; user-select: none;
  }
  .cur-menu-item::before {
    content: ''; position: absolute; left: 8px; top: 6px; width: 16px; height: 16px; background: var(--cur-fg-muted);
    -webkit-mask: var(--cur-mi-icon) center / 16px 16px no-repeat; mask: var(--cur-mi-icon) center / 16px 16px no-repeat;
  }
  .cur-menu-item.no-icon::before { display: none; }
  .cur-menu-item .cur-mi-label { flex: 1; }
  .cur-menu-item .cur-mi-hint { color: var(--cur-fg-muted); font: 400 11px/14px var(--cur-font-code); }
  .cur-menu-item .cur-mi-hint:empty { display: none; }
  .cur-menu-item[aria-checked="true"]::before { background: var(--cur-accent); }
  .cur-mi-swatches { display: flex; gap: 3px; flex: none; }
  .cur-mi-swatches i { width: 8px; height: 8px; border-radius: 50%; }
  .cur-menu-item.has-sub::after {
    content: ''; flex: none; width: 14px; height: 14px; background: var(--cur-fg-muted); ${maskCss('chevron', '14px')}
  }
  /* hover: a neutral fill, the text keeps its colour */
  .cur-menu-item:hover:not([aria-disabled="true"]) { background: var(--cur-bg-hover); }
  .cur-menu-item.has-sub:hover > .cur-submenu { display: block; }
  .cur-menu-item[aria-disabled="true"] { opacity: .4; cursor: default; }
  .cur-menu-sep { height: 1px; margin: 4px -4px; background: var(--cur-border-strong); }
  .cur-menu.plain .cur-menu-item { padding-left: 8px; }
  .cur-menu-header {
    padding: 8px 8px 4px; font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase;
    color: var(--cur-fg-muted); user-select: none;
  }
  .cur-menu-item.is-selected .cur-mi-label { color: var(--cur-fg-strong); }
  .cur-menu-item.is-selected::after {
    content: ''; flex: none; width: 16px; height: 16px; background: var(--cur-accent); ${maskCss('check', '16px')}
  }
  .cur-menu-item.danger:hover:not([aria-disabled="true"]) { color: var(--cur-error); }
  .cur-menu-item.danger:hover:not([aria-disabled="true"])::before { background: var(--cur-error); }
  /* menus opened from the rail grow to the right and upwards */
  .cur-menu.cur-menu-right .cur-submenu { left: calc(100% - 2px); right: auto; top: auto; bottom: -5px; }
  /* Orbit menu: the extension's own card (mark on its accent tile, name, version), then the theme's settings */
  .cur-menu.cur-orbit-menu { min-width: 264px; }
  .cur-orbit-card { display: flex; align-items: center; gap: 10px; padding: 8px 8px 10px; }
  .cur-orbit-tile {
    flex: none; width: 32px; height: 32px; border-radius: 7px; display: grid; place-items: center;
    background: linear-gradient(145deg, #3a9ef6 0%, #1b74cf 100%); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .12);
  }
  .cur-orbit-tile::before { content: ''; width: 24px; height: 24px; background: #fff; ${maskCss('orbit', '24px')} }
  .cur-orbit-name { display: block; font: 600 13px/18px var(--cur-font-ui); color: var(--cur-fg-strong); white-space: nowrap; }
  .cur-orbit-version { display: block; margin-top: 2px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-orbit-note { margin: 0; padding: 6px 8px 4px; max-width: 248px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  /* account menu: who is signed in, on which Cloud project */
  .cur-menu.cur-account-menu { min-width: 256px; }
  .cur-account-card { display: flex; align-items: center; gap: 10px; padding: 8px 8px 10px; }
  .cur-account-card img, .cur-account-card .cur-rail-initial {
    flex: none; width: 32px; height: 32px; border-radius: 50%; object-fit: cover;
  }
  .cur-account-card .cur-rail-initial::before { width: 18px; height: 18px; -webkit-mask-size: 18px 18px; mask-size: 18px 18px; }
  .cur-account-who { min-width: 0; display: flex; flex-direction: column; }
  .cur-account-email { font: 500 13px/18px var(--cur-font-ui); color: var(--cur-fg-strong); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cur-account-sub { font: 400 12px/16px var(--cur-font-code); color: var(--cur-fg-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* ---------- split panes ---------- */
  /* one hairline in the middle of the (wider, still draggable) handle; on hover it lights up
     and a rounded blue grip appears at its centre */
  .goog-splitpane-handle {
    background: var(--cur-bg-side) !important; background-image: none !important;
    border: 0 !important; box-shadow: none !important; overflow: visible !important;
  }
  .goog-splitpane-handle::before, .goog-splitpane-handle::after {
    content: ''; position: absolute; pointer-events: none; transition: background .15s, opacity .15s, transform .15s;
  }
  .goog-splitpane-handle::before { background: var(--cur-border); }
  .goog-splitpane-handle::after {
    background: var(--cur-accent); border-radius: 999px; opacity: 0;
    box-shadow: 0 0 0 2px var(--cur-bg-side), 0 0 8px color-mix(in srgb, var(--cur-accent) 45%, transparent);
  }
  .goog-splitpane-handle-horizontal::before { top: 0; bottom: 0; left: 50%; width: 1px; transform: translateX(-50%); }
  .goog-splitpane-handle-vertical::before { left: 0; right: 0; top: 50%; height: 1px; transform: translateY(-50%); }
  /* a handle at its pane's left edge (side panel collapsed) sits against the rail's border: one line only */
  .goog-splitpane-handle-horizontal[style*="left: 0px"]::before { opacity: 0; }
  .goog-splitpane-handle-horizontal::after { top: 50%; left: 50%; width: 4px; height: 36px; transform: translate(-50%, -50%) scaleY(.6); }
  .goog-splitpane-handle-vertical::after { left: 50%; top: 50%; width: 36px; height: 4px; transform: translate(-50%, -50%) scaleX(.6); }
  .goog-splitpane-handle:hover::before, .goog-splitpane-handle:active::before {
    background: color-mix(in srgb, var(--cur-accent) 55%, transparent); transition-delay: .12s;
  }
  .goog-splitpane-handle:hover::after, .goog-splitpane-handle:active::after {
    opacity: 1; transform: translate(-50%, -50%); transition-delay: .12s;
  }
  #main, .main { background: var(--cur-bg-side); color: var(--cur-fg); }

  /* ---------- generic panels ---------- */
  .panel > .header, .tab-panel > .header, .editor-panel > .header {
    background: var(--cur-bg-side) !important; color: var(--cur-fg-muted) !important;
    border-bottom: 1px solid var(--cur-border) !important; border-top: 0 !important;
  }
  .panel > .content, .panel > .content > .jfkScrollable-inner { background: var(--cur-bg-side); color: var(--cur-fg); }
  /* the editor fills its pane: GEE sizes .content for its default layout (in "map to the right" or "left" it got
     the whole column's height, so the last lines sat behind the console); Ace follows (fitAce's ResizeObserver) */
  .editor-panel { display: flex !important; flex-direction: column; height: 100%; box-sizing: border-box; }
  .editor-panel > .content { flex: 1 1 auto; height: auto !important; min-height: 0; }
  .editor-panel > .content > .jfkScrollable-inner { height: 100%; }
  .jfkScrollable-topShadow, .jfkScrollable-bottomShadow { background: none !important; }

  /* ---------- editor panel header (tab strip + toolbar) ---------- */
  .editor-panel > .header { background: var(--cur-bg-side) !important; }
  /* taller strip for the editor tabs (GEE sizes the content below from the header's height) */
  html.cur-tabs .editor-panel > .header { height: 28px !important; box-sizing: content-box; }
  /* the script name becomes an "open file" tab; the header is a flex row */
  .editor-panel > .header > span:first-child {
    flex: 0 1 auto !important; height: auto !important; display: flex; align-items: center;
    margin: -4px 0 -3px -4px; padding: 0 14px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    color: var(--cur-fg-strong); background: var(--cur-bg); font-weight: 400;
    border-right: 1px solid var(--cur-border);
  }
  .editor-panel > .header > div { margin-left: auto; }
  .editor-panel > .header .goog-button,
  .editor-panel > .header .goog-flat-menu-button {
    background: transparent !important; background-image: none !important;
    border: 1px solid transparent !important; border-radius: var(--cur-radius-sm) !important;
    color: var(--cur-fg) !important; box-shadow: none !important; font-weight: 400 !important;
  }
  .editor-panel > .header .goog-button:hover,
  .editor-panel > .header .goog-flat-menu-button:hover,
  .editor-panel > .header .goog-flat-menu-button-open {
    background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important;
  }
  .editor-panel > .header .run-button {
    background: var(--cur-accent-strong) !important; color: #fff !important; border-color: var(--cur-accent-strong) !important;
  }
  .editor-panel > .header .run-button:hover { background: var(--cur-accent-strong-hover) !important; }
  .editor-panel > .header .goog-button-disabled,
  .editor-panel > .header .goog-flat-menu-button-disabled { color: var(--cur-fg-subtle) !important; background: transparent !important; }
  .goog-flat-menu-button-dropdown { border-color: var(--cur-fg-muted) transparent !important; }
  /* Google's black material PNG icons */
  img[src*="_black_"], img[src*="black_24dp"], img[src*="black_18dp"] { filter: invert(.8); }

  /* ---------- Ace editor ---------- */
  .ace_editor, .ace_editor * { font-family: var(--cur-font-editor) !important; }
  .ace_editor {
    font-size: var(--cur-editor-size, ${CONFIG.editorFontSize}) !important; line-height: var(--cur-editor-lh, ${CONFIG.editorLineHeight}) !important;
    background: var(--cur-bg) !important; color: var(--cur-syn-text) !important;
    font-variant-ligatures: var(--cur-editor-liga, none);
  }
  .ace_editor .ace_scroller, .ace_editor .ace_content { background: var(--cur-bg) !important; }
  .ace_editor .ace_gutter {
    background: var(--cur-bg) !important; color: var(--cur-fg-muted) !important; border-right: 0 !important;
  }
  .ace_editor .ace_gutter-active-line { background: transparent !important; color: var(--cur-fg-strong) !important; }
  .ace_editor .ace_gutter-cell.ace_error { background-image: none !important; color: var(--cur-error) !important; }
  .ace_editor .ace_gutter-cell.ace_warning { background-image: none !important; color: var(--cur-warning) !important; }
  .ace_editor .ace_gutter-cell.ace_error::before { content: '●'; position: absolute; left: 4px; color: var(--cur-error); }
  .ace_editor .ace_print-margin { background: var(--cur-border) !important; width: 1px !important; }
  .ace_editor .ace_cursor { color: var(--cur-fg-strong) !important; border-left-color: var(--cur-fg-strong) !important; }
  .ace_editor .ace_marker-layer .ace_active-line { background: var(--cur-active-line) !important; }
  .ace_editor .ace_marker-layer .ace_selection { background: var(--cur-selection) !important; }
  .ace_editor .ace_marker-layer .ace_selected-word { background: var(--cur-ov-08) !important; border: 1px solid var(--cur-ov-18) !important; }
  .ace_editor .ace_marker-layer .ace_bracket { margin: 0 !important; border: 1px solid var(--cur-bracket) !important; background: var(--cur-ov-04); }
  .ace_editor .ace_marker-layer .ace_step { background: var(--cur-warning-soft) !important; }
  .ace_editor .ace_indent-guide { background: none !important; box-shadow: inset 1px 0 0 var(--cur-indent); }
  .ace_editor .ace_indent-guide-active { box-shadow: inset 1px 0 0 var(--cur-indent-active); }
  .ace_editor .ace_invisible { color: var(--cur-invisible) !important; }
  .ace_editor .ace_fold { background: var(--cur-bg-active) !important; border-color: var(--cur-fg-muted) !important; }
  .ace_editor .ace_fold-widget { filter: invert(1); opacity: .5; }
  .ace_editor .trace-error.depth-0 { background: var(--cur-error-soft) !important; }

  /* syntax tokens (GEE marks these !important, hence the extra specificity) */
  .ace_editor .ace_line .ace_comment { color: var(--cur-syn-comment) !important; font-style: var(--cur-syn-comment-style, italic); }
  .ace_editor .ace_line .ace_keyword,
  .ace_editor .ace_line .ace_storage { color: var(--cur-syn-keyword) !important; font-weight: var(--cur-syn-keyword-weight, 400) !important; }
  .ace_editor .ace_line .ace_keyword.ace_operator { color: var(--cur-syn-text) !important; }
  .ace_editor .ace_line .ace_string { color: var(--cur-syn-string) !important; }
  .ace_editor .ace_line .ace_string.ace_regexp { color: var(--cur-syn-constant) !important; }
  .ace_editor .ace_line .ace_constant.ace_numeric { color: var(--cur-syn-number) !important; }
  .ace_editor .ace_line .ace_constant.ace_language,
  .ace_editor .ace_line .ace_variable.ace_language { color: var(--cur-syn-constant) !important; font-weight: 400 !important; }
  .ace_editor .ace_line .ace_support.ace_function,
  .ace_editor .ace_line .ace_entity.ace_name.ace_function,
  .ace_editor .ace_line .ace_ee_instance { color: var(--cur-syn-function) !important; }
  .ace_editor .ace_line .ace_ee_static { color: var(--cur-syn-type) !important; }
  .ace_editor .ace_line .ace_ee_constructor { color: var(--cur-syn-constructor, var(--cur-syn-type)) !important; font-weight: var(--cur-syn-keyword-weight, 400) !important; }
  .ace_editor .ace_line .ace_ee_sync_xhr { color: var(--cur-error) !important; font-weight: 400 !important; text-decoration: underline wavy; }
  .ace_editor .ace_line .ace_variable.ace_parameter { color: var(--cur-syn-param) !important; }
  .ace_editor .ace_line .ace_support.ace_constant,
  .ace_editor .ace_line .ace_support.ace_type,
  .ace_editor .ace_line .ace_support.ace_class { color: var(--cur-syn-type) !important; }
  .ace_editor .ace_line .ace_identifier { color: var(--cur-syn-text) !important; }
  .ace_editor .ace_line .ace_paren,
  .ace_editor .ace_line .ace_punctuation { color: var(--cur-syn-punct) !important; }
  .ace_editor .ace_line .ace_invalid { color: var(--cur-error) !important; background: none !important; }
  .ace_editor.enable-suggestions .stan-underline.stan-highlighted { background: var(--cur-ov-06) !important; border-bottom-color: var(--cur-accent) !important; }
  .editor-callout-highlight { background: var(--cur-warning-soft) !important; }

  /* autocomplete + inline docs */
  .editor-suggest-menu.goog-menu, .ace_autocomplete {
    background: var(--cur-bg-elev) !important; border: 1px solid var(--cur-border-strong) !important;
    border-radius: var(--cur-radius) !important; box-shadow: var(--cur-shadow) !important; color: var(--cur-fg) !important;
  }
  .editor-suggest-menu .goog-menuitem-highlight, .editor-suggest-menu .goog-menuitem-hover { background: var(--cur-accent-soft) !important; }
  .editor-suggest-doc, .docs-list-popup {
    background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important;
    border: 1px solid var(--cur-border-strong) !important; border-radius: var(--cur-radius) !important; box-shadow: var(--cur-shadow) !important;
  }

  /* switching editor tabs: GEE's prompts are answered by the script, so they never show */
  html.cur-switching ee-dialog.popup-alert, html.cur-switching iron-overlay-backdrop,
  html.cur-switching .goog-menu { opacity: 0 !important; transition: none !important; }

  /* Layers card: how many scripts' layers are on the map (Run and keep layers) */
  .cur-layers-stack {
    display: inline-block; margin-left: 6px; padding: 0 6px; border-radius: 999px; vertical-align: middle;
    background: var(--cur-accent-soft); color: var(--cur-fg); font: 500 11px/16px var(--cur-font-ui);
    letter-spacing: 0; text-transform: none; white-space: nowrap;
  }

  /* ---------- side panel headers (added by this script), like a code editor's explorer ----------
     36px: overline title, then 24px icon buttons that drive GEE's own (hidden) controls.
     Scripts keeps GEE's filter as a 28px field under it; Docs keeps its search the same way. */
  .cur-side-head {
    position: sticky; top: 0; z-index: 3; display: flex; align-items: center; gap: 2px; height: 36px; padding: 0 6px 0 14px;
    box-sizing: border-box; background: var(--cur-bg-side); border-bottom: 1px solid var(--cur-border);
  }
  .cur-side-head > span {
    flex: 1; min-width: 0; font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .cur-side-head button {
    all: unset; box-sizing: border-box; flex: none; width: 24px; height: 24px; border-radius: 4px; display: grid; place-items: center;
    cursor: pointer; color: var(--cur-fg-muted); transition: color .12s, background .12s;
  }
  .cur-side-head button::before {
    content: ''; width: 16px; height: 16px; background: currentColor;
    -webkit-mask: var(--i) center / 16px 16px no-repeat; mask: var(--i) center / 16px 16px no-repeat;
  }
  .cur-side-head button:hover, .cur-side-head button[aria-expanded="true"] { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .cur-side-head button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  .cur-side-head button[hidden] { display: none; }
  /* GEE's own buttons (NEW, refresh, add a project) stay in the DOM, out of sight, so the header can press them */
  .repo-manager > .top-elements > div, .asset-manager > .top-buttons {
    position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important;
    opacity: 0 !important; pointer-events: none !important; left: 0; top: 0;
  }
  .repo-manager > .top-elements {
    position: sticky; top: 36px; z-index: 2; display: flex; height: auto !important; padding: 8px 8px 4px; box-sizing: border-box;
    background: var(--cur-bg-side);
  }
  .tree-manager.repo-manager > .top-elements input.search {
    flex: 1; width: auto !important; height: 28px !important; margin: 0 !important; padding: 0 8px 0 30px !important; box-sizing: border-box;
    font: 400 13px/18px var(--cur-font-ui) !important;
    background: var(--cur-field-bg) var(--cur-icon-search-muted) 9px center / 14px 14px no-repeat !important;
    border-color: var(--cur-field-border) !important; border-radius: 6px !important;
  }
  .tree-manager.repo-manager > .top-elements input.search:hover { border-color: var(--cur-field-border-hover) !important; }
  .tree-manager.repo-manager > .top-elements input.search::placeholder { color: var(--cur-fg-muted); }

  /* ---------- left sidebar: scripts / assets trees (code editor explorer style) ---------- */
  .tree-manager, .repo-manager, .asset-manager {
    color: var(--cur-fg); background: var(--cur-bg-side); font-size: ${CONFIG.uiFontSize};
    --cur-indent-guide: var(--cur-tree-guide);
  }
  .tree-manager:hover { --cur-indent-guide: var(--cur-tree-guide-hover); }
  /* rows: 28px, radius 4, 13px, no bold */
  .tree-manager .zippy > .header, .tree-manager ee-zippy > [slot="header"], .tree-manager .tree-file {
    min-height: 28px; line-height: 28px !important; border-radius: 4px; font-size: 13px;
    font-weight: 400 !important; cursor: pointer; position: relative;
  }
  .tree-manager .tree-file { padding-left: 4px; }
  .tree-manager drag-and-drop { display: inline-flex !important; align-items: center; gap: 6px; vertical-align: top; }
  .tree-manager .tree-file iron-icon { flex: none; margin: 0 !important; }
  .tree-manager .tree-item-name { color: var(--cur-fg); }
  .tree-manager .tree-file.tree-item-selected .tree-item-name { color: var(--cur-fg-strong); }
  /* vertical indent guides, aligned with the parent's chevron */
  .tree-manager .zippy > .body, .tree-manager ee-zippy > [slot="body"] {
    background: linear-gradient(var(--cur-indent-guide), var(--cur-indent-guide)) no-repeat 8px 0 / 1px 100%;
    transition: background-color .2s;
  }
  .tree-manager .repo-list > ee-zippy > [slot="body"] { background: none; }
  /* row actions (history, share, rename...): quiet until hovered */
  .tree-manager .button {
    background-color: transparent !important; border-radius: var(--cur-radius-sm) !important;
    opacity: .55; transition: opacity .12s, background-color .12s;
  }
  .tree-manager .button:hover { opacity: 1; background-color: var(--cur-bg-active) !important; }
  .tree-manager .top-elements input.search, .tree-manager input.search {
    background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important;
    border: 1px solid var(--cur-border-strong) !important; border-radius: var(--cur-radius-sm) !important;
    box-shadow: none !important; outline: none;
  }
  .tree-manager input.search:focus { border-color: var(--cur-accent) !important; }
  .tree-manager .header, .tree-manager .tree-item { color: var(--cur-fg); font-weight: 400 !important; }
  .tree-manager .repo-list > ee-zippy > .header, .asset-manager .project-list > .title {
    text-transform: uppercase; font-size: 11px !important; letter-spacing: .06em; color: var(--cur-fg-muted) !important; font-weight: 600 !important;
  }
  .tree-manager .count-label { color: var(--cur-fg-muted); font-weight: 400; }
  .tree-manager .tree-file:hover, .tree-manager .zippy > .header:hover, .zippy > .header:hover,
  ee-zippy > .header:hover { background: var(--cur-bg-hover) !important; }
  .tree-manager .tree-file.tree-item-selected { background: var(--cur-bg-active) !important; box-shadow: none; }
  .tree-manager .message, .tree-manager .loading, .tree-manager .tree.filtered-empty { color: var(--cur-fg-muted); font: 400 12px/16px var(--cur-font-ui); }
  .tree-manager .tree-drag-target { background: var(--cur-accent-soft) !important; }
  .asset-manager .project-list .title { color: var(--cur-fg-muted); }
  .asset-manager .tree-list.selected > .zippy > .header { background: var(--cur-bg-active); }
  .asset-manager .tree-list.selected > .zippy > .header .tree-item-name { color: var(--cur-fg-strong); }
  .asset-manager .tree .notification-button { background: var(--cur-bg-elev) !important; }

  /* ---------- docs ---------- */
  ee-docs-list, .docs-list { color: var(--cur-fg); }

  /* ---------- console / inspector (slotted light DOM) ---------- */
  ee-console, .console { color: var(--cur-fg); font-family: var(--cur-font-code) !important; font-size: 12px; }
  .inspect-panel { color: var(--cur-fg-muted); font: 400 13px/1.6 var(--cur-font-ui) !important; }
  ee-console-log { border-bottom: 1px solid var(--cur-border); padding: 8px 14px; display: block; }
  .explorer { color: var(--cur-fg); }
  .explorer .label, .inspect-panel .label { color: var(--cur-syn-property) !important; }
  .explorer .json-switch { color: var(--cur-fg-muted) !important; }
  .explorer .json-switch:hover { color: var(--cur-fg-strong) !important; background: var(--cur-bg-hover) !important; }
  .explorer.loading { color: var(--cur-fg-muted); }
  ee-console-log .explorer.error, .explorer.error { color: var(--cur-fg) !important; }
  .explorer.error .body .error-frame .highlight:hover { background: var(--cur-ov-08) !important; }
  .console .error {
    background: var(--cur-error-soft) !important; color: var(--cur-error) !important; border: 1px solid color-mix(in srgb, var(--cur-error) 35%, transparent);
    border-radius: 8px; padding: 10px 12px; margin: 10px 14px; font: 600 13px/18px var(--cur-font-ui);
  }
  .console .warning {
    background: var(--cur-warning-soft) !important; color: var(--cur-warning) !important; border: 1px solid color-mix(in srgb, var(--cur-warning) 35%, transparent);
    border-radius: 8px; padding: 8px 12px; margin: 10px 14px; font: 400 12px/16px var(--cur-font-ui);
  }
  .console .link, .console .feedback-link { color: var(--cur-accent) !important; }
  .console > .divider, ee-console hr { border-color: var(--cur-border) !important; }
  /* type scale: data in JetBrains Mono, titles and chrome in Geist */
  .explorer, .explorer .header, .explorer .trivial, .explorer .label, .explorer .value, .explorer .message {
    font-family: var(--cur-font-code) !important; font-size: 12px !important; line-height: 1.6 !important; font-weight: 400 !important;
  }
  .explorer .json-switch {
    font: 500 11px/18px var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase;
    padding: 0 6px !important; border-radius: 4px;
  }
  .inspect-panel > .zippy > .header {
    font: 600 11px/14px var(--cur-font-ui) !important; text-transform: uppercase; letter-spacing: .06em; color: var(--cur-fg-muted) !important;
  }
  .inspect-panel > .zippy > .header .label, .inspect-panel > .zippy > .header .message { text-transform: none; letter-spacing: 0; }
  .inspect-view > .zippy > .header > .label { font: 600 13px/1.6 var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important; }
  .inspect-panel > .zippy { border-bottom: 1px solid var(--cur-border); padding: 4px 0; }
  /* Editor settings panel (openEditorSettings): floats over the editor, no scrim, applies live */
  .cur-ed-panel {
    position: fixed; z-index: 1000; width: 340px; box-sizing: border-box; overflow: visible;
    background: var(--cur-dialog-bg); border: 1px solid var(--cur-border); border-radius: 10px; box-shadow: var(--cur-shadow-lg);
    font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg); animation: cur-pop .14s ease-out;
  }
  .cur-ed-head { height: 48px; display: flex; align-items: center; gap: 8px; padding: 0 10px 0 16px; border-bottom: 1px solid var(--cur-border); }
  .cur-ed-icon { width: 16px; height: 16px; background: var(--cur-fg-muted); ${maskCss('type', '16px')} }
  .cur-ed-head h2 { flex: 1; margin: 0; font: 600 14px/20px var(--cur-font-ui); color: var(--cur-fg-strong); }
  .cur-ed-head button { all: unset; box-sizing: border-box; height: 28px; border-radius: 6px; cursor: pointer; color: var(--cur-fg-muted); font: 500 12px/16px var(--cur-font-ui); }
  .cur-ed-head .cur-ed-reset { padding: 0 8px; }
  .cur-ed-head .cur-ed-close { width: 28px; display: grid; place-items: center; }
  .cur-ed-head .cur-ed-close::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('x', '16px')} }
  .cur-ed-head button:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-ed-body { padding: 8px 16px 12px; }
  .cur-ed-sec { margin: 8px 0 2px; font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  .cur-ed-row { height: 36px; display: flex; align-items: center; gap: 8px; }
  .cur-ed-label { flex: 1; color: var(--cur-fg-muted); }
  .cur-ed-panel button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  .cur-ed-select {
    all: unset; box-sizing: border-box; height: 28px; min-width: 168px; padding: 0 28px 0 10px; position: relative; cursor: pointer;
    font-size: 13px; line-height: 26px; color: var(--cur-fg); white-space: nowrap;
    background: var(--cur-field-bg); border: 1px solid var(--cur-field-border); border-radius: 6px;
  }
  .cur-ed-select:hover { border-color: var(--cur-field-border-hover); }
  .cur-ed-select::after { content: ''; position: absolute; right: 8px; top: 6px; width: 14px; height: 14px; background: var(--cur-fg-muted); ${maskCss('chevron-down', '14px')} }
  .cur-ed-fontmenu { position: absolute; z-index: 2; min-width: 200px; }
  .cur-ed-step {
    height: 28px; width: 96px; box-sizing: border-box; display: flex; align-items: center;
    background: var(--cur-field-bg); border: 1px solid var(--cur-field-border); border-radius: 6px;
  }
  .cur-ed-step button { all: unset; width: 26px; height: 26px; display: grid; place-items: center; cursor: pointer; color: var(--cur-fg-muted); border-radius: 4px; }
  .cur-ed-step button::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('minus', '14px')} }
  .cur-ed-step button[data-d="1"]::before { ${maskCss('plus', '14px')} }
  .cur-ed-step button:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-ed-val { flex: 1; text-align: right; font: 400 13px/16px var(--cur-font-code); color: var(--cur-fg); }
  .cur-ed-unit { flex: 1; padding-left: 2px; font-size: 11px; color: var(--cur-fg-muted); }
  .cur-ed-seg { height: 28px; box-sizing: border-box; display: flex; padding: 2px; gap: 2px; background: var(--cur-field-bg); border: 1px solid var(--cur-field-border); border-radius: 6px; }
  .cur-ed-seg button { all: unset; box-sizing: border-box; height: 22px; min-width: 34px; padding: 0 8px; text-align: center; border-radius: 4px; cursor: pointer; font: 500 12px/22px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-ed-seg button:hover { color: var(--cur-fg); }
  .cur-ed-seg button[aria-checked="true"] { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  .cur-ed-switch { all: unset; box-sizing: border-box; width: 28px; height: 16px; border-radius: 999px; position: relative; cursor: pointer; background: var(--cur-ov-18); transition: background .12s; }
  .cur-ed-switch::after { content: ''; position: absolute; top: 2px; left: 2px; width: 12px; height: 12px; border-radius: 50%; background: #fff; transition: transform .12s; }
  .cur-ed-switch[aria-checked="true"] { background: var(--cur-accent-strong); }
  .cur-ed-switch[aria-checked="true"]::after { transform: translateX(12px); }
  /* Inspector as a table (syncInspector). GEE's tree stays rendered off-screen (Orbit opens its
     lazy zippies to read them); "Earth Engine's view" (cur-insp-raw) brings it back */
  ee-tab.cur-insp-on > .inspect-panel { position: absolute !important; left: -10000px !important; top: 0; width: 600px; visibility: hidden; }
  ee-tab.cur-insp-on.cur-insp-raw > .inspect-panel { position: static !important; left: auto !important; width: auto; visibility: visible; }
  ee-tab.cur-insp-raw > .cur-insp { display: none; }
  /* Earth Engine's view, modernised (GEE's own tree and behaviour, Orbit's look) */
  ee-tab.cur-insp-raw > .inspect-panel { padding: 12px !important; box-sizing: border-box; }
  /* GEE's band chart: Google Charts labels with a white halo and dark text */
  .inspect-panel svg text[stroke="#ffffff"] { stroke: var(--cur-bg-elev) !important; }
  .inspect-panel svg text[fill="#222222"], .inspect-panel svg text[fill="#444444"] { fill: var(--cur-fg-muted) !important; }
  .inspect-panel svg rect[fill="#ffffff"] { fill: transparent !important; }
  ee-tab.cur-insp-raw > .inspect-panel > .explorer > .zippy > .header {
    font: 500 13px/24px var(--cur-font-ui) !important; color: var(--cur-fg) !important;
  }
  ee-tab.cur-insp-raw > .inspect-panel > .zippy { border-bottom: 0; padding: 0; margin-top: 8px; }
  ee-tab.cur-insp-raw > .inspect-panel > .zippy > .header {
    height: 28px; display: flex; align-items: center; border-bottom: 1px solid var(--cur-border); margin-bottom: 4px;
  }
  ee-tab.cur-insp-raw .inspect-view > .zippy {
    background: var(--cur-bg-elev); border: 1px solid var(--cur-border); border-radius: 8px; padding: 6px 10px; margin: 8px 0;
  }
  ee-tab.cur-insp-raw .inspect-view > .zippy > .header > .label { font: 600 13px/22px var(--cur-font-ui) !important; color: var(--cur-fg) !important; }
  ee-tab.cur-insp-raw .inspect-view > .zippy > .header > .message,
  ee-tab.cur-insp-raw .inspect-view > .explorer > .zippy > .header { font: 400 12px/22px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  ee-tab.cur-insp-raw .inspect-view.inspect-object > .explorer > .zippy {
    background: var(--cur-bg-elev); border: 1px solid var(--cur-border); border-radius: 8px; padding: 6px 10px; margin: 8px 0;
  }
  ee-tab.cur-insp-raw .inspect-view.inspect-object > .explorer > .zippy > .header > .label,
  ee-tab.cur-insp-raw .inspect-view.inspect-object > .explorer > .zippy > .header > .label span { font: 600 13px/22px var(--cur-font-ui) !important; color: var(--cur-fg) !important; }
  ee-tab.cur-insp-raw .inspect-panel .trivial { font: 400 12px/24px var(--cur-font-code) !important; color: var(--cur-fg) !important; }
  ee-tab.cur-insp-raw .inspect-panel .explorer.string > .trivial { color: var(--cur-syn-string) !important; }
  ee-tab.cur-insp-raw .inspect-panel .explorer.simple:not(.string) > .trivial { color: var(--cur-syn-number) !important; }
  ee-tab.cur-insp-raw .inspect-panel .trivial > .label,
  ee-tab.cur-insp-raw .inspect-panel .explorer .zippy > .header > .label { font: 400 12px/24px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  ee-tab.cur-insp-raw .inspect-panel .explorer .zippy > .header { font: 400 12px/24px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  ee-tab.cur-insp-raw .inspect-panel .zippy > .body { margin-left: 6px; padding-left: 8px; border-left: 1px solid var(--cur-border); }
  ee-tab.cur-insp-raw .inspect-panel > .zippy > .body, ee-tab.cur-insp-raw .inspect-view > .zippy > .body { border-left: 0; margin-left: 0; padding-left: 0; }
  .cur-insp-bar { gap: 8px; padding: 0 10px; }
  .cur-insp-bar .cur-insp-title { display: none; flex: 1; font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  ee-tab.cur-insp-raw > .cur-insp-bar .cur-insp-title { display: block; }
  /* printed objects in the Console: the same look as Earth Engine's view in the Inspector
     (keys in the interface font, values in the code font and the syntax colours, a guide per level) */
  ee-console-log .explorer .trivial { font: 400 12px/24px var(--cur-font-code) !important; color: var(--cur-fg) !important; }
  ee-console-log .explorer .explorer.string > .trivial { color: var(--cur-syn-string) !important; }
  ee-console-log .explorer .explorer.simple:not(.string) > .trivial { color: var(--cur-syn-number) !important; }
  ee-console-log .explorer .trivial > .label,
  ee-console-log .explorer .zippy > .header > .label,
  ee-console-log .explorer .explorer .zippy > .header { font: 400 12px/24px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  ee-console-log > .explorer > .zippy > .header, ee-console-log > .explorer > .zippy > .header > .label,
  ee-console-log > .explorer > .zippy > .header > .label span { font: 600 13px/24px var(--cur-font-ui) !important; color: var(--cur-fg) !important; }
  ee-console-log .explorer .zippy > .body { margin-left: 6px; padding-left: 8px; border-left: 1px solid var(--cur-border); }

  ee-tab.cur-insp-raw > .cur-insp-bar :is(.cur-insp-filter, .cur-insp-seg) { display: none; }
  .cur-insp-bar .cur-insp-seg { height: 24px; padding: 1px; }
  .cur-insp-bar .cur-insp-filter {
    flex: 1; min-width: 80px; height: 24px; box-sizing: border-box; padding: 0 8px 0 28px; margin: 0;
    font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg); outline: none; text-overflow: ellipsis;
    background: var(--cur-field-bg) var(--cur-icon-search-muted) 8px center / 14px 14px no-repeat !important;
    border: 1px solid var(--cur-field-border); border-radius: 6px;
  }
  .cur-insp-bar .cur-insp-filter:hover { border-color: var(--cur-field-border-hover); }
  .cur-insp-bar .cur-insp-filter:focus { border-color: var(--cur-accent); box-shadow: 0 0 0 3px var(--cur-accent-soft); }
  .cur-insp-bar .cur-insp-filter::placeholder { color: var(--cur-fg-muted); text-overflow: ellipsis; }
  .cur-insp-bar .cur-insp-seg button { all: unset; box-sizing: border-box; height: 20px; padding: 0 8px; border-radius: 4px; cursor: pointer; font: 500 12px/20px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-insp-bar .cur-insp-seg button:hover { color: var(--cur-fg); background: transparent; }
  .cur-insp-bar .cur-insp-seg button[aria-checked="true"] { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  .cur-panel-bar button[disabled] { opacity: .4; pointer-events: none; }
  .cur-insp { padding: 12px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg); }
  .cur-insp-point {
    display: flex; align-items: center; gap: 10px; padding: 10px 8px 10px 12px; margin-bottom: 12px;
    background: var(--cur-bg-elev); border: 1px solid var(--cur-border); border-radius: 8px;
  }
  .cur-insp-tile { flex: none; width: 28px; height: 28px; border-radius: 6px; background: var(--cur-accent-soft); position: relative; }
  .cur-insp-tile::before { content: ''; position: absolute; inset: 6px; background: var(--cur-accent); ${maskCss('crosshair', '16px')} }
  .cur-insp-pt { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .cur-insp-coords { font: 400 13px/18px var(--cur-font-code); color: var(--cur-fg); font-variant-numeric: tabular-nums; }
  .cur-insp-meta { font-size: 11px; color: var(--cur-fg-muted); }
  .cur-insp button.cur-pb-icon, .cur-insp-bar button.cur-pb-icon {
    all: unset; box-sizing: border-box; flex: none; width: 24px; height: 24px; border-radius: 4px; cursor: pointer;
    display: grid; place-items: center; color: var(--cur-fg-muted);
  }
  .cur-insp button.cur-pb-icon::before, .cur-insp-bar button.cur-pb-icon::before {
    content: ''; width: 14px; height: 14px; background: currentColor;
    -webkit-mask: var(--i) center / 14px 14px no-repeat; mask: var(--i) center / 14px 14px no-repeat;
  }
  .cur-insp button.cur-pb-icon:hover, .cur-insp-bar button.cur-pb-icon:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  /* rows keep a 32px right slot so values line up with VALUE, left of the header's copy button */
  .cur-insp-th, .cur-insp-row { display: flex; align-items: center; gap: 12px; padding: 0 32px 0 8px; }
  .cur-insp-th { padding-right: 0; gap: 0; }
  .cur-insp-th > span:last-of-type { margin-right: 8px; }
  .cur-insp-group { padding-right: 32px !important; }
  .cur-insp-th {
    position: sticky; top: 36px; z-index: 1; height: 28px; background: var(--cur-bg); border-bottom: 1px solid var(--cur-border);
    font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted);
  }
  .cur-insp-th span:first-child, .cur-insp-row .cur-insp-name { flex: 1; min-width: 0; }
  .cur-insp-group { display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 8px; margin-top: 4px; border-bottom: 1px solid var(--cur-border); }
  .cur-insp-group::before { content: ''; flex: none; width: 16px; height: 16px; background: var(--cur-fg-muted); -webkit-mask: var(--i) center / 16px 16px no-repeat; mask: var(--i) center / 16px 16px no-repeat; }
  .cur-insp-layer { font: 600 13px/18px var(--cur-font-ui); color: var(--cur-fg); white-space: nowrap; }
  .cur-insp-sum { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; color: var(--cur-fg-muted); }
  .cur-insp-kind { font-size: 11px; color: var(--cur-fg-muted); }
  .cur-insp-row { height: 28px; border-bottom: 1px solid var(--cur-border); }
  .cur-insp-row:hover { background: var(--cur-bg-hover); }
  .cur-insp-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; color: var(--cur-fg-muted); }
  .cur-insp-name i { font-style: normal; color: var(--cur-fg-muted); }
  .cur-insp-val {
    max-width: 60%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: right;
    font: 400 13px/18px var(--cur-font-code); color: var(--cur-fg); font-variant-numeric: tabular-nums;
  }
  .cur-insp-row.is-none { padding-left: 32px; font-size: 12px; font-style: italic; color: var(--cur-fg-muted); }
  .cur-insp mark { background: none; color: var(--cur-accent); font-weight: 600; }
  .cur-insp-empty { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 40px 24px; font: 500 13px/18px var(--cur-font-ui); color: var(--cur-fg); }
  .cur-insp-empty-tile { width: 40px; height: 40px; border-radius: 10px; background: var(--cur-bg-elev); position: relative; margin-bottom: 12px; }
  .cur-insp-empty-tile::before { content: ''; position: absolute; inset: 10px; background: var(--cur-fg-muted); ${maskCss('scan-search', '20px')} }
  .cur-insp-empty-sub { margin-top: 4px; font: 400 12px/18px var(--cur-font-ui); color: var(--cur-fg-muted); }
  /* Console and Tasks toolbars (syncPanelBars): a 36px bar at the top of the panel, ghost buttons */
  .cur-panel-bar {
    position: sticky; top: 0; z-index: 3; height: 36px; box-sizing: border-box; padding: 0 8px;
    display: flex; align-items: center; gap: 2px; background: var(--cur-bg); border-bottom: 1px solid var(--cur-border);
  }
  .cur-panel-bar .cur-pb-sp { flex: 1; }
  .cur-panel-bar a, .cur-panel-bar button {
    all: unset; box-sizing: border-box; height: 24px; padding: 0 6px; border-radius: 4px; cursor: pointer;
    display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
    font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  .cur-panel-bar a::before, .cur-panel-bar button::before {
    content: ''; flex: none; width: 14px; height: 14px; background: currentColor;
    -webkit-mask: var(--i) center / 14px 14px no-repeat; mask: var(--i) center / 14px 14px no-repeat;
  }
  .cur-panel-bar button.cur-pb-icon { width: 24px; padding: 0; justify-content: center; }
  /* minimize / restore the bottom panel (togglePanelMin, DS PanelToolbar): below the editor it keeps its bar;
     right of the editor it is a 40px strip with the restore button alone */
  .cur-panel-bar .cur-pb-div { flex: none; width: 1px; height: 16px; margin: 0 4px 0 auto; background: var(--cur-border-strong); }
  .cur-panel-bar .cur-pb-sp ~ .cur-pb-div { margin-left: 4px; }
  /* ee-tab leaves 23px for the tab strip (hidden on railed panels): minimized, it takes the whole pane */
  ee-tab-panel[cur-min] > ee-tab { height: 100% !important; }
  ee-tab-panel[cur-min] .cur-panel-bar { flex: none; }
  ee-tab-panel[cur-min="side"] ee-tab > :not(.cur-panel-bar) { display: none !important; }
  ee-tab-panel[cur-min="side"] .cur-panel-bar { height: auto; flex-direction: column; padding: 6px 0; border-bottom: 0; }
  ee-tab-panel[cur-min="side"] .cur-panel-bar > :not(.cur-pb-min) { display: none !important; }
  .cur-panel-bar a:hover, .cur-panel-bar button:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  /* Tasks toolbar (DS TaskList): filter, All / Running / Completed / Failed with counts, Task Manager and
     Cloud Console as icon links */
  .cur-tk-bar { container-type: inline-size; }
  .cur-panel-bar a.cur-pb-icon { width: 24px; padding: 0; justify-content: center; }
  .cur-panel-bar .cur-tk-div { margin: 0 4px; }
  .cur-tk-seg { flex: none; }
  .cur-tk-seg .cur-tk-n { margin-left: 5px; font-size: 11px; font-variant-numeric: tabular-nums; color: var(--cur-fg-muted); }
  .cur-tk-seg .cur-tk-n:empty { display: none; }
  .cur-tk-seg button[aria-checked="true"] .cur-tk-n { color: var(--cur-fg); }
  .cur-tk-seg button[data-alert] .cur-tk-n { color: var(--cur-error); }
  .cur-panel-bar .cur-tk-seg button::before { content: none; }
  .cur-tk-seg .cur-tk-ic { display: none; width: 14px; height: 14px; background: currentColor; -webkit-mask: var(--i) center / 14px 14px no-repeat; mask: var(--i) center / 14px 14px no-repeat; }
  .cur-tk-seg button[data-alert] .cur-tk-ic { background: var(--cur-error); }
  @container (max-width: 520px) { .cur-tk-seg .cur-tk-n { display: none; } }
  @container (max-width: 440px) {
    .cur-tk-bar .cur-tk-seg button { display: inline-grid; place-items: center; width: 28px; padding: 0; }
    .cur-tk-seg .cur-tk-l { display: none; }
    .cur-tk-seg .cur-tk-ic { display: block; }
  }
  .cur-panel-bar a:focus-visible, .cur-panel-bar button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  /* the Console's welcome, while nothing is printed (cur-empty: ee-console has no element children;
     :has() cannot nest, so the flag is an attribute, kept by syncPanelBars' observer) */
  .cur-welcome {
    display: none; flex-direction: column; align-items: center; text-align: center; padding: 40px 24px;
    font: 400 12px/18px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  ee-tab:has(> ee-console[cur-empty]) > .cur-welcome { display: flex; }
  .cur-welcome .cur-wl-mark {
    width: 40px; height: 40px; margin-bottom: 12px;
    background: url("/images/GoogleEarthEngine_v2.png") -8.38px -12.3px / 423.94px 69.06px no-repeat;
  }
  .cur-welcome .cur-wl-title { font: 600 14px/20px var(--cur-font-ui); color: var(--cur-fg); margin-bottom: 4px; }
  .cur-welcome code {
    font: 400 12px var(--cur-font-code); color: var(--cur-syn-function, var(--cur-accent));
    background: var(--cur-bg-hover); padding: 1px 5px; border-radius: 4px;
  }
  .cur-welcome .cur-wl-keys { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 16px; margin-top: 16px; font-size: 11px; line-height: 18px; }
  .cur-welcome kbd {
    display: inline-block; height: 18px; padding: 0 5px; margin-right: 2px; box-sizing: border-box; border-radius: 4px;
    font: 400 11px/16px var(--cur-font-code); color: var(--cur-fg); background: var(--cur-bg-elev); border: 1px solid var(--cur-border);
  }
  /* empty Inspector (only GEE's "Click on the map..." text): icon tile + that text as the title */
  .inspect-panel:not(:has(*)) {
    display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100%; box-sizing: border-box;
    padding: 24px !important; text-align: center; font: 500 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg);
  }
  .inspect-panel:not(:has(*))::before { content: ''; order: -2; flex: none; width: 40px; height: 40px; border-radius: 10px; background: var(--cur-bg-elev); }
  .inspect-panel:not(:has(*))::after {
    content: ''; order: -1; flex: none; width: 20px; height: 20px; margin: -30px 0 22px; background: var(--cur-fg-muted); ${maskCss('scan-search', '20px')}
  }
  .inspect-panel > .message, .inspect-panel > .empty { color: var(--cur-fg-muted); font: 400 12px/16px var(--cur-font-ui) !important; padding: 24px 14px; text-align: center; }
  .inspect-view > .zippy > .header > .message { font: 400 12px/1.6 var(--cur-font-code) !important; color: var(--cur-fg-muted) !important; }
  .inspect-panel .explorer .label { color: var(--cur-syn-property) !important; }
  /* expandable rows: room for the chevron drawn at left:1px */
  .inspect-panel .zippy > .header, .explorer .zippy > .header { position: relative; padding-left: 18px !important; }
  .inspect-view > .zippy > .header > .label { margin-right: 6px; }
  /* charts printed to the console */
  ee-console-log svg text, .ui-chart svg text, .google-visualization-tooltip { font-family: var(--cur-font-ui) !important; }
  pre { background: var(--cur-bg); color: var(--cur-fg); border: 1px solid var(--cur-border); border-radius: var(--cur-radius-sm); }

  /* ---------- menus ---------- */
  .goog-menu, .goog-menu-vertical {
    background: var(--cur-bg-elev) !important; background-image: none !important;
    border: 1px solid var(--cur-border-strong) !important; border-radius: 8px !important;
    box-shadow: var(--cur-shadow) !important; padding: 4px !important;
  }
  .goog-menuitem, .goog-tristatemenuitem, .goog-filterobsmenuitem,
  .goog-menuitem .goog-menuitem-content, .goog-option-selected .goog-menuitem-content {
    color: var(--cur-fg) !important; background-image: none !important;
  }
  /* hover: a neutral fill, the text keeps its colour (as in the theme's own menus) */
  .goog-menuitem-highlight, .goog-menuitem-hover {
    background: var(--cur-bg-hover) !important; border-color: transparent !important; border-radius: var(--cur-radius-sm);
  }
  .goog-menuitem-disabled .goog-menuitem-content { color: var(--cur-fg-subtle) !important; }
  .goog-menuitem-accel, .goog-menuitem-mnemonic-separator { color: var(--cur-fg-muted) !important; }
  .goog-menuseparator { border-top-color: var(--cur-border-strong) !important; }
  .goog-menuitem-checkbox, .goog-menuitem-icon, .goog-option-selected .goog-menuitem-checkbox { filter: invert(.85); }
  .cloud-project-selector .project-list.material-list .goog-menu-filter,
  .cloud-project-selector .project-list.material-list .goog-menu-filter input {
    background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important; border-color: var(--cur-border) !important;
  }

  /* ---------- dialogs, bubbles, tooltips ---------- */
  .modal-dialog, .goog-modalpopup {
    background: var(--cur-dialog-bg) !important; color: var(--cur-fg) !important;
    border: 1px solid var(--cur-hairline) !important; border-radius: 12px !important; box-shadow: var(--cur-shadow-lg) !important;
  }
  .modal-dialog { backdrop-filter: blur(14px) saturate(1.2); }
  .modal-dialog-title, .modal-dialog-content { background: transparent !important; color: var(--cur-fg) !important; }
  .modal-dialog-title { font: 600 14px/20px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important; }
  .modal-dialog-title-close { filter: invert(.8); }
  .modal-dialog-bg, .goog-modalpopup-bg { background: #000 !important; opacity: var(--cur-scrim) !important; }
  .modal-dialog-buttons button, .jfk-button-standard, .jfk-button-contrast, .jfk-button-mini {
    background: transparent !important; background-image: none !important; color: var(--cur-fg) !important;
    border: 1px solid var(--cur-field-border) !important; border-radius: var(--cur-radius) !important; box-shadow: none !important;
    font: 500 13px/18px var(--cur-font-ui) !important;
  }
  .modal-dialog-buttons button:hover, .jfk-button-standard.jfk-button-hover, .jfk-button-contrast.jfk-button-hover,
  .jfk-button-mini.jfk-button-hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; border-color: var(--cur-field-border-hover) !important; }
  .modal-dialog-buttons .goog-buttonset-action, .jfk-button-action, .jfk-button-primary, .jfk-button-default {
    background: var(--cur-accent-strong) !important; background-image: none !important; color: #fff !important;
    border: 1px solid var(--cur-accent-strong) !important; border-radius: var(--cur-radius) !important; box-shadow: none !important;
  }
  .modal-dialog-buttons .goog-buttonset-action:hover, .jfk-button-action.jfk-button-hover { background: var(--cur-accent-strong-hover) !important; border-color: var(--cur-accent-strong-hover) !important; color: #fff !important; }
  .modal-dialog-buttons button[disabled], .jfk-button-disabled { opacity: .45; }
  .modal-dialog-content .error-message { color: var(--cur-error) !important; }
  .jfk-bubble { background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important; border-color: var(--cur-border-strong) !important; box-shadow: var(--cur-shadow) !important; }
  .jfk-bubble-arrow .jfk-bubble-arrowimplafter { border-color: var(--cur-bg-elev) transparent !important; }
  .jfk-bubble-arrow .jfk-bubble-arrowimplbefore { border-color: var(--cur-border-strong) transparent !important; }
  .jfk-bubble-closebtn { filter: invert(.8); }
  .jfk-tooltip, .goog-tooltip {
    background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important; border: 1px solid var(--cur-border-strong) !important;
    border-radius: var(--cur-radius) !important; box-shadow: var(--cur-shadow) !important;
    padding: 4px 8px !important; font: 400 12px/16px var(--cur-font-ui) !important;
  }
  .jfk-tooltip-arrow .jfk-tooltip-arrowimplafter { border-color: var(--cur-bg-elev) transparent !important; }
  .jfk-tooltip-arrow .jfk-tooltip-arrowimplbefore { border-color: var(--cur-border-strong) transparent !important; }
  .jfk-butterBar-info, .jfk-butterBar-promo { background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important; border-color: var(--cur-border-strong) !important; }

  /* ---------- form controls (dialogs + ui.* widgets) ---------- */
  .jfk-textinput, .env-text-box, input[type=text], input[type=search], input[type=number], textarea, select {
    background: var(--cur-field-bg) !important; color: var(--cur-fg) !important;
    border: 1px solid var(--cur-field-border) !important; border-radius: var(--cur-radius) !important; box-shadow: none !important;
  }
  .jfk-textinput:hover, input[type=text]:hover, input[type=search]:hover, input[type=number]:hover, textarea:hover, select:hover { border-color: var(--cur-field-border-hover) !important; }
  .jfk-textinput:focus, input:focus, textarea:focus { border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px var(--cur-accent-soft) !important; outline: none !important; }
  input::placeholder, textarea::placeholder { color: var(--cur-fg-muted) !important; }
  .goog-flat-menu-button, .jfk-select {
    background: var(--cur-field-bg) !important; background-image: none !important; color: var(--cur-fg) !important;
    border: 1px solid var(--cur-field-border) !important; border-radius: var(--cur-radius) !important; box-shadow: none !important;
  }
  .goog-flat-menu-button-hover, .goog-flat-menu-button-open { border-color: var(--cur-field-border-hover) !important; }
  .goog-flat-menu-button-focused { border-color: var(--cur-accent) !important; }
  .jfk-checkbox { background: var(--cur-bg-elev) !important; border: 1px solid var(--cur-border-strong) !important; border-radius: 4px !important; }
  .jfk-checkbox-checked { background: var(--cur-accent-strong) !important; border-color: var(--cur-accent-strong) !important; }
  .jfk-checkbox-checked .jfk-checkbox-checkmark { filter: brightness(0) invert(1); }
  .jfk-radiobutton-radio { background: var(--cur-bg-elev) !important; border-color: var(--cur-border-strong) !important; }
  .jfk-radiobutton-checked .jfk-radiobutton-radio::after { background: var(--cur-accent) !important; border-color: var(--cur-accent) !important; }
  .goog-slider-scale, .goog-slider-horizontal .goog-slider-scale { background: var(--cur-border-strong) !important; border-color: var(--cur-border-strong) !important; }
  .goog-slider-thumb {
    background: var(--cur-fg) !important; border: 0 !important; border-radius: 50% !important; box-shadow: 0 0 0 3px var(--cur-accent-soft) !important;
  }
  .jfk-slideToggle { background: var(--cur-bg-hover) !important; border-color: var(--cur-border-strong) !important; color: var(--cur-fg-muted) !important; }
  .jfk-slideToggle-on { background: var(--cur-accent-strong) !important; color: #fff !important; }
  .jfk-slideToggle-thumb { background: var(--cur-fg) !important; border-color: transparent !important; }

  /* calendar (DS Calendar): Orbit's popover for date fields in ui.* widgets (openCalendar) */
  .cur-cal {
    position: fixed; z-index: 1000200; width: 264px; padding: 8px; box-sizing: border-box;
    background: var(--cur-dialog-bg); border: 1px solid var(--cur-border-strong); border-radius: 10px;
    box-shadow: var(--cur-shadow-lg); font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg);
    backdrop-filter: blur(20px) saturate(1.2); animation: cur-pop .14s ease-out;
  }
  .cur-cal-head { display: flex; align-items: center; height: 32px; margin-bottom: 4px; }
  .cur-cal-title { flex: 1; text-align: center; font: 600 14px/20px var(--cur-font-ui); letter-spacing: -.01em; color: var(--cur-fg-strong); }
  .cur-cal-nav {
    width: 24px; height: 24px; padding: 0; border: 0; border-radius: 6px; background: none; color: var(--cur-fg-muted); cursor: pointer;
    display: grid; place-items: center;
  }
  .cur-cal-nav::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('chevron-left', '14px')} }
  .cur-cal-nav[data-step="1"]::before { ${maskCss('chevron', '14px')} }
  .cur-cal-nav:hover:not(:disabled) { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .cur-cal-nav:disabled { opacity: .45; cursor: default; }
  .cur-cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); row-gap: 2px; }
  .cur-cal-wd { height: 28px; display: grid; place-items: center; font: 500 11px/1 var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-cal-day {
    position: relative; height: 32px; padding: 0; border: 0; border-radius: 6px; background: none; cursor: pointer;
    font: 500 13px/1 var(--cur-font-ui); font-variant-numeric: tabular-nums; letter-spacing: -.01em; color: var(--cur-fg);
  }
  .cur-cal-day.is-other { color: var(--cur-fg-subtle); }
  .cur-cal-day.in-band { background: var(--cur-accent-soft); border-radius: 0; }
  .cur-cal-day.in-band.band-start { border-top-left-radius: 6px; border-bottom-left-radius: 6px; }
  .cur-cal-day.in-band.band-end { border-top-right-radius: 6px; border-bottom-right-radius: 6px; }
  .cur-cal-day:hover:not(:disabled):not(.is-sel) { background: var(--cur-bg-hover); border-radius: 6px; }
  .cur-cal-day.is-today { box-shadow: inset 0 0 0 1px var(--cur-accent); border-radius: 6px; }
  .cur-cal-day.is-sel { background: var(--cur-accent-strong); color: #fff; font-weight: 600; border-radius: 6px; }
  .cur-cal-day.is-sel:hover { background: var(--cur-accent-strong-hover); }
  .cur-cal-day.is-out { color: var(--cur-fg-subtle); text-decoration: line-through; cursor: default; opacity: .7; }
  .cur-cal-day:focus { outline: none; }
  .cur-cal-day:focus-visible, .cur-cal-nav:focus-visible, .cur-cal-today:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  .cur-cal-foot {
    display: flex; align-items: center; justify-content: space-between; height: 36px; margin: 6px -8px -8px; padding: 0 8px;
    border-top: 1px solid var(--cur-border);
  }
  .cur-cal-today {
    height: 24px; padding: 0 8px; border: 0; border-radius: 6px; background: none; cursor: pointer;
    font: 600 12px var(--cur-font-ui); color: var(--cur-accent);
  }
  .cur-cal-today:hover { background: var(--cur-bg-hover); }
  .cur-cal-hint { font: 500 11px var(--cur-font-ui); color: var(--cur-fg-muted); font-variant-numeric: tabular-nums; }
  /* ---------- ui.* widgets (apps & map panels) ----------
     GEE writes "background-color: white" inline on every widget by default; only that
     default is replaced, so colours set in user code (legends, swatches) survive. */
  .ui-root, .ui-root > .ui-panel { background: var(--cur-bg) !important; color: var(--cur-fg); }
  .ui-widget[style*="background-color: white"],
  .ui-widget[style*="background-color: rgb(255, 255, 255)"],
  .ui-widget[style*="background-color: #fff"],
  .ui-widget[style*="background-color: rgba(255, 255, 255"] { background-color: var(--cur-bg-elev) !important; }
  /* a panel the script gives a border (style: {border: ...}) is a card: rounded like Orbit's cards */
  .ui-panel.ui-widget:is([style*="border:"], [style*="border-top:"], [style*="border-width:"]):not([style*="border: 0"]):not([style*="border: none"]) { border-radius: 8px; }
  /* floating map panels: glassy cards. GEE draws them two ways: inside Google's control containers
     (.positioned-in-map, when Map is ui.root's only widget) or, when the root holds other panels too, as
     .positioned widgets in the ui.Map's own absolute layout */
  :is(.positioned-in-map, .ui-map > .layout-absolute > .positioned).ui-widget {
    border: 1px solid var(--cur-ov-08); border-radius: 10px !important;
    box-shadow: var(--cur-shadow-panel) !important;
  }
  .ui-panel:is(.positioned-in-map, .ui-map > .layout-absolute > .positioned)[style*="background-color: white"],
  .ui-panel:is(.positioned-in-map, .ui-map > .layout-absolute > .positioned)[style*="background-color: rgb(255, 255, 255)"] {
    background-color: var(--cur-glass) !important; backdrop-filter: blur(12px) saturate(1.2);
  }
  /* children of a glassy panel inherit its surface instead of painting their own */
  .ui-panel:is(.positioned-in-map, .ui-map > .layout-absolute > .positioned) .ui-widget[style*="background-color: white"],
  .ui-panel:is(.positioned-in-map, .ui-map > .layout-absolute > .positioned) .ui-widget[style*="background-color: rgb(255, 255, 255)"] { background-color: transparent !important; }

  .ui-widget { color: var(--cur-fg); font-family: var(--cur-font-ui) !important; font-size: 13px; letter-spacing: -.005em; }
  .ui-label a.label { color: inherit; line-height: 1.45; }
  .ui-label a[href] { color: var(--cur-accent) !important; text-decoration: none; }
  .ui-label a[href]:hover { text-decoration: underline; }

  /* buttons */
  .ui-button .jfk-button {
    height: 28px !important; line-height: 26px !important; padding: 0 12px !important; min-width: 0 !important;
    font: 500 13px/26px var(--cur-font-ui) !important; letter-spacing: 0 !important;
    background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; box-shadow: none !important;
    border: 1px solid var(--cur-field-border) !important; border-radius: var(--cur-radius) !important;
    transition: background .12s, border-color .12s;
  }
  .ui-button .jfk-button.jfk-button-hover { background: var(--cur-bg-active) !important; border-color: var(--cur-field-border-hover) !important; }
  .ui-button .jfk-button:active, .ui-button .jfk-button.jfk-button-checked { background: var(--cur-field-border) !important; }
  .ui-button .jfk-button:focus { outline: 2px solid var(--cur-accent-soft) !important; outline-offset: 1px; border-color: var(--cur-accent) !important; }
  .ui-button .jfk-button.jfk-button-disabled { opacity: .45; }
  .ui-button .jfk-button.image-button { background: transparent !important; border: 0 !important; height: auto !important; padding: 0 !important; }

  /* select */
  .ui-select .jfk-select {
    height: 28px !important; line-height: 26px !important; padding: 0 28px 0 10px !important;
    font: 400 13px/26px var(--cur-font-ui) !important; border-radius: var(--cur-radius) !important;
    background: var(--cur-bg-hover) !important; border: 1px solid var(--cur-field-border) !important; color: var(--cur-fg-strong) !important;
  }
  .ui-select .jfk-select.goog-flat-menu-button-hover { background: var(--cur-bg-active) !important; border-color: var(--cur-field-border-hover) !important; }
  .ui-select .jfk-select.goog-flat-menu-button-open { border-color: var(--cur-accent) !important; }
  .ui-select .goog-flat-menu-button-caption { font: inherit !important; line-height: 26px !important; top: 0 !important; background: none !important; }
  .ui-select .goog-flat-menu-button-dropdown {
    border: 0 !important; width: 14px !important; height: 14px !important; top: 50% !important; right: 8px !important; left: auto !important;
    margin-top: -7px !important; background: var(--cur-fg-muted) !important; ${maskCss('chevron-down', '14px')}
  }

  /* textbox */
  .ui-textbox .jfk-textinput {
    height: 28px !important; padding: 0 10px !important; font: 400 13px var(--cur-font-ui) !important;
    background: var(--cur-field-bg) !important; border: 1px solid var(--cur-field-border) !important; border-radius: var(--cur-radius) !important;
    color: var(--cur-fg-strong) !important; box-sizing: border-box;
  }
  .ui-textbox .jfk-textinput:hover { border-color: var(--cur-field-border-hover) !important; }
  .ui-textbox .jfk-textinput:focus { border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px var(--cur-accent-soft) !important; }

  /* checkbox (DS ScriptWidgets): a 28px row, the label is part of the hit target; the check pops in */
  .ui-checkbox { display: flex; align-items: center; gap: 8px; min-height: 28px; }
  .ui-checkbox .jfk-checkbox {
    width: 16px !important; height: 16px !important; margin: 0 !important; border-radius: 4px !important;
    background: var(--cur-field-bg) !important; border: 1.5px solid var(--cur-field-border-hover) !important; box-sizing: border-box; flex: none;
    position: relative !important; cursor: pointer; transition: background .12s, border-color .12s, box-shadow .12s;
  }
  .ui-checkbox .jfk-checkbox-checked { background: var(--cur-accent-strong) !important; border-color: var(--cur-accent-strong) !important; }
  .ui-checkbox .jfk-checkbox-checkmark { display: none !important; }
  .ui-checkbox .jfk-checkbox::after {
    content: ''; position: absolute; inset: -1.5px; background: #fff; ${maskCss('check', '12px')}
    transform: scale(.6); opacity: 0; transition: transform .12s ease-out, opacity .12s;
  }
  .ui-checkbox .jfk-checkbox-checked::after { transform: none; opacity: 1; }
  .ui-checkbox .label { font-size: 13px; line-height: 18px; color: var(--cur-fg); cursor: pointer; transition: color .12s; }
  .ui-checkbox:hover .jfk-checkbox:not(.jfk-checkbox-checked):not(.jfk-checkbox-disabled) { border-color: var(--cur-fg-muted) !important; }
  .ui-checkbox:hover:not(:has(.jfk-checkbox-disabled)) .label { color: var(--cur-fg-strong); }
  @media (prefers-reduced-motion: reduce) { .ui-checkbox .jfk-checkbox::after { transition: none; } }

  /* slider (DS ScriptWidgets): 4px track, the part left of the thumb in the accent (a gradient on the track up to
     --cur-fill, the thumb's centre, set by the map-panel observer; no clip, so the thumb's ring is never cut),
     14px white thumb, value in the UI font (tabular) */
  /* GEE clips the 18px-high widget (overflow: hidden), which cut the thumb's ring: clip with an 8px margin instead */
  .ui-widget.ui-slider { overflow: clip !important; overflow-clip-margin: 8px; }
  .ui-slider .goog-slider-horizontal .goog-slider-scale {
    border: 0 !important; height: 4px !important; top: 7px !important; border-radius: 4px;
    background: linear-gradient(90deg, var(--cur-accent) var(--cur-fill, 0px), var(--cur-field-border) var(--cur-fill, 0px)) !important;
  }
  .ui-slider .goog-slider-thumb {
    width: 14px !important; height: 14px !important; margin-left: 1px;
    background: #fff !important; border-radius: 50% !important; cursor: grab;
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--cur-accent) 35%, transparent), 0 1px 3px rgba(0,0,0,.5) !important;
    transition: box-shadow .12s;
  }
  .ui-slider .goog-slider-horizontal .goog-slider-thumb { top: 2px !important; }
  .ui-slider .goog-slider-thumb:hover, .ui-slider .goog-slider-thumb:active { box-shadow: 0 0 0 5px color-mix(in srgb, var(--cur-accent) 35%, transparent), 0 1px 3px rgba(0,0,0,.5) !important; }
  .ui-slider .goog-slider-thumb:active { cursor: grabbing; }
  .ui-slider .goog-slider:focus { outline: none; }
  .ui-slider .goog-slider:focus-visible .goog-slider-thumb { box-shadow: 0 0 0 2px var(--cur-bg-elev), 0 0 0 4px var(--cur-accent) !important; }
  /* vertical: the track stands in the middle of the 18px column */
  .ui-slider .goog-slider-vertical .goog-slider-scale {
    border: 0 !important; width: 4px !important; height: 100% !important; left: 7px !important; top: 0 !important; border-radius: 4px; background: var(--cur-field-border) !important;
  }
  .ui-slider .goog-slider-vertical .goog-slider-thumb { left: 2px !important; margin-left: 0; }
  .ui-slider .ui-slider-label, .ee-labeled-slider-label {
    color: var(--cur-fg-muted) !important; font: 500 12px/18px var(--cur-font-ui) !important; font-variant-numeric: tabular-nums;
  }
  .ui-slider .goog-slider-disabled { opacity: .45; }
  .ui-slider .goog-slider-disabled .goog-slider-thumb { cursor: default; }

  /* disabled widgets: 45% like every disabled control */
  .ui-select .goog-flat-menu-button-disabled, .ui-checkbox .jfk-checkbox-disabled, .ui-checkbox:has(.jfk-checkbox-disabled) .label,
  .ui-textbox .jfk-textinput:disabled { opacity: .45; cursor: default !important; }
  .ui-checkbox .jfk-checkbox:focus { outline: none; }
  .ui-checkbox .jfk-checkbox:focus-visible, .ui-checkbox .jfk-checkbox.jfk-checkbox-focused { box-shadow: 0 0 0 3px var(--cur-accent-soft) !important; }
  .ui-select .jfk-select:focus { outline: none; }
  .ui-select .jfk-select.goog-flat-menu-button-focused { box-shadow: 0 0 0 3px var(--cur-accent-soft) !important; border-color: var(--cur-accent) !important; }
  .ui-textbox .jfk-textinput::placeholder { color: var(--cur-fg-muted); }
  .ui-textbox .jfk-textinput.label-input-label { color: var(--cur-fg-muted) !important; }

  /* thumbnail: a rounded image with a hairline; still loading = a skeleton block */
  .ui-thumbnail img { border-radius: 6px; outline: 1px solid var(--cur-hairline); outline-offset: -1px; display: block; }
  .ui-thumbnail.loading { min-width: 64px; min-height: 64px; border-radius: 6px; background: var(--cur-ov-04) !important; }
  .ui-chart, .ui-chart .chart-table-header { color: var(--cur-fg); }
  .ui-chart .chart-table-header { background: var(--cur-bg-elev) !important; border-color: var(--cur-border) !important; }
  .ui-chart.loading::before, .ui-thumbnail.loading::before { color: var(--cur-fg-muted) !important; }
  /* GEE's chart pop-out (a bigger chart in its own window, with exports): a 24px ghost icon button at the
     card's top right (DS ChartNext "Open in a new window") */
  .ui-chart { position: relative; }
  .ui-chart .pop-out-icon {
    position: absolute !important; top: 6px !important; right: 6px !important; left: auto !important; z-index: 2;
    width: 24px !important; height: 24px !important; margin: 0 !important; padding: 0 !important;
    border-radius: 6px; background: none !important; filter: none !important; opacity: 1 !important;
    color: var(--cur-fg-muted); cursor: pointer; box-sizing: border-box;
  }
  .ui-chart .pop-out-icon::before {
    content: ''; position: absolute; inset: 0; background-color: currentColor; ${maskCss('maximize-2', '14px')}
  }
  .ui-chart .pop-out-icon:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg); }
  .ui-chart .pop-out-icon:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  /* the expanded chart (openChartModal): a modal over the workspace, never a new window */
  .cur-chart-modal { position: fixed; inset: 0; z-index: 1000100; /* above the map's overview (1000001) */ display: grid; place-items: center; }
  .cur-chart-modal::before { content: ''; position: absolute; inset: 0; background: #000; opacity: var(--cur-scrim); }
  .cur-cm-card {
    position: relative; display: flex; flex-direction: column; box-sizing: border-box;
    width: min(1200px, calc(100vw - 80px)); height: min(760px, calc(100vh - 56px));
    background: var(--cur-dialog-bg); backdrop-filter: blur(14px) saturate(1.2);
    border: 1px solid var(--cur-border); border-radius: 12px; box-shadow: var(--cur-shadow-lg);
    overflow: hidden; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg); animation: cur-pop .14s ease-out;
  }
  .cur-cm-head { height: 48px; flex: none; display: flex; align-items: center; gap: 4px; padding: 0 10px 0 16px; border-bottom: 1px solid var(--cur-hairline); }
  .cur-cm-head h2 { flex: 1; min-width: 0; margin: 0; font: 600 14px/20px var(--cur-font-ui); color: var(--cur-fg-strong); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cur-cm-over { margin-right: 4px; font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  .cur-cm-head button {
    all: unset; box-sizing: border-box; height: 28px; padding: 0 8px; border-radius: 6px; cursor: pointer;
    display: inline-flex; align-items: center; gap: 6px; color: var(--cur-fg-muted); font: 500 12px/16px var(--cur-font-ui);
  }
  .cur-cm-head button::before { content: ''; width: 14px; height: 14px; flex: none; background: currentColor; ${maskCss('download', '14px')} }
  .cur-cm-head button.cur-cm-close { width: 28px; padding: 0; justify-content: center; }
  .cur-cm-head button.cur-cm-close::before { width: 16px; height: 16px; ${maskCss('x', '16px')} }
  .cur-cm-head button:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-cm-head button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  .cur-cm-zico { width: 16px; height: 16px; margin-right: 6px; flex: none; background: var(--cur-fg-muted); ${maskCss('a-large-small', '16px')} }
  .cur-cm-zoom { display: inline-flex; align-items: center; height: 28px; box-sizing: border-box; border: 1px solid var(--cur-border); border-radius: 6px; margin-right: 2px; }
  .cur-cm-head .cur-cm-zoom button { width: 26px; height: 26px; padding: 0; justify-content: center; border-radius: 5px; }
  .cur-cm-head .cur-cm-zoom button::before { width: 14px; height: 14px; ${maskCss('minus', '14px')} }
  .cur-cm-head .cur-cm-zoom button[data-z="1"]::before { ${maskCss('plus', '14px')} }
  .cur-cm-head .cur-cm-zoom button.cur-cm-zv { width: auto; min-width: 44px; padding: 0 4px; border-radius: 0; color: var(--cur-fg);
    border-left: 1px solid var(--cur-border); border-right: 1px solid var(--cur-border); font: 500 12px/16px var(--cur-font-ui); font-variant-numeric: tabular-nums; }
  .cur-cm-head .cur-cm-zoom button.cur-cm-zv::before { content: none; }
  .cur-cm-head .cur-cm-zoom button:disabled { opacity: .4; cursor: default; background: none; }
  .cur-cm-sep { width: 1px; height: 16px; margin: 0 6px; background: var(--cur-hairline); }
  /* Cancel N tasks? (confirmTaskCancel; DS TaskList): the dialog anatomy, the safe button focused */
  /* the project picker's body (syncProjectDialog; DS ProjectDialog): ee-dialog in the light DOM */
  ee-dialog[cur-project] .project-selector-dialog { padding: 16px; display: block; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); }
  ee-dialog[cur-project] .project-selector-dialog > p.description { margin: 0 0 16px !important; padding: 0 !important; font: 400 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  ee-dialog[cur-project] .cur-pp-label { margin: 0 0 6px; font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  ee-dialog[cur-project] ee-mwc-project-selector { display: block; width: 100%; }
  /* the task configuration dialog's light children (syncTaskConfig): GEE's key handlers would take a slot in the form's gap */
  body > [cur-tc] > iron-a11y-keys { display: none !important; }
  .cur-confirm { position: fixed; inset: 0; z-index: 1000100; display: grid; place-items: center; }
  .cur-confirm::before { content: ''; position: absolute; inset: 0; background: #000; opacity: var(--cur-scrim); }
  .cur-cf-card {
    position: relative; width: min(440px, calc(100vw - 32px)); box-sizing: border-box; display: flex; flex-direction: column;
    background: var(--cur-dialog-bg); backdrop-filter: blur(14px) saturate(1.2); border: 1px solid var(--cur-border); border-radius: 12px;
    box-shadow: var(--cur-shadow-lg); overflow: hidden; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); animation: cur-pop .14s ease-out;
  }
  .cur-cf-head { height: 48px; flex: none; display: flex; align-items: center; gap: 10px; padding: 0 10px 0 16px; border-bottom: 1px solid var(--cur-hairline); }
  .cur-cf-tile { width: 28px; height: 28px; flex: none; border-radius: 8px; display: grid; place-items: center; background: color-mix(in srgb, var(--cur-error) 14%, transparent); }
  .cur-cf-tile::before { content: ''; width: 16px; height: 16px; background: var(--cur-error); ${maskCss('circle-slash', '16px')} }
  .cur-cf-head h2 { flex: 1; min-width: 0; margin: 0; font: 600 14px/20px var(--cur-font-ui); color: var(--cur-fg-strong); }
  .cur-cf-x { all: unset; width: 24px; height: 24px; border-radius: 6px; display: grid; place-items: center; cursor: pointer; color: var(--cur-fg-muted); }
  .cur-cf-x::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('x', '16px')} }
  .cur-cf-x:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-cf-body { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
  .cur-cf-body p { margin: 0; }
  .cur-cf-filter { font-size: 12px; line-height: 16px; color: var(--cur-fg-muted); }
  .cur-cf-list { border: 1px solid var(--cur-border); border-radius: 8px; background: var(--cur-bg-elev); overflow: hidden; }
  .cur-cf-row { height: 28px; display: flex; align-items: center; gap: 8px; padding: 0 10px; font: 500 12px/16px var(--cur-font-ui); }
  .cur-cf-row + .cur-cf-row { border-top: 1px solid var(--cur-border); }
  .cur-cf-row::before { content: ''; width: 14px; height: 14px; flex: none; background: var(--cur-accent); ${maskCss('loader', '14px')} animation: cur-spin 1s linear infinite; }
  .cur-cf-row.is-ready::before { background: var(--cur-fg-muted); ${maskCss('clock', '14px')} animation: none; }
  .cur-cf-row.is-more::before { content: none; }
  .cur-cf-row.is-more { color: var(--cur-fg-muted); font-weight: 400; }
  .cur-cf-name { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cur-cf-kind { flex: none; font-weight: 400; color: var(--cur-fg-muted); }
  .cur-cf-foot { height: 52px; flex: none; display: flex; align-items: center; justify-content: flex-end; gap: 8px; padding: 0 16px; border-top: 1px solid var(--cur-hairline); }
  .cur-cf-foot button { all: unset; box-sizing: border-box; height: 28px; padding: 0 12px; border-radius: 6px; cursor: pointer; font: 500 13px/18px var(--cur-font-ui); color: var(--cur-fg); }
  .cur-cf-foot button:hover { background: var(--cur-bg-hover); }
  .cur-cf-foot button.is-danger { background: var(--cur-danger-strong); color: #fff; }
  .cur-cf-foot button.is-danger:hover { background: var(--cur-danger-strong); filter: brightness(1.08); }
  .cur-cf-foot button:focus-visible, .cur-cf-x:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 2px; }
  .cur-cm-body { flex: 1; min-height: 0; display: flex; padding: 16px 20px 12px; }
  .cur-cm-plot { flex: 1; min-width: 0; height: 100%; }
  /* a chart printed to the Console is a card: hairline border, radius 8, page ground */
  ee-console-log > .ui-chart {
    border: 1px solid var(--cur-border) !important; border-radius: 8px;
    padding: 10px 12px 8px; box-sizing: border-box; overflow: visible; position: relative;
  }
  html body ee-console-log > .ui-chart.ui-widget, html body ee-console-log > .ui-chart.ui-widget[style] { background: var(--cur-bg) !important; }
  ee-console-log > .ui-chart svg rect[fill="#ffffff"], ee-console-log > .ui-chart svg rect[fill="white"] { fill: transparent; }
  ee-console-log > .ui-chart svg text[font-weight="bold"] { font-size: 12px; font-weight: 600; }
  /* ui.SplitPanel wipe (DS ScriptWidgets, map divider): GEE draws its line in two halves (the handle above,
     its ::before below) round a 64px grip (::after). Orbit draws one 2px accent line (the handle, from
     the top, carries it the whole way down with a box-shadow) and the grip is the editor dividers' rounded
     pill with ‹ › either side (WIPE_GRIP), no circle. A soft dark shadow keeps both legible on any imagery. The handle and the grip's box stay
     hit targets: they are what people drag. */
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle.goog-splitpane-handle {
    background: transparent !important; border: 0 !important; overflow: visible !important; margin: 0 !important; box-shadow: none !important;
  }
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle.goog-splitpane-handle::before {
    content: ''; position: absolute; margin: 0 !important; opacity: 1 !important; transform: none !important; pointer-events: auto;
    background: var(--cur-accent) !important; box-shadow: 0 0 4px rgba(0, 0, 0, .55) !important; transition: width .12s, height .12s, margin .12s !important;
  }
  /* GEE's handle is the upper half only: the line spans the whole pane from the handle's top */
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle-horizontal.goog-splitpane-handle-horizontal { height: 100% !important; width: 24px !important; margin-left: -12px !important; cursor: ew-resize; }
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle-horizontal.goog-splitpane-handle-horizontal::before { left: 11px; width: 2px; top: 0; bottom: auto; height: 100%; }
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle-vertical.goog-splitpane-handle-vertical { width: 100% !important; height: 24px !important; margin-top: -12px !important; cursor: ns-resize; }
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle-vertical.goog-splitpane-handle-vertical::before { top: 11px; height: 2px; left: 0; right: auto; width: 100%; }
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle.goog-splitpane-handle::after {
    content: ''; position: absolute; width: 40px; height: 48px; margin: 0 !important; opacity: 1 !important; pointer-events: auto;
    border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: var(--cur-accent) !important;
    -webkit-mask: ${WIPE_GRIP} center / 40px 48px no-repeat; mask: ${WIPE_GRIP} center / 40px 48px no-repeat;
    filter: drop-shadow(0 0 2px rgba(0, 0, 0, .55)); transition: transform .12s !important;
  }
  @media (prefers-reduced-motion: reduce) { .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle::after { transition: none !important; } }
  /* the grip is centred on the line (the handle is 24px wide, the line at its middle) */
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle-horizontal.goog-splitpane-handle-horizontal::after { top: calc(50% - 24px) !important; left: -8px !important; transform: none !important; }
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle-vertical.goog-splitpane-handle-vertical::after { left: calc(50% - 20px) !important; top: -12px !important; transform: rotate(90deg) !important; }
  /* hover / drag: the grip grows to 110% */
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle-horizontal.goog-splitpane-handle-horizontal:is(:hover, :active)::after { transform: scale(1.1) !important; }
  .ui-split-panel.wipe > .goog-splitpane > .goog-splitpane-handle-vertical.goog-splitpane-handle-vertical:is(:hover, :active)::after { transform: rotate(90deg) scale(1.1) !important; }
  /* ui.SplitPanel (plain): the editor's own divider look (one hairline, accent grip on hover) */

  /* date slider = the timeline (DS ScriptWidgets): GEE's Closure time slider places the ruler, the periods
     and the thumb by JS from their widths, so only colours, borders and vertical sizes change here.
     Ruler (labels + track) on top, its ends fading out (it scrolls); then a pager row, ‹ readout ›; then
     the date field, which opens Orbit's calendar (openCalendar) instead of Chrome's picker. */
  .ee-time-slider .goog-timeslider-wrapper {
    /* only the labels row fades at the ends (it scrolls); the track and the thumb are never faded or cut */
    border-color: transparent !important; height: 66px !important;
    -webkit-mask: linear-gradient(90deg, transparent, #000 12px, #000 calc(100% - 12px), transparent) 0 0 / 100% 16px no-repeat, linear-gradient(#000, #000) 0 16px / 100% 100% no-repeat;
    mask: linear-gradient(90deg, transparent, #000 12px, #000 calc(100% - 12px), transparent) 0 0 / 100% 16px no-repeat, linear-gradient(#000, #000) 0 16px / 100% 100% no-repeat;
  }
  /* the ruler is ui.Slider's anatomy (DS ScriptWidgets): a 4px track, the range up to the thumb in the
     accent (a bar the thumb draws, clipped to the range by .inner), the slider's 14px white thumb at the
     middle of the chosen period; the periods are invisible click targets that preview on hover */
  .ee-time-slider .track {
    border: 0 !important; border-radius: 0; height: 16px !important;
    background: linear-gradient(var(--cur-field-border), var(--cur-field-border)) 0 6px / 100% 4px no-repeat !important;
  }
  .ee-time-slider .inner { clip-path: inset(-40px 0 -40px 0); }
  .ee-time-slider .valid-period, .ee-time-slider .valid-period-selected { background: transparent !important; box-shadow: none !important; cursor: pointer; }
  .ee-time-slider .valid-period:hover, .ee-time-slider .valid-period-selected:hover {
    background: linear-gradient(var(--cur-field-border-hover), var(--cur-field-border-hover)) 0 50% / 100% 4px no-repeat !important;
  }
  .ee-time-slider .goog-timeslider-value-thumb {
    background: transparent !important; color: transparent !important; border: 0 !important; box-shadow: none !important;
    box-sizing: border-box; cursor: grab; overflow: visible !important;
  }
  .ee-time-slider .goog-timeslider-value-thumb::before {
    content: ''; position: absolute; right: 50%; top: calc(50% - 2px); width: 4000px; height: 4px; border-radius: 4px 0 0 4px;
    background: var(--cur-accent); pointer-events: none;
  }
  .ee-time-slider .goog-timeslider-value-thumb::after {
    content: ''; position: absolute; left: calc(50% - 7px); top: calc(50% - 7px); width: 14px; height: 14px; border-radius: 50%;
    background: #fff; pointer-events: none; transition: box-shadow .12s;
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--cur-accent) 35%, transparent), 0 1px 3px rgba(0,0,0,.5);
  }
  .ee-time-slider .goog-timeslider-value-thumb:is(:hover, :active)::after { box-shadow: 0 0 0 5px color-mix(in srgb, var(--cur-accent) 35%, transparent), 0 1px 3px rgba(0,0,0,.5); }
  .ee-time-slider .goog-timeslider-value-thumb:active { cursor: grabbing; }
  @media (prefers-reduced-motion: reduce) { .ee-time-slider .goog-timeslider-value-thumb::after { transition: none; } }
  .ee-time-slider .date-label { color: var(--cur-fg-muted) !important; font: 500 11px/12px var(--cur-font-ui) !important; font-variant-numeric: tabular-nums; border-left-color: transparent !important; border-left-width: 0 !important; padding-left: 0 !important; }
  .ee-time-slider .date-label.major-label { color: var(--cur-fg-strong) !important; font-weight: 700 !important; top: 0 !important; }
  /* the chosen period's label in the accent; a readout that only repeats it ("2012") is hidden (its row stays: ‹ ›) */
  .ee-time-slider .date-label.cur-sel { color: var(--cur-accent) !important; font-weight: 700 !important; }
  .ee-time-slider .readout.cur-same { visibility: hidden; }
  /* pager row: ‹ readout ›, the readout centred between GEE's scroll buttons */
  .ee-time-slider .scroll-button-left, .ee-time-slider .scroll-button-right { top: 42px !important; height: 24px !important; }
  .ee-time-slider .scroll-button-left .jfk-button, .ee-time-slider .scroll-button-right .jfk-button {
    width: 24px !important; height: 24px !important; min-width: 0 !important; padding: 0 !important; margin: 0 !important; box-sizing: border-box;
    border: 0 !important; border-radius: 6px !important; background: transparent !important; box-shadow: none !important;
    color: transparent !important; font-size: 0 !important; display: inline-grid !important; place-items: center; cursor: pointer;
  }
  .ee-time-slider .scroll-button-left .jfk-button::before, .ee-time-slider .scroll-button-right .jfk-button::before {
    content: ''; width: 14px; height: 14px; background: var(--cur-fg-muted);
  }
  .ee-time-slider .scroll-button-left .jfk-button::before { ${maskCss('chevron-left', '14px')} }
  .ee-time-slider .scroll-button-right .jfk-button::before { ${maskCss('chevron', '14px')} }
  .ee-time-slider .scroll-button-left .jfk-button:hover, .ee-time-slider .scroll-button-right .jfk-button:hover { background: var(--cur-bg-hover) !important; }
  .ee-time-slider .scroll-button-left .jfk-button:hover::before, .ee-time-slider .scroll-button-right .jfk-button:hover::before { background: var(--cur-fg-strong); }
  .ee-time-slider .details { flex-direction: column; align-items: stretch; gap: 8px; margin-top: -24px; position: relative; }
  .ee-time-slider .readout {
    height: 24px; padding: 0 28px; box-sizing: border-box; text-align: center !important; width: auto !important; margin: 0 !important;
    color: var(--cur-fg-strong) !important; font: 600 13px/24px var(--cur-font-ui) !important; font-variant-numeric: tabular-nums; letter-spacing: -.01em;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none;
  }
  /* the date field: the value in mono, a calendar button at its right (the native indicator, recoloured) */
  .ee-time-slider .details input {
    align-self: flex-start; width: 148px; height: 28px; box-sizing: border-box; padding: 0 4px 0 10px; border-radius: 6px; margin: 0 !important;
    border: 1px solid var(--cur-field-border) !important; background: var(--cur-field-bg) !important; color: var(--cur-fg-strong) !important;
    font: 500 13px var(--cur-font-ui) !important; font-variant-numeric: tabular-nums; outline: none; cursor: pointer;
  }
  .ee-time-slider .details input:hover { border-color: var(--cur-field-border-hover) !important; }
  .ee-time-slider .details input:focus, .ee-time-slider .details input[cur-cal-open] { border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px var(--cur-accent-soft); }
  .ee-time-slider .details input::-webkit-calendar-picker-indicator {
    width: 16px; height: 16px; padding: 3px; border-radius: 4px; cursor: pointer; background: var(--cur-fg-muted); ${maskCss('calendar', '14px')}
  }
  .ee-time-slider .details input:hover::-webkit-calendar-picker-indicator { background: var(--cur-fg-strong); }

  /* charts drawn by Google Visualization (SVG) */
  /* only Google Charts' default colours are remapped, user-set series colours survive */
  .ui-chart svg rect[fill="#ffffff"], .ui-chart svg rect[fill="white"] { fill: transparent; }
  .ui-chart svg rect[fill="#cccccc"] { fill: var(--cur-bg-active); }
  .ui-chart svg rect[fill="#ebebeb"] { fill: var(--cur-bg-elev); }
  .ui-chart svg rect[fill="#333333"] { fill: var(--cur-bracket); }
  .ui-chart svg text[fill="#222222"], .ui-chart svg text[fill="#000000"] { fill: var(--cur-fg); }
  .ui-chart svg text[fill="#444444"], .ui-chart svg text[fill="#5c5c5c"], .ui-chart svg text[fill="#757575"] { fill: var(--cur-fg-muted); }
  .ui-chart svg path[stroke="#ffffff"] { stroke: var(--cur-bg-elev); }
  /* tables (ui.Chart of type Table = Google Visualization Table; DS ScriptWidgets "Table"): a chart card
     (like ChartNext): a 36px head ("TABLE · 14 ROWS", a .cur-table-head hookTable adds) with the expand button, which
     opens Orbit's chart modal; then the overline column header (sticky in its scroller), 32px rows split by
     hairlines, numbers in mono, hover and selection rows, sort chevrons, and the pager as the footer.
     Nothing here may give the table's container a fixed or clipped box: Google sizes the table from its
     container when it draws (an overflow: hidden container shrank it to the header). */
  .ui-chart.table, html body ee-console-log > .ui-chart.table {
    position: relative; display: block; padding: 0 !important; height: auto !important; border: 0 !important;
    border-radius: 8px;
  }
  .ui-chart.table::after { content: ''; position: absolute; inset: 0; z-index: 3; pointer-events: none; border: 1px solid var(--cur-border); border-radius: 8px; }
  /* the head is a real element hookTable puts in after Google has drawn (a pseudo-element or padding on the
     card while it draws makes Google size the table too short) */
  .ui-chart.table > .cur-table-head {
    height: 36px; padding: 0 40px 0 12px; box-sizing: border-box; pointer-events: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    font: 600 11px/36px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted);
  }
  /* Google sizes the table from its container when it draws, which is unreliable here (rows stretched,
     or only the header): the table takes its content's height instead, and long tables scroll inside the
     card under the sticky header */
  .ui-chart.table .google-visualization-table { height: auto !important; max-height: none !important; }
  .ui-chart.table .google-visualization-table > div:first-child { height: auto !important; max-height: 480px !important; }
  .ui-chart.table .google-visualization-table-table { height: auto !important; }
  /* in the chart modal the table fills the body and scrolls under its sticky header */
  .cur-chart-modal.is-table .google-visualization-table, .cur-chart-modal.is-table .google-visualization-table > div:first-child { height: 100% !important; max-height: 100% !important; }
  .cur-chart-modal.is-table .google-visualization-table-table { height: auto !important; }
  .cur-chart-modal.is-table .cur-cm-plot { overflow: hidden; }
  .ui-chart.table .google-visualization-table { clip-path: inset(0 round 0 0 7px 7px); }
  .ui-chart.table th.chart-table-header { box-shadow: inset 0 1px 0 var(--cur-border); }
  .google-visualization-table { font-family: var(--cur-font-ui) !important; }
  .google-visualization-table-table { background: transparent !important; color: var(--cur-fg) !important; border: 0 !important; border-collapse: separate !important; border-spacing: 0; font: 400 13px var(--cur-font-ui) !important; }
  .google-visualization-table-tr-head, .google-visualization-table-th, :is(.ui-chart, .cur-cm-plot) th.chart-table-header {
    background: var(--cur-bg-elev) !important; background-image: none !important; color: var(--cur-fg-muted) !important;
  }
  .google-visualization-table-th, :is(.ui-chart, .cur-cm-plot) th.chart-table-header {
    position: sticky; top: 0; z-index: 1; height: 32px; padding: 0 12px !important; box-sizing: border-box; text-align: left;
    border: 0 !important; border-bottom: 1px solid var(--cur-border) !important;
    font: 600 11px/1 var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; cursor: pointer;
  }
  :is(.ui-chart, .cur-cm-plot) th.chart-table-header:hover { color: var(--cur-fg) !important; }
  .google-visualization-table-th.google-visualization-table-type-number, :is(.ui-chart, .cur-cm-plot) th.chart-table-header.google-visualization-table-type-number { text-align: right !important; }
  :is(.ui-chart, .cur-cm-plot) th.chart-table-header:not(.google-visualization-table-type-number) { text-align: left !important; }
  .google-visualization-table-sortind { display: inline-block !important; float: none !important; position: static !important; width: 12px !important; height: 12px !important; margin: -2px 0 0 4px !important; padding: 0 !important; vertical-align: middle !important; background-image: none; color: transparent !important; font-size: 0 !important; }
  th.unsorted:hover .google-visualization-table-sortind { background: var(--cur-fg-subtle); ${maskCss('chevron-down', '12px')} }
  :is(.ui-chart, .cur-cm-plot) th.chart-table-header { vertical-align: middle !important; line-height: 1 !important; }
  th.sort-ascending, th.sort-descending { color: var(--cur-fg) !important; }
  th.sort-ascending .google-visualization-table-sortind { background: var(--cur-accent); ${maskCss('chevron-up', '12px')} }
  th.sort-descending .google-visualization-table-sortind { background: var(--cur-accent); ${maskCss('chevron-down', '12px')} }
  .google-visualization-table-tr-even, .google-visualization-table-tr-odd { background: transparent !important; }
  .google-visualization-table-td {
    height: 32px; padding: 0 12px !important; box-sizing: border-box; white-space: nowrap;
    border: 0 !important; border-bottom: 1px solid var(--cur-border) !important; color: var(--cur-fg) !important;
  }
  .google-visualization-table-table tr:last-child .google-visualization-table-td { border-bottom: 0 !important; }
  .google-visualization-table-td.google-visualization-table-type-number {
    text-align: right; font: 400 13px var(--cur-font-ui) !important; font-variant-numeric: tabular-nums;
  }
  .google-visualization-table-tr-over td { background: var(--cur-bg-hover) !important; }
  .google-visualization-table-tr-sel td { background: var(--cur-accent-soft) !important; }
  .google-visualization-table-tr-sel td:first-child { box-shadow: inset 2px 0 0 var(--cur-accent); }
  /* pager: ‹ › ghost icon buttons, page numbers as pills */
  .google-visualization-table-div-page {
    background: transparent !important; background-image: none !important; border: 0 !important; border-top: 1px solid var(--cur-border) !important;
    padding: 6px 8px !important; display: flex; align-items: center; gap: 2px; font: 400 12px var(--cur-font-ui) !important; color: var(--cur-fg-muted);
  }
  .google-visualization-table-div-page:not(:has(.goog-custom-button:not(.goog-custom-button-disabled))) { display: none; }
  .google-visualization-table-div-page .goog-custom-button,
  .google-visualization-table-div-page .goog-custom-button-outer-box, .google-visualization-table-div-page .goog-custom-button-inner-box {
    background: none !important; border: 0 !important; box-shadow: none !important; margin: 0 !important; padding: 0 !important;
  }
  .google-visualization-table-div-page .goog-custom-button-outer-box, .google-visualization-table-div-page .goog-custom-button-inner-box {
    display: grid !important; place-items: center; width: 100%; height: 100%; line-height: 0 !important; vertical-align: top !important; top: 0 !important;
  }
  .google-visualization-table-div-page .goog-custom-button {
    min-width: 24px; height: 24px; vertical-align: top !important; border-radius: 6px !important; display: inline-grid !important; place-items: center; cursor: pointer;
    color: var(--cur-fg-muted) !important; font: 500 12px/24px var(--cur-font-ui) !important; font-variant-numeric: tabular-nums;
  }
  .google-visualization-table-div-page .goog-custom-button:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; }
  .google-visualization-table-div-page .goog-custom-button-checked, .google-visualization-table-div-page .goog-custom-button-active {
    background: var(--cur-accent-soft) !important; color: var(--cur-accent) !important;
  }
  .google-visualization-table-div-page .goog-custom-button-disabled { opacity: .45; cursor: default; }
  .google-visualization-table-div-page .goog-custom-button-collapse-left { order: 2; } /* ‹ 1 2 3 › */
  .google-visualization-table-page-numbers { order: 1; display: flex; gap: 2px; }
  .google-visualization-table-page-number {
    min-width: 24px; height: 24px; padding: 0 6px !important; box-sizing: border-box; border-radius: 6px !important; display: inline-grid; place-items: center;
    background: none !important; border: 0 !important; box-shadow: none !important; text-decoration: none !important;
    color: var(--cur-fg-muted) !important; font: 500 12px/24px var(--cur-font-ui) !important; font-variant-numeric: tabular-nums;
  }
  .google-visualization-table-page-number:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; }
  .google-visualization-table-page-number.current { background: var(--cur-accent-soft) !important; color: var(--cur-accent) !important; }
  .google-visualization-table-page-prev, .google-visualization-table-page-next {
    display: block; width: 14px; height: 14px; margin: 0 !important; background: currentColor !important; border: 0 !important;
  }
  .google-visualization-table-page-prev { ${maskCss('chevron-left', '14px')} }
  .google-visualization-table-page-next { ${maskCss('chevron', '14px')} }
  .google-visualization-tooltip { background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important; border-color: var(--cur-border-strong) !important; }
  /* Orbit chart look (DS Chart): HTML tooltips as an Orbit card, titles at 600 */
  .google-visualization-tooltip {
    border: 1px solid var(--cur-hairline) !important; border-radius: 8px !important; box-shadow: var(--cur-shadow) !important;
    padding: 8px 10px !important; font: 400 12px/18px var(--cur-font-ui) !important;
  }
  .google-visualization-tooltip-item-list { margin: 0 !important; padding: 0 !important; }
  .google-visualization-tooltip-item { margin: 0 !important; padding: 1px 0 !important; font: 400 12px/18px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  .google-visualization-tooltip-item span { font: 400 12px/18px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  .google-visualization-tooltip-item span[style*="bold"] { font: 400 12px/18px var(--cur-font-code) !important; color: var(--cur-fg) !important; }
  .google-visualization-tooltip-item:first-child span, .google-visualization-tooltip-item:first-child span[style*="bold"] {
    font: 600 12px/18px var(--cur-font-ui) !important; color: var(--cur-fg) !important;
  }
  .google-visualization-tooltip-square { width: 8px !important; height: 8px !important; border-radius: 50% !important; margin-right: 6px !important; }
  .ui-chart svg text[font-weight="bold"] { font-weight: 600; }
  /* charts drawn with ECharts (DS ChartNext): the tooltip card's rows */
  .cur-ech { position: relative; }
  /* a printed chart's card: 248px of plot (DS Chart), unless the script set a height */
  ee-console-log > .ui-chart:not([style*="height"]) { height: 268px; }
  .cur-ech svg text { font-family: var(--cur-font-ui); }
  .cur-ech-tip { font: 400 12px/18px var(--cur-font-ui); color: var(--cur-fg-muted); min-width: 120px; zoom: var(--cur-chart-k, 1); }
  .cur-ech-tip__h { font-weight: 600; color: var(--cur-fg); margin-bottom: 2px; }
  .cur-ech-tip__r { display: flex; align-items: center; gap: 6px; }
  .cur-ech-tip__r i { width: 8px; height: 8px; border-radius: 50%; flex: none; }
  .cur-ech-tip__r b { margin-left: auto; padding-left: 12px; font: 400 12px/18px var(--cur-font-code); color: var(--cur-fg); }

  /* ---------- map chrome (tiles are left untouched) ---------- */
  .map-control-list .inner, .map-control-list .title, .map-control-list .layers-list {
    background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important;
  }
  .map-control-list .title { border-color: var(--cur-border) !important; }
  .map-control-list.expanded .title, .map-control-list:hover .title { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; }
  .map-control-list .layer { color: var(--cur-fg); }
  .map-control-list .layer:hover { background: var(--cur-bg-hover) !important; }
  .map-control-list .layer .summary { color: var(--cur-success) !important; }
  .map-control-list .layer.error { background: var(--cur-error-soft) !important; }
  .map-control-list .layer .name { color: var(--cur-fg); }
  /* layer checkboxes: GEE shows/hides a sprite <img> inside the box; draw a modern box instead
     (16px, checked = accent-strong under a white check, unchecked = a field-border outline) */
  .map-control-list .map-control-checkbox-outer-wrapper {
    width: 16px !important; height: 16px !important; box-sizing: border-box; position: relative;
    border: 1px solid var(--cur-field-border) !important; border-radius: var(--cur-radius-sm) !important; background: transparent !important;
  }
  .map-control-list .map-control-checkbox-inner-wrapper { border: 0 !important; background: none !important; }
  .map-control-list .map-control-checkbox-img { opacity: 0 !important; }
  .map-control-list .map-control-checkbox-outer-wrapper:has(img:not([style*="display: none"]):not([style*="display:none"])) {
    background: var(--cur-accent-strong) !important; border-color: var(--cur-accent-strong) !important;
  }
  .map-control-list .map-control-checkbox-outer-wrapper:has(img:not([style*="display: none"]):not([style*="display:none"]))::after {
    content: ''; position: absolute; inset: -1px; background: #fff; ${maskCss('check', '12px')}
  }
  .map-control-list .edit-button, .map-control-list .pin-checkbox-icon { filter: invert(.8); }
  .map-control-list .create-button { color: var(--cur-accent) !important; }
  .ee-visualizer, .ee-visualizer .vis-overlay { background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important; }
  .ee-palette .swatch { border-color: var(--cur-border-strong) !important; }
  .map-manager > div { background-color: var(--cur-bg) !important; }
  /* ---------- controls floating on the map: dark glass cards, Lucide icons ---------- */
  html[cur-theme="light"] .ui-root {
    --cur-glass: rgba(255, 255, 255, .80); --cur-kit-bg: rgba(255, 255, 255, .88); --cur-glass-shadow: 0 2px 10px rgba(0, 0, 0, .12), 0 0 0 .5px rgba(0, 0, 0, .06);
  }
  html[cur-theme="classic"] .ui-root {
    --cur-glass: rgba(255, 255, 255, .96); --cur-kit-bg: rgba(255, 255, 255, .98); --cur-glass-shadow: 0 1px 4px rgba(0, 0, 0, .2);
  }
  .ui-root {
    --cur-glass: rgba(24, 24, 24, .95);
    --cur-glass-border: var(--cur-hairline);
    --cur-glass-shadow: 0 2px 8px rgba(0, 0, 0, .35);
    --cur-kit-bg: rgba(26, 26, 26, .97);
    /* one grid for every map control: 38px tiles, 10px from the map edges */
    --cur-tile: 38px;
  }
  /* Google's zoom +/- (switched off by the map kit, which has its own; styled in case it shows) */
  .gm-style .gm-bundled-control .gmnoprint > div {
    width: var(--cur-tile) !important; height: auto !important; box-sizing: border-box; overflow: hidden;
    background: var(--cur-kit-bg) !important; backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid var(--cur-glass-border); border-radius: 10px !important; box-shadow: var(--cur-glass-shadow) !important;
  }
  .gm-style .gm-bundled-control button.gm-control-active { width: 36px !important; height: 36px !important; }
  .gm-style .gm-bundled-control .gmnoprint > div > div { background: var(--cur-border-strong) !important; margin: 0 8px !important; }
  .gm-style button.gm-control-active, .gm-style .gm-fullscreen-control {
    background: transparent !important; color: var(--cur-fg) !important; box-shadow: none !important; place-items: center;
  }
  /* centre the icon, but never un-hide a control Google hides inline (fullscreenControl: false) */
  .gm-style button.gm-control-active:not([style*="display: none"]) { display: grid !important; }
  .gm-style button.gm-control-active > img { display: none !important; }
  .gm-style button.gm-control-active::before {
    content: ''; width: 18px; height: 18px; background: currentColor; ${maskCss('plus', '18px')}
  }
  .gm-style .gm-bundled-control button.gm-control-active:last-of-type::before { ${maskCss('minus', '18px')} }
  .gm-style button.gm-control-active:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; }
  /* Google's own full screen (switched off by the map kit; styled in case it shows) */
  .gm-style .gm-fullscreen-control {
    background: var(--cur-kit-bg) !important; backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid var(--cur-glass-border) !important; border-radius: 10px !important; box-shadow: var(--cur-glass-shadow) !important;
  }
  .gm-style button.gm-fullscreen-control::before { ${maskCss('maximize', '18px')} }
  .gm-style .gm-fullscreen-control:hover { background: var(--cur-bg-hover) !important; }
  /* map kit, bottom right (placed through the Maps API by setupMapKit): base map, full screen, zoom */
  .gm-style .cur-basemap { margin: 0 10px 10px 0; display: flex; flex-direction: column; gap: 8px; }
  .gm-style .cur-basemap button {
    all: unset; box-sizing: border-box; width: var(--cur-tile); height: var(--cur-tile); display: grid; place-items: center; cursor: pointer;
    border-radius: 10px; background: var(--cur-kit-bg); border: 1px solid var(--cur-glass-border);
    box-shadow: var(--cur-glass-shadow); color: var(--cur-fg); transition: background .12s, color .12s;
  }
  .gm-style .cur-basemap button::before { content: ''; width: 18px; height: 18px; background: currentColor; ${maskCss('map', '18px')} }
  .gm-style .cur-basemap button.cur-kit-fullscreen::before { ${maskCss('maximize', '18px')} }
  .gm-style .cur-basemap button.cur-kit-maps::before { ${maskCss('square-stack', '18px')} }
  .gm-style .cur-basemap button.cur-kit-fullscreen.is-on::before { ${maskCss('minimize', '18px')} }
  .gm-style .cur-basemap button:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  /* pressed: the base map menu is open, or full screen is on */
  .gm-style .cur-basemap button[aria-expanded="true"], .gm-style .cur-basemap button.cur-kit-fullscreen.is-on {
    background: var(--cur-bg-active); color: var(--cur-fg-strong);
  }
  .gm-style .cur-basemap button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  /* map footer: info and scale tiles under the base map; the scale sits in a tile-sized slot and
     grows to the left out of it, so the column does not move */
  .gm-style .cur-basemap .cur-kit-scale-slot { position: relative; width: var(--cur-tile); height: var(--cur-tile); }
  .gm-style .cur-basemap .cur-kit-scale-slot > button { position: absolute; right: 0; bottom: 0; }
  .gm-style .cur-basemap button.cur-kit-info::before { ${maskCss('info', '18px')} }
  /* the distance label sits on the line's middle (an OverlayView in the float pane) */
  .cur-measure-label {
    position: absolute; transform: translate(-50%, -50%); height: 24px; padding: 0 8px; display: inline-flex; align-items: center;
    border-radius: 6px; background: var(--cur-kit-bg); border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow);
    font: 600 12px/16px var(--cur-font-ui); color: var(--cur-fg-strong); white-space: nowrap; pointer-events: none;
    font-variant-numeric: tabular-nums;
  }
  .cur-measure-label:empty { display: none; }
  /* saved views tile and menu (36px rows with a bookmark, delete on hover) */
  .gm-style .cur-basemap button.cur-kit-views::before { ${maskCss('bookmark', '18px')} }
  .cur-views-menu .cur-map-row::before {
    content: ''; position: absolute; left: 10px; top: 10px; width: 16px; height: 16px; background: var(--cur-fg-muted); ${maskCss('bookmark', '16px')}
  }
  .cur-views-menu .cur-map-meta { font-family: var(--cur-font-code); }
  .cur-views-menu .cur-views-empty { padding: 4px 8px 8px 34px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-maps-menu.cur-views-menu .cur-map-new.cur-view-new::before { ${maskCss('bookmark-plus', '16px')} }
  .cur-views-menu .cur-view-name { height: 28px; margin: 4px 0; box-shadow: 0 0 0 3px var(--cur-accent-soft); }
  /* toggle rows (base map menu > Show on map): a 14px checkbox where the icon goes */
  .cur-menu-item.cur-mi-toggle::before {
    left: 9px; top: 7px; width: 14px; height: 14px; box-sizing: border-box; border-radius: 4px; -webkit-mask: none; mask: none;
    background: transparent; border: 1px solid var(--cur-field-border);
  }
  .cur-menu-item.cur-mi-toggle[aria-checked="true"]::before {
    border-color: var(--cur-accent-strong);
    background: var(--cur-accent-strong);
  }
  .cur-menu-item.cur-mi-toggle[aria-checked="true"]::after {
    content: ''; position: absolute; left: 11px; top: 9px; width: 10px; height: 10px; background: #fff; ${maskCss('check', '10px')}
  }
  /* right-click menu on the map: the point's coordinates on top */
  .cur-menu.cur-map-menu { position: fixed; min-width: 264px; }
  .cur-menu .cur-mm-coords { font: 400 11px/14px var(--cur-font-code); letter-spacing: 0; text-transform: none; color: var(--cur-fg-muted); }
  /* coordinates under the cursor: a pill at the bottom centre */
  .cur-coords {
    position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%); z-index: 1000001; height: 28px; box-sizing: border-box;
    display: flex; align-items: center; gap: 6px; padding: 0 4px 0 10px; white-space: nowrap;
    background: var(--cur-kit-bg); border: 1px solid var(--cur-glass-border); border-radius: 8px; box-shadow: var(--cur-glass-shadow);
    backdrop-filter: blur(12px) saturate(1.2);
  }
  .cur-coords:not([data-ready]), .cur-coords.is-off:not(.is-copied) { display: none; }
  .cur-coords button { all: unset; box-sizing: border-box; cursor: pointer; }
  .cur-coords .cur-coords-copy { display: flex; align-items: center; gap: 8px; height: 20px; }
  .cur-coords .cur-coords-copy::before { content: ''; width: 14px; height: 14px; background: var(--cur-fg-muted); ${maskCss('crosshair', '14px')} }
  .cur-coords .cur-coords-text { font: 400 12px/16px var(--cur-font-code); color: var(--cur-fg-strong); font-variant-numeric: tabular-nums; }
  .cur-coords .cur-coords-copy:hover .cur-coords-text { color: var(--cur-accent); }
  .cur-coords .cur-coords-sep { width: 1px; height: 14px; background: var(--cur-border-strong); }
  .cur-coords .cur-coords-fmt {
    height: 20px; padding: 0 6px; border-radius: 4px; font: 600 11px/20px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  .cur-coords .cur-coords-fmt:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .cur-coords button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; border-radius: 4px; }
  .cur-coords.is-copied .cur-coords-copy::before { background: var(--cur-accent); ${maskCss('check', '14px')} }
  .cur-coords.is-copied .cur-coords-text { font-family: var(--cur-font-ui); font-weight: 500; }
  .cur-coords.is-copied .cur-coords-sep, .cur-coords.is-copied .cur-coords-fmt { display: none; }
  .cur-coords.is-copied { padding-right: 12px; }
  /* lat / long grid over the map, under its controls */
  .gm-style > svg.cur-grid { position: absolute; left: 0; top: 0; pointer-events: none; z-index: 0; }
  .cur-grid .cur-grid-line { stroke: var(--cur-fg); stroke-opacity: .18; stroke-width: 1; fill: none; }
  .cur-grid .cur-grid-chip { fill: var(--cur-kit-bg); }
  .cur-grid text { font: 400 10px var(--cur-font-code); fill: var(--cur-fg-muted); }
  /* overview map, bottom left above Google's logo; it sits in .gm-style after the tiles, so the map's
     controls, menus and cards cover it */
  .cur-overview {
    position: absolute; left: 10px; bottom: 30px; z-index: 0; width: 200px; height: 132px; box-sizing: border-box; overflow: hidden;
    border-radius: 10px; border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow); background: var(--cur-kit-bg);
  }
  .cur-overview .cur-overview-map { position: absolute; inset: 0; }
  /* its Google credits stay (Maps terms), on the kit's ground */
  /* the main map below already shows Google's logo and credits: the overview drops its own */
  .cur-overview .gm-style a[href*="maps.google"], .cur-overview .gm-style-cc, .cur-overview .gmnoprint,
  .cur-overview .gm-style > div:not(:first-child) { display: none !important; }
  /* north arrow (decorative, the map never rotates): the first tile of the kit column */
  .gm-style .cur-basemap .cur-north {
    width: var(--cur-tile); height: var(--cur-tile); box-sizing: border-box; pointer-events: none;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
    border-radius: 10px; background: var(--cur-kit-bg); border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow);
  }
  .gm-style .cur-basemap .cur-north span { font: 600 10px/12px var(--cur-font-ui); color: var(--cur-fg-strong); }
  .gm-style .cur-basemap .cur-north::after { content: ''; width: 14px; height: 14px; background: var(--cur-fg-strong); ${maskCss('navigation-2', '14px')} }
  .gm-style .cur-basemap .cur-north.is-off { display: none; }
  /* GEE's edit handles, painted like the measure's vertices (colour from --cur-vtx, set by paintHandles) */
  .gm-style div.cur-vtx {
    box-sizing: border-box !important; width: 11px !important; height: 11px !important;
    border: 2px solid #fff !important; border-radius: 50% !important;
    background-color: var(--cur-vtx) !important;
  }
  /* the kit's zoom: one card, + and − (36px) with a hairline */
  .gm-style .cur-basemap .cur-kit-zoom {
    width: var(--cur-tile); box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden;
    border-radius: 10px; background: var(--cur-kit-bg); border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow);
  }
  .gm-style .cur-basemap .cur-kit-zoom button { width: 36px; height: 36px; border: 0; border-radius: 0; box-shadow: none; background: transparent; }
  .gm-style .cur-basemap .cur-kit-zoom button:hover { background: var(--cur-bg-hover); }
  .gm-style .cur-basemap .cur-kit-zoom button.cur-kit-zoom-in::before { ${maskCss('plus', '18px')} }
  .gm-style .cur-basemap .cur-kit-zoom button.cur-kit-zoom-out::before { ${maskCss('minus', '18px')} }
  .gm-style .cur-basemap .cur-kit-zoom-sep { height: 1px; margin: 0 8px; background: var(--cur-border-strong); }
  /* labels on the map: geometry names (dot in the geometry's colour) and FeatureCollection values */
  .cur-map-labels { position: absolute; left: 0; top: 0; pointer-events: none; }
  .cur-map-label {
    position: absolute; transform: translateY(-50%); display: flex; align-items: center; gap: 6px; white-space: nowrap;
    font: 600 12px/16px var(--cur-font-ui); color: var(--cur-fg-strong);
    text-shadow: 0 0 2px var(--cur-bg), 0 0 2px var(--cur-bg), 0 1px 3px var(--cur-bg);
  }
  .cur-map-label i { width: 8px; height: 8px; border-radius: 999px; flex: none; box-shadow: 0 0 0 1px var(--cur-bg); }
  .cur-map-labels.is-fc .cur-map-label { font: 500 11px/14px var(--cur-font-ui); color: var(--cur-fg); }
  /* Layers card: a tag button on FeatureCollection rows (label features), shown on hover or while on */
  .map-control-list.layer-list .layer > .cur-layer-label {
    all: unset; box-sizing: border-box; flex: none; width: 24px; height: 24px; margin-right: 6px; border-radius: 4px; cursor: pointer;
    display: none; place-items: center; color: var(--cur-fg-muted);
  }
  .map-control-list.layer-list .layer:hover > .cur-layer-label, .map-control-list.layer-list .layer > .cur-layer-label[aria-pressed="true"],
  .map-control-list.layer-list .layer > .cur-layer-label[aria-expanded="true"] { display: grid; }
  .map-control-list.layer-list .layer > .cur-layer-label::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('tag', '14px')} }
  .map-control-list.layer-list .layer > .cur-layer-label:hover { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  .map-control-list.layer-list .layer > .cur-layer-label[aria-pressed="true"] { color: var(--cur-accent); }
  .map-control-list.layer-list .layer > .cur-layer-label[aria-pressed="true"]:hover { background: var(--cur-bg-hover); }
  .map-control-list.layer-list .layer > .cur-layer-label:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  .cur-menu.cur-label-menu { position: fixed; min-width: 220px; }
  /* go to / centre here: an accent ring that fades */
  .cur-map-pulse {
    position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 999px; background: var(--cur-accent);
    border: 2px solid #fff; box-sizing: border-box; pointer-events: none; animation: cur-pulse 2.6s ease-out forwards;
  }
  @keyframes cur-pulse {
    0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--cur-accent) 60%, transparent); }
    60% { box-shadow: 0 0 0 18px color-mix(in srgb, var(--cur-accent) 0%, transparent); opacity: 1; }
    100% { box-shadow: 0 0 0 18px transparent; opacity: 0; }
  }
  /* a path's running total sits beside its end */
  .cur-measure-label.is-end { transform: translate(12px, -50%); }
  .cur-measure-label.is-end.is-left { transform: translate(calc(-100% - 12px), -50%); }
  /* status pill at the top centre, like GEE's drawing status: what to click, and an × to stop */
  .cur-measure-pill {
    position: absolute; left: 50%; top: 10px; transform: translateX(-50%); z-index: 1000002; height: 38px; box-sizing: border-box;
    display: flex; align-items: center; gap: 10px; padding: 0 6px 0 14px; white-space: nowrap;
    background: var(--cur-kit-bg); border: 1px solid var(--cur-glass-border); border-radius: 10px; box-shadow: var(--cur-glass-shadow);
    backdrop-filter: blur(12px) saturate(1.2);
  }
  .cur-measure-pill .cur-mp-dot { width: 8px; height: 8px; border-radius: 999px; background: var(--cur-accent); box-shadow: 0 0 0 4px var(--cur-accent-soft); }
  .cur-measure-pill .cur-mp-title { font: 500 13px/18px var(--cur-font-ui); color: var(--cur-fg-strong); }
  .cur-measure-pill .cur-mp-hint { font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-measure-pill .cur-mp-sep { width: 1px; height: 18px; background: var(--cur-border-strong); }
  .cur-measure-pill button {
    all: unset; box-sizing: border-box; width: 26px; height: 26px; display: grid; place-items: center; border-radius: 6px; cursor: pointer; color: var(--cur-fg);
  }
  .cur-measure-pill .cur-mp-close::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('x', '16px')} }
  .cur-measure-pill button:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .cur-measure-pill button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  /* Timelapse (setupTimelapse; DS Timelapse): the palette's solo button, the size chip, the settings card, the player */
  .cur-palette .cur-pal-solo[aria-pressed="true"] { color: var(--cur-accent); background: var(--cur-accent-soft); }
  .cur-tl-size {
    position: absolute; transform: translate(6px, 6px); height: 24px; box-sizing: border-box; padding: 0 8px; white-space: nowrap; pointer-events: none;
    display: flex; align-items: center; border-radius: 999px; font: 500 12px/16px var(--cur-font-ui); font-variant-numeric: tabular-nums; color: var(--cur-fg-strong);
    background: var(--cur-kit-bg); border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow); backdrop-filter: blur(12px) saturate(1.2);
  }
  .cur-tl-size[hidden] { display: none; }
  .cur-tl-panel {
    position: absolute; right: 58px; top: 10px; z-index: 1000003; width: min(320px, calc(100% - 68px)); max-height: calc(100% - 20px); box-sizing: border-box;
    display: flex; flex-direction: column; overflow: hidden; border-radius: 10px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg);
    background: var(--cur-glass); backdrop-filter: blur(12px) saturate(1.2); border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow);
    animation: cur-pop .14s ease-out;
  }
  .cur-tl-head { height: 36px; flex: none; display: flex; align-items: center; gap: 8px; padding: 0 6px 0 8px; border-bottom: 1px solid var(--cur-hairline); }
  .cur-tl-tile { width: 24px; height: 24px; border-radius: 6px; display: grid; place-items: center; background: var(--cur-accent-soft); }
  .cur-tl-tile::before { content: ''; width: 14px; height: 14px; background: var(--cur-accent); ${maskCss('clapperboard', '14px')} }
  .cur-tl-over { flex: 1; font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  .cur-tl-x { all: unset; width: 24px; height: 24px; border-radius: 6px; display: grid; place-items: center; cursor: pointer; color: var(--cur-fg-muted); }
  .cur-tl-x::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('x', '16px')} }
  .cur-tl-x:hover { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-tl-body { flex: 1; min-height: 0; overflow: auto; padding: 4px 12px 12px; overscroll-behavior: contain; }
  .cur-tl-body .cur-ed-sec { margin: 14px 0 6px; }
  .cur-tl-body .cur-ed-row { height: 28px; }
  .cur-tl-area { height: 36px; display: flex; align-items: center; gap: 8px; }
  .cur-tl-area span { flex: 1; min-width: 0; color: var(--cur-fg-muted); font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cur-tl-panel .cur-tl-ghost {
    all: unset; box-sizing: border-box; height: 28px; padding: 0 8px; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
    font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  .cur-tl-panel .cur-tl-ghost[data-act="redraw"] { --i: var(--cur-icon-square-dashed); }
  .cur-tl-panel .cur-tl-ghost:is([data-act="redraw"], .has-i)::before { content: ''; width: 14px; height: 14px; background: currentColor; -webkit-mask: var(--i) center / 14px 14px no-repeat; mask: var(--i) center / 14px 14px no-repeat; }
  .cur-tl-panel .cur-tl-ghost:hover:not(:disabled) { background: var(--cur-bg-hover); color: var(--cur-fg); }
  .cur-tl-panel :is(.cur-tl-ghost, .cur-tl-primary):disabled { opacity: .45; cursor: default; }
  .cur-tl-panel .cur-tl-seg { width: 100%; }
  .cur-tl-panel .cur-ed-row .cur-tl-seg { width: auto; }
  .cur-tl-panel .cur-tl-seg button { flex: 1; display: inline-flex; align-items: center; justify-content: center; }
  .cur-tl-panel .cur-tl-seg button.has-i { min-width: 30px; padding: 0 6px; }
  .cur-tl-panel .cur-tl-seg button.has-i::before { content: ''; width: 14px; height: 14px; background: currentColor; -webkit-mask: var(--i) center / 14px 14px no-repeat; mask: var(--i) center / 14px 14px no-repeat; }
  .cur-tl-unit { color: var(--cur-fg-muted); }
  .cur-tl-field { display: flex; flex-direction: column; gap: 4px; margin-top: 10px; min-width: 0; }
  .cur-tl-field > span { font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-tl-field.is-bare { margin-top: 4px; }
  .cur-tl-field input {
    all: unset; box-sizing: border-box; height: 36px; width: 100%; padding: 0 10px; border-radius: 6px; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg);
    background: var(--cur-field-bg); border: 1px solid var(--cur-field-border);
  }
  .cur-tl-field.is-code input { font-family: var(--cur-font-code); font-size: 12px; }
  .cur-tl-field input::placeholder { color: var(--cur-fg-subtle); }
  .cur-tl-field input:hover { border-color: var(--cur-field-border-hover); }
  .cur-tl-field input:focus { border-color: var(--cur-accent); }
  .cur-tl-panel .cur-tl-select { width: 100%; min-width: 0; height: 36px; line-height: 34px; overflow: hidden; text-overflow: ellipsis; }
  .cur-tl-panel .cur-tl-select::after { top: 10px; }
  .cur-tl-panel .cur-tl-select.is-mini { width: auto; min-width: 0; height: 24px; line-height: 22px; font-size: 12px; padding-right: 24px; }
  .cur-tl-panel .cur-tl-select.is-mini::after { top: 4px; right: 6px; }
  .cur-tl-2, .cur-tl-3 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .cur-tl-3 { grid-template-columns: 1.6fr 1fr 1fr; }
  .cur-tl-hint { margin: 6px 0 0; color: var(--cur-fg-muted); }
  .cur-tl-sum { margin: 4px 0 0; color: var(--cur-fg-muted); font-variant-numeric: tabular-nums; min-height: 16px; }
  .cur-tl-warn {
    flex: none; margin: 0 12px 12px; padding: 8px 10px 8px 32px; position: relative; border-radius: 8px; color: var(--cur-fg);
    background: color-mix(in srgb, var(--cur-warning) 10%, transparent); border: 1px solid color-mix(in srgb, var(--cur-warning) 35%, transparent);
  }
  .cur-tl-warn::before { content: ''; position: absolute; left: 10px; top: 9px; width: 14px; height: 14px; background: var(--cur-warning); ${maskCss('alert', '14px')} }
  .cur-tl-foot { height: 52px; flex: none; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 12px; border-top: 1px solid var(--cur-hairline); }
  .cur-tl-panel .cur-tl-primary {
    all: unset; box-sizing: border-box; height: 28px; padding: 0 12px 0 10px; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
    font: 500 13px/18px var(--cur-font-ui); color: #fff; background: var(--cur-accent-strong);
  }
  .cur-tl-panel .cur-tl-primary::before { content: ''; width: 14px; height: 14px; background: #fff; ${maskCss('play', '14px')} }
  .cur-tl-panel .cur-tl-primary:hover:not(:disabled) { background: var(--cur-accent-strong-hover); }
  .cur-tl-foot.is-busy { justify-content: flex-start; }
  .cur-tl-prog { flex: none; font-variant-numeric: tabular-nums; color: var(--cur-fg-muted); }
  .cur-tl-track { flex: 1; height: 4px; border-radius: 999px; background: var(--cur-ov-12); overflow: hidden; }
  .cur-tl-track i { display: block; height: 100%; background: var(--cur-accent); transition: width .2s; }
  .cur-tl-panel button:focus-visible, .cur-tl-modal button:focus-visible, .cur-tl-scrub:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  .cur-menu.cur-tl-menu { position: fixed; z-index: 1000200; }
  .cur-tl-card { width: min(1100px, calc(100vw - 80px)); height: auto; max-height: calc(100vh - 56px); }
  .cur-tl-modal .cur-cm-head button.is-code::before { ${maskCss('code', '14px')} }
  .cur-tl-modal .cur-cm-head button:disabled { opacity: .45; cursor: default; }
  .cur-tl-enc { font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); font-variant-numeric: tabular-nums; margin-right: 6px; }
  .cur-tl-stage { flex: 1; min-height: 0; display: grid; place-items: center; padding: 16px 16px 8px; }
  .cur-tl-stage canvas { max-width: 100%; max-height: calc(100vh - 56px - 48px - 36px - 40px); width: auto; height: auto; border-radius: 8px; background: var(--cur-bg-elev); display: block; }
  .cur-tl-transport { height: 36px; flex: none; display: flex; align-items: center; gap: 6px; padding: 0 12px 10px; font: 400 12px/16px var(--cur-font-ui); font-variant-numeric: tabular-nums; }
  .cur-tl-transport > button:not(.cur-ed-select) { all: unset; box-sizing: border-box; width: 24px; height: 24px; flex: none; border-radius: 6px; display: grid; place-items: center; cursor: pointer; color: var(--cur-fg-muted); }
  .cur-tl-transport > button:not(.cur-ed-select)::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('chevron-left', '16px')} }
  .cur-tl-transport > button[data-step="1"]::before { ${maskCss('chevron', '16px')} }
  .cur-tl-transport > button.cur-tl-play { width: 28px; height: 28px; color: var(--cur-accent); }
  .cur-tl-transport > button.cur-tl-play::before { ${maskCss('play', '16px')} }
  .cur-tl-transport > button.cur-tl-play.is-playing::before { ${maskCss('pause', '16px')} }
  .cur-tl-transport > button.cur-tl-loop::before { ${maskCss('repeat', '16px')} }
  .cur-tl-transport > button.cur-tl-loop[aria-pressed="true"] { color: var(--cur-accent); background: var(--cur-accent-soft); }
  .cur-tl-transport > button:not(.cur-ed-select):hover { background: var(--cur-bg-hover); }
  .cur-tl-scrub { flex: 1; position: relative; height: 24px; margin: 0 10px; cursor: pointer; touch-action: none; }
  .cur-tl-scrub::before { content: ''; position: absolute; left: 0; right: 0; top: 10px; height: 4px; border-radius: 999px; background: var(--cur-ov-12); }
  .cur-tl-fill { position: absolute; left: 0; top: 10px; height: 4px; border-radius: 999px; background: var(--cur-accent); }
  .cur-tl-ticks i { position: absolute; top: 17px; width: 1px; height: 4px; background: var(--cur-fg-subtle); }
  .cur-tl-thumb { position: absolute; top: 5px; width: 14px; height: 14px; margin-left: -7px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.4), 0 0 0 1px var(--cur-hairline); }
  .cur-tl-now { min-width: 64px; color: var(--cur-fg-strong); font-weight: 500; }
  .cur-tl-count { min-width: 52px; color: var(--cur-fg-muted); }
  .cur-tl-transport .cur-tl-speed { min-width: 0; height: 24px; line-height: 22px; font-size: 12px; padding-right: 24px; }
  .cur-tl-transport .cur-tl-speed::after { top: 4px; right: 6px; }
  @media (max-width: 760px) {
    .cur-tl-modal .cur-cm-head button[data-f] { font-size: 0; gap: 0; width: 28px; padding: 0; justify-content: center; }
  }
  .gm-style .cur-basemap button.cur-kit-scale {
    width: auto; min-width: var(--cur-tile); display: flex; align-items: center; gap: 10px; padding: 0 9px; white-space: nowrap;
  }
  .gm-style .cur-basemap button.cur-kit-scale::before { flex: none; ${maskCss('scale-bar', '18px')} }
  .gm-style .cur-kit-scale .cur-scale-text { font: 500 12px/16px var(--cur-font-ui); }
  .gm-style .cur-kit-scale .cur-scale-bar { height: 8px; border: 2px solid currentColor; border-top: 0; box-sizing: border-box; }
  .gm-style .cur-kit-scale .cur-scale-text, .gm-style .cur-kit-scale .cur-scale-bar { display: none; }
  /* a click opens the tile into the scale (no icon), another closes it */
  .gm-style .cur-basemap button.cur-kit-scale[aria-expanded="true"] { padding: 0 12px; background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  .gm-style .cur-basemap button.cur-kit-scale[aria-expanded="true"]::before { display: none; }
  .gm-style .cur-kit-scale[aria-expanded="true"] .cur-scale-text { display: inline; }
  .gm-style .cur-kit-scale[aria-expanded="true"] .cur-scale-bar { display: block; }
  .gm-style .cur-kit-scale:not([data-ready]) { display: none !important; }
  /* Google's footer strip: shortcuts and scale move into the kit tiles (kept in the DOM, they still
     work); the attribution and Terms stay visible, as the Maps terms require, as a small glass strip.
     cur-cc / cur-cc-row are set by syncMapFooter. */
  .gm-style [cur-cc="shortcuts"], .gm-style [cur-cc="scale"] { display: none !important; }
  .gm-style [cur-cc-row] {
    height: 16px; align-items: center; padding: 0 4px; border-top-left-radius: 6px;
    background: var(--cur-kit-bg); backdrop-filter: blur(12px) saturate(1.2);
  }
  .gm-style [cur-cc-row] .gm-style-cc > div:first-child:not(:last-child) { display: none !important; }
  .gm-style [cur-cc-row] .gm-style-cc, .gm-style [cur-cc-row] .gm-style-cc div, .gm-style [cur-cc-row] .gm-style-cc span,
  .gm-style [cur-cc-row] .gm-style-cc button, .gm-style [cur-cc-row] .gm-style-cc a {
    font-family: var(--cur-font-ui) !important; font-size: 10px !important; color: var(--cur-fg-muted) !important; background: transparent !important;
  }
  .gm-style [cur-cc-row] [cur-cc="terms"] a { color: var(--cur-fg) !important; text-decoration: none !important; }
  .gm-style [cur-cc-row] [cur-cc="terms"] a:hover { text-decoration: underline !important; }
  /* base map menu: 28px rows with the type's icon, check on the current type */
  .cur-menu.cur-basemap-menu { min-width: 220px; animation: cur-pop .14s ease-out; }
  /* Maps list (map kit): 36px rows, name and the map's scripts, rename / close on hover */
  .cur-menu.cur-maps-menu { width: 280px; animation: cur-pop .14s ease-out; }
  .cur-maps-menu .cur-map-row {
    display: flex; align-items: center; gap: 10px; height: 36px; padding: 0 4px 0 34px; border-radius: 4px; cursor: pointer;
    position: relative; outline: none;
  }
  .cur-maps-menu .cur-map-row:hover, .cur-maps-menu .cur-map-row:focus-visible { background: var(--cur-bg-hover); }
  .cur-maps-menu .cur-map-row[aria-checked="true"]::before {
    content: ''; position: absolute; left: 10px; top: 10px; width: 16px; height: 16px; background: var(--cur-accent); ${maskCss('check', '16px')}
  }
  .cur-maps-menu .cur-map-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .cur-maps-menu .cur-map-name { font: 400 13px/16px var(--cur-font-ui); color: var(--cur-fg); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cur-maps-menu .cur-map-row[aria-checked="true"] .cur-map-name { color: var(--cur-fg-strong); }
  .cur-maps-menu .cur-map-meta { font: 400 11px/14px var(--cur-font-ui); color: var(--cur-fg-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cur-maps-menu .cur-map-row button {
    all: unset; box-sizing: border-box; flex: none; width: 24px; height: 24px; border-radius: 4px; display: none; place-items: center;
    cursor: pointer; color: var(--cur-fg-muted);
  }
  .cur-maps-menu .cur-map-row:hover button, .cur-maps-menu .cur-map-row:focus-within button { display: grid; }
  .cur-maps-menu .cur-map-row button::before { content: ''; width: 14px; height: 14px; background: currentColor; -webkit-mask: var(--i) center / 14px 14px no-repeat; mask: var(--i) center / 14px 14px no-repeat; }
  .cur-maps-menu .cur-map-row button:hover { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  .cur-maps-menu .cur-map-rename {
    box-sizing: border-box; width: 100%; height: 24px; padding: 0 6px; border-radius: 4px; outline: none;
    background: var(--cur-field-bg); border: 1px solid var(--cur-accent); color: var(--cur-fg-strong); font: 400 13px/16px var(--cur-font-ui);
  }
  .cur-maps-menu .cur-map-new {
    all: unset; box-sizing: border-box; width: 100%; height: 28px; padding: 0 8px 0 34px; border-radius: 4px; position: relative;
    display: flex; align-items: center; cursor: pointer; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg);
  }
  .cur-maps-menu .cur-map-new:hover, .cur-maps-menu .cur-map-new:focus-visible { background: var(--cur-bg-hover); }
  .cur-maps-menu .cur-map-new::before {
    content: ''; position: absolute; left: 10px; top: 6px; width: 16px; height: 16px; background: var(--cur-fg-muted); ${maskCss('plus', '16px')}
  }
  /* Run prompt: add to this map / replace its layers / new map */
  .cur-menu.cur-run-prompt { width: 320px; padding: 6px; animation: cur-pop .14s ease-out; }
  .cur-run-prompt .cur-rp-title { margin: 0; padding: 6px 8px 4px; font: 600 13px/18px var(--cur-font-ui); color: var(--cur-fg-strong); }
  .cur-run-prompt .cur-rp-note { margin: 0; padding: 0 8px 8px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-run-prompt .cur-rp-note span { color: var(--cur-fg); }
  .cur-run-prompt .cur-rp-option {
    all: unset; box-sizing: border-box; width: 100%; display: flex; align-items: flex-start; gap: 10px; padding: 8px 8px 8px 34px;
    border-radius: 6px; cursor: pointer; position: relative;
  }
  .cur-run-prompt .cur-rp-option::before {
    content: ''; position: absolute; left: 10px; top: 9px; width: 16px; height: 16px; background: var(--cur-fg-muted);
    -webkit-mask: var(--i) center / 16px 16px no-repeat; mask: var(--i) center / 16px 16px no-repeat;
  }
  .cur-run-prompt .cur-rp-option:hover, .cur-run-prompt .cur-rp-option:focus-visible, .cur-run-prompt .cur-rp-option:focus { background: var(--cur-bg-hover); }
  .cur-run-prompt .cur-rp-option:focus::before { background: var(--cur-accent); }
  .cur-run-prompt .cur-rp-text { flex: 1; display: flex; flex-direction: column; }
  .cur-run-prompt .cur-rp-text span:first-child { font: 500 13px/18px var(--cur-font-ui); color: var(--cur-fg-strong); }
  .cur-run-prompt .cur-rp-text span:last-child { font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .cur-run-prompt kbd { font: 400 11px/18px var(--cur-font-code); color: var(--cur-fg-muted); }
  .cur-run-prompt .cur-rp-foot {
    margin: 4px 0 0; padding: 6px 8px 2px; border-top: 1px solid var(--cur-border-strong);
    font: 400 11px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  .cur-menu.cur-basemap-menu .cur-menu-item.is-selected::after { width: 16px; height: 16px; ${maskCss('check', '16px')} }
  /* drawing, re-laid out (positions and looks only; GEE/Google keep all behaviour):
     vertical tool palette on the left, Geometry Imports right below it, and the drawing
     status as a pill at the top centre of the map */
  /* below Orbit's palette, which is 118px tall (3 buttons x 30px, two 9px separators, 8px padding, 2px border) */
  /* the geometry kit (palette + Geometry Imports) sits at the top right and Layers at the top left */
  .gm-style .map-control-list.geometry-editor { left: auto !important; right: 10px !important; top: 125px !important; }
  .gm-style .drawingmanager-message { left: 50% !important; top: 0 !important; transform: translateX(-50%); }
  /* Geometry Imports collapses to an icon (badge added by syncGeoBadges) and expands on hover */
  .gm-style .map-control-list.geometry-editor:not(:hover) {
    width: 38px !important; min-width: 0 !important; max-width: 38px !important; height: 38px !important; overflow: visible !important;
  }
  .gm-style .map-control-list.geometry-editor:not(:hover) > .inner { visibility: hidden; }
  .gm-style .map-control-list.geometry-editor:hover .cur-geo-badge { display: none; }
  /* a kit tile; the icon takes the type and the colour of the geometry being edited (idle: muted shapes) */
  .cur-geo-badge {
    --c: var(--cur-fg-muted);
    position: absolute; left: 0; top: 0; width: 38px; height: 38px; box-sizing: border-box; display: grid; place-items: center;
    border-radius: 10px; background: var(--cur-kit-bg); border: 1px solid var(--cur-glass-border);
    box-shadow: var(--cur-glass-shadow); pointer-events: none;
  }
  .cur-geo-badge::before {
    content: ''; width: 18px; height: 18px; background: var(--c);
    -webkit-mask: var(--cur-geo-icon, var(--cur-icon-shapes)) center / 18px 18px no-repeat;
    mask: var(--cur-geo-icon, var(--cur-icon-shapes)) center / 18px 18px no-repeat;
  }
  .cur-geo-badge[data-type="point"] { --cur-geo-icon: var(--cur-icon-map-pin); }
  .cur-geo-badge[data-type="line"] { --cur-geo-icon: var(--cur-icon-spline); }
  .cur-geo-badge[data-type="polygon"] { --cur-geo-icon: var(--cur-icon-pentagon); }
  .cur-geo-badge[data-type="rectangle"] { --cur-geo-icon: var(--cur-icon-square); }
  /* drawing tools: hand, point, line, polygon, rectangle */
  .ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw):not([style*="display: none"]) {
    display: flex !important; flex-direction: column; align-items: center; width: 38px; padding: 4px 0; box-sizing: border-box;
    border-radius: 10px; background: var(--cur-glass); backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow);
  }
  .ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw) > div { float: none !important; }
  .ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw) button {
    width: 30px !important; height: 30px !important; padding: 0 !important; border-radius: 6px !important;
    background: transparent !important; box-shadow: none !important; color: var(--cur-fg) !important;
    display: grid !important; place-items: center; transition: background .12s, color .12s;
  }
  .ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw) button > span { display: none !important; }
  .ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw) button::before {
    content: ''; width: 16px; height: 16px; background: currentColor;
  }
  ${['hand', 'map-pin', 'spline', 'pentagon', 'square'].map((icon, i) =>
    `.ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw) > div:nth-child(${i + 1}) button::before { ${maskCss(icon, '16px')} }`).join('\n  ')}
  .ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw) button:hover { color: var(--cur-fg-strong) !important; background: var(--cur-bg-hover) !important; }
  /* one active tool at a time (pan included): accent icon on the soft accent ground */
  .ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw) button[aria-checked="true"] {
    color: var(--cur-accent) !important; background: var(--cur-accent-soft) !important; box-shadow: none !important;
  }
  /* GEE's palette stays in the DOM (Orbit's palette clicks its buttons) but out of sight */
  .ui-root .gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw) { visibility: hidden !important; pointer-events: none !important; }
  /* Orbit's palette: two grouped buttons (draw: hand and GEE's drawing tools; measure: distance and
     area). A click opens the group to the right as a flyout card; the button shows the picked icon */
  .ui-root .cur-palette {
    position: absolute; right: 10px; top: 10px; z-index: 2; width: 38px; padding: 4px 0; box-sizing: border-box;
    display: flex; flex-direction: column; align-items: center;
    border-radius: 10px; background: var(--cur-glass); backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow);
  }
  .ui-root .cur-palette[hidden] { display: none; }
  .cur-palette .cur-pal-group { position: relative; }
  .cur-palette button {
    all: unset; box-sizing: border-box; position: relative; width: 30px; height: 30px; border-radius: 6px; cursor: pointer;
    display: grid; place-items: center; color: var(--cur-fg); transition: background .12s, color .12s;
  }
  .cur-palette button::before { content: ''; width: 16px; height: 16px; background: currentColor; -webkit-mask: var(--i) center / 16px 16px no-repeat; mask: var(--i) center / 16px 16px no-repeat; }
  .cur-palette button:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .cur-palette button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  /* the group's button: a corner mark says it opens */
  /* the corner mark points the way the group opens: left, since the palette sits at the map's top right */
  .cur-palette .cur-pal-main::after {
    content: ''; position: absolute; left: 3px; bottom: 3px; width: 4px; height: 4px; background: var(--cur-fg-muted);
    clip-path: polygon(0 0, 100% 100%, 0 100%);
  }
  .cur-palette .cur-pal-main[data-on], .cur-palette .cur-pal-main[aria-pressed="true"],
  .cur-palette .cur-pal-fly button[aria-checked="true"] { color: var(--cur-accent); background: var(--cur-accent-soft); }
  .cur-palette .cur-pal-main[data-on]::after, .cur-palette .cur-pal-main[aria-pressed="true"]::after { background: var(--cur-accent); }
  .cur-palette .cur-pal-main[aria-expanded="true"]:not([data-on]):not([aria-pressed="true"]) { background: var(--cur-bg-active); }
  .cur-palette .cur-pal-sep { width: 22px; height: 1px; margin: 4px 0; background: var(--cur-border-strong); }
  .cur-palette .cur-pal-fly {
    display: none; position: absolute; right: 41px; top: -5px; height: 38px; padding: 0 4px; box-sizing: border-box; align-items: center;
    border-radius: 10px; background: var(--cur-kit-bg); backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid var(--cur-glass-border); box-shadow: var(--cur-glass-shadow); animation: cur-pop .14s ease-out;
  }
  .cur-palette .cur-pal-main[aria-expanded="true"] + .cur-pal-fly { display: flex; }
  .cur-palette .cur-pal-div { width: 1px; height: 18px; margin: 0 4px; background: var(--cur-border-strong); }
  /* GEE "Layers" and "Geometry Imports" cards: 240px glass, 36px header (icon + overline), 36px rows */
  .map-control-list.layer-list, .map-control-list.geometry-editor {
    background: transparent !important; box-shadow: none !important; border: 0 !important;
    width: 240px !important; min-width: 0 !important;
    max-width: none !important; /* GEE collapses Geometry Imports to 110px, which cuts its title */
  }
  .map-control-list.layer-list { right: auto !important; left: 0 !important; margin-left: 10px !important; margin-right: 0 !important; }
  .map-control-list.layer-list > .inner, .map-control-list.geometry-editor > .inner {
    background: var(--cur-glass) !important; backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid var(--cur-glass-border); border-radius: 10px; box-shadow: var(--cur-glass-shadow) !important; overflow: hidden;
  }
  .map-control-list.layer-list .title, .map-control-list.layer-list .layers-list,
  .map-control-list.geometry-editor .title, .map-control-list.geometry-editor .layers-list { background: transparent !important; }
  .map-control-list.layer-list .title, .map-control-list.geometry-editor .title {
    display: flex; align-items: center; width: 100%;
    height: 36px !important; box-sizing: border-box; padding: 0 11px 0 12px !important; text-align: left !important; white-space: nowrap;
    font: 600 11px/35px var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted) !important;
    border: 0 !important; border-bottom: 1px solid var(--cur-border) !important;
  }
  .map-control-list.layer-list .title::before, .map-control-list.geometry-editor .title::before {
    content: ''; display: inline-block; width: 14px; height: 14px; margin-right: 8px; vertical-align: -3px;
    background: var(--cur-fg-muted); ${maskCss('layers', '14px')}
  }
  .map-control-list.geometry-editor .title::before { ${maskCss('shapes', '14px')} }
  /* the Layers card opens and closes with its chevron (button.cur-layers-toggle, added by syncLayersToggle);
     GEE's "Lock layer list window" pin has no use then: hidden, kept in the DOM */
  .map-control-list.layer-list .pin-checkbox-label {
    position: absolute !important; width: 1px; height: 1px; overflow: hidden; opacity: 0; pointer-events: none;
  }
  .map-control-list.layer-list .cur-layers-toggle {
    all: unset; box-sizing: border-box; flex: none; margin: 0 -5px 0 auto; width: 24px; height: 24px; border-radius: 6px;
    display: grid; place-items: center; cursor: pointer; color: var(--cur-fg-muted);
  }
  .map-control-list.layer-list .cur-layers-toggle::before {
    content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('chevron', '14px')} transition: transform .12s ease;
  }
  .map-control-list.layer-list .cur-layers-toggle[aria-expanded="true"]::before { transform: rotate(90deg); }
  .map-control-list.layer-list .cur-layers-toggle:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .map-control-list.layer-list .cur-layers-toggle:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  /* closed: no height, but the rows keep their width, so GEE's opacity sliders (which place their
     thumb from their own width when a layer is added) are not drawn at 0 */
  .map-control-list.layer-list.cur-collapsed .layers-list {
    height: 0 !important; max-height: 0 !important; min-height: 0 !important; padding: 0 !important;
    overflow: hidden !important; visibility: hidden !important; pointer-events: none;
  }
  .map-control-list.layer-list.cur-collapsed .title { border-bottom-color: transparent !important; }
  /* GEE's tile-loading canvas (one bar per layer, at the header's top right) is hidden: loading is
     shown on each row instead (syncLayerLoading, DS LayersCard): a 2px accent glint slides under the
     name and slider while that layer's map or tiles load, fading in after 150 ms */
  .map-control-list.layer-list .tile-monitor { visibility: hidden !important; }
  .map-control-list.layer-list .layers-list > .layer { position: relative; }
  .map-control-list.layer-list .layers-list > .layer[cur-loading]::after {
    content: ''; position: absolute; left: 54px; right: 12px; bottom: 3px; height: 2px; border-radius: 1px; pointer-events: none;
    background: linear-gradient(90deg, transparent, var(--cur-accent), transparent) no-repeat; background-size: 40% 100%;
    animation: cur-row-load 1.1s ease-in-out infinite, cur-row-load-in .2s .15s both;
  }
  @keyframes cur-row-load { from { background-position: -100% 0; } to { background-position: 200% 0; } }
  @keyframes cur-row-load-in { from { opacity: 0; } to { opacity: .85; } }
  @media (prefers-reduced-motion: reduce) {
    .map-control-list.layer-list .layers-list > .layer[cur-loading]::after {
      animation: cur-row-load-in .2s .15s both; background-size: 100% 100%;
      background-image: linear-gradient(90deg, transparent, var(--cur-accent) 30% 70%, transparent);
    }
  }
  /* Layer legends (setupLegends, board page 24): a 16px disclosure chevron before each row's checkbox
     opens the layer's style under the row; the card grows to 280px while a legend is open */
  .map-control-list.layer-list.cur-legends-open { width: 280px !important; }
  .map-control-list.layer-list { transition: width .15s ease; }
  .map-control-list.layer-list .layers-list { max-height: 60vh; overflow-y: auto !important; }
  .map-control-list.layer-list .cur-legends-all {
    all: unset; box-sizing: border-box; flex: none; margin-left: auto; width: 24px; height: 24px; border-radius: 6px;
    display: grid; place-items: center; cursor: pointer; color: var(--cur-fg-muted);
  }
  .map-control-list.layer-list .cur-legends-all[hidden] { display: none; }
  .map-control-list.layer-list .cur-legends-all:not([hidden]) + .cur-layers-toggle { margin-left: 2px; }
  .map-control-list.layer-list .cur-legends-all::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('chevrons-up-down', '14px')} }
  .map-control-list.layer-list .cur-legends-all:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  .map-control-list.layer-list :is(.cur-legends-all, .cur-legend-toggle):focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  .map-control-list.layer-list .layer > .cur-legend-toggle {
    all: unset; box-sizing: border-box; flex: none; width: 16px; height: 16px; margin-right: 6px; border-radius: 4px;
    display: grid; place-items: center; cursor: pointer; color: var(--cur-fg-muted);
  }
  .map-control-list.layer-list .layer > .cur-legend-toggle::before {
    content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('chevron', '14px')} transition: transform .12s ease;
  }
  .map-control-list.layer-list .layer > .cur-legend-toggle[aria-expanded="true"]::before { transform: rotate(90deg); }
  .map-control-list.layer-list .layer > .cur-legend-toggle:hover { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  .map-control-list.layer-list .layers-list > * { flex-shrink: 0 !important; }
  .map-control-list.layer-list .cur-legend {
    align-self: stretch; width: 100%; min-width: 0; box-sizing: border-box; padding: 0 12px 8px 62px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg); cursor: default;
  }
  .map-control-list.layer-list .cur-legend:not(:last-child) { border-bottom: 1px solid var(--cur-border); margin-bottom: 2px; }
  .cur-legend .cur-lg-band, .cur-legend .cur-lg-note { font: 400 11px/14px var(--cur-font-ui); color: var(--cur-fg-muted); margin: 2px 0 4px; }
  .cur-legend .cur-lg-note { display: flex; align-items: center; gap: 6px; margin: 4px 0 2px; }
  .cur-legend .cur-lg-note.has-info::before { content: ''; flex: none; width: 12px; height: 12px; background: currentColor; ${maskCss('info', '12px')} }
  .cur-legend .cur-lg-bar { height: 8px; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--cur-glass-border); }
  .cur-legend .cur-lg-ends { display: flex; justify-content: space-between; margin-top: 3px; font: 400 11px/14px var(--cur-font-code); color: var(--cur-fg-muted); }
  .cur-legend .cur-lg-row { display: flex; align-items: center; gap: 8px; height: 22px; min-width: 0; }
  .cur-legend .cur-lg-class { margin: 0 -4px; padding: 0 4px; border-radius: 4px; }
  .cur-legend .cur-lg-class:hover { background: var(--cur-bg-hover); }
  .cur-legend .cur-lg-sw { flex: none; width: 12px; height: 12px; border-radius: 4px; box-shadow: inset 0 0 0 1px var(--cur-glass-border); }
  .cur-legend .cur-lg-rgb .cur-lg-sw { width: 10px; height: 10px; }
  .cur-legend .cur-lg-sw.is-r { background: #e5484d; }
  .cur-legend .cur-lg-sw.is-g { background: #30a46c; }
  .cur-legend .cur-lg-sw.is-b { background: #3e63dd; }
  .cur-legend .cur-lg-vsw { flex: none; }
  .cur-legend .cur-lg-val { flex: none; min-width: 24px; text-align: right; font: 400 11px/16px var(--cur-font-code); color: var(--cur-fg-muted); }
  .cur-legend .cur-lg-class.is-plain .cur-lg-val { text-align: left; font-size: 12px; color: var(--cur-fg); }
  .cur-legend .cur-lg-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cur-legend .cur-lg-bandname { flex: 1; font: 400 12px/16px var(--cur-font-code); color: var(--cur-fg); }
  .cur-legend .cur-lg-count { flex: none; margin-left: auto; font: 400 11px/16px var(--cur-font-code); color: var(--cur-fg-muted); }
  .cur-legend .cur-lg-more {
    all: unset; box-sizing: border-box; height: 24px; display: inline-flex; align-items: center; cursor: pointer;
    font: 500 12px/16px var(--cur-font-ui); color: var(--cur-accent); border-radius: 4px; padding: 0 4px; margin-left: -4px;
  }
  .cur-legend .cur-lg-more:hover { background: var(--cur-bg-hover); }
  .cur-legend .cur-lg-switch {
    all: unset; box-sizing: border-box; height: 24px; display: flex; align-items: center; gap: 8px; cursor: pointer;
    font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  .cur-legend .cur-lg-switch i { position: relative; flex: none; width: 24px; height: 14px; border-radius: 999px; background: var(--cur-border-strong); transition: background .12s; }
  .cur-legend .cur-lg-switch i::after {
    content: ''; position: absolute; left: 2px; top: 2px; width: 10px; height: 10px; border-radius: 50%; background: var(--cur-thumb); transition: transform .12s;
  }
  .cur-legend .cur-lg-switch[aria-checked="true"] i { background: var(--cur-accent-strong); }
  .cur-legend .cur-lg-switch[aria-checked="true"] i::after { transform: translateX(10px); }
  .cur-legend .cur-lg-pick {
    all: unset; box-sizing: border-box; height: 20px; display: inline-flex; align-items: center; gap: 2px; padding: 0 4px; margin-left: -2px;
    border-radius: 4px; cursor: pointer; font: 400 11px/14px var(--cur-font-ui); color: var(--cur-fg);
  }
  .cur-legend .cur-lg-pick::after { content: ''; width: 12px; height: 12px; background: currentColor; ${maskCss('chevron-down', '12px')} }
  .cur-legend .cur-lg-pick:hover, .cur-legend .cur-lg-pick[aria-expanded="true"] { background: var(--cur-bg-hover); }
  .cur-legend :is(.cur-lg-more, .cur-lg-switch, .cur-lg-pick):focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  .map-control-list.layer-list .layers-list { padding: 2px 0; }
  /* GEE caps rows at max-height: 24px while the card is hovered or expanded, which made it shrink on hover */
  .map-control-list.layer-list .layer {
    max-height: none !important; height: 36px !important; align-items: center; font: 400 13px var(--cur-font-ui); padding-right: 12px !important; box-sizing: border-box;
  }
  /* GEE leaves the name at line-height: normal in a flex row, so the text sat above the checkbox */
  .map-control-list.layer-list .layer .name { line-height: 24px !important; height: 24px; }
  /* a hidden layer (unchecked box) reads muted */
  .map-control-list.layer-list .layer:has(.map-control-checkbox-img):not(:has(.map-control-checkbox-img:not([style*="display: none"]):not([style*="display:none"]))) .name {
    color: var(--cur-fg-muted) !important;
  }
  .map-control-list.layer-list .layer:hover, .map-control-list.geometry-editor .layer:hover { background: var(--cur-bg-hover) !important; }
  /* opacity: 56px, 2px track, accent fill up to a 12px white thumb. The fill is drawn by the thumb
     (a bar to its left, clipped to the slider's width), so it follows the drag with no script. */
  .map-control-list .opacity-slider { width: 56px !important; flex: none; clip-path: inset(-12px 0); }
  .map-control-list .opacity-slider .goog-slider-scale {
    height: 2px !important; border: 0 !important; border-radius: 2px; background: var(--cur-border-strong) !important;
  }
  .map-control-list .opacity-slider .goog-slider-thumb {
    width: 12px !important; height: 12px !important; border: 0 !important; border-radius: 50% !important;
    background: var(--cur-thumb) !important; box-shadow: 0 0 0 1px var(--cur-ov-12), 0 1px 3px rgba(0, 0, 0, .35) !important;
    top: 5px !important; /* centred on the 2px track, which GEE puts at top: 10px */
  }
  .map-control-list .opacity-slider .goog-slider-thumb::before {
    content: ''; position: absolute; right: 100%; top: 5px; width: 56px; height: 2px; border-radius: 2px; background: var(--cur-accent);
  }
  /* GEE "Geometry Imports" list (the open card): dot, name, description, lock, edit */
  /* GEE fixes the card's height for its own 24px rows: let it grow, and keep rows from shrinking */
  .gm-style .map-control-list.geometry-editor:hover, .gm-style .map-control-list.geometry-editor:hover > .inner { height: auto !important; max-height: none !important; }
  .map-control-list.geometry-editor > .inner > *, .map-control-list.geometry-editor .layers-list > .layer { flex-shrink: 0 !important; }
  /* GEE caps its rows and footer at max-height: 24px */
  .map-control-list.geometry-editor .layer, .map-control-list.geometry-editor .create-button { max-height: none !important; }
  /* the header's show-all box is not on the board; visibility lives in the Geometries panel */
  .map-control-list.geometry-editor .title .map-control-checkbox { position: absolute; width: 1px; height: 1px; overflow: hidden; opacity: 0; pointer-events: none; }
  .map-control-list.geometry-editor .layers-list { overflow-x: hidden !important; padding: 4px 0; }
  .map-control-list.geometry-editor .layer {
    display: flex; align-items: center; gap: 8px; height: 36px !important; box-sizing: border-box;
    margin: 0 4px; padding: 0 6px 0 10px !important; width: calc(100% - 8px) !important;
    border-radius: 6px; font: 500 13px/18px var(--cur-font-ui);
  }
  .map-control-list.geometry-editor .layer.selected, .map-control-list.geometry-editor .layer.selected:hover { background: var(--cur-accent-soft) !important; }
  /* visibility is toggled from the Geometries panel (eye); the box stays in the DOM for it */
  .map-control-list.geometry-editor .layer .map-control-checkbox { position: absolute; width: 1px; height: 1px; overflow: hidden; opacity: 0; pointer-events: none; }
  .map-control-list.geometry-editor .layer .swatch { order: 1; }
  .map-control-list.geometry-editor .layer .description {
    order: 2; flex: 1; min-width: 0; display: flex; align-items: baseline; gap: 8px; line-height: 18px !important; margin: 0 !important; padding: 0 !important; height: auto !important; max-height: none !important; align-self: center;
  }
  .map-control-list.geometry-editor .layer .lock-button { order: 3; }
  .map-control-list.geometry-editor .layer .edit-button { order: 4; }
  .map-control-list.geometry-editor .layer .name { color: var(--cur-fg-strong) !important; flex: none; }
  .map-control-list.geometry-editor .layer .summary {
    flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    color: var(--cur-fg-muted) !important; font: 400 12px/16px var(--cur-font-ui);
  }
  .map-control-list.geometry-editor .swatch {
    width: 10px !important; height: 10px !important; border-radius: 50% !important; border: 0 !important; margin: 0 !important; flex: none;
  }
  .map-control-list.geometry-editor .edit-button, .map-control-list.geometry-editor .lock-button {
    flex: none; width: 24px !important; height: 24px !important; margin: 0 !important; cursor: pointer;
    filter: none !important; background-image: none !important; background-color: var(--cur-fg-muted) !important; opacity: 1 !important;
  }
  .map-control-list.geometry-editor .edit-button { ${maskCss('pencil', '14px')} }
  .map-control-list.geometry-editor .lock-button { ${maskCss('lock-open', '14px')} }
  .map-control-list.geometry-editor .lock-button.locked { ${maskCss('lock', '14px')} background-color: var(--cur-warning) !important; }
  .map-control-list.geometry-editor .edit-button:hover, .map-control-list.geometry-editor .lock-button:not(.locked):hover {
    background-color: var(--cur-fg-strong) !important;
  }
  /* footer: GEE's "+ new layer" text is replaced by an icon and a label */
  .map-control-list.geometry-editor .create-button {
    height: 36px !important; box-sizing: border-box; padding: 0 12px !important; text-align: left !important;
    font-size: 0 !important; line-height: 35px !important; color: var(--cur-accent) !important; white-space: nowrap;
    border: 0 !important; border-top: 1px solid var(--cur-border) !important; background: transparent !important;
  }
  .map-control-list.geometry-editor .create-button::before {
    content: ''; display: inline-block; width: 14px; height: 14px; margin-right: 6px; vertical-align: middle;
    background: currentColor; ${maskCss('plus', '14px')}
  }
  .map-control-list.geometry-editor .create-button::after { content: 'New layer'; font: 500 13px/18px var(--cur-font-ui); vertical-align: middle; }
  .map-control-list.geometry-editor .create-button:hover { background: var(--cur-bg-hover) !important; }
  /* drawing status ("Polygon drawing." + Exit / Delete / lock): a 38px pill.
     --c (the geometry's colour) and the .cur-draw-meta text come from syncGeoBadges. */
  .gm-style .drawingmanager-message {
    background: var(--cur-glass) !important; backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid var(--cur-glass-border) !important; border-radius: 10px !important; box-shadow: var(--cur-glass-shadow) !important;
    color: var(--cur-fg-strong) !important; font: 500 13px/26px var(--cur-font-ui) !important; white-space: nowrap;
    padding: 5px 5px 5px 32px !important; height: auto !important; margin-top: 10px !important;
  }
  /* mode text, then the meta, then the buttons (GEE puts the buttons before the mode spans) */
  .gm-style .drawingmanager-message:not([style*="display: none"]) { display: flex !important; align-items: center; }
  .gm-style .drawingmanager-message .cur-draw-meta { order: 1; }
  .gm-style .drawingmanager-message .buttons { order: 2; }
  /* live dot with a soft ring */
  .gm-style .drawingmanager-message::before {
    content: ''; position: absolute; left: 14px; top: 50%; width: 8px; height: 8px; margin-top: -4px; border-radius: 50%;
    background: var(--c, var(--cur-accent)); box-shadow: 0 0 0 4px color-mix(in srgb, var(--c, var(--cur-accent)) 20%, transparent);
  }
  .gm-style .drawingmanager-message u { text-decoration-color: color-mix(in srgb, currentColor 35%, transparent); text-underline-offset: 2px; }
  .gm-style .drawingmanager-message .cur-draw-meta { margin-left: 10px; font: 400 12px/26px var(--cur-font-ui); color: var(--cur-fg-muted); }
  .gm-style .drawingmanager-message .cur-draw-meta:empty { display: none; }
  /* buttons after a hairline: lock (icon), then the others, Exit last as an × icon button the size of the lock */
  .gm-style .drawingmanager-message .buttons { position: relative; margin-left: 10px; padding-left: 11px; vertical-align: top; }
  .gm-style .drawingmanager-message .buttons:not([style*="display: none"]) { display: inline-flex !important; align-items: center; gap: 4px; }
  .gm-style .drawingmanager-message .buttons::before {
    content: ''; position: absolute; left: 0; top: 50%; width: 1px; height: 18px; margin-top: -9px; background: var(--cur-border-strong);
  }
  .gm-style .drawingmanager-message .jfk-button {
    height: 26px !important; box-sizing: border-box; min-width: 0 !important; margin: 0 !important; padding: 0 12px !important;
    border-radius: 6px !important; border: 1px solid var(--cur-field-border) !important; background: transparent !important;
    color: var(--cur-fg) !important; font: 500 12px/24px var(--cur-font-ui) !important; box-shadow: none !important;
  }
  .gm-style .drawingmanager-message .jfk-button:hover { background: var(--cur-bg-hover) !important; }
  .gm-style .drawingmanager-message .jfk-button:first-child {
    order: 9; position: relative; width: 26px !important; padding: 0 !important; font-size: 0 !important;
    background: transparent !important; border-color: transparent !important; color: var(--cur-fg) !important;
  }
  .gm-style .drawingmanager-message .jfk-button:first-child::after {
    content: ''; position: absolute; inset: 0; background: currentColor; ${maskCss('x', '16px')}
  }
  .gm-style .drawingmanager-message .jfk-button:first-child:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; }
  .gm-style .drawingmanager-message .jfk-button u { text-decoration-color: color-mix(in srgb, currentColor 50%, transparent); }
  .gm-style .drawingmanager-message .buttons .lock-button {
    order: -1; width: 26px !important; height: 26px !important; padding: 0 !important; position: relative;
    border-color: transparent !important; background: transparent !important;
  }
  .gm-style .drawingmanager-message .buttons .lock-button:hover { background: var(--cur-bg-hover) !important; }
  .gm-style .drawingmanager-message .lock-button img { opacity: 0 !important; }
  .gm-style .drawingmanager-message .lock-button::after {
    content: ''; position: absolute; inset: 0; background: var(--cur-fg-muted); ${maskCss('lock-open', '14px')}
  }
  .gm-style .drawingmanager-message .lock-button.locked::after { ${maskCss('lock', '14px')} background: var(--cur-warning); }

  /* ---------- layer visualization editor (gear next to a layer) ---------- */
  .modal-dialog.visualization-popup {
    width: auto !important; padding: 0 !important; border-radius: 12px !important; overflow: hidden;
    background: var(--cur-dialog-bg) !important; backdrop-filter: blur(14px) saturate(1.2);
    border: 1px solid var(--cur-hairline) !important; box-shadow: var(--cur-shadow-lg) !important;
    font-family: var(--cur-font-ui) !important;
  }
  .visualization-popup .modal-dialog-title {
    display: flex; align-items: center; box-sizing: border-box; height: 48px !important; margin: 0 !important; padding: 0 12px 0 16px !important; cursor: move;
    border-bottom: 1px solid var(--cur-border);
    font: 600 14px/20px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important;
  }
  .visualization-popup .modal-dialog-title-text { flex: 1; }
  .visualization-popup .modal-dialog-title-close {
    position: static !important; width: 24px !important; height: 24px !important; border-radius: 6px; cursor: pointer;
    filter: none !important; background: none !important; display: grid; place-items: center; color: var(--cur-fg-muted);
  }
  .visualization-popup .modal-dialog-title-close::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('x', '16px')} }
  .visualization-popup .modal-dialog-title-close:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong); }
  .visualization-popup .modal-dialog-content { padding: 16px !important; }
  /* the board's form: a 96px label column and a control column, one row per setting */
  .visualization-popup .ee-visualizer {
    width: 488px !important; background: transparent !important;
    display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; align-items: start;
  }
  .visualization-popup .ee-visualizer > fieldset, .visualization-popup .ee-visualizer > fieldset[class] { min-width: 0; grid-column: 1 / -1; width: auto !important; height: auto !important; }
  /* fieldsets are grids; a floated legend is an ordinary box, so it is a grid item like the rest */
  .visualization-popup fieldset, .visualization-popup .ee-visualizer > fieldset[class] {
    border: 0 !important; margin: 0 !important; padding: 0 !important;
    display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 12px; align-items: center;
  }
  .visualization-popup legend {
    padding: 0 !important; margin: 0 !important; float: left; width: auto; grid-column: 1; grid-row: 1;
    font: 600 11px/28px var(--cur-font-ui) !important; text-transform: uppercase; letter-spacing: .06em; color: var(--cur-fg-muted) !important;
  }
  .visualization-popup fieldset > div { clear: both; grid-column: 2; min-width: 0; }
  /* segmented groups sit in the control column; their labels are drawn by the fieldset */
  .visualization-popup .radio-legend > legend { grid-column: 2; grid-row: 1; }
  .visualization-popup .radio-legend > div { grid-row: 2; }
  .visualization-popup .radio-legend::before, .visualization-popup .radio-legend::after {
    grid-column: 1; font: 600 11px/28px var(--cur-font-ui); text-transform: uppercase; letter-spacing: .06em; color: var(--cur-fg-muted);
  }
  .visualization-popup .radio-legend::before { content: ''; grid-row: 1; }
  .visualization-popup .radio-legend::after { grid-row: 2; }
  .visualization-popup .vis-bands::before { content: 'Layers'; }
  .visualization-popup .vis-bands::after { content: 'Bands'; }
  .visualization-popup .vis-bands:has(> legend > .jfk-radiobutton:first-child.jfk-radiobutton-checked)::after { content: 'Band'; }
  .visualization-popup .vis-gamma-palette::after { content: 'Palette'; }
  .visualization-popup .vis-gamma-palette:has(> .vis-gamma-slider:not([style*="display: none"]))::after { content: 'Gamma'; }
  /* radio groups in a legend: segmented control */
  .visualization-popup .radio-legend > legend {
    display: flex; align-items: stretch; gap: 2px; padding: 2px !important; border-radius: 6px; box-sizing: border-box;
    height: auto !important; min-height: 0 !important; line-height: normal !important;
    background: var(--cur-field-bg); border: 1px solid var(--cur-field-border); text-transform: none; letter-spacing: 0;
  }
  .visualization-popup .radio-legend .jfk-radiobutton {
    flex: 1 1 0; min-width: 0; display: flex; align-items: center; justify-content: center; box-sizing: border-box;
    height: 24px !important; margin: 0 !important; padding: 0 10px !important; top: 0 !important; vertical-align: middle;
    border-radius: 4px; cursor: pointer; white-space: nowrap; transition: background .12s, color .12s;
  }
  .visualization-popup .radio-legend .jfk-radiobutton-radio { display: none !important; }
  .visualization-popup .radio-legend .jfk-radiobutton-label {
    margin: 0 !important; padding: 0 !important; overflow: hidden; text-overflow: ellipsis;
    font: 500 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important;
  }
  .visualization-popup .radio-legend .jfk-radiobutton:hover .jfk-radiobutton-label { color: var(--cur-fg) !important; }
  .visualization-popup .radio-legend .jfk-radiobutton-checked {
    background: var(--cur-bg-active);
  }
  .visualization-popup .radio-legend .jfk-radiobutton-checked .jfk-radiobutton-label { color: var(--cur-fg-strong) !important; }
  /* selects */
  .visualization-popup .goog-flat-menu-button {
    position: relative; box-sizing: border-box; height: 28px !important; width: 100% !important; margin: 0 !important; padding: 0 28px 0 10px !important;
    display: flex; align-items: center; border-radius: 6px !important;
    background: var(--cur-field-bg) !important; border: 1px solid var(--cur-field-border) !important; box-shadow: none !important;
  }
  .visualization-popup .goog-flat-menu-button:hover { background: var(--cur-field-bg) !important; border-color: var(--cur-field-border-hover) !important; }
  .visualization-popup .goog-flat-menu-button-open { border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px var(--cur-accent-soft) !important; }
  .visualization-popup .goog-flat-menu-button-caption {
    position: static !important; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis;
    font: 400 13px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important; text-align: left !important;
  }
  .visualization-popup .goog-flat-menu-button-dropdown {
    position: absolute !important; right: 8px !important; top: 50% !important; left: auto !important; margin-top: -7px !important;
    width: 14px !important; height: 14px !important; border: 0 !important; background: var(--cur-fg-muted) !important; ${maskCss('chevron-down', '14px')}
  }
  .visualization-popup .vis-bands > div { display: flex; gap: 6px; }
  .visualization-popup .vis-bands > div > * { flex: 1; min-width: 0; }
  /* range: [min] – [max] [stretch] */
  .visualization-popup .vis-range > div { display: flex; align-items: center; gap: 6px; }
  .visualization-popup .jfk-textinput {
    box-sizing: border-box; height: 28px !important; min-width: 0; flex: 1; margin: 0 !important; padding: 0 8px !important;
    background: var(--cur-field-bg) !important; border: 1px solid var(--cur-field-border) !important; border-radius: 6px !important; box-shadow: none !important;
    font: 400 12px var(--cur-font-code) !important; color: var(--cur-fg-strong) !important; font-variant-numeric: tabular-nums;
  }
  .visualization-popup .jfk-textinput:hover { border-color: var(--cur-field-border-hover) !important; }
  .visualization-popup .jfk-textinput:focus { border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px var(--cur-accent-soft) !important; }
  .visualization-popup .vis-min-max-separator { color: var(--cur-fg-subtle); }
  .visualization-popup .vis-range .goog-flat-menu-button { flex: 1.3; width: auto !important; }
  /* opacity / gamma sliders */
  .visualization-popup .ee-labeled-slider {
    position: relative; width: calc(100% - 44px) !important; height: 28px !important; margin: 0 !important; vertical-align: top;
    clip-path: inset(-12px -48px -12px 0); /* clips the accent fill at the track's start, leaves the value label */
  }
  /* accent fill from the track's start up to the thumb, drawn by the thumb so it follows the drag */
  .visualization-popup .goog-slider-thumb::before {
    content: ''; position: absolute; right: 100%; top: 5px; width: 600px; height: 2px; background: var(--cur-accent); pointer-events: none;
  }
  .visualization-popup .goog-slider-scale {
    top: 13px !important; height: 2px !important; border: 0 !important; border-radius: 2px; background: var(--cur-border-strong) !important;
  }
  .visualization-popup .goog-slider-thumb {
    top: 8px !important; width: 12px !important; height: 12px !important; border-radius: 50% !important; background: #fff !important;
    box-shadow: 0 1px 3px rgba(0, 0, 0, .5) !important; cursor: grab;
  }
  .visualization-popup .ee-labeled-slider-label {
    left: auto !important; right: -44px !important; top: 5px !important; width: 36px; text-align: right;
    font: 400 12px/18px var(--cur-font-code) !important; color: var(--cur-fg) !important;
  }
  /* palette: swatches + add / remove / edit */
  .visualization-popup .ee-palette { display: flex; align-items: center; gap: 8px; min-height: 28px; flex-wrap: wrap; }
  .visualization-popup .ee-palette .palette-container { display: flex; flex-wrap: wrap; gap: 6px; height: auto !important; width: auto !important; }
  .visualization-popup .ee-palette .swatch {
    width: 28px !important; height: 28px !important; margin: 0 !important; border-radius: 6px !important;
    border: 1px solid var(--cur-hairline) !important; box-sizing: border-box; cursor: pointer;
  }
  .visualization-popup .ee-palette .palette-controls { display: flex; gap: 2px; height: auto !important; width: auto !important; }
  .visualization-popup .ee-palette .palette-controls .goog-control {
    width: 28px !important; height: 28px !important; margin: 0 !important; border-radius: 6px; cursor: pointer;
    background-image: none !important; background-color: transparent !important; display: grid; place-items: center;
    color: var(--cur-fg-muted); filter: none !important; font-size: 0 !important;
  }
  .visualization-popup .ee-palette .palette-controls .goog-control > * { display: none !important; }
  .visualization-popup .ee-palette .palette-controls .goog-control::before { content: ''; width: 15px; height: 15px; background: currentColor; }
  .visualization-popup .ee-palette .palette-add { border: 1px dashed var(--cur-field-border) !important; box-sizing: border-box; }
  .visualization-popup .ee-palette .palette-add::before { ${maskCss('plus', '15px')} }
  .visualization-popup .ee-palette .palette-remove::before { ${maskCss('minus', '15px')} }
  .visualization-popup .ee-palette .palette-edit::before { ${maskCss('pencil', '14px')} }
  .visualization-popup .ee-palette .palette-controls .goog-control:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong); }
  .visualization-popup .ee-palette .goog-control-disabled { opacity: .35; pointer-events: none; }
  /* the gradient the swatches make (syncVisRamp) */
  .visualization-popup .ee-palette .cur-vis-ramp { flex: 0 0 100%; height: 8px; border-radius: 4px; }
  .visualization-popup .ee-palette .cur-vis-ramp[hidden] { display: none; }
  /* footer */
  .visualization-popup .modal-dialog-buttons {
    display: flex; justify-content: flex-end; align-items: center; gap: 8px; box-sizing: border-box; height: 52px; padding: 0 16px !important; margin-top: 0;
    float: none !important; width: auto !important; clear: both;
    border-top: 1px solid var(--cur-border); background: transparent !important;
  }
  .visualization-popup .modal-dialog-buttons button {
    height: 28px !important; margin: 0 !important; padding: 0 12px !important; min-width: 0 !important;
    font: 500 13px var(--cur-font-ui) !important; border-radius: 6px !important;
  }
  .visualization-popup .modal-dialog-buttons button:first-child { margin-right: auto !important; }

  /* "Configure geometry import" dialog: same look as the layer visualization editor.
     The Closure HSV picker keeps its sizes (its handles are positioned from them by JS);
     only its surfaces and handles are restyled. */
  .modal-dialog.geometry-record-config-dialog {
    width: auto !important; padding: 0 !important; border-radius: 12px !important; overflow: hidden;
    background: var(--cur-dialog-bg) !important; backdrop-filter: blur(14px) saturate(1.2);
    border: 1px solid var(--cur-hairline) !important; box-shadow: var(--cur-shadow-lg) !important;
    font-family: var(--cur-font-ui) !important;
  }
  .geometry-record-config-dialog .modal-dialog-title {
    display: flex; align-items: center; box-sizing: border-box; height: 48px !important; padding: 0 12px 0 16px !important; cursor: move;
    border-bottom: 1px solid var(--cur-border);
    font: 600 14px/20px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important;
  }
  .modal-dialog.geometry-record-config-dialog .modal-dialog-title { height: 48px !important; margin: 0 !important; }
  .geometry-record-config-dialog .modal-dialog-title-text { flex: 1; }
  .geometry-record-config-dialog .modal-dialog-title-close {
    position: static !important; width: 24px !important; height: 24px !important; border-radius: 6px; cursor: pointer;
    filter: none !important; background: none !important; display: grid; place-items: center; color: var(--cur-fg-muted);
  }
  .modal-dialog.geometry-record-config-dialog .modal-dialog-title-close {
    width: 24px !important; height: 24px !important; padding: 0 !important; margin: 0 !important; box-sizing: border-box; flex: none;
  }
  .geometry-record-config-dialog .modal-dialog-title-close::after { display: none !important; }
  .geometry-record-config-dialog .modal-dialog-title-close::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('x', '16px')} }
  .geometry-record-config-dialog .modal-dialog-title-close:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong); }
  .geometry-record-config-dialog .modal-dialog-content { padding: 16px !important; }
  .geometry-record-config-dialog .geometry-record-config {
    display: grid; grid-template-columns: 220px 182px; grid-template-rows: auto auto 1fr; gap: 14px 22px; align-items: start;
  }
  .geometry-record-config-dialog section { margin: 0 !important; padding: 0 !important; float: none !important; width: auto !important; min-width: 0; }
  .geometry-record-config-dialog section.name { grid-column: 1; grid-row: 1; }
  .geometry-record-config-dialog section.format { grid-column: 1; grid-row: 2; }
  .geometry-record-config-dialog section.properties { grid-column: 1; grid-row: 3; }
  .geometry-record-config-dialog section.color { grid-column: 2; grid-row: 1 / span 3; }
  .geometry-record-config-dialog .form-header {
    display: block; margin: 0 0 6px !important; padding: 0 !important;
    font: 600 11px/14px var(--cur-font-ui) !important; text-transform: uppercase; letter-spacing: .06em; color: var(--cur-fg-muted) !important;
  }
  .geometry-record-config-dialog section.name input, .geometry-record-config-dialog .goog-hsv-palette-sm-input {
    box-sizing: border-box; height: 28px !important; width: 100% !important; margin: 0 !important; padding: 0 10px !important;
    background: var(--cur-field-bg) !important; border: 1px solid var(--cur-field-border) !important; border-radius: 6px !important; box-shadow: none !important; outline: none;
    font: 400 13px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important;
  }
  .geometry-record-config-dialog .goog-hsv-palette-sm-input { width: 90px !important; padding: 0 8px !important; font: 400 12px var(--cur-font-code) !important; }
  .geometry-record-config-dialog section.name input:hover, .geometry-record-config-dialog .goog-hsv-palette-sm-input:hover { border-color: var(--cur-field-border-hover) !important; }
  .geometry-record-config-dialog section.name input:focus, .geometry-record-config-dialog .goog-hsv-palette-sm-input:focus {
    border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px var(--cur-accent-soft) !important;
  }
  .geometry-record-config-dialog .goog-flat-menu-button {
    position: relative; box-sizing: border-box; height: 28px !important; width: 100% !important; margin: 0 !important; padding: 0 28px 0 10px !important;
    display: flex !important; align-items: center; border-radius: 6px !important; text-align: left !important;
    background: var(--cur-field-bg) !important; border: 1px solid var(--cur-field-border) !important; box-shadow: none !important;
  }
  .geometry-record-config-dialog .goog-flat-menu-button:hover { background: var(--cur-field-bg) !important; border-color: var(--cur-field-border-hover) !important; }
  .geometry-record-config-dialog .goog-flat-menu-button-open { border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px var(--cur-accent-soft) !important; }
  .geometry-record-config-dialog .goog-flat-menu-button-caption {
    position: static !important; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis;
    font: 400 13px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important; text-align: left !important;
  }
  .geometry-record-config-dialog .goog-flat-menu-button-dropdown {
    position: absolute !important; right: 8px !important; top: 50% !important; left: auto !important; margin-top: -7px !important;
    width: 14px !important; height: 14px !important; border: 0 !important; background: var(--cur-fg-muted) !important; ${maskCss('chevron-down', '14px')}
  }
  .geometry-record-config-dialog .property-list-container { color: var(--cur-fg-muted); font: 400 13px var(--cur-font-ui); }
  /* HSV picker */
  .geometry-record-config-dialog .goog-hsv-palette-sm { position: relative; width: 182px !important; height: 185px !important; margin: -10px 0 0 -10px; }
  .geometry-record-config-dialog .goog-hsv-palette-sm-swatch {
    border: 0 !important; border-radius: 6px !important; box-sizing: border-box; height: 28px !important;
    box-shadow: inset 0 0 0 1px var(--cur-ov-12);
  }
  .geometry-record-config-dialog .goog-hsv-palette-sm-hs-backdrop, .geometry-record-config-dialog .goog-hsv-palette-sm-hs-image {
    border: 0 !important; border-radius: 8px !important;
  }
  .geometry-record-config-dialog .goog-hsv-palette-sm-hs-backdrop { box-shadow: inset 0 0 0 1px var(--cur-ov-08); }
  .geometry-record-config-dialog .goog-hsv-palette-sm-v-image { border: 0 !important; border-radius: 6px !important; }
  .geometry-record-config-dialog .goog-hsv-palette-sm-hs-handle {
    background: none !important; box-sizing: border-box; border: 2px solid #fff; border-radius: 50%;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, .45), 0 1px 4px rgba(0, 0, 0, .5); cursor: grab;
  }
  .geometry-record-config-dialog .goog-hsv-palette-sm-v-handle { background: none !important; cursor: grab; }
  .geometry-record-config-dialog .goog-hsv-palette-sm-v-handle::before {
    content: ''; position: absolute; left: 4px; right: 4px; top: 3px; height: 5px; border-radius: 4px;
    background: #fff; box-shadow: 0 0 0 1px rgba(0, 0, 0, .45), 0 1px 3px rgba(0, 0, 0, .5);
  }
  /* footer: delete on the left, Cancel / OK on the right */
  .geometry-record-config-dialog .modal-dialog-buttons {
    display: flex; justify-content: flex-end; align-items: center; gap: 8px; box-sizing: border-box; height: 52px; padding: 0 16px !important; margin-top: 0;
    float: none !important; width: auto !important; clear: both; border-top: 1px solid var(--cur-border); background: transparent !important;
  }
  .geometry-record-config-dialog .modal-dialog-buttons button {
    height: 28px !important; margin: 0 !important; padding: 0 12px !important; min-width: 0 !important;
    font: 500 13px var(--cur-font-ui) !important; border-radius: 6px !important;
  }
  .geometry-record-config-dialog .modal-dialog-buttons button[name="ok"] { order: 3; }
  .geometry-record-config-dialog .modal-dialog-buttons button[name="cancel"] { order: 2; }
  .geometry-record-config-dialog .modal-dialog-buttons .jfk-button {
    order: 1; margin: 0 auto 0 0 !important; width: 28px !important; height: 28px !important; min-width: 0 !important; padding: 0 !important;
    display: grid; place-items: center; border-radius: 6px !important; background: transparent !important; border: 1px solid var(--cur-field-border) !important;
    color: var(--cur-fg-muted); cursor: pointer;
  }
  .geometry-record-config-dialog .modal-dialog-buttons .jfk-button img { display: none !important; }
  .geometry-record-config-dialog .modal-dialog-buttons .jfk-button::before { content: ''; width: 15px; height: 15px; background: currentColor; ${maskCss('trash', '15px')} }
  .geometry-record-config-dialog .modal-dialog-buttons .jfk-button:hover {
    color: var(--cur-error); border-color: color-mix(in srgb, var(--cur-error) 50%, transparent) !important; background: var(--cur-error-soft) !important;
  }

  /* colour picker opened from a palette swatch: GEE gives it z-index 15, below the dialog (20) */
  .jfk-bubble.ee-colorpicker {
    z-index: 40 !important; border-radius: 12px !important; padding: 12px !important;
    background: var(--cur-dialog-bg) !important; border: 1px solid var(--cur-hairline) !important;
    box-shadow: var(--cur-shadow-lg) !important;
  }
  .jfk-bubble.ee-colorpicker .jfk-bubble-arrowimplafter { border-color: var(--cur-bg-elev) transparent !important; }
  .jfk-bubble.ee-colorpicker canvas, .jfk-bubble.ee-colorpicker img { border-radius: 6px; }
  .jfk-bubble.ee-colorpicker .jfk-button {
    height: 28px !important; line-height: 28px !important; min-width: 64px !important; border-radius: 6px !important;
    font: 500 13px/28px var(--cur-font-ui) !important;
  }

  /* ---------- search results (legacy markup) ---------- */
  .ee-search .search-results, .ee-search .featured-results { background: var(--cur-bg-elev) !important; border-color: var(--cur-border-strong) !important; box-shadow: var(--cur-shadow) !important; }
  .ee-search .search-heading, .ee-search .featured-results-heading { background: transparent !important; color: var(--cur-fg-muted) !important; }
  .ee-search .search-result, .ee-search .search-result-primary { color: var(--cur-fg) !important; }
  .ee-search .search-result-secondary { color: var(--cur-fg-muted) !important; }
  .ee-search .search-result:hover, .ee-search .search-result:focus { background: var(--cur-accent-soft) !important; }

  /* ---------- misc ---------- */
  .env-list > .body, .env-list > .header { background: var(--cur-bg) !important; color: var(--cur-fg); }
  .env-list > .env-gutter { background: var(--cur-bg) !important; }
  .env-entry-prefix { color: var(--cur-syn-keyword) !important; }
  .env-entry-button, .env-text-button { background: var(--cur-fg-subtle) !important; }
  .env-entry:hover .env-entry-button, .env-text-button:hover { background: var(--cur-accent) !important; }
  .notification, .notification-panel .notification { background: var(--cur-bg-elev); color: var(--cur-fg); border: 1px solid var(--cur-border-strong); border-radius: var(--cur-radius); }
  .ee-assetlist-item-metadata { color: var(--cur-fg-muted) !important; }
  `;

  // ---------------------------------------------------------------------------
  // Shadow-DOM CSS — one shared sheet, scoped per component with :host(<tag>)
  // ---------------------------------------------------------------------------
  const SHADOW_CSS = `
  /* the save dialog's workspace hint (prefillSave, DS ScriptsNavigator) */
  /* GEE's save / create dialog (ee-commit-config-dialog; decorateCommit marks its parts cur-field / cur-commit):
     labels, one field joining the repository and the path, the description, the workspace hint */
  :host(ee-dialog[cur-commit]) paper-dialog { width: 480px !important; max-width: calc(100vw - 32px) !important; }
  /* short labels (GEE's text is hidden, Orbit's drawn), the full path under the field, Save / Create with an icon */
  :host(ee-commit-config-dialog) section.form-field > .header { font-size: 0 !important; }
  :host(ee-commit-config-dialog) .form-field .header::before { content: 'Location'; font-size: 12px; }
  :host(ee-commit-config-dialog) .form-field.description .header::before { content: 'Description'; }
  :host(ee-commit-config-dialog) .form-field.description .header::after { content: '· optional'; margin-left: 4px; font-size: 12px; font-weight: 400; }
  :host(ee-commit-config-dialog) .cur-commit-full { margin-top: 6px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; direction: rtl; text-align: left; unicode-bidi: plaintext; }
  :host(ee-commit-config-dialog) .cur-commit-full:empty { display: none; }
  :host(ee-button[cur-ok]) slot.caption { display: none; }
  :host(ee-button[cur-ok]) paper-button { display: inline-flex !important; align-items: center; gap: 6px; text-transform: none !important; }
  :host(ee-button[cur-ok]) paper-button::before { content: ''; flex: none; width: 14px; height: 14px; background: currentColor;
    -webkit-mask: var(--cur-ok-icon) center / 14px no-repeat; mask: var(--cur-ok-icon) center / 14px no-repeat; }
  :host(ee-button[cur-ok]) paper-button::after { content: var(--cur-ok-label, 'OK'); text-transform: none !important; }
  :host(ee-button[cur-ok="save"]) { --cur-ok-icon: var(--cur-icon-save); }
  :host(ee-button[cur-ok="file-plus"]) { --cur-ok-icon: var(--cur-icon-file-plus); }
  :host(ee-button[cur-ok="folder-plus"]) { --cur-ok-icon: var(--cur-icon-folder-plus); }
  :host(ee-dialog[cur-commit]) paper-dialog-scrollable { overflow: visible !important; }
  :host(ee-button[cur-ok="check"]) { --cur-ok-icon: var(--cur-icon-check); }
    :host(ee-button[cur-ok][disabled]) { opacity: .45; pointer-events: none; }
  :host(ee-button[cur-ok="play"]) { --cur-ok-icon: var(--cur-icon-play); }
  /* the task configuration dialog (syncTaskConfig; DS TaskConfigDialog, board 9.8): GEE's ee-*-config-dialog on a waiting
     task's Run. Every shadow host inside is marked cur-tc; fields are boxes with their label drawn above (::before) */
  :host(ee-dialog[cur-tconf]) paper-dialog { width: 480px !important; max-width: calc(100vw - 32px) !important; }
  :host(ee-dialog[cur-tconf]) paper-dialog-scrollable { --paper-dialog-scrollable: { padding: 0; }; }
  :host([cur-tc]) form { display: flex; flex-direction: column; gap: 16px; margin: 0 !important; padding: 16px !important; box-sizing: border-box; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); }
  :host([cur-tc]) :is(paper-input, ee-dropdown-menu, ee-asset-selector)[cur-tcf] { display: block; position: relative; box-sizing: border-box; height: 36px; margin: 22px 0 0 !important; padding: 0 !important;
    border: 1px solid var(--cur-field-border); border-radius: 6px; background: var(--cur-field-bg); width: auto !important; min-width: 0; transition: border-color .12s, box-shadow .12s; }
  :host([cur-tc]) :is(paper-input, ee-dropdown-menu, ee-asset-selector)[cur-tcf]:hover { border-color: var(--cur-field-border-hover); }
  :host([cur-tc]) :is(paper-input, ee-dropdown-menu, ee-asset-selector)[cur-tcf]:focus-within { border-color: var(--cur-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--cur-accent) 18%, transparent); }
  :host([cur-tc]) [cur-tcf]::before { content: attr(data-cur-label); position: absolute; left: -1px; bottom: 100%; margin-bottom: 6px; white-space: nowrap;
    font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host([cur-tc]) [cur-tcf][data-cur-suffix]::after { content: attr(data-cur-suffix); position: absolute; right: 10px; top: 0; font: 400 13px/34px var(--cur-font-ui); color: var(--cur-fg-muted); pointer-events: none; }
  :host([cur-tc]) [cur-tcf][data-cur-suffix] { padding-right: 44px !important; }
  :host(paper-input[cur-field]) input::-webkit-inner-spin-button, :host(paper-input[cur-field]) input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
  :host([cur-tc]) iron-a11y-keys, :host([cur-tc]) ee-error-message[cur-empty] { display: none !important; }
  :host([cur-tc]) .cur-tc-hint { margin: -10px 0 0; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-image-resolution-input[cur-tc]) { display: grid !important; grid-template-columns: 1fr 1fr; gap: 12px; }
  :host(ee-image-resolution-input[cur-tc]) paper-input.crs { order: 1; }
  :host(ee-image-resolution-input[cur-tc]) paper-input.scale { order: 2; }
  :host(ee-image-resolution-input[cur-tc]) paper-input.crs-transform { order: 3; grid-column: 1 / -1; }
  :host(ee-image-resolution-input[cur-tc]) > div { order: 4; grid-column: 1 / -1; }
  :host(ee-image-resolution-input[cur-tc]) > div:not([style*="none"]) { display: grid !important; grid-template-columns: 1fr 1fr; gap: 12px; }
  :host(ee-image-resolution-input[cur-tc]) > div > div { display: contents !important; font-size: 0; }
  :host(ee-image-resolution-input[cur-tc]) > div > ee-dropdown-menu { grid-column: 1 / -1; }
  :host(ee-destination-input[cur-tc]) { display: block; }
  :host(ee-bigquery-config-input[cur-tc]) { display: grid !important; gap: 12px; grid-column: 1 / -1; }
  /* the asset ID: GEE's root select as a segment on the field's left, then the name (the UploadDialog's asset field) */
  :host(ee-asset-selector[cur-tc]) { display: flex !important; align-items: stretch; }
  :host([cur-tc]) ee-asset-selector[cur-tcf] { overflow: visible !important; }
  :host(paper-tab[cur-tc]) .tab-content { min-width: 0; overflow: hidden; }
  :host(ee-destination-input[cur-tc]) paper-tabs:has(paper-tab:nth-child(5)) paper-tab h4::before { display: none; }
  :host(ee-asset-selector[cur-tc]) ee-dropdown-menu.asset-root-select { flex: 0 1 auto; min-width: 0; max-width: 60%; margin: 0 !important; display: flex; align-items: center; border-radius: 5px 0 0 5px;
    background: var(--cur-ov-04); border-right: 1px solid var(--cur-field-border); }
  :host(ee-asset-selector[cur-tc]) paper-input.asset-id { flex: 1 1 auto; min-width: 0; margin: 0 !important; display: flex; align-items: center; }
  :host(ee-destination-input[cur-tc]) > div:not([style*="none"]):not([hidden]) { display: grid !important; grid-template-columns: 1fr 120px; gap: 12px; }
  :host(paper-dropdown-menu-light[cur-field][cur-plain][cur-tcsel]:not([cur-x])) label { display: none !important; }
  :host(ee-destination-input[cur-tc]) > div { margin: 0 !important; padding: 0 !important; }
  :host(ee-destination-input[cur-tc]) > div[style*="none"], :host(ee-destination-input[cur-tc]) > div[hidden] { display: none !important; }
  :host(ee-destination-input[cur-tc]) > div > :not(slot) { grid-column: 1 / -1; }
  :host(ee-destination-input[cur-tc]) > div > paper-input.drive-file-name-prefix { grid-column: 1; }
  :host(ee-destination-input[cur-tc]) > div > slot { display: contents; }
  :host(ee-file-format-input[cur-tc]) { display: block; grid-column: 2; }
  :host(ee-file-format-input[cur-tc]) ee-dropdown-menu { width: 100% !important; }
  /* the destination as a segmented control with icons */
  :host(ee-destination-input[cur-tc]) paper-tabs { position: relative; height: 28px !important; margin: 22px 0 12px; padding: 2px; box-sizing: border-box; overflow: visible;
    border: 1px solid var(--cur-field-border); border-radius: 6px; background: var(--cur-field-bg); font: 500 12px/16px var(--cur-font-ui) !important; --paper-tabs-selection-bar-color: transparent; }
  :host(ee-destination-input[cur-tc]) paper-tabs::before { content: 'Destination'; position: absolute; left: -1px; bottom: 100%; margin-bottom: 6px; font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(paper-tabs[cur-tc]) #selectionBar { display: none !important; }
  :host(paper-tabs[cur-tc]) #tabsContainer, :host(paper-tabs[cur-tc]) #tabsContent { height: 100% !important; }
  :host(paper-tabs[cur-tc]) #tabsContent { gap: 2px; }
  :host(ee-destination-input[cur-tc]) paper-tab { flex: 1 1 0 !important; min-width: 0; height: 22px; padding: 0 6px !important; border-radius: 4px; color: var(--cur-fg-muted); --paper-tab-ink: transparent; }
  :host(ee-destination-input[cur-tc]) paper-tab:hover { color: var(--cur-fg); }
  :host(ee-destination-input[cur-tc]) paper-tab.iron-selected { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  :host(paper-tab[cur-tc]) .tab-content { gap: 6px; }
  :host(paper-tab[cur-tc]) paper-ripple { display: none !important; }
  :host(ee-destination-input[cur-tc]) paper-tab h4 { display: flex; align-items: center; gap: 6px; min-width: 0; margin: 0; font: inherit !important; text-transform: none !important; letter-spacing: 0 !important; color: inherit; white-space: nowrap; }
  :host(ee-destination-input[cur-tc]) paper-tab h4::before { content: ''; flex: none; width: 14px; height: 14px; background: currentColor;
    -webkit-mask: var(--cur-tc-i, var(--cur-icon-database)) center / 14px no-repeat; mask: var(--cur-tc-i, var(--cur-icon-database)) center / 14px no-repeat; }
  :host(ee-destination-input[cur-tc]) paper-tab[data-cur-d=drive] h4 { --cur-tc-i: var(--cur-icon-hard-drive); }
  :host(ee-destination-input[cur-tc]) paper-tab[data-cur-d=gcs] h4 { --cur-tc-i: var(--cur-icon-cloud); }
  :host(ee-destination-input[cur-tc]) paper-tab[data-cur-d=asset] h4 { --cur-tc-i: var(--cur-icon-database); }
  :host(ee-destination-input[cur-tc]) paper-tab[data-cur-d=fv] h4 { --cur-tc-i: var(--cur-icon-layers); }
  :host(ee-destination-input[cur-tc]) paper-tab[data-cur-d=bq] h4 { --cur-tc-i: var(--cur-icon-table); }
  :host(ee-destination-input[cur-tc]) paper-tab h4 > span { overflow: hidden; text-overflow: ellipsis; }
  /* the JSON as a disclosure, its body a card in the code font */
  :host([cur-tc]) ee-zippy.task-config-preview { display: block; margin: 0 !important; }
  :host([cur-tc]) ee-zippy.task-config-preview > p.header { margin: 0 !important; padding: 0 !important; height: 28px; display: flex; align-items: center; gap: 6px; cursor: pointer;
    font: 500 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host([cur-tc]) ee-zippy.task-config-preview > p.header:hover { color: var(--cur-fg) !important; }
  :host([cur-tc]) ee-zippy.task-config-preview > p.header { position: relative; padding-left: 20px !important; }
  :host([cur-tc]) ee-zippy.task-config-preview > p.header::before { left: -1px !important; transform: none; }
  :host([cur-tc]) ee-zippy.task-config-preview[cur-open] > p.header::before { transform: rotate(90deg); }
  :host([cur-tc]) ee-zippy.task-config-preview > .body { margin: 4px 0 0 !important; padding: 0 !important; }
  :host([cur-tc]) ee-zippy.task-config-preview pre { margin: 0; max-height: 200px; overflow: auto; padding: 10px 12px; box-sizing: border-box; border: 1px solid var(--cur-border); border-radius: 8px;
    background: var(--cur-bg-elev); font: 400 12px/18px var(--cur-font-code) !important; color: var(--cur-fg); white-space: pre; }
  /* the project picker (syncProjectDialog; DS ProjectDialog): 440px, a 36px search field, the menu as a Menu card */
  :host(ee-dialog[cur-project]) paper-dialog { width: 440px !important; max-width: calc(100vw - 32px) !important; }
  :host(ee-dialog[cur-project]) paper-dialog-scrollable { overflow: visible !important; }
  :host(ee-autocomplete[cur-pp]) { display: block; --mdc-menu-item-height: 36px; --mdc-list-side-padding: 8px; --mdc-typography-subtitle1-font-family: var(--cur-font-ui);
    --mdc-typography-subtitle1-font-size: 13px; --mdc-typography-subtitle1-font-weight: 500; --mdc-theme-text-primary-on-background: var(--cur-fg);
    --mdc-ripple-color: transparent; --mdc-menu-max-height: 320px; --mdc-menu-min-width: 0; }
  :host(ee-autocomplete[cur-pp]) .autocomplete-container { position: relative; }
  :host(ee-autocomplete[cur-pp]) mwc-textfield { display: block; width: 100%; }
  :host(mwc-textfield[cur-pp]) .mdc-text-field { height: 36px !important; padding: 0 30px 0 32px !important; border-radius: 6px !important; box-sizing: border-box;
    background: var(--cur-field-bg) !important; border: 1px solid var(--cur-field-border); transition: border-color .12s, box-shadow .12s; }
  :host(mwc-textfield[cur-pp]) .mdc-text-field:hover { border-color: var(--cur-field-border-hover); }
  :host(mwc-textfield[cur-pp]) .mdc-text-field--focused { border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px color-mix(in srgb, var(--cur-accent) 20%, transparent); }
  :host(mwc-textfield[cur-pp]) .mdc-text-field::before { content: ''; position: absolute; left: 11px; top: 50%; width: 14px; height: 14px; margin-top: -7px;
    background: var(--cur-fg-muted); ${maskCss('search', '14px')} }
  :host(mwc-textfield[cur-pp]) :is(.mdc-text-field__ripple, .mdc-floating-label, .mdc-line-ripple) { display: none !important; }
  :host(mwc-textfield[cur-pp]) .mdc-text-field__input { height: 34px !important; padding: 0 !important; align-self: center; font: 400 13px/18px var(--cur-font-ui) !important;
    color: var(--cur-fg) !important; caret-color: var(--cur-accent); }
  :host(mwc-textfield[cur-pp]) .mdc-text-field__input::placeholder { color: var(--cur-fg-muted) !important; opacity: 1 !important; }
  :host(mwc-textfield[cur-pp]) .mdc-text-field__icon--trailing { position: absolute; right: 8px; top: 50%; width: 14px !important; height: 14px !important; margin: -7px 0 0 !important; padding: 0 !important;
    font-size: 0 !important; background: var(--cur-fg-muted); ${maskCss('chevron-down', '14px')} transition: transform .15s; }
  :host(mwc-menu-surface[cur-pp]) .mdc-menu-surface { padding: 4px !important; box-sizing: border-box; background: var(--cur-dialog-bg) !important; border: 1px solid var(--cur-border-strong);
    border-radius: 8px !important; box-shadow: var(--cur-shadow-lg) !important; margin-top: 4px; }
  :host(ee-autocomplete[cur-pp]) mwc-list-item { border-radius: 6px; color: var(--cur-fg); }
  :host(ee-autocomplete[cur-pp]) mwc-list-item:not([noninteractive]):is(:hover, :focus, [activated]) { background: var(--cur-bg-hover); outline: none; }
  :host(ee-autocomplete[cur-pp]) mwc-list-item .title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  :host(ee-autocomplete[cur-pp]) mwc-list-item .subtitle { font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-autocomplete[cur-pp]) mwc-list-item .subtitle[cur-same] { display: none; }
  :host(ee-autocomplete[cur-pp]) mwc-list-item.header.primary { height: 28px; margin-bottom: 4px; color: var(--cur-fg-muted); font: 500 12px/16px var(--cur-font-ui);
    --mdc-typography-subtitle1-font-size: 12px; --mdc-theme-text-primary-on-background: var(--cur-fg-muted); }
  :host(ee-autocomplete[cur-pp]) mwc-list-item.header.primary:hover { color: var(--cur-fg); --mdc-theme-text-primary-on-background: var(--cur-fg); }
  :host(ee-autocomplete[cur-pp]) mwc-list-item.header.primary mwc-icon { font-size: 0 !important; width: 14px; height: 14px; color: inherit !important; background: currentColor; ${maskCss('rotate-cw', '14px')} }
  :host(ee-autocomplete[cur-pp]) mwc-list-item.header.primary + li { margin: 0 -4px 4px !important; border-top: 1px solid var(--cur-border) !important; border-bottom: 0 !important; }
  :host(ee-autocomplete[cur-pp]) mwc-list-item.header.secondary { height: 28px; --mdc-typography-subtitle1-font-size: 11px; --mdc-typography-subtitle1-font-weight: 600;
    --mdc-theme-text-primary-on-background: var(--cur-fg-muted); text-transform: uppercase; letter-spacing: .06em; }
  :host(mwc-list-item[cur-pp]) .mdc-deprecated-list-item__text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  :host(mwc-list-item[cur-pp]) .mdc-deprecated-list-item__meta { width: auto !important; height: auto !important; max-width: 45%; margin-left: 12px !important; overflow: hidden;
    font: 400 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; text-overflow: ellipsis; white-space: nowrap; }
  :host(mwc-list-item[cur-pp]) .fake-activated-ripple { display: none !important; }
  :host(mwc-list-item.header.secondary[cur-pp]) .mdc-deprecated-list-item__text { font: 600 11px/16px var(--cur-font-ui) !important; letter-spacing: .06em; color: var(--cur-fg-muted) !important; }
  :host(mwc-list-item.header.primary[cur-pp]) .mdc-deprecated-list-item__text { font: 500 12px/16px var(--cur-font-ui) !important; color: inherit !important; }
  :host(ee-commit-config-dialog) .save-script-content { display: grid; gap: 16px; padding: 16px; box-sizing: border-box; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); }
  :host(ee-commit-config-dialog) .form-field { margin: 0 !important; padding: 0 !important; }
  :host(ee-commit-config-dialog) .form-field .header { margin: 0 0 6px !important; padding: 0 !important; font: 500 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(ee-commit-config-dialog) .path-picker, :host(ee-commit-config-dialog) .description ee-input {
    display: flex; align-items: stretch; height: 36px; box-sizing: border-box; margin: 0 !important; overflow: clip;
    border: 1px solid var(--cur-field-border); border-radius: 6px; background: var(--cur-field-bg); }
  :host(ee-commit-config-dialog) .path-picker:hover, :host(ee-commit-config-dialog) .description ee-input:hover { border-color: var(--cur-field-border-hover); }
  :host(ee-commit-config-dialog) .path-picker:focus-within, :host(ee-commit-config-dialog) .description ee-input:focus-within {
    border-color: var(--cur-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--cur-accent) 18%, transparent); }
  :host(ee-commit-config-dialog) .path-picker ee-dropdown-menu { flex: 0 1 auto; min-width: 0; max-width: calc(100% - 150px); margin: 0 !important; display: flex; align-items: center;
    background: var(--cur-ov-04); border-right: 1px solid var(--cur-field-border); }
  :host(ee-commit-config-dialog) .path-picker ee-input { flex: 1 1 auto; min-width: 0; margin: 0 !important; display: flex; align-items: center; }
  :host(ee-commit-config-dialog) .description ee-input { width: 100%; align-items: center; }
  /* locked to the workspace (prefillSave): no repository select, the workspace before the name */
  :host(ee-commit-config-dialog[cur-ws]) .path-picker ee-dropdown-menu { display: none !important; }
  :host(ee-commit-config-dialog) .cur-ws-path { flex: 0 1 auto; min-width: 0; max-width: calc(100% - 150px); display: flex !important; align-items: center; gap: 8px;
    margin: 0 !important; padding: 0 0 0 10px !important; box-sizing: border-box; font: 400 13px/34px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-commit-config-dialog) .cur-ws-path::before { content: ''; flex: none; width: 14px; height: 14px; background: var(--cur-accent);
    -webkit-mask: var(--cur-icon-folder-check) center / 14px no-repeat; mask: var(--cur-icon-folder-check) center / 14px no-repeat; }
  :host(ee-commit-config-dialog) .cur-ws-path > span { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  :host(ee-commit-config-dialog) .cur-commit-hint { margin-top: 6px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-commit-config-dialog) .cur-ws-hint { margin-top: 8px; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-commit-config-dialog) .cur-ws-change { all: unset; font-weight: 500; color: var(--cur-accent); cursor: pointer; }
  :host(ee-commit-config-dialog) .cur-ws-change:hover { text-decoration: underline; }
  :host(ee-commit-config-dialog) .cur-ws-change:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 2px; border-radius: 2px; }
  /* the inputs inside: no floating label, no underline, no box of their own */
  :host(ee-input[cur-field]) { display: flex; align-items: center; }
  :host(ee-input[cur-field]) paper-input { flex: 1; min-width: 0; width: 100%; margin: 0 !important; padding: 0 !important; border: 0 !important; background: none !important; box-shadow: none !important; }
  :host(paper-input[cur-field]) label { display: none !important; }
  :host(paper-input[cur-field]) input { width: 100% !important; min-width: 0 !important; box-sizing: border-box !important; height: 34px !important; padding: 0 10px !important; margin: 0 !important; border: 0 !important; outline: none !important; background: transparent !important;
    font: 400 13px/18px var(--cur-font-code) !important; color: var(--cur-fg) !important; caret-color: var(--cur-accent); }
  :host(paper-input[cur-field][cur-plain]) input { font-family: var(--cur-font-ui) !important; }
  :host(paper-input[cur-field][cur-tight]) input { padding-left: 5px !important; }
  :host(paper-input[cur-field]) input::placeholder { color: var(--cur-fg-muted) !important; }
  :host(paper-input-container[cur-field]) { padding: 0 !important; margin: 0 !important; border: 0 !important; background: none !important; box-shadow: none !important; }
  :host(paper-input-container[cur-field]) .floated-label-placeholder, :host(paper-input-container[cur-field]) .underline { display: none !important; }
  :host(paper-input-container[cur-field]) :is(.input-wrapper, .input-content) { padding: 0 !important; margin: 0 !important; border: 0 !important; background: none !important; box-shadow: none !important; }
  :host(paper-input-container[cur-field]) .add-on-content { position: absolute; }
  :host(ee-dropdown-menu[cur-field]) paper-dropdown-menu-light { margin: 0 !important; padding: 0 !important; width: 100%; }
  :host(paper-dropdown-menu-light[cur-field]) .dropdown-trigger { display: flex !important; align-items: center; gap: 4px; height: 34px; padding: 0 8px 0 10px !important; box-sizing: border-box; border: 0 !important; cursor: pointer; }
  :host(paper-dropdown-menu-light[cur-field]) .dropdown-trigger::before, :host(paper-dropdown-menu-light[cur-field]) .dropdown-trigger::after { display: none !important; }
  :host(paper-dropdown-menu-light[cur-field]) label { display: none !important; }
  :host(paper-dropdown-menu-light[cur-field]) #input { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 0 !important; border: 0 !important;
    font: 400 13px/18px var(--cur-font-code) !important; color: var(--cur-fg) !important; }
  :host(paper-dropdown-menu-light[cur-field]) iron-icon { position: static !important; flex: none; width: 16px !important; height: 16px !important; margin: 0 !important; color: var(--cur-fg-muted) !important; }
  :host(paper-dropdown-menu-light[cur-field]) .error { display: none !important; }
  /* its list: a .cur-menu-like card, 28px rows, the code font, the chosen one on --cur-bg-active */
  :host(ee-dropdown-menu[cur-field]) paper-listbox { padding: 4px !important; background: var(--cur-bg-elev) !important; border-radius: 8px; }
  :host(ee-dropdown-menu[cur-field]) paper-item { min-height: 28px !important; height: 28px; padding: 0 10px !important; border-radius: 4px; display: block !important; line-height: 28px !important;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font: 400 12px/28px var(--cur-font-code) !important; color: var(--cur-fg) !important; background: none !important; }
  :host(ee-dropdown-menu[cur-field]) paper-item:hover, :host(ee-dropdown-menu[cur-field]) paper-item:focus { background: var(--cur-bg-hover) !important; }
  :host(ee-dropdown-menu[cur-field]) paper-item.iron-selected { background: var(--cur-bg-active) !important; color: var(--cur-fg-strong) !important; font-weight: 600 !important; }
  :host(ee-dropdown-menu[cur-field]) paper-item::before { display: none !important; }
  /* NB: never set font-family on a bare :host — icon components (mwc-icon, iron-icon)
     rely on it for their ligature fonts. Fonts inherit from <body> anyway. */
  img[src*="_black_"], img[src*="black_24dp"], img[src*="black_18dp"] { filter: invert(.8); }
  ${IRON_ICON_CSS}
  ${IRON_ICON_HIDE_CSS}
  ${CHEVRON_CSS}
  :host(ee-zippy) .zippy > ::slotted([slot="header"]:hover) { border-radius: var(--cur-radius-sm) !important; }

  /* toolbar gear: hide the PNG, draw a line icon */
  :host(settings-menu) img.settings-icon {
    object-position: -9999px 0; width: 16px; height: 16px; filter: none !important;
    background-color: var(--cur-fg-muted); ${maskCss('settings')}
  }
  :host(settings-menu) .settings-menu-button:hover img.settings-icon { background-color: var(--cur-fg-strong); }
  /* title bar: light/dark toggle (a Material Icons ligature) becomes a line icon */
  :host(user-box) #toogleModeButton {
    font-size: 0 !important; width: 18px; height: 18px; padding: 0 !important; margin: 0 6px;
    display: inline-block; vertical-align: middle !important;
    background-color: var(--cur-fg-muted); ${maskCss('sun-moon', '18px')}
  }
  :host(user-box) iron-icon[icon="icons:help"], :host(user-box) iron-icon[icon="icons:feedback"],
  :host(ee-icon) iron-icon[icon="icons:help"], :host(ee-icon) iron-icon[icon="icons:feedback"] {
    width: 18px !important; height: 18px !important; ${maskCss('help', '18px')}
  }
  :host(ee-icon) iron-icon[icon="icons:feedback"] { ${maskCss('feedback', '18px')} }
  :host(ee-refresh-button) iron-icon { color: var(--cur-fg-muted); }
  :host(ee-refresh-button) ee-button:hover iron-icon { color: var(--cur-fg-strong); }

  /* panel tab strips: Scripts/Docs/Assets/AI and Inspector/Console/Tasks/Ask */
  :host(ee-tab-panel) .header {
    background: var(--cur-bg-side) !important; border-bottom: 1px solid var(--cur-border);
    padding-left: 6px !important; display: flex; align-items: stretch; gap: 2px;
  }
  :host(ee-tab-panel) .header button {
    background: transparent !important; color: var(--cur-fg-muted) !important;
    border: 0 !important; border-bottom: 1px solid transparent !important; border-radius: 0 !important;
    margin: 0 !important; padding: 4px 8px !important;
    font: 600 11px/14px var(--cur-font-ui) !important; text-transform: uppercase; letter-spacing: .06em;
    cursor: pointer; transition: color .12s;
  }
  :host(ee-tab-panel) .header button:hover { color: var(--cur-fg) !important; }
  :host(ee-tab-panel) .header button.selected {
    color: var(--cur-fg-strong) !important; border-bottom-color: var(--cur-fg-strong) !important;
  }
  :host(ee-tab-panel) .header button.selected .tab-icon,
  :host(ee-tab-panel) .header button .tab-icon { color: inherit !important; }
  :host(ee-tab-panel) .header button.highlight,
  :host(ee-tab-panel) .header button.error { color: var(--cur-warning) !important; }
  :host(ee-tab-panel) .header button.error.selected { border-bottom-color: var(--cur-warning) !important; }
  :host(ee-tab-panel) .header button.processing { background: transparent !important; color: var(--cur-accent) !important; animation: none; }
  :host(settings-menu[cur-hidden]) .settings-menu-button { opacity: 0 !important; pointer-events: none !important; }
  /* the activity rail drives these panels: their own tab strips go away */
  :host(ee-tab-panel[cur-railed]) .header { display: none !important; }
  :host(ee-tab) .wrapper, :host(ee-tab) .tab { background: var(--cur-bg-side); color: var(--cur-fg); }

  /* title-bar search: compact 28px "command centre" with its shortcut at the end */
  :host(ee-search-box) .search-field {
    background: var(--cur-bg-elev) !important; border: 1px solid var(--cur-border-strong) !important;
    border-radius: var(--cur-radius) !important; box-shadow: none !important; height: 28px !important;
    display: flex; align-items: center; box-sizing: border-box;
  }
  :host(ee-search-box) .search-field:hover { border-color: var(--cur-field-border-hover) !important; }
  :host(ee-search-box) .search-textbox { height: 26px !important; font-size: 13px !important; font-family: var(--cur-font-ui) !important; }
  :host(ee-search-box) .search-icon { width: 14px !important; height: 14px !important; margin: 0 8px 0 10px !important; }
  /* --cur-search-hint is set on <html> only where the shortcut is bound (macOS: ⌘K) */
  :host(ee-search-box) .search-field::after {
    content: var(--cur-search-hint, none); flex: none; margin: 0 8px 0 6px; padding: 0 4px;
    font: 400 11px/14px var(--cur-font-code); color: var(--cur-fg-muted);
    border: 1px solid var(--cur-border-strong); border-radius: var(--cur-radius-sm); pointer-events: none;
  }
  :host(ee-search-box) .search-field.focus::after { display: none; }
  :host(ee-search-box) .search-field.open::after { content: 'esc'; display: block; }
  :host(ee-search-box) .search-field.focus { border-color: var(--cur-accent) !important; box-shadow: 0 0 0 3px var(--cur-accent-soft) !important; }
  :host(ee-search-box) .search-textbox { background: transparent !important; color: var(--cur-fg) !important; }
  :host(ee-search-box) .search-textbox::placeholder { color: var(--cur-fg-muted); }
  :host(ee-search-box) .search-icon { color: var(--cur-fg-muted); }
  :host(ee-search-box) { display: block; position: relative; height: 28px; }
  /* results: a command palette, a card floating 6px under the field (it must not grow the box,
     or the centred bar would push the field out of sight) */
  :host(ee-search-box) .results-pane {
    position: absolute !important; top: 34px; left: 0; right: 0; z-index: 100;
    max-height: calc(100vh - 64px); overflow: auto; box-sizing: border-box; padding: 4px !important;
    background: var(--cur-bg-elev) !important; border: 1px solid var(--cur-border-strong) !important;
    border-radius: 10px !important; box-shadow: var(--cur-shadow) !important; color: var(--cur-fg);
  }
  /* Coordinates (go to): Orbit's own section on top of GEE's results (syncGoto) */
  :host(ee-search-box) .cur-goto { padding: 0 0 4px; margin: 0 0 4px; border-bottom: 1px solid var(--cur-border); }
  :host(ee-search-box) .cur-goto[hidden] { display: none; }
  :host(ee-search-box) .cur-goto-head {
    display: flex; align-items: center; gap: 8px; height: 28px; padding: 0 8px;
    font: 600 11px/14px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted);
  }
  :host(ee-search-box) .cur-goto-head::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('map-pin', '14px')} }
  :host(ee-search-box) .cur-goto-row {
    all: unset; box-sizing: border-box; width: 100%; height: 28px; padding: 0 8px; border-radius: 4px; cursor: pointer;
    display: flex; align-items: center; gap: 8px; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg);
  }
  :host(ee-search-box) .cur-goto-row:first-of-type, :host(ee-search-box) .cur-goto-row:hover, :host(ee-search-box) .cur-goto-row:focus-visible { background: var(--cur-bg-hover); }
  :host(ee-search-box) .cur-goto:hover .cur-goto-row:first-of-type:not(:hover) { background: transparent; }
  :host(ee-search-box) .cur-goto-label { white-space: nowrap; }
  :host(ee-search-box) .cur-goto-label b { font: 400 12px/16px var(--cur-font-code); color: var(--cur-fg-strong); }
  :host(ee-search-box) .cur-goto-note { flex: 1; font: 400 11px/14px var(--cur-font-ui); color: var(--cur-fg-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  :host(ee-search-box) .cur-goto-key { font: 400 11px/14px var(--cur-font-code); color: var(--cur-fg-muted); }
  :host(ee-search-box) ee-search-source { display: block; border: 0 !important; margin: 0 !important; padding: 0 !important; }
  /* sections with no results (GEE fades them) are hidden; cur-empty is set by syncSearchKinds */
  :host(ee-search-box) ee-search-source[cur-empty] { display: none !important; }
  :host(ee-search-box) ee-search-source:not([cur-empty]) ~ ee-search-source:not([cur-empty]) { border-top: 1px solid var(--cur-border) !important; margin: 4px -4px 0 !important; padding: 4px 4px 0 !important; }
  /* section heading: overline with the type's icon (cur-kind is set by syncSearchKinds) */
  :host(ee-search-source) .search-heading {
    height: 28px; display: flex !important; align-items: center; gap: 8px; padding: 0 8px !important; margin: 0 !important;
    font: 600 11px/14px var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted) !important;
  }
  :host(ee-search-source) .search-heading::before {
    content: ''; flex: none; width: 14px; height: 14px; background: currentColor;
    -webkit-mask: var(--cur-search-kind, var(--cur-icon-search)) center / 14px 14px no-repeat; mask: var(--cur-search-kind, var(--cur-icon-search)) center / 14px 14px no-repeat;
  }
  :host(ee-search-source[cur-kind="places"]) { --cur-search-kind: var(--cur-icon-map-pin); }
  :host(ee-search-source[cur-kind="rasters"]) { --cur-search-kind: var(--cur-icon-image); }
  :host(ee-search-source[cur-kind="tables"]) { --cur-search-kind: var(--cur-icon-table); }
  :host(ee-search-source) .search-contents { padding: 0 !important; margin: 0 !important; }
  /* 28px rows: matching text in 600, hover and keyboard selection in bg-hover (never an accent fill) */
  :host(ee-search-result-entry) .search-result {
    height: 28px; display: flex !important; align-items: center; gap: 8px; padding: 0 4px 0 8px !important; margin: 0 !important;
    border-radius: 6px; cursor: pointer; outline: none; background: transparent !important;
  }
  :host(ee-search-result-entry) .search-result:hover, :host(ee-search-result-entry) .search-result:focus,
  :host(ee-search-result-entry.selected) .search-result, :host(ee-search-result-entry) .search-result.selected { background: var(--cur-bg-hover) !important; }
  :host(ee-search-result-entry) .search-result-primary {
    order: 1; flex: 1; min-width: 0; display: flex !important; align-items: center; gap: 8px; padding: 0 !important;
  }
  :host(ee-search-result-entry) .title {
    flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    font: 400 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg) !important;
  }
  :host(ee-search-result-entry) .title .match { font-weight: 600 !important; color: var(--cur-fg-strong) !important; }
  /* GEE's "more »" becomes Show more */
  :host(ee-search-result-entry) .title .highlight { font-size: 0 !important; }
  :host(ee-search-result-entry) .title .highlight::after { content: 'Show more'; font: 500 12px/16px var(--cur-font-ui); color: var(--cur-accent); }
  :host(ee-search-result-entry) .search-label {
    flex: none; padding: 1px 6px; border-radius: 4px; background: var(--cur-ov-08) !important; border: 0 !important;
    font: 400 11px/14px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important;
  }
  /* GEE's "import »" becomes a 24px import icon button (accent glyph on accent-soft), shown on hover */
  :host(ee-search-result-entry) .search-result-secondary {
    order: 2; flex: none; display: none !important; width: 24px; height: 24px; padding: 0 !important; margin: 0 !important;
    position: relative; box-sizing: border-box; border: 0 !important; border-radius: 6px; float: none !important; line-height: 0 !important;
    background: var(--cur-accent-soft) !important; font-size: 0 !important; color: var(--cur-accent) !important;
  }
  :host(ee-search-result-entry) .search-result-secondary::after {
    /* absolute: GEE's hidden "import »" text still takes a line */
    content: ''; position: absolute; left: 5px; top: 5px; width: 14px; height: 14px; background: currentColor;
    -webkit-mask: var(--cur-icon-import) center / 14px 14px no-repeat; mask: var(--cur-icon-import) center / 14px 14px no-repeat;
  }
  :host(ee-search-result-entry) .search-result:hover .search-result-secondary,
  :host(ee-search-result-entry) .search-result:focus-within .search-result-secondary { display: block !important; }
  :host(ee-search-result-entry) .search-result-secondary:hover { background: color-mix(in srgb, var(--cur-accent) 22%, transparent) !important; }

  /* user / project box */
  :host(user-box) .user-box { background: transparent !important; }
  :host(user-box) .project-label {
    background: var(--cur-bg-elev) !important; border: 1px solid var(--cur-border-strong); box-shadow: none !important; color: var(--cur-fg);
  }
  :host(user-box) .project-label .project-id { color: var(--cur-fg) !important; }
  :host(user-box) #toogleModeButton, :host(user-box) .material-icons { color: var(--cur-fg-muted) !important; }
  :host(ee-icon) iron-icon { color: var(--ee-icon-color, var(--cur-fg-muted)); }

  /* paper / mwc primitives */
  :host(paper-item), :host(paper-item) .paper-item, .paper-item { background: transparent !important; color: var(--cur-fg) !important; }
  :host(paper-item:hover) { background: var(--cur-accent-soft) !important; }
  :host(ee-menu-button) paper-item:hover { background: var(--cur-accent-soft) !important; }
  :host(ee-menu-button) paper-item.divider { border-color: var(--cur-border) !important; }
  :host(paper-menu-button) .dropdown-content {
    background: var(--cur-bg-elev) !important; border: 1px solid var(--cur-border-strong); border-radius: var(--cur-radius) !important; box-shadow: var(--cur-shadow) !important;
  }
  :host(paper-tooltip) #tooltip {
    background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important; border: 1px solid var(--cur-border-strong); border-radius: var(--cur-radius) !important;
    padding: 4px 8px !important; font: 400 12px/16px var(--cur-font-ui) !important; opacity: 1 !important;
  }
  :host(paper-button) { border-radius: var(--cur-radius-sm) !important; }
  :host(ee-button) paper-button { border-radius: var(--cur-radius) !important; }
  :host(ee-button) paper-button.legacy { box-shadow: none !important; border: 1px solid var(--cur-field-border); }
  :host(ee-button) paper-button.action, :host(ee-button) paper-button.menu,
  :host(ee-button) paper-button.action.legacy, :host(ee-button) paper-button.menu.legacy {
    background: var(--cur-accent-strong) !important; color: #fff !important; border-color: var(--cur-accent-strong);
  }
  :host(ee-button) paper-button.action:hover, :host(ee-button) paper-button.menu:hover { background: var(--cur-accent-strong-hover) !important; filter: none; }
  :host(ee-button) paper-button:hover { filter: brightness(1.12); }
  /* ee-dialog confirmations ("Delete import", "Unsaved changes"): paper-dialog > .paper-dialog-title (h2),
     paper-dialog-scrollable (the light-DOM message), .buttons (ee-button.cancel-button, ee-button.ok-button) */
  :host(ee-dialog) {
    --paper-dialog-background-color: var(--cur-dialog-bg); --paper-dialog-color: var(--cur-fg);
    --ee-dialog-background-color: var(--cur-dialog-bg);
  }
  :host(ee-dialog) .dialog, :host(ee-dialog) paper-dialog, :host(ee-dialog) #dialog, :host(ee-dialog) .content {
    background: var(--cur-dialog-bg) !important; color: var(--cur-fg) !important;
    border: 1px solid var(--cur-hairline); border-radius: 12px !important; box-shadow: var(--cur-shadow-lg) !important;
    font-family: var(--cur-font-ui);
  }
  :host(ee-dialog) h1, :host(ee-dialog) h2, :host(ee-dialog) .title { font: 600 14px/20px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important; }
  :host(ee-button.cancel-button) paper-button, :host(ee-button.secondary) paper-button {
    background: transparent !important; color: var(--cur-fg) !important; border: 1px solid var(--cur-field-border) !important;
  }
  :host(ee-button.cancel-button) paper-button:hover, :host(ee-button.secondary) paper-button:hover { background: var(--cur-bg-hover) !important; border-color: var(--cur-field-border-hover) !important; filter: none; }
  :host(ee-dialog) paper-dialog { padding: 0 !important; margin: 0; overflow: hidden; }
  :host(ee-dialog) .paper-dialog-title {
    display: flex; align-items: center; box-sizing: border-box; height: 48px; margin: 0 !important; padding: 0 16px !important;
    border-bottom: 1px solid var(--cur-border);
  }
  :host(ee-dialog) .paper-dialog-title h2 { margin: 0 !important; padding: 0 !important; }
  :host(ee-dialog) paper-dialog-scrollable { margin: 0 !important; padding: 16px !important; font: 400 13px/20px var(--cur-font-ui); color: var(--cur-fg); }
  :host(ee-dialog) .buttons {
    display: flex; justify-content: flex-end; align-items: center; gap: 8px; box-sizing: border-box; height: 52px;
    margin: 0 !important; padding: 0 16px !important; border-top: 1px solid var(--cur-border);
  }
  :host(ee-dialog) .buttons ee-button { margin: 0 !important; padding: 0 !important; }
  :host(ee-button.ok-button) paper-button, :host(ee-button.cancel-button) paper-button {
    height: 28px !important; min-width: 0 !important; margin: 0 !important; padding: 0 12px !important; box-sizing: border-box;
    border-radius: 6px !important; font: 500 13px/18px var(--cur-font-ui) !important; text-transform: none !important; letter-spacing: 0 !important;
  }
  /* destructive confirmations (ok-button marked cur-danger by syncEmptyStates from the dialog title) */
  :host(ee-button[cur-danger]) paper-button, :host(ee-button[cur-danger]) paper-button.action {
    background: var(--cur-danger-strong) !important; color: #fff !important; border: 1px solid var(--cur-danger-strong) !important;
  }
  :host(ee-button[cur-danger]) paper-button:hover { filter: brightness(1.1); }
  /* GEE's captions are lowercase "cancel" / "ok" (it uppercased them); the danger OK reads "Delete" */
  :host(ee-button.cancel-button) paper-button { text-transform: capitalize !important; }
  :host(ee-button.ok-button) paper-button { text-transform: uppercase !important; }
  :host(ee-button[cur-danger]) paper-button { font-size: 0 !important; }
  :host(ee-button[cur-danger]) paper-button::after { content: 'Delete'; font: 500 13px/18px var(--cur-font-ui); text-transform: none; }
  /* a dialog with its own padding (Manage Apps) asks for none */
  :host(ee-dialog) paper-dialog-scrollable.no-padding { padding: 0 !important; }
  :host(paper-dialog-scrollable.no-padding) #scrollable { padding: 0 !important; }
  /* a dialog title can carry actions (Manage Apps' slot="title-actions") */
  :host(ee-dialog) .paper-dialog-title h2 { flex: 1; min-width: 0; }

  /* ---------- Share (… > ee-share-dialog > ee-dialog[cur-share]; DS ShareDialog, board 6.9) ----------
     syncShareDialog marks the parts: a head (users tile, "Share <kind>", the path), labels over 36px fields,
     the role and app pickers as Orbit selects, outline buttons, Orbit's checkbox, the link as a copy field. */
  :host(ee-dialog[cur-share]) paper-dialog { width: min(560px, calc(100vw - 64px)) !important; max-width: none !important; }
  :host(ee-dialog[cur-share]) .cur-sh-path { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: rtl; text-align: left;
    font: 400 12px/18px var(--cur-font-code); color: var(--cur-fg-muted); }
  :host(ee-share-dialog) .acl { display: flex; flex-direction: column; gap: 8px; margin: 0 !important; padding: 16px !important; font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); }
  :host(ee-share-dialog) .cur-sh-label { margin: 8px 0 -2px; font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-share-dialog) .cur-sh-label:first-child { margin-top: 0; }
  :host(ee-share-dialog) .acl-row { display: flex !important; align-items: center; gap: 8px; margin: 0 !important; padding: 0 !important; height: auto !important; }
  :host(ee-share-dialog) .acl-row > :is(paper-input, ee-dropdown-menu) { box-sizing: border-box; height: 36px; margin: 0 !important; padding: 0 !important; position: relative; top: 0 !important; transform: none !important;
    background: var(--cur-field-bg); border: 1px solid var(--cur-field-border); border-radius: 6px; }
  :host(ee-share-dialog) .acl-row > :is(paper-input, ee-dropdown-menu):hover { border-color: var(--cur-field-border-hover); }
  :host(ee-share-dialog) .acl-row > :is(paper-input, ee-dropdown-menu):focus-within { border-color: var(--cur-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--cur-accent) 18%, transparent); }
  :host(ee-share-dialog) .acl-row > paper-input, :host(ee-share-dialog) .acl-row > ee-dropdown-menu.appPicker { flex: 1 1 auto; min-width: 0; width: auto !important; }
  :host(ee-share-dialog) .acl-row > ee-dropdown-menu.accessType { flex: none; width: 112px !important; }
  :host(ee-share-dialog) .acl-row > ee-button { flex: none; margin: 0 !important; padding: 0 !important; }
  :host(ee-share-dialog) .acl-members:empty { display: none; }
  :host(ee-share-dialog) .acl-members { border: 1px solid var(--cur-border); border-radius: 8px; overflow: hidden; }
  :host(ee-share-dialog) .acl-members > * { box-sizing: border-box; min-height: 36px; padding: 0 6px 0 12px !important; margin: 0 !important; border-bottom: 1px solid var(--cur-border); }
  :host(ee-share-dialog) .acl-members > :last-child { border-bottom: 0; }
  :host(ee-share-dialog) .is-public-checkbox { margin: 4px 0 0 !important; padding: 0 !important; }
  :host(ee-share-dialog) paper-checkbox { font: 400 13px/18px var(--cur-font-ui); --paper-checkbox-size: 16px; --paper-checkbox-label-color: var(--cur-fg);
    --paper-checkbox-unchecked-color: var(--cur-field-border-hover); --paper-checkbox-checked-color: var(--cur-accent-strong); --paper-checkbox-checkmark-color: #fff;
    --paper-checkbox-unchecked-ink-color: transparent; --paper-checkbox-checked-ink-color: transparent; --paper-checkbox-label-spacing: 8px; }
  :host(ee-share-dialog) .share-link-wrapper { margin: 0 !important; padding: 16px !important; border-top: 1px solid var(--cur-border); }
  :host(share-asset-dialog) ee-share-dialog > p { margin: 0 0 6px !important; font: 500 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(ee-copy-box) .wrapper { position: relative; display: block !important; margin: 0 !important; padding: 0 !important; }
  :host(ee-copy-box) paper-textarea { display: block; box-sizing: border-box; width: 100% !important; margin: 0 !important; padding: 7px 36px 7px 10px !important;
    background: var(--cur-field-bg); border: 1px solid var(--cur-field-border); border-radius: 6px; font: 400 12px/18px var(--cur-font-code); color: var(--cur-fg); }
  :host(paper-textarea[cur-field]) iron-autogrow-textarea { font: 400 12px/18px var(--cur-font-code) !important; color: var(--cur-fg) !important; word-break: break-all; }
  :host(paper-textarea[cur-field]) label { display: none !important; }
  :host(ee-copy-box) .wrapper > ee-icon { position: absolute !important; right: 6px; top: 6px; margin: 0 !important; width: 24px !important; height: 24px !important; border-radius: 4px;
    display: grid !important; place-items: center; color: var(--cur-fg-muted); cursor: pointer; }
  :host(ee-copy-box) .wrapper > ee-icon::before { content: ''; grid-area: 1 / 1; width: 14px; height: 14px; background: currentColor; ${maskCss('copy', '14px')} }
  :host(ee-copy-box) .wrapper > ee-icon:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  :host(paper-dropdown-menu-light[cur-field][cur-plain]) #input { font-family: var(--cur-font-ui) !important; }
  /* an empty select shows its label as a placeholder (the app picker) */
  :host(paper-dropdown-menu-light[cur-field]:not([has-value])) .dropdown-trigger { position: relative; }
  :host(paper-dropdown-menu-light[cur-field][cur-plain]:not([has-value])) label { display: block !important; position: absolute !important; left: 10px; right: 30px; top: 50% !important;
    transform: translateY(-50%) !important; margin: 0 !important; padding: 0 !important; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; pointer-events: none;
    font: 400 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; transition: none !important; }
  :host(ee-dropdown-menu[cur-field][cur-plain]) paper-item { font-family: var(--cur-font-ui) !important; }
  :host(ee-button[cur-btn="outline"]) paper-button { background: transparent !important; color: var(--cur-fg) !important; border: 1px solid var(--cur-field-border) !important; height: 36px !important; }
  :host(ee-button[cur-btn="outline"]) paper-button:hover { background: var(--cur-bg-hover) !important; border-color: var(--cur-field-border-hover) !important; filter: none; }

  /* ---------- Upload (body > ee-upload-dialog > ee-dialog[cur-upload]; DS UploadDialog) ----------
     syncUploadDialog marks the parts: a head (upload tile, "Upload image"), overline sections, the file
     picker as a dropzone, the asset ID as one field locked to the Assets workspace, the properties as a
     table, Advanced options as a disclosure, Learn more in the footer. */
  :host(ee-dialog[cur-upload]) paper-dialog { width: min(560px, calc(100vw - 64px)) !important; max-width: none !important; }
  :host(ee-dialog:is([cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-up-x { all: unset; flex: none; width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center; color: var(--cur-fg-muted); cursor: pointer; }
  :host(ee-dialog:is([cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-up-x::before { content: ''; width: 16px; height: 16px; background: currentColor; ${maskCss('x', '16px')} }
  :host(ee-dialog:is([cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-up-x:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  :host(ee-dialog:is([cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-up-x:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  :host(ee-upload-dialog) ee-dialog > :not([slot]) { margin-left: 16px !important; margin-right: 16px !important; }
  :host(ee-upload-dialog) #drag-and-drop-field { margin-top: 16px !important; padding: 0 !important; border: 0 !important; background: none !important; }
  :host(ee-upload-dialog) h3 { margin: 20px 0 8px; padding: 0; font: 600 11px/16px var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted) !important; }
  :host(ee-upload-dialog) #drag-and-drop-field > h3 { margin: 0 0 8px !important; }
  /* Advanced options: a disclosure row with a summary on the right */
  :host(ee-upload-dialog) h3[data-cur="adv"] { display: flex; align-items: center; gap: 6px; height: 28px; margin-top: 16px; margin-bottom: 0; padding: 0 4px 0 2px; border-radius: 6px; cursor: pointer; user-select: none; }
  :host(ee-upload-dialog) h3[data-cur="adv"]::before { content: ''; flex: none; width: 14px; height: 14px; background: currentColor; ${maskCss('chevron', '14px')} transition: transform .15s; }
  :host(ee-upload-dialog) h3[data-cur="adv"][aria-expanded="true"]::before { transform: rotate(90deg); }
  :host(ee-upload-dialog) h3[data-cur="adv"]:hover { background: var(--cur-bg-hover); color: var(--cur-fg) !important; }
  :host(ee-upload-dialog) h3[data-cur="adv"]:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 0; }
  :host(ee-upload-dialog) h3[data-cur="adv"] .cur-up-sum { margin-left: auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font: 400 12px/16px var(--cur-font-ui); letter-spacing: 0; text-transform: none; color: var(--cur-fg-muted); font-variant-numeric: tabular-nums; }
  :host(ee-upload-dialog) h3[data-cur="adv"][aria-expanded="true"] .cur-up-sum { visibility: hidden; }
  :host(ee-upload-dialog) h3[data-cur="adv"][aria-expanded="false"] + * { display: none; }
  :host(ee-upload-dialog) h3[data-cur="adv"][aria-expanded="false"] { margin-bottom: 16px; }
  :host(ee-upload-dialog) h3[data-cur="adv"][aria-expanded="true"] + * { margin-top: 8px !important; margin-bottom: 16px !important; }
  /* the asset ID: one 36px field (the project select + the path), or the workspace + the name */
  :host(ee-upload-dialog) .row[cur-up-id] { display: flex; align-items: stretch; height: 36px; box-sizing: border-box; overflow: clip; padding: 0 !important;
    border: 1px solid var(--cur-field-border); border-radius: 6px; background: var(--cur-field-bg); }
  :host(ee-upload-dialog) .row[cur-up-id]:hover { border-color: var(--cur-field-border-hover); }
  :host(ee-upload-dialog) .row[cur-up-id]:focus-within { border-color: var(--cur-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--cur-accent) 18%, transparent); }
  :host(ee-upload-dialog) .row[cur-up-id] > ee-dropdown-menu { flex: 0 1 auto; min-width: 0; max-width: calc(100% - 150px); margin: 0 !important; display: flex; align-items: center;
    background: var(--cur-ov-04); border-right: 1px solid var(--cur-field-border); }
  :host(ee-upload-dialog) .row[cur-up-id] > ee-input { flex: 1 1 auto; min-width: 0; width: auto !important; margin: 0 !important; display: flex; align-items: center; }
  :host(ee-upload-dialog) .row[cur-up-id][cur-ws] > ee-dropdown-menu { display: none; }
  :host(ee-upload-dialog) .cur-ws-path { flex: 0 1 auto; min-width: 0; max-width: calc(100% - 150px); display: flex; align-items: center; gap: 8px; margin: 0; padding: 0 0 0 10px;
    box-sizing: border-box; font: 400 13px/34px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-upload-dialog) .cur-ws-path::before { content: ''; flex: none; width: 14px; height: 14px; background: var(--cur-accent); ${maskCss('folder-check', '14px')} }
  :host(ee-upload-dialog) .cur-ws-path > span { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  :host(ee-upload-dialog) .cur-ws-hint { margin-top: 8px !important; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-upload-dialog) .cur-ws-change { all: unset; font-weight: 500; color: var(--cur-accent); cursor: pointer; }
  :host(ee-upload-dialog) .cur-ws-change:hover { text-decoration: underline; }
  :host(ee-upload-dialog) .cur-ws-change:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 2px; border-radius: 2px; }
  :host(ee-upload-dialog) .cur-up-full { margin-top: 4px !important; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); word-break: break-all; }
  :host(ee-upload-dialog) .cur-up-full:empty { display: none; }
  /* footer: Learn more on the left, Upload with its icon */
  :host(ee-upload-dialog) .cur-up-learn { margin: 0 auto 0 0 !important; padding: 0 !important; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-upload-dialog) .cur-up-learn a { color: var(--cur-accent) !important; text-decoration: none; }
  :host(ee-upload-dialog) .cur-up-learn a:hover { text-decoration: underline; }
  :host(ee-button[cur-up-ok]) paper-button { display: inline-flex !important; align-items: center; gap: 6px; text-transform: capitalize !important; }
  :host(ee-button[cur-up-ok][cur-up-wait]) { opacity: .45; pointer-events: none; }
  :host(ee-button[cur-up-ok]) paper-button::before { content: ''; flex: none; width: 14px; height: 14px; background: currentColor; ${maskCss('upload', '14px')} }
  /* source files: GEE's picker under a dropzone (its label covers the zone, so a click browses) */
  :host(file-list[cur-up]) .file-button-wrapper { position: relative; display: block !important; margin: 0 !important; padding: 0 !important; }
  :host(file-list[cur-up]) .file-explanation { display: none !important; }
  :host(file-list[cur-up]) label.file-type-input { position: absolute !important; inset: 0; z-index: 1; display: block !important; margin: 0 !important; opacity: 0; overflow: hidden; cursor: pointer; }
  :host(file-list[cur-up]) .cur-up-drop { display: grid; justify-items: center; gap: 4px; padding: 18px 16px; box-sizing: border-box; text-align: center;
    border: 1px dashed var(--cur-field-border); border-radius: 8px; background: var(--cur-field-bg); transition: border-color .12s, background-color .12s; }
  :host(file-list[cur-up]) .file-button-wrapper:hover .cur-up-drop { border-color: var(--cur-field-border-hover); }
  :host(file-list[cur-up]) .file-button-wrapper:focus-within .cur-up-drop { border-color: var(--cur-accent); }
  :host(file-list[cur-up][cur-drag]) .cur-up-drop { border-style: solid; border-color: var(--cur-accent); background: var(--cur-accent-soft); }
  :host(file-list[cur-up][cur-has]) .cur-up-drop { grid-template-columns: auto auto; justify-content: center; align-items: center; column-gap: 8px; padding: 10px 16px; }
  :host(file-list[cur-up][cur-has]) .cur-up-drop-ext { grid-column: 1 / -1; }
  :host(file-list[cur-up]) .cur-up-drop-ic { width: 20px; height: 20px; background: var(--cur-fg-muted); ${maskCss('cloud-upload', '20px')} }
  :host(file-list[cur-up][cur-drag]) .cur-up-drop-ic { background: var(--cur-accent); }
  :host(file-list[cur-up]) .cur-up-drop-t { font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); }
  :host(file-list[cur-up]) .cur-up-drop-t b { font-weight: 500; color: var(--cur-accent); }
  :host(file-list[cur-up]) .cur-up-drop-ext { font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(file-list[cur-up]) .file-list { margin: 0 !important; padding: 0 !important; }
  :host(file-list[cur-up][cur-has]) .file-list { margin-top: 8px !important; border: 1px solid var(--cur-border); border-radius: 8px; overflow: hidden; }
  :host(file-list[cur-up]) .file-table-container, :host(file-list[cur-up]) paper-listbox { margin: 0 !important; padding: 0 !important; background: none !important; max-height: 180px; overflow: auto; }
  :host(file-list[cur-up]) paper-item { display: flex !important; align-items: center; gap: 8px; min-height: 32px !important; height: 32px; padding: 0 4px 0 10px !important; box-sizing: border-box;
    border-bottom: 1px solid var(--cur-border); background: none !important; font: 400 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg) !important; }
  :host(file-list[cur-up]) paper-item:last-child { border-bottom: 0; }
  :host(file-list[cur-up]) paper-item::before { content: ''; flex: none; position: static !important; width: 14px; height: 14px; background: var(--cur-fg-muted) !important; opacity: 1 !important; ${maskCss('file', '14px')} }
  :host(file-list[cur-up]) paper-item:hover { background: var(--cur-bg-hover) !important; }
  :host(file-list[cur-up]) .file-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  :host(:is(file-list, ee-property-list)[cur-up]) iron-icon.remove { flex: none; width: 14px !important; height: 14px !important; padding: 5px; margin: 0 !important; border-radius: 4px; cursor: pointer;
    color: var(--cur-fg-muted) !important; --iron-icon-width: 14px; --iron-icon-height: 14px; }
  :host(:is(file-list, ee-property-list)[cur-up]) iron-icon.remove:hover { background: var(--cur-bg-hover); color: var(--cur-error) !important; }
  /* properties: a table (PROPERTY / VALUE), borderless cells, ghost buttons under it */
  :host(ee-property-list[cur-up]) > p, :host(ee-property-list[cur-up]) p { margin: 0 0 8px !important; font: 400 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(ee-property-list[cur-up]) .header-container { display: flex; align-items: center; height: 28px; margin: 0 !important; padding: 0 28px 0 0; border-bottom: 1px solid var(--cur-border); }
  :host(ee-property-list[cur-up]:not([cur-rows])) .header-container { display: none !important; }
  :host(ee-property-list[cur-up]) .header-container h4 { flex: 1 1 0; margin: 0 !important; padding: 0 10px !important; font: 600 11px/16px var(--cur-font-ui) !important; letter-spacing: .06em;
    text-transform: uppercase; color: var(--cur-fg-muted) !important; }
  :host(ee-property-list[cur-up]) .property-row { display: flex !important; align-items: center; height: 36px; margin: 0 !important; padding: 0 !important; border-bottom: 1px solid var(--cur-border); }
  :host(ee-property-list[cur-up]) .property-row > :is(input, ee-date-input) { flex: 1 1 0; min-width: 0; width: auto !important; height: 100%; box-sizing: border-box; margin: 0 !important; padding: 0 10px !important;
    border: 0 !important; border-radius: 0; outline: none; background: transparent !important; font: 400 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg) !important; caret-color: var(--cur-accent); }
  :host(ee-property-list[cur-up]) .property-row > ee-date-input { padding: 0 !important; display: flex; align-items: center; }
  :host(ee-property-list[cur-up]) .property-row > input.property { border-right: 1px solid var(--cur-border) !important; }
  :host(ee-property-list[cur-up]) .property-row > :is(input, ee-date-input):hover { background: var(--cur-ov-04) !important; }
  :host(ee-property-list[cur-up]) .property-row > :is(input, ee-date-input):focus-within { background: var(--cur-field-bg) !important; box-shadow: inset 0 0 0 1px var(--cur-accent); }
  :host(ee-property-list[cur-up]) .property-row > input::placeholder { color: var(--cur-fg-muted); }
  :host(ee-property-list[cur-up]) .add-button-container { display: flex !important; flex-wrap: wrap; justify-content: flex-start !important; gap: 4px; margin: 8px 0 0 -4px !important; padding: 0 !important; }
  :host(ee-property-list[cur-up]) .add-button-container paper-button { display: inline-flex !important; align-items: center; gap: 6px; height: 24px; min-width: 0 !important; margin: 0 !important; padding: 0 8px !important;
    border-radius: 6px; background: transparent !important; box-shadow: none !important; font: 500 12px/16px var(--cur-font-ui) !important; letter-spacing: 0 !important; text-transform: none !important;
    color: var(--cur-fg-muted) !important; }
  :host(ee-property-list[cur-up]) .add-button-container paper-button:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; }
  :host(ee-property-list[cur-up]) .add-button-container paper-button::before { content: ''; flex: none; width: 14px; height: 14px; background: currentColor; ${maskCss('plus', '14px')} }
  :host(ee-property-list[cur-up]) .add-button-container paper-button:is(.start-time, .end-time)::before { ${maskCss('calendar', '14px')} }
  :host(ee-property-list[cur-up]) .add-button-container paper-button.main { order: 0; }
  :host(ee-property-list[cur-up]) .add-button-container paper-button.start-time { order: 1; }
  :host(ee-property-list[cur-up]) .add-button-container paper-button.end-time { order: 2; }
  :host(ee-property-list[cur-up]) paper-ripple { display: none !important; }
  :host(ee-date-input[cur-up]) .date-container { display: flex !important; align-items: center; width: 100%; height: 36px; margin: 0 !important; padding: 0 !important; border: 0 !important; background: none !important; }
  :host(ee-date-input[cur-up]) input.date-input { flex: 1; min-width: 0; height: 100%; box-sizing: border-box; margin: 0 !important; padding: 0 10px !important; border: 0 !important; outline: none;
    background: transparent !important; font: 400 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg) !important; font-variant-numeric: tabular-nums; caret-color: var(--cur-accent); }
  :host(ee-date-input[cur-up]) input.date-input::placeholder { color: var(--cur-fg-muted); }
  /* the native date picker: only its (invisible) indicator, drawn as a calendar mask in the muted colour */
  :host(ee-date-input[cur-up]) input.date-picker { position: static !important; flex: none; align-self: center !important; width: 16px !important; height: 16px !important; margin: 0 10px 0 0 !important; padding: 0 !important; border: 0 !important;
    background: var(--cur-fg-muted) !important; color: transparent !important; cursor: pointer; ${maskCss('calendar', '16px')} }
  :host(ee-date-input[cur-up]) input.date-picker:hover { background: var(--cur-fg-strong) !important; }
  :host(ee-date-input[cur-up]) input.date-picker::-webkit-calendar-picker-indicator { opacity: 0; width: 100%; height: 100%; margin: 0; padding: 0; cursor: pointer; }
  :host(ee-date-input[cur-up]) input.date-picker::-webkit-datetime-edit { display: none; }
  /* advanced options: a two-column grid of labelled 36px fields, help icons after the labels */
  :host(:is(image-advanced-options, table-advanced-options, csv-advanced-options)[cur-up]) { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 16px; }
  :host([cur-up]) .option-container { display: grid !important; grid-template-columns: auto 1fr; align-items: center; gap: 6px; margin: 0 !important; padding: 0 !important; min-width: 0; }
  :host([cur-up]) .option-container > .cur-up-label { grid-column: 1; grid-row: 1; font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host([cur-up]) .option-container > ee-icon { grid-column: 2; grid-row: 1; justify-self: start; margin: 0 !important; --cur-iron-size: 14px; color: var(--cur-fg-muted); }
  :host([cur-up]) .option-container > :is(paper-input, ee-dropdown-menu) { grid-column: 1 / -1; grid-row: 2; width: auto !important; height: 36px; box-sizing: border-box; margin: 0 !important; padding: 0 !important;
    display: flex; align-items: center; background: var(--cur-field-bg); border: 1px solid var(--cur-field-border); border-radius: 6px; }
  :host([cur-up]) .option-container > :is(paper-input, ee-dropdown-menu):hover { border-color: var(--cur-field-border-hover); }
  :host([cur-up]) .option-container > :is(paper-input, ee-dropdown-menu):focus-within { border-color: var(--cur-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--cur-accent) 18%, transparent); }
  :host([cur-up]) .option-container > iron-icon.charset-search { display: none !important; }
  :host(paper-dropdown-menu-light[cur-up-sel]) #input { font-family: var(--cur-font-ui) !important; }
  :host(ee-dropdown-menu[cur-field]) paper-dropdown-menu-light[cur-up-sel] ~ * paper-item, :host(ee-dropdown-menu[cur-field]:has(paper-dropdown-menu-light[cur-up-sel])) paper-item { font-family: var(--cur-font-ui) !important; }
  :host([cur-up]) .option-container > paper-checkbox { grid-column: 1; grid-row: 1; margin: 0 !important; font: 400 13px/18px var(--cur-font-ui); --paper-checkbox-size: 16px; --paper-checkbox-label-color: var(--cur-fg);
    --paper-checkbox-unchecked-color: var(--cur-field-border-hover); --paper-checkbox-checked-color: var(--cur-accent-strong); --paper-checkbox-checkmark-color: #fff;
    --paper-checkbox-unchecked-ink-color: transparent; --paper-checkbox-checked-ink-color: transparent; --paper-checkbox-label-spacing: 8px; }
  :host([cur-up]) .option-container:has(> paper-checkbox) { align-self: end; height: 36px; }

  /* ---------- Asset details (asset-dialog > ee-dialog[cur-asset]; DS AssetDetails, board 6.8) ----------
     syncAssetDialog marks the dialog, puts a head (kind tile, name, kind pill) in place of the title text and
     gives the header buttons icons. Left: thumbnail card, asset ID field, details list; right: text tabs. */
  :host(ee-dialog[cur-asset]) paper-dialog { width: min(1040px, calc(100vw - 64px)) !important; max-width: none !important; }
  :host(ee-dialog:is([cur-asset], [cur-share], [cur-upload], [cur-commit], [cur-project], [cur-tconf])) .paper-dialog-title { gap: 8px; padding: 0 12px 0 16px !important; }
  :host(ee-dialog:is([cur-asset], [cur-share], [cur-upload], [cur-commit], [cur-project], [cur-tconf])) .paper-dialog-title h2 { display: none; }
  :host(ee-dialog:is([cur-asset], [cur-share], [cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-ad-head { flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; }
  :host(ee-dialog:is([cur-asset], [cur-share], [cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-ad-tile { flex: none; width: 28px; height: 28px; border-radius: 6px; display: grid; place-items: center;
    background: color-mix(in srgb, var(--k, var(--cur-accent)) 16%, transparent); }
  :host(ee-dialog:is([cur-asset], [cur-share], [cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-ad-tile::before { content: ''; width: 16px; height: 16px; background: var(--k, var(--cur-accent));
    -webkit-mask: var(--i) center / 16px 16px no-repeat; mask: var(--i) center / 16px 16px no-repeat; }
  :host(ee-dialog:is([cur-asset], [cur-share], [cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-ad-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 600 14px/20px var(--cur-font-ui); color: var(--cur-fg-strong); }
  :host(ee-dialog:is([cur-asset], [cur-share], [cur-upload], [cur-commit], [cur-project], [cur-tconf])) .cur-ad-kind { flex: none; padding: 0 6px; border-radius: 4px; background: var(--cur-ov-08); font: 500 11px/18px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(asset-dialog) .title-actions { display: flex; align-items: center; gap: 4px; margin: 0 !important; }
  :host(asset-dialog) .title-actions ee-button { margin: 0 !important; padding: 0 !important; }
  :host(ee-button[cur-ic]) paper-button::before { -webkit-mask-image: var(--cur-ic-mask) !important; mask-image: var(--cur-ic-mask) !important; }
  :host(ee-button[cur-ic="import"]) { --cur-ic-mask: var(--cur-icon-import); }
  :host(ee-button[cur-ic="users"]) { --cur-ic-mask: var(--cur-icon-users); }
  :host(ee-button[cur-ic="trash"]) { --cur-ic-mask: var(--cur-icon-trash); }
  :host(ee-button[cur-ic="plus"]) { --cur-ic-mask: var(--cur-icon-plus); }
  :host(asset-dialog) #add-image-button { margin: 0 0 8px -8px !important; padding: 0 !important; }
  :host(ee-button[cur-btn]) paper-button[disabled] { color: var(--cur-fg-subtle) !important; background: transparent !important; }
  :host(ee-button[cur-ic="trash"]) paper-button:hover { color: var(--cur-error) !important; }
  :host(asset-dialog) .edit-toggle { margin: 0 0 0 8px !important; padding: 0 4px 0 12px !important; height: 20px; border-left: 1px solid var(--cur-border);
    font: 500 13px/20px var(--cur-font-ui); color: var(--cur-fg);
    --paper-toggle-button-label-color: var(--cur-fg); --paper-toggle-button-unchecked-bar-color: var(--cur-ov-18);
    --paper-toggle-button-unchecked-button-color: var(--cur-fg-muted); --paper-toggle-button-checked-bar-color: var(--cur-accent);
    --paper-toggle-button-checked-button-color: var(--cur-accent); --paper-toggle-button-unchecked-ink-color: transparent; --paper-toggle-button-checked-ink-color: transparent; }
  :host(asset-dialog) ee-dialog > div.panels { width: 100% !important; max-width: none !important; height: min(620px, calc(100vh - 164px)) !important; max-height: none !important; font: 400 13px/20px var(--cur-font-ui); color: var(--cur-fg); }
  :host(asset-dialog) .metadata-panel { flex: none !important; width: 320px !important; min-width: 320px !important; max-width: none !important; box-sizing: border-box; overflow: auto !important; padding: 16px !important; border-right: 1px solid var(--cur-border); }
  :host(asset-dialog) #asset-title:empty { display: none; }
  :host(asset-dialog) .container { display: block !important; height: auto !important; margin: 0 !important; padding: 0 !important; }
  :host(asset-dialog) .asset-metadata { display: flex; flex-direction: column; gap: 16px; margin: 0 !important; padding: 0 !important; }
  /* the thumbnail card: the asset's footprint, the world locator as an inset (scaled, so GEE's extent box stays on it) */
  :host(asset-dialog) .asset-thumbnail { position: relative !important; width: 100% !important; height: 200px !important; margin: 0 !important; padding: 0 !important; box-sizing: border-box;
    border: 1px solid var(--cur-border); border-radius: 10px; background: var(--cur-ov-04); overflow: hidden; }
  :host(asset-dialog) .asset-thumbnail img.main { position: absolute !important; left: 12px !important; top: 12px !important; width: calc(100% - 24px) !important; height: calc(100% - 24px) !important;
    margin: 0 !important; object-fit: contain; border: 0 !important; }
  :host(asset-dialog) .asset-thumbnail .bounding-thumbnail { position: absolute !important; left: 8px !important; bottom: 8px !important; top: auto !important; margin: 0 !important;
    transform: scale(.58); transform-origin: 0 100%; border-radius: 8px; overflow: hidden; outline: 2px solid var(--cur-hairline); z-index: 1; }
  :host(asset-dialog) .asset-thumbnail .bounding-thumbnail img.world { display: block; border: 0 !important; filter: saturate(.6); }
  :host(asset-dialog) .asset-thumbnail > ee-icon { position: absolute !important; top: 6px; right: 6px; left: auto !important; bottom: auto !important; margin: 0 !important;
    width: 24px; height: 24px; border-radius: 4px; display: grid; place-items: center; color: var(--cur-fg-muted); --cur-iron-size: 14px; z-index: 1; }
  :host(asset-dialog) .asset-thumbnail > ee-icon:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  /* the asset ID: a label over a field-like box with the copy button inside */
  :host(asset-dialog) .asset-id { position: relative; margin: 0 !important; padding: 0 !important; }
  :host(asset-dialog) .asset-id h4 { margin: 0 0 6px !important; font: 500 0/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(asset-dialog) .asset-id h4::after { content: 'Asset ID'; font-size: 12px; }
  :host(asset-dialog) #asset-id { margin: 0 !important; padding: 8px 36px 8px 10px !important; box-sizing: border-box; width: 100%;
    background: var(--cur-field-bg) !important; border: 1px solid var(--cur-field-border); border-radius: 6px;
    font: 400 12px/18px var(--cur-font-code) !important; color: var(--cur-fg) !important; word-break: break-all; user-select: all; }
  :host(asset-dialog) .asset-id ee-icon.copy-icon { position: absolute !important; right: 6px; top: 28px; margin: 0 !important; width: 24px !important; height: 24px !important; border-radius: 4px;
    display: grid !important; place-items: center; color: var(--cur-fg-muted); cursor: pointer; z-index: 1; }
  :host(asset-dialog) .asset-id ee-icon.copy-icon::before { content: ''; grid-area: 1 / 1; width: 14px; height: 14px; background: currentColor; ${maskCss('copy', '14px')} }
  :host(ee-icon[cur-copy]) iron-icon { display: none !important; }
  :host(asset-dialog) .asset-id ee-icon.copy-icon:hover { background: var(--cur-bg-hover); color: var(--cur-fg-strong); }
  :host(asset-dialog) .copied-bar { position: absolute !important; right: 4px; top: -2px; margin: 0 !important; padding: 0 8px !important; height: 20px; border-radius: 6px;
    background: var(--cur-tooltip-bg, var(--cur-bg-elev)) !important; border: 1px solid var(--cur-hairline); font: 500 12px/18px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important; }
  :host(asset-dialog) .copied-bar.collapsed { opacity: 0; pointer-events: none; }
  /* the details: a label column and the values */
  :host(asset-dialog) .inline-metadata { display: grid !important; grid-template-columns: 112px minmax(0, 1fr); align-items: center; row-gap: 4px;
    min-height: 28px; margin: 0 !important; padding: 0 !important; }
  :host(asset-dialog) .asset-metadata > .inline-metadata + .inline-metadata { margin-top: -12px !important; }
  :host(asset-dialog) .inline-metadata h4.inline-header { margin: 0 !important; font: 400 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(asset-dialog) .inline-metadata p.inline-data { margin: 0 !important; font: 400 13px/20px var(--cur-font-ui) !important; color: var(--cur-fg) !important; font-variant-numeric: tabular-nums; }
  :host(asset-dialog) .inline-metadata h4.block-header { display: none; }
  :host(asset-dialog) .inline-metadata p.block-data { grid-column: 1 / -1; display: grid; grid-template-columns: 112px minmax(0, 1fr); align-items: center; margin: 0 !important;
    font: 400 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(asset-dialog) .inline-metadata p.error-message { grid-column: 1 / -1; margin: 0 !important; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-error) !important; }
  :host(asset-dialog) .inline-metadata p.error-message:empty { display: none; }
  :host(asset-dialog) ee-date-input { display: block; min-width: 0; }
  :host(ee-date-input) .date-container { display: flex; align-items: center; gap: 4px; }
  :host(ee-date-input) input.date-input { box-sizing: border-box; flex: 1; min-width: 0; height: 28px; margin: 0; padding: 0 8px; border-radius: 6px;
    border: 1px solid var(--cur-field-border); background: var(--cur-field-bg); color: var(--cur-fg); font: 400 12px/18px var(--cur-font-code); outline: none; }
  :host(ee-date-input) input.date-input:focus { border-color: var(--cur-accent); }
  :host(ee-date-input) input.date-input.edit-off { border-color: transparent; background: var(--cur-ov-04); color: var(--cur-fg); font-family: var(--cur-font-ui); font-size: 13px; }
  :host(ee-date-input) input.date-input.edit-off + input.date-picker { display: none; }
  :host(ee-date-input) input.date-picker::-webkit-datetime-edit { display: none; }
  :host(ee-date-input) input.date-picker::-webkit-calendar-picker-indicator { margin: 0 auto; cursor: pointer; }
  :host(ee-date-input) input.date-picker { flex: none; box-sizing: border-box; width: 28px; color: transparent; height: 28px; margin: 0; padding: 0; border: 1px solid var(--cur-field-border); border-radius: 6px; background: var(--cur-field-bg); color: var(--cur-fg); }
  /* the tabs: text tabs on a 40px bar with an accent underline */
  :host(asset-dialog) .details-panel { flex: 1 1 auto !important; width: auto !important; max-width: none !important; min-width: 0; min-height: 0; box-sizing: border-box; overflow: hidden !important; padding: 0 !important; display: flex; flex-direction: column; }
  :host(asset-dialog) paper-tabs { flex: none; height: 40px !important; margin: 0 !important; padding: 0 8px; border-bottom: 1px solid var(--cur-border);
    font-family: var(--cur-font-ui); --paper-tabs-selection-bar-color: var(--cur-accent); --paper-tab-ink: transparent; }
  :host(asset-dialog) paper-tab { flex: none !important; padding: 0 10px !important; }
  :host(asset-dialog) paper-tab h4 { margin: 0 !important; font: 500 13px/18px var(--cur-font-ui) !important; text-transform: none !important; letter-spacing: 0 !important; color: var(--cur-fg-muted) !important; }
  :host(asset-dialog) paper-tab:hover h4 { color: var(--cur-fg) !important; }
  :host(asset-dialog) paper-tab.iron-selected h4 { color: var(--cur-fg-strong) !important; }
  :host(paper-tabs) #selectionBar { border-bottom-width: 2px !important; }
  :host(paper-tabs) paper-icon-button.not-visible { display: none !important; }
  :host(asset-dialog) .details-panel > div { flex: 1 1 auto; min-height: 0; overflow: auto; padding: 16px; }
  :host(asset-dialog) #marked-description { font: 400 13px/20px var(--cur-font-ui); color: var(--cur-fg); }
  :host(asset-dialog) #marked-description p { margin: 0 0 8px; }
  :host(asset-dialog) #marked-description p:only-child { color: var(--cur-fg-muted); }
  :host(asset-dialog) #marked-description a { color: var(--cur-accent); }
  :host(asset-dialog) #marked-description code { font: 400 12px/18px var(--cur-font-code); padding: 1px 4px; border-radius: 4px; background: var(--cur-ov-08); }
  :host(asset-dialog) textarea.edit-description { box-sizing: border-box; width: 100% !important; min-height: 160px; margin: 0 !important; padding: 8px 10px !important; resize: vertical;
    background: var(--cur-field-bg) !important; border: 1px solid var(--cur-field-border) !important; border-radius: 6px; outline: none;
    font: 400 13px/20px var(--cur-font-ui) !important; color: var(--cur-fg) !important; }
  :host(asset-dialog) textarea.edit-description:focus { border-color: var(--cur-accent) !important; }
  :host(asset-dialog) .description-footnote { margin: 8px 0 0 !important; font: 400 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(asset-dialog) .description-footnote a { color: var(--cur-accent) !important; }
  :host(ee-table) > p { margin: 0 0 8px !important; font: 400 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(ee-table) table { width: 100%; border-collapse: separate !important; border-spacing: 0 !important; font-family: var(--cur-font-ui); }
  :host(ee-table) th { height: 28px; padding: 0 8px !important; border: 0 !important; border-bottom: 1px solid var(--cur-border) !important; text-align: left; vertical-align: middle; white-space: nowrap;
    background: transparent !important; font: 600 11px/14px var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted) !important; }
  /* the header row stays while the table scrolls (the tab's pane scrolls; sticky works through the shadow root) */
  :host(ee-table) thead th { position: sticky; top: -16px; z-index: 1; background: var(--cur-dialog-bg) !important; }
  :host(ee-table) td { height: 32px; padding: 0 8px !important; border: 0 !important; vertical-align: middle; white-space: nowrap;
    background: transparent !important; font: 400 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg) !important; font-variant-numeric: tabular-nums; }
  /* image IDs in the UI font too (DS AssetDetails), 13px, strong */
  :host(ee-table) td.ellipsis-left { max-width: 280px; overflow: hidden; text-overflow: ellipsis; font-size: 13px !important; color: var(--cur-fg-strong) !important; }
  :host(ee-table) tr { background: transparent !important; }
  :host(ee-table) tbody tr:hover td { background: var(--cur-bg-hover) !important; }
  :host(ee-table) tbody td:first-child { border-radius: 6px 0 0 6px; }
  :host(ee-table) tbody td:last-child { border-radius: 0 6px 6px 0; }
  :host(ee-table) iron-icon { --iron-icon-width: 14px; --iron-icon-height: 14px; width: 14px; height: 14px; padding: 5px; border-radius: 4px; color: var(--cur-fg-muted) !important; cursor: pointer; }
  :host(ee-table) iron-icon:hover { background: var(--cur-ov-08); color: var(--cur-fg-strong) !important; }
  :host(ee-table) iron-icon.delete-icon:hover { color: var(--cur-error) !important; }
  :host(ee-property-list) p.no-property { margin: 0 !important; padding: 32px 0; text-align: center; font: 400 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(ee-property-list) #row-container > * { box-sizing: border-box; min-height: 32px; border-bottom: 1px solid var(--cur-border); font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg); }

  /* ---------- Manage Apps (ee-app-management-dialog > ee-dialog; ee-app-table per project) ----------
     Header actions are marked cur-btn by syncAppsDialog: New app primary, Add Cloud project ghost.
     Projects are cards with a 36px header; rows are 36px; Update / Delete show on row hover. */
  :host(ee-button[cur-btn]) paper-button, :host(ee-button.share-button) paper-button, :host(ee-button.gallery-button) paper-button {
    height: 28px !important; min-width: 0 !important; margin: 0 !important; padding: 0 12px !important; box-sizing: border-box;
    border-radius: 6px !important; font: 500 13px/18px var(--cur-font-ui) !important; text-transform: none !important; letter-spacing: 0 !important;
    display: inline-flex !important; align-items: center; gap: 6px; box-shadow: none !important;
  }
  :host(ee-button[cur-btn="primary"]) paper-button { background: var(--cur-accent-strong) !important; color: #fff !important; border: 1px solid var(--cur-accent-strong) !important; }
  :host(ee-button[cur-btn="primary"]) paper-button:hover { background: var(--cur-accent-strong-hover) !important; filter: none; }
  :host(ee-button[cur-btn="ghost"]) paper-button, :host(ee-button.share-button) paper-button, :host(ee-button.gallery-button) paper-button {
    background: transparent !important; color: var(--cur-fg) !important; border: 1px solid transparent !important;
  }
  :host(ee-button[cur-btn]) paper-button::before {
    content: ''; width: 14px; height: 14px; flex: none; background: currentColor; ${maskCss('plus', '14px')}
  }
  :host(ee-button.share-button) paper-button, :host(ee-button.gallery-button) paper-button {
    height: 24px !important; padding: 0 8px !important; border-radius: 4px !important; font-size: 12px !important; line-height: 16px !important;
  }
  :host(ee-button[cur-btn="ghost"]) paper-button:hover, :host(ee-button.share-button) paper-button:hover, :host(ee-button.gallery-button) paper-button:hover {
    background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; filter: none;
  }
  :host(ee-button.gallery-button) paper-button[disabled], :host(ee-button.share-button) paper-button[disabled] { color: var(--cur-fg-subtle) !important; background: transparent !important; }
  :host(ee-app-management-dialog) [slot="title-actions"] { display: flex; align-items: center; gap: 8px; margin: 0 !important; }
  :host(ee-app-management-dialog) [slot="title-actions"] ee-button { margin: 0 !important; padding: 0 !important; }
  :host(ee-app-management-dialog) .app-table-container { padding: 16px !important; margin: 0 !important; font-family: var(--cur-font-ui); }
  :host(ee-app-management-dialog) section {
    margin: 12px 0 0 !important; padding: 0 !important; border: 1px solid var(--cur-border) !important; border-radius: 10px !important;
    background: transparent !important; overflow: hidden; box-shadow: none !important;
  }
  :host(ee-app-management-dialog) section:first-of-type { margin-top: 0 !important; }
  :host(ee-app-management-dialog) .header.row {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; height: 36px; margin: 0 !important; padding: 0 6px 0 12px !important;
    box-sizing: border-box; border-bottom: 1px solid var(--cur-border);
  }
  :host(ee-app-management-dialog) .header.row:has(.remove-project-icon) { padding-left: 6px !important; }
  :host(ee-app-management-dialog) .header.row > .row { display: flex; align-items: center; gap: 4px; height: auto !important; margin: 0 !important; min-width: 0; }
  :host(ee-app-management-dialog) .header.row ee-button { margin: 0 !important; padding: 0 !important; }
  :host(ee-app-management-dialog) h3 {
    margin: 0 !important; font: 600 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  :host(ee-app-management-dialog) ee-icon.remove-project-icon {
    width: 24px !important; height: 24px !important; margin: 0 !important; border-radius: 4px; display: inline-grid !important; place-items: center;
    cursor: pointer; color: var(--cur-fg-muted); --cur-iron-size: 14px; flex: none;
  }
  :host(ee-app-management-dialog) ee-icon.remove-project-icon:hover { background: var(--cur-bg-hover); color: var(--cur-error); }
  :host(ee-app-management-dialog) ee-app-table { display: block; padding: 4px 6px 6px !important; margin: 0 !important; }
  :host(ee-app-table) .manage-apps-table { margin: 0 !important; padding: 0 !important; }
  :host(ee-app-table) table { width: 100%; border-collapse: separate !important; border-spacing: 0 !important; font-family: var(--cur-font-ui); }
  :host(ee-app-table) th {
    height: 28px; padding: 0 8px !important; border: 0 !important; text-align: left; vertical-align: middle; white-space: nowrap;
    font: 600 11px/14px var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted) !important;
  }
  :host(ee-app-table) th.content-header:first-child { width: 40% !important; }
  :host(ee-app-table) th.content-header + th.content-header { width: auto !important; }
  :host(ee-app-table) th.action-header { font-size: 0 !important; width: 40px !important; }
  :host(ee-app-table) th ee-icon { color: var(--cur-fg-muted); --cur-iron-size: 12px; margin: 0 0 0 4px !important; vertical-align: -1px; cursor: pointer; }
  :host(ee-app-table) th ee-icon:hover { color: var(--cur-fg-strong); }
  :host(ee-app-table) td {
    height: 36px; padding: 0 8px !important; border: 0 !important; vertical-align: middle; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    font: 400 13px/18px var(--cur-font-ui); color: var(--cur-fg);
  }
  :host(ee-app-table) td.apps-table-actions { padding: 0 4px !important; text-align: right; }
  :host(ee-app-table) td.app-update { text-overflow: clip; }
  :host(ee-app-table) tbody tr:hover td, :host(ee-app-table) tbody tr:focus-within td { background: var(--cur-bg-hover); }
  :host(ee-app-table) tbody td:first-child { border-radius: 6px 0 0 6px; }
  :host(ee-app-table) tbody td:last-child { border-radius: 0 6px 6px 0; }
  :host(ee-app-table) td a { text-decoration: none !important; border: 0 !important; vertical-align: middle; }
  :host(ee-app-table) td:first-child a { font: 500 13px/18px var(--cur-font-ui) !important; color: var(--cur-fg-strong) !important; }
  :host(ee-app-table) td.app-update a {
    display: inline-block; max-width: calc(100% - 30px); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font: 400 12px/16px var(--cur-font-code) !important; color: var(--cur-fg-muted) !important;
  }
  :host(ee-app-table) td a:hover { text-decoration: underline !important; color: var(--cur-fg-strong) !important; }
  /* featured in the public gallery */
  :host(ee-app-table) td:first-child ee-icon { color: var(--cur-accent); --cur-iron-size: 14px; margin-left: 6px !important; vertical-align: middle; }
  /* Update (pencil) and Delete (trash): 24px icon buttons, shown on row hover or focus */
  :host(ee-app-table) td.app-update ee-icon, :host(ee-app-table) ee-icon.app-delete {
    width: 24px !important; height: 24px !important; margin: 0 0 0 4px !important; border-radius: 4px; display: inline-grid !important; place-items: center;
    vertical-align: middle; cursor: pointer; color: var(--cur-fg-muted); --cur-iron-size: 14px; opacity: 0; transition: opacity .12s;
  }
  :host(ee-app-table) tbody tr:hover ee-icon, :host(ee-app-table) tbody tr:focus-within ee-icon { opacity: 1; }
  :host(ee-app-table) td.app-update ee-icon:hover, :host(ee-app-table) ee-icon.app-delete:hover { background: var(--cur-bg-active); color: var(--cur-fg-strong); }
  :host(ee-app-table) ee-icon.app-delete:hover { color: var(--cur-error); }
  :host(mwc-menu-surface) .mdc-menu-surface { border: 1px solid var(--cur-border-strong); border-radius: var(--cur-radius) !important; box-shadow: var(--cur-shadow) !important; }

  /* zippy (tree headers, console objects) */
  :host(ee-zippy) .zippy > ::slotted([slot="header"]:hover) { background: var(--cur-bg-hover) !important; }

  /* docs */
  :host(ee-docs-list) .search {
    color: var(--cur-fg) !important; box-sizing: border-box; height: 28px !important; padding: 0 8px 0 30px !important;
    width: calc(100% - 16px) !important; margin: 8px 8px 4px !important; font: 400 13px/18px var(--cur-font-ui) !important;
    background: var(--cur-field-bg) var(--cur-icon-search-muted) 9px center / 14px 14px no-repeat !important;
    border: 1px solid var(--cur-field-border) !important; border-radius: 6px !important; box-shadow: none !important; outline: none;
  }
  :host(ee-docs-list) .search:hover { border-color: var(--cur-field-border-hover) !important; }
  :host(ee-docs-list) .search::placeholder { color: var(--cur-fg-muted); }
  :host(ee-docs-list) .search:focus { border-color: var(--cur-accent) !important; }
  :host(ee-docs-list) { --cur-indent-guide: var(--cur-tree-guide); }
  :host(ee-docs-list:hover) { --cur-indent-guide: var(--cur-tree-guide-hover); }
  :host(ee-docs-list) .header {
    font-weight: 400 !important; color: var(--cur-fg); min-height: 22px; line-height: 22px;
    padding: 0 4px 0 20px !important; border-radius: var(--cur-radius-sm); position: relative;
  }
  :host(ee-docs-list) .header:hover { background: var(--cur-bg-hover); }
  :host(ee-docs-list) ee-zippy > [slot="body"] {
    background: linear-gradient(var(--cur-indent-guide), var(--cur-indent-guide)) no-repeat 8px 0 / 1px 100%;
  }
  :host(ee-node-summary) .docs-method-header {
    color: var(--cur-fg); font-family: var(--cur-font-code) !important; font-size: 12px;
    line-height: 22px; border-radius: var(--cur-radius-sm) !important;
  }
  :host(ee-node-summary:not([popup])) .docs-method-header:hover { background: var(--cur-bg-hover) !important; }
  :host(ee-node-summary) .docs-method-header .method-name, :host(ee-node-summary) b { color: var(--cur-syn-function); }
  :host(ee-node-summary[popup]) .docs-method-header { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; }
  :host(ee-node-summary) .docs-method-header.deprecated { color: var(--cur-error) !important; }
  :host(ee-node-summary) .docs-method-header.preview { color: var(--cur-syn-type) !important; }
  :host(ee-node-summary) .highlight { background: color-mix(in srgb, var(--cur-warning) 25%, transparent) !important; color: var(--cur-fg-strong) !important; }
  :host(ee-node-summary) table, :host(ee-node-summary) td, :host(ee-node-summary) th { border-color: var(--cur-border) !important; }

  /* method summary popup (ee-docs-popup > paper-dialog): the board's summary card. Signature in mono
     with the function colour, description 12/16 UI, sections as overlines, argument names in mono. */
  :host(ee-docs-popup) paper-dialog {
    background: var(--cur-bg) !important; border: 1px solid var(--cur-border-strong); border-radius: 8px !important;
    box-shadow: var(--cur-shadow) !important; color: var(--cur-fg) !important; padding: 4px 0 !important;
  }
  :host(ee-node-summary[popup]) .docs-method-header {
    background: transparent !important; color: var(--cur-syn-function) !important; font-size: 12px !important;
    line-height: 18px !important; padding: 8px 12px 0 !important; border-radius: 0 !important;
  }
  :host(ee-docs-popup) paper-dialog-scrollable { font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg); }
  :host(ee-docs-popup) h3 {
    font: 600 11px/14px var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase;
    color: var(--cur-fg-muted) !important; margin: 14px 0 6px !important;
  }
  /* "Returns: Image" is an h3 with no list after it: a muted line, not an overline */
  :host(ee-docs-popup) h3.empty-header {
    font: 400 12px/16px var(--cur-font-ui) !important; letter-spacing: 0; text-transform: none; color: var(--cur-fg-muted) !important; margin: 12px 0 0 !important;
  }
  :host(ee-docs-popup) dl { margin: 0 !important; }
  :host(ee-docs-popup) dt { font: 400 12px/16px var(--cur-font-code) !important; color: var(--cur-syn-property) !important; margin-top: 6px; }
  :host(ee-docs-popup) dd { margin: 2px 0 0 !important; font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-docs-popup) marked-element p { margin: 0 !important; font: inherit !important; color: inherit; }
  :host(ee-docs-popup) .buttons { padding: 8px 12px 4px !important; margin: 0 !important; }

  /* console */
  /* the host's loose text is the "Use print(...)" hint: UI font; printed output keeps its own mono rules */
  :host(ee-console) { font: 400 13px/1.6 var(--cur-font-ui) !important; color: var(--cur-fg-muted); }
  /* GEE's intro (the "Use print(...)" line, its <hr> and the welcome note) gives way to Orbit's
     toolbar and welcome (light DOM, before ee-console): syncPanelBars moves the loose text into a
     hidden span */
  :host(ee-console) .intro-message, :host(ee-console) > hr { display: none !important; }
  :host(ee-console[cur-empty]) { padding: 0 !important; }
  /* Tasks: GEE's "Search or cancel multiple tasks in the Task Manager…" sentence becomes the toolbar */
  :host(ee-task-pane) .header, :host(ee-task-pane) .header + hr.divider { display: none !important; }
  :host(ee-console) code {
    font: 400 12px var(--cur-font-code) !important; color: var(--cur-syn-function, var(--cur-accent)) !important;
    background: var(--cur-bg-hover); padding: 1px 5px; border-radius: 4px;
  }
  /* each entry is separated by Orbit's border-bottom on ee-console-log: GEE's own <hr> would draw a second line */
  :host(ee-console-log) hr { display: none !important; }
  :host(ee-console-log) .explorer, :host(ee-console-log) .explorer .header, :host(ee-console-log) .explorer .trivial,
  :host(ee-console-log) .explorer .label, :host(ee-console-log) .explorer .value, :host(ee-console-log) .explorer .message {
    font-family: var(--cur-font-code) !important; font-size: 12px !important; line-height: 1.6 !important; font-weight: 400 !important;
  }
  :host(ee-console-log) .explorer .json-switch {
    font: 500 11px/18px var(--cur-font-ui) !important; letter-spacing: .06em; text-transform: uppercase;
    padding: 0 6px !important; border-radius: 4px;
  }
  :host(ee-console-log) .explorer .zippy > .header { position: relative; padding-left: 18px !important; }
  :host(ee-console-log) .message .cardinality { font: 500 11px var(--cur-font-code) !important; font-variant-numeric: tabular-nums; border-radius: 4px; }
  :host(ee-console-log) .error-label { font: 600 13px/20px var(--cur-font-ui) !important; }
  :host(ee-console-log) .error-text, :host(ee-console-log) .summary, :host(ee-console-log) .error-text * { font-family: var(--cur-font-ui) !important; }
  :host(ee-console-log) .summary { font-size: 13px !important; line-height: 1.5 !important; }
  :host(ee-console-log) svg text { font-family: var(--cur-font-ui) !important; }
  :host(mwc-button) .mdc-button__label, :host(mwc-button) .mdc-button {
    font-family: var(--cur-font-ui) !important; letter-spacing: 0 !important; text-transform: none !important; font-weight: 500 !important;
  }
  :host(ee-console) hr, :host(ee-console-log) hr { border-color: var(--cur-border) !important; }
  :host(ee-console) .intro-message.console-message {
    background: var(--cur-bg-elev) !important; color: var(--cur-fg) !important;
    border-left: 2px solid var(--cur-accent) !important; border-radius: var(--cur-radius-sm) !important;
  }
  :host(ee-console) .intro-message a { color: var(--cur-accent) !important; }
  :host(ee-console-log) .message.severity-error, :host(ee-console-log) .message.has-inner-error {
    background: var(--cur-error-soft) !important; color: var(--cur-fg) !important;
    border: 1px solid color-mix(in srgb, var(--cur-error) 35%, transparent) !important; border-radius: 8px !important;
    padding: 10px 12px !important; margin: 2px 0 !important;
  }
  :host(ee-console-log) .message.severity-warning {
    background: var(--cur-warning-soft) !important; color: var(--cur-fg) !important; border: 1px solid color-mix(in srgb, var(--cur-warning) 35%, transparent) !important;
    border-radius: 8px !important; padding: 8px 12px !important; margin: 2px 0 !important;
    font: 400 12px/16px var(--cur-font-ui) !important;
  }
  :host(ee-console-log) .error-text { color: var(--cur-fg) !important; }
  :host(ee-console-log) .error-label, :host(ee-console-log) .error-icon { color: var(--cur-error) !important; }
  :host(ee-console-log) .message.severity-warning .error-icon, :host(ee-console-log) .message.severity-warning .error-label { color: var(--cur-warning) !important; }
  :host(ee-console-log) .explorer .zippy > .header { position: relative; padding-left: 18px !important; }
  :host(ee-console-log) .message .cardinality { background: var(--cur-bg-active) !important; color: var(--cur-fg) !important; border-color: transparent !important; }
  :host(ee-console-log) .ask-gemini-button { background: var(--cur-bg-hover) !important; --mdc-theme-primary: var(--cur-fg); }

  /* tasks */
  :host(ee-task-pane), :host(ee-remote-task-list) { color: var(--cur-fg); }
  :host(ee-task-pane) .divider { border-color: var(--cur-border) !important; }
  :host(ee-task-pane) .section-title, :host(ee-remote-task-list) .section-title,
  :host(ee-task-pane) .header { color: var(--cur-fg-muted) !important; }
  :host(ee-task-pane) .task-list-empty, :host(ee-remote-task-list) .task-list-empty,
  :host(ee-task-pane) .running-time, :host(ee-remote-task-list) .running-time { color: var(--cur-fg-muted) !important; }
  /* task rows: hairline-separated, with a 16px state icon drawn on .content::before (GEE's own icon is replaced) */
  :host(ee-task-pane) .task.legacy .content, :host(ee-remote-task-list) .task.legacy .content {
    background: transparent !important; color: var(--cur-fg) !important;
    border: 0 !important; border-bottom: 1px solid var(--cur-border) !important; border-radius: 0 !important;
    position: relative; padding: 8px 14px 8px 40px !important; min-height: 33px; box-sizing: border-box;
  }
  :host(ee-task-pane) .task.legacy .content::before, :host(ee-remote-task-list) .task.legacy .content::before {
    content: '' !important; position: absolute !important; left: 14px !important; top: 10px !important; width: 16px !important; height: 16px !important;
    margin: 0 !important; background: var(--cur-fg-muted) !important; background-image: none !important; filter: none !important;
    ${maskCss('upload', '16px')}
  }
  :host(ee-task-pane) .task.legacy.completed .content::before, :host(ee-remote-task-list) .task.legacy.completed .content::before {
    background: var(--cur-success) !important; ${maskCss('circle-check', '16px')}
  }
  :host(ee-task-pane) .task.legacy.failed .content::before, :host(ee-remote-task-list) .task.legacy.failed .content::before {
    background: var(--cur-error) !important; ${maskCss('circle-x', '16px')}
  }
  :host(ee-task-pane) .task.legacy.cancelled .content, :host(ee-remote-task-list) .task.legacy.cancelled .content { color: var(--cur-fg-muted) !important; }
  :host(ee-task-pane) .task.legacy[class*="running"] .content::before, :host(ee-remote-task-list) .task.legacy[class*="running"] .content::before,
  :host(ee-task-pane) .task.legacy.submitted-to-backend .content::before, :host(ee-remote-task-list) .task.legacy.submitted-to-backend .content::before {
    background: var(--cur-accent) !important; ${maskCss('loader', '16px')} animation: cur-spin 1s linear infinite;
  }
  @keyframes cur-spin { to { transform: rotate(360deg); } }
  :host(ee-task-pane) .task.legacy.failed .info, :host(ee-remote-task-list) .task.legacy.failed .info { color: var(--cur-error) !important; }
  /* RUN and cancel become 24px icon buttons like the editor's Run (no fill: an accent play, a red X);
     the text is hidden, the element stays clickable */
  :host(ee-task-pane) .task button.run-button, :host(ee-remote-task-list) .task button.run-button,
  :host(ee-task-pane) .task button.cancel-button, :host(ee-remote-task-list) .task button.cancel-button {
    width: 24px !important; height: 24px !important; min-width: 0 !important; padding: 0 !important; border-radius: 6px !important;
    font-size: 0 !important; line-height: 0 !important; color: transparent !important; overflow: hidden; position: relative;
    cursor: pointer; box-shadow: none !important; text-indent: -999px;
  }
  :host(ee-task-pane) .task button.run-button, :host(ee-remote-task-list) .task button.run-button {
    background: transparent !important; border: 0 !important;
  }
  :host(ee-task-pane) .task button.cancel-button, :host(ee-remote-task-list) .task button.cancel-button {
    background: transparent !important; border: 0 !important;
  }
  :host(ee-task-pane) .task button.run-button::after, :host(ee-remote-task-list) .task button.run-button::after,
  :host(ee-task-pane) .task button.cancel-button::after, :host(ee-remote-task-list) .task button.cancel-button::after {
    content: ''; position: absolute; left: 50%; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; text-indent: 0;
    background: var(--cur-accent); ${maskCss('play', '14px')}
  }
  :host(ee-task-pane) .task button.cancel-button::after, :host(ee-remote-task-list) .task button.cancel-button::after {
    background: var(--cur-error); ${maskCss('x', '14px')}
  }
  :host(ee-task-pane) .task button.run-button:hover, :host(ee-remote-task-list) .task button.run-button:hover { background: var(--cur-bg-hover) !important; }
  :host(ee-task-pane) .task button.cancel-button:hover, :host(ee-remote-task-list) .task button.cancel-button:hover { background: var(--cur-bg-hover) !important; }
  /* GEE's own state image (.indicator: spinner gif, check...) duplicates the state icon drawn before the name */
  :host(ee-task-pane) .task.legacy .indicator, :host(ee-remote-task-list) .task.legacy .indicator {
    visibility: hidden; width: 0 !important; min-width: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden;
  }
  /* the unsubmitted task's RUN is an ee-button.run-button (paper-button.action in its shadow root) */
  :host(ee-task-pane) ee-button.run-button { margin: 0 !important; }
  :host(ee-button.run-button) paper-button {
    width: 24px !important; height: 24px !important; min-width: 0 !important; padding: 0 !important; margin: 0 !important;
    border-radius: 6px !important; border: 0 !important; background: transparent !important; box-shadow: none !important;
    font-size: 0 !important; color: transparent !important; position: relative; overflow: hidden;
  }
  :host(ee-button.run-button) paper-button:hover { background: var(--cur-bg-hover) !important; filter: none; }
  :host(ee-button.run-button) paper-button::after {
    content: ''; position: absolute; left: 50%; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px;
    background: var(--cur-accent); ${maskCss('play', '14px')}
  }
  :host(ee-task-pane) .task .info, :host(ee-remote-task-list) .task .info { color: var(--cur-fg) !important; }
  :host(ee-task-pane) .info .links a, :host(ee-task-pane) .info .links button,
  :host(ee-remote-task-list) .info .links a, :host(ee-remote-task-list) .info .links button {
    background: var(--cur-bg-hover) !important; color: var(--cur-fg) !important; border-color: var(--cur-border-strong) !important;
  }
  :host(ee-remote-task-list) .show-more { background: var(--cur-accent-strong) !important; color: #fff !important; border-radius: var(--cur-radius-sm) !important; }
  :host(ee-task-pane) mwc-icon { color: var(--cur-fg-muted); }
  :host(ee-staleness-indicator) .stale .text { color: var(--cur-fg-muted) !important; }
  /* tasks: type scale */
  :host(ee-task-pane) .header, :host(ee-task-pane) .header p {
    font: 400 13px/1.55 var(--cur-font-ui) !important;
  }
  :host(ee-task-pane) .section-title, :host(ee-remote-task-list) .section-title {
    font: 600 11px/16px var(--cur-font-ui) !important; text-transform: uppercase; letter-spacing: .06em;
  }
  :host(ee-task-pane) .task .content, :host(ee-remote-task-list) .task .content {
    font: 500 13px/1.4 var(--cur-font-ui) !important; letter-spacing: -.005em;
  }
  :host(ee-task-pane) .running-time, :host(ee-remote-task-list) .running-time {
    font: 400 12px var(--cur-font-code) !important; font-variant-numeric: tabular-nums;
  }
  :host(ee-task-pane) .task .info, :host(ee-remote-task-list) .task .info { font: 400 12px/1.55 var(--cur-font-ui) !important; }
  :host(ee-remote-task-list) .show-more {
    font: 500 12px var(--cur-font-ui) !important; letter-spacing: 0 !important; text-transform: none !important;
  }
  /* Submitted tasks as a list (syncTaskList; DS TaskList): 36px rows with a hairline, state icon, name,
     the task's kind and its time on the right, a chevron (the state icon already spins while it runs); an open
     task shows its details as a card: the error first, then Orbit's label / value grid (.cur-tk-meta, GEE's own
     lines hidden), GEE's links and Copy task ID as outline buttons, Cancel as a red one on the right */
  :host(ee-task-pane) .task[cur-hide], :host(ee-remote-task-list) .task[cur-hide] { display: none !important; }
  :host(ee-task-pane[cur-tstate]) :is(.client-task-list, .section-header) { display: none !important; }
  :host(ee-remote-task-list) { display: block; }
  :host(ee-remote-task-list) .remote-tasks { container-type: inline-size; }
  :host(ee-remote-task-list) .remote-tasks[data-cur-empty]::after {
    content: attr(data-cur-empty); display: block; padding: 24px 12px; text-align: center;
    font: 400 12px/18px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  :host(ee-remote-task-list) .section-title {
    display: flex !important; align-items: center; justify-content: space-between; gap: 8px;
    width: 100% !important; height: 28px; box-sizing: border-box; margin: 0 !important; padding: 0 12px !important; line-height: 28px !important;
  }
  /* the title row stays under the toolbar while the list scrolls; its right end counts the loaded tasks and
     loads more (loadMoreTasks: GEE's increase-task-limit, 100 at a time, one after the other) */
  :host(ee-remote-task-list) .section-title {
    position: sticky; top: 36px; z-index: 2; background: var(--cur-bg); border-bottom: 1px solid var(--cur-border);
  }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more {
    display: flex; align-items: center; gap: 6px; min-width: 0;
    font: 400 12px/28px var(--cur-font-ui); letter-spacing: 0; text-transform: none; color: var(--cur-fg-muted);
  }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-sum { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button {
    all: unset; box-sizing: border-box; flex: none; height: 24px; padding: 0 6px 0 8px; border-radius: 6px; cursor: pointer;
    display: inline-flex; align-items: center; gap: 4px; font: 500 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted);
  }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button::after { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('chevron-down', '14px')} }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button:hover, :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button[aria-expanded="true"] { background: var(--cur-bg-hover); color: var(--cur-fg); }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button:focus-visible { outline: 2px solid var(--cur-accent); outline-offset: -2px; }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button.cur-tk-stop { width: 20px; height: 20px; padding: 0; justify-content: center; }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button.cur-tk-stop::after { ${maskCss('x', '14px')} }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-prog { display: inline-flex; align-items: center; gap: 6px; color: var(--cur-fg); font-variant-numeric: tabular-nums; white-space: nowrap; }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-prog::before {
    content: ''; width: 12px; height: 12px; background: var(--cur-accent); ${maskCss('loader', '12px')} animation: cur-spin 1s linear infinite;
  }
  /* Cancel the filtered tasks (cancelTasks): a red outline button, never a fill; the done line's failures in red */
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button.cur-tk-cancel {
    padding: 0 8px 0 6px; color: var(--cur-error); border: 1px solid color-mix(in srgb, var(--cur-error) 35%, transparent);
  }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button.cur-tk-cancel::after { content: none; }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button.cur-tk-cancel::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('x', '14px')} }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-more button.cur-tk-cancel:hover { color: var(--cur-error); background: color-mix(in srgb, var(--cur-error) 10%, transparent); }
  :host(:is(ee-remote-task-list, ee-task-manager-app)) .cur-tk-sum .cur-tk-bad { color: var(--cur-error); }
  /* a task Orbit asked to cancel, until GEE's next listing says so */
  :host(ee-remote-task-list) .task.legacy[cur-cancelled] .content { color: var(--cur-fg-muted) !important; }
  :host(ee-remote-task-list) .task.legacy[cur-cancelled] .content::before {
    background: var(--cur-fg-muted) !important; ${maskCss('circle-slash', '16px')} animation: none;
  }
  /* ---------- the Task Manager page (code.earthengine.google.com/tasks; syncTaskManager; DS TaskManagerPage) ----------
     GEE's page restyled: the title bar (crumb, project chip, Code Editor and Cloud Console links, avatar), the
     page head and the Tasks panel's toolbar added by Orbit, GEE's text / search / bulk mode hidden, the gm2
     rows drawn as the panel's 36px rows with the same details card */
  /* html and body don't scroll here (GEE scrolled .main, at its own width): the app scrolls, the title bar,
     the toolbar and the list header stick under each other */
  :host(ee-task-manager-app) { display: block; height: 100vh !important; overflow-y: auto !important; overflow-x: hidden; box-sizing: border-box; padding-left: 48px !important;
    background: var(--cur-bg) !important; color: var(--cur-fg); }
  /* the title bar spans the rail too (the rail starts under it, as in the Code Editor) */
  :host(ee-task-manager-app) ee-header { position: sticky; top: 0; z-index: 5; display: block; margin-left: -48px; }
  /* the account lives in the rail: GEE's menu stays in the DOM, out of sight */
  :host(ee-header) .account { position: absolute !important; left: -9999px !important; }
  :host(ee-header) .head { height: 40px !important; min-height: 0 !important; padding: 0 !important; box-sizing: border-box;
    background: var(--cur-bg-side) !important; border-bottom: 1px solid var(--cur-border) !important; box-shadow: none !important; }
  :host(ee-header) .head-container { height: 40px !important; max-width: none !important; width: auto !important; margin: 0 !important; padding: 0 8px 0 14px !important;
    display: flex !important; align-items: center; gap: 8px; box-sizing: border-box; }
  :host(ee-header) .logo { flex: 1; min-width: 0; display: flex !important; align-items: center; gap: 8px; margin: 0 !important; padding: 0 !important; height: auto !important; }
  :host(ee-header) .logo img { display: none !important; }
  :host(ee-header) .logo::before { content: ''; flex: none; width: 20px; height: 20px;
    background: url("/images/GoogleEarthEngine_v2.png") -4.19px -6.15px / 211.97px 34.53px no-repeat; }
  :host(ee-header) .cur-tm-crumb { display: flex; align-items: center; gap: 6px; min-width: 0; white-space: nowrap; font: 500 13px/18px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-header) .cur-tm-ee { color: var(--cur-fg); }
  :host(ee-header) .cur-tm-sep { color: var(--cur-fg-subtle); }
  :host(ee-header) .cur-tm-tools { flex: none; display: flex; align-items: center; gap: 4px; }
  :host(ee-task-manager-app) .main { max-width: 1120px !important; width: auto !important; margin: 0 auto !important; padding: 0 24px 24px !important; box-sizing: border-box;
    background: transparent !important; box-shadow: none !important; border: 0 !important; height: auto !important; overflow: visible !important; }
  :host(ee-task-manager-app) .main > :is(.title, .header, .project, ee-message, .search) { display: none !important; }
  :host(ee-task-manager-app) .content { height: auto !important; max-height: none !important; overflow: visible !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }
  :host(ee-task-manager-app) .content > .edit-container { display: none !important; }
  :host(ee-task-manager-app) .cur-tm-head { height: 48px; display: flex; align-items: center; gap: 10px; }
  :host(ee-task-manager-app) .cur-tm-head h1 { margin: 0; font: 600 14px/20px var(--cur-font-ui); color: var(--cur-fg-strong); }
  :host(ee-task-manager-app) .cur-tm-sub { font: 400 12px/16px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-task-manager-app) .cur-tm-bar { top: 40px; padding: 0; gap: 8px; }
  :host(ee-task-manager-app) .cur-tm-bar .cur-insp-filter { flex: 1 1 240px; max-width: 360px; }
  :host(ee-task-manager-app) .cur-tm-bar .cur-tk-more { margin-left: auto; }
  :host(ee-task-manager-app) ee-footer { display: block; }
  :host(ee-footer) footer { max-width: 1120px; margin: 0 auto !important; padding: 16px 24px !important; box-sizing: border-box; display: flex !important; align-items: center; gap: 16px;
    background: none !important; border: 0 !important; font: 400 12px/16px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; }
  :host(ee-footer) footer div { display: flex; gap: 12px; margin-left: auto; }
  :host(ee-footer) footer a { color: var(--cur-fg-muted) !important; text-decoration: none !important; font: inherit !important; }
  :host(ee-footer) footer a:hover { color: var(--cur-fg) !important; text-decoration: underline !important; }
  /* the list header: column labels, sticky under the toolbar */
  :host(ee-remote-task-list) .cur-tm-cols { position: sticky; top: 76px; z-index: 2; display: flex; align-items: center; gap: 10px; height: 28px; padding: 0 34px 0 38px;
    background: var(--cur-bg); border-bottom: 1px solid var(--cur-border); font: 600 11px/28px var(--cur-font-ui); letter-spacing: .06em; text-transform: uppercase; color: var(--cur-fg-muted); }
  :host(ee-remote-task-list) .cur-tm-col-name { flex: 1; }
  :host(ee-remote-task-list) .cur-tm-col-kind { width: 120px; }
  :host(ee-remote-task-list) .cur-tm-col-time { width: 56px; text-align: right; }
  /* gm2 rows (earth-gm2-menu-item > iron-icon + .task.gm2): state icon, name, kind, runtime, chevron */
  :host(earth-gm2-menu-item) { min-height: 0 !important; padding: 0 !important; background: none !important; }
  :host(ee-remote-task-list) .remote-tasks > earth-gm2-menu-item {
    position: relative; display: flex !important; align-items: center; height: 36px !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important;
    border: 0 !important; border-bottom: 1px solid var(--cur-border) !important; border-radius: 0 !important; background: none !important; cursor: pointer;
    content-visibility: auto; contain-intrinsic-size: auto 37px; outline: none;
  }
  :host(ee-remote-task-list) .remote-tasks > earth-gm2-menu-item:hover { background: var(--cur-bg-hover) !important; }
  :host(ee-remote-task-list) .remote-tasks > earth-gm2-menu-item:focus-visible { box-shadow: inset 0 0 0 2px var(--cur-accent); }
  :host(ee-remote-task-list) .remote-tasks > earth-gm2-menu-item[cur-hide],
  :host(ee-remote-task-list) .remote-tasks > earth-gm2-menu-item[cur-hide] + .info { display: none !important; }
  /* GEE's chevron (iron-icon, chevron-right / expand-more) gives way to the panel's chevron, drawn on the runtime */
  :host(ee-remote-task-list) .remote-tasks > earth-gm2-menu-item > iron-icon { display: none !important; }
  :host(ee-remote-task-list) .task.gm2 > .running-time::after {
    content: ''; position: absolute; right: 12px; top: 11px; width: 14px; height: 14px; background: var(--cur-fg-muted); ${maskCss('chevron', '14px')}
    opacity: 0; transition: transform .15s;
  }
  :host(ee-remote-task-list) .remote-tasks > earth-gm2-menu-item:hover .running-time::after { opacity: 1; }
  :host(ee-remote-task-list) .remote-tasks > earth-gm2-menu-item:has(+ .info) .running-time::after { opacity: 1; transform: rotate(90deg); }
  /* GEE tints the focused (open) item: Orbit keeps rows flat, hover only */
  :host(earth-gm2-menu-item), :host(earth-gm2-menu-item[focused]) { background: transparent !important; }
  :host(earth-gm2-menu-item:hover) { background: var(--cur-bg-hover) !important; }
  :host(earth-gm2-menu-item) * { background: transparent !important; }
  :host(ee-remote-task-list) .task.gm2 {
    position: static !important; flex: 1; min-width: 0; display: flex !important; align-items: center; gap: 10px; height: 36px; margin: 0 !important; padding: 0 34px 0 38px !important;
    background: none !important; border: 0 !important; font: 500 13px/36px var(--cur-font-ui) !important; color: var(--cur-fg) !important;
  }
  :host(ee-remote-task-list) .task.gm2 > :is(.icon, .indicator) { display: none !important; }
  :host(ee-remote-task-list) .task.gm2 > .content { position: static !important; flex: 1; min-width: 0; width: auto !important; height: 36px !important; margin: 0 !important; padding: 0 !important; left: auto !important; top: auto !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    font: inherit !important; color: inherit !important; background: none !important; border: 0 !important; }
  :host(ee-remote-task-list) .task.gm2::after { content: 'Task'; order: 1; flex: none; width: 120px; font: 400 12px/36px var(--cur-font-ui); color: var(--cur-fg-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  :host(ee-remote-task-list) .task.gm2.type-EXPORT_IMAGE::after { content: 'Image export'; }
  :host(ee-remote-task-list) .task.gm2.type-EXPORT_FEATURES::after { content: 'Table export'; }
  :host(ee-remote-task-list) .task.gm2.type-EXPORT_VIDEO::after { content: 'Video export'; }
  :host(ee-remote-task-list) .task.gm2:is(.type-EXPORT_TILES, .type-EXPORT_MAP)::after { content: 'Map tiles'; }
  :host(ee-remote-task-list) .task.gm2.type-INGEST_IMAGE::after { content: 'Image upload'; }
  :host(ee-remote-task-list) .task.gm2.type-INGEST_TABLE::after { content: 'Table upload'; }
  :host(ee-remote-task-list) .task.gm2.type-EXPORT_CLASSIFIER::after { content: 'Classifier export'; }
  :host(ee-remote-task-list) .task.gm2 > .running-time { position: static !important; order: 2; flex: none; height: 36px !important; width: 56px; margin: 0 !important; padding: 0 !important; text-align: right;
    font: 400 12px/36px var(--cur-font-code) !important; font-variant-numeric: tabular-nums; color: var(--cur-fg-muted) !important; }
  :host(ee-remote-task-list) .task.gm2.failed > .running-time { color: var(--cur-error) !important; }
  :host(ee-remote-task-list) .task.gm2::before {
    content: ''; position: absolute; left: 12px; top: 10px; width: 16px; height: 16px; background: var(--cur-fg-muted); ${maskCss('upload', '16px')}
  }
  :host(ee-remote-task-list) .task.gm2.completed::before { background: var(--cur-success); ${maskCss('circle-check', '16px')} }
  :host(ee-remote-task-list) .task.gm2.failed::before { background: var(--cur-error); ${maskCss('circle-x', '16px')} }
  :host(ee-remote-task-list) .task.gm2:is([class*="running"], .submitted-to-backend)::before { background: var(--cur-accent); ${maskCss('loader', '16px')} animation: cur-spin 1s linear infinite; }
  :host(ee-remote-task-list) .task.gm2.ready::before { background: var(--cur-fg-muted); ${maskCss('clock', '16px')} animation: none; }
  :host(ee-remote-task-list) .task.gm2:is(.cancelled, .cancel-requested, [cur-cancelled])::before { background: var(--cur-fg-muted); ${maskCss('circle-slash', '16px')} animation: none; }
  :host(ee-remote-task-list) .task.gm2:is(.cancelled, .cancel-requested, [cur-cancelled]) > .content { color: var(--cur-fg-muted) !important; }
  @container (max-width: 560px) { :host(ee-remote-task-list) .task.gm2::after, :host(ee-remote-task-list) .cur-tm-col-kind { display: none; } }
  /* rows off screen are not rendered: a long list (1,000 tasks) scrolls and redraws like a short one */
  :host(ee-remote-task-list) .remote-tasks > .task.legacy { content-visibility: auto; contain-intrinsic-size: auto 37px; }
  :host(ee-remote-task-list) .task.legacy {
    position: relative; margin: 0 !important; padding: 0 !important; border-bottom: 1px solid var(--cur-border);
  }
  :host(ee-remote-task-list) .task.legacy:hover { background: var(--cur-bg-hover); }
  :host(ee-remote-task-list) .task.legacy .content {
    height: 36px; min-height: 0 !important; margin: 0 !important; padding: 0 176px 0 38px !important; border: 0 !important;
    font: 500 13px/36px var(--cur-font-ui) !important; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer;
  }
  :host(ee-remote-task-list) .task.legacy .content::before { left: 12px !important; top: 10px !important; }
  :host(ee-remote-task-list) .task.legacy .content::after {
    content: 'Task'; position: absolute; right: 84px; top: 0; font: 400 12px/36px var(--cur-font-ui); letter-spacing: 0; color: var(--cur-fg-muted);
  }
  :host(ee-remote-task-list) .task.legacy.type-EXPORT_IMAGE .content::after { content: 'Image export'; }
  :host(ee-remote-task-list) .task.legacy.type-EXPORT_FEATURES .content::after { content: 'Table export'; }
  :host(ee-remote-task-list) .task.legacy.type-EXPORT_VIDEO .content::after { content: 'Video export'; }
  :host(ee-remote-task-list) .task.legacy:is(.type-EXPORT_TILES, .type-EXPORT_MAP) .content::after { content: 'Map tiles'; }
  :host(ee-remote-task-list) .task.legacy.type-INGEST_IMAGE .content::after { content: 'Image upload'; }
  :host(ee-remote-task-list) .task.legacy.type-INGEST_TABLE .content::after { content: 'Table upload'; }
  :host(ee-remote-task-list) .task.legacy.type-EXPORT_CLASSIFIER .content::after { content: 'Classifier export'; }
  :host(ee-remote-task-list) .task.legacy .running-time {
    position: absolute !important; right: 34px !important; top: 0 !important; width: 44px !important; height: 36px; margin: 0 !important;
    text-align: right; font: 400 12px/36px var(--cur-font-code) !important; font-variant-numeric: tabular-nums; pointer-events: none;
  }
  :host(ee-remote-task-list) .task.legacy.failed .running-time { color: var(--cur-error) !important; }
  :host(ee-remote-task-list) .task.legacy .toggle-indicator {
    position: absolute !important; right: 12px !important; top: 11px !important; width: 14px !important; height: 14px !important;
    margin: 0 !important; padding: 0 !important; background: var(--cur-fg-muted) !important; background-image: none !important;
    ${maskCss('chevron', '14px')} transition: transform .15s; pointer-events: none;
  }
  :host(ee-remote-task-list) .task.legacy .toggle-indicator { opacity: 0 !important; }
  :host(ee-remote-task-list) .task.legacy:hover .toggle-indicator,
  :host(ee-remote-task-list) .task.legacy .toggle-indicator.expanded { opacity: 1 !important; }
  :host(ee-remote-task-list) .task.legacy .toggle-indicator.expanded { transform: rotate(90deg); }
  :host(ee-task-pane) .task.legacy.ready .content::before, :host(ee-remote-task-list) .task.legacy.ready .content::before {
    background: var(--cur-fg-muted) !important; ${maskCss('clock', '16px')} animation: none;
  }
  :host(ee-task-pane) .task.legacy:is(.cancelled, .cancel-requested) .content::before,
  :host(ee-remote-task-list) .task.legacy:is(.cancelled, .cancel-requested) .content::before {
    background: var(--cur-fg-muted) !important; ${maskCss('circle-slash', '16px')} animation: none;
  }
  :host(ee-remote-task-list) :is(.task.legacy .info, .info.gm2) {
    display: flex !important; flex-direction: column; margin: 0 12px 10px 38px !important; padding: 10px 12px !important;
    background: var(--cur-bg-elev) !important; border: 1px solid var(--cur-border) !important; border-radius: 8px !important;
    font: 400 12px/20px var(--cur-font-ui) !important; color: var(--cur-fg-muted) !important; cursor: auto; user-select: text;
  }
  :host(ee-remote-task-list) .task.legacy.failed .info { color: var(--cur-fg-muted) !important; }
  :host(ee-remote-task-list) :is(.task.legacy .info, .info.gm2):has(> .cur-tk-meta) > :is(.task-id, .phase, .start-time, .attempt, .priority, .compute) { display: none !important; }
  :host(ee-remote-task-list) .cur-tk-meta { display: grid; grid-template-columns: 96px minmax(0, 1fr); column-gap: 12px; row-gap: 2px; margin: 0; }
  :host(ee-remote-task-list) .cur-tk-meta dt { margin: 0; font: 400 12px/20px var(--cur-font-ui); color: var(--cur-fg-muted); }
  :host(ee-remote-task-list) .cur-tk-meta dd {
    margin: 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    font: 500 12px/20px var(--cur-font-ui); color: var(--cur-fg); font-variant-numeric: tabular-nums;
  }
  :host(ee-remote-task-list) .cur-tk-meta dd span { font-weight: 400; color: var(--cur-fg-muted); }
  :host(ee-remote-task-list) .cur-tk-meta dd.is-id { font: 400 12px/20px var(--cur-font-code); user-select: all; }
  :host(ee-remote-task-list) :is(.task.legacy .info, .info.gm2) .error-message {
    order: -1; position: relative; margin: 0 0 8px; padding: 8px 10px 8px 32px; border-radius: 6px; white-space: pre-wrap; overflow-wrap: anywhere;
    font: 400 12px/18px var(--cur-font-ui); color: var(--cur-fg) !important;
    background: color-mix(in srgb, var(--cur-error) 10%, transparent); border: 1px solid color-mix(in srgb, var(--cur-error) 35%, transparent);
  }
  :host(ee-remote-task-list) :is(.task.legacy .info, .info.gm2) .error-message::before {
    content: ''; position: absolute; left: 10px; top: 10px; width: 14px; height: 14px; background: var(--cur-error); ${maskCss('circle-alert', '14px')}
  }
  :host(ee-remote-task-list) :is(.task.legacy .info, .info.gm2) .links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  :host(ee-remote-task-list) :is(.task.legacy .info, .info.gm2) .links:not(:has(> :is(a, button))) { display: none; }
  :host(ee-remote-task-list) .info .links :is(a, button) {
    all: unset; box-sizing: border-box; height: 24px; padding: 0 8px; border-radius: 6px; cursor: pointer;
    display: inline-flex !important; align-items: center; gap: 6px; white-space: nowrap;
    border: 1px solid var(--cur-border-strong) !important; background: transparent !important; color: var(--cur-fg) !important;
    font: 500 12px/16px var(--cur-font-ui) !important; text-decoration: none !important;
  }
  :host(ee-remote-task-list) .info .links :is(a, button)::before {
    content: ''; flex: none; width: 14px; height: 14px; background: var(--cur-fg-muted); ${maskCss('external-link', '14px')}
  }
  :host(ee-remote-task-list) .info .links .cur-tk-copy::before { ${maskCss('copy', '14px')} }
  :host(ee-remote-task-list) :is(.task .info, .info.gm2) .links button.cancel-button {
    order: 10; margin-left: auto; width: auto !important; height: 24px !important; padding: 0 8px !important; text-indent: 0;
    overflow: visible; font: 500 12px/16px var(--cur-font-ui) !important; color: var(--cur-error) !important;
    border: 1px solid color-mix(in srgb, var(--cur-error) 35%, transparent) !important;
  }
  :host(ee-remote-task-list) :is(.task .info, .info.gm2) .links button.cancel-button::before { background: var(--cur-error); ${maskCss('x', '14px')} }
  :host(ee-remote-task-list) :is(.task .info, .info.gm2) .links button.cancel-button::after { display: none; }
  :host(ee-remote-task-list) .info .links :is(a, button):hover { background: var(--cur-bg-hover) !important; }
  :host(ee-remote-task-list) .info .links :is(a, button):focus-visible { outline: 2px solid var(--cur-accent); outline-offset: 1px; }
  :host(ee-remote-task-list) .show-more {
    display: flex !important; align-items: center; justify-content: center; gap: 6px; box-sizing: border-box;
    width: auto !important; height: 32px; margin: 0 !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important;
    background: transparent !important; color: var(--cur-fg-muted) !important; box-shadow: none !important; cursor: pointer;
    font: 500 12px/32px var(--cur-font-ui) !important;
  }
  :host(ee-remote-task-list) .show-more::before { content: ''; width: 14px; height: 14px; background: currentColor; ${maskCss('chevron-down', '14px')} }
  :host(ee-remote-task-list) .show-more:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg) !important; }
  @container (max-width: 460px) {
    :host(ee-remote-task-list) .task.legacy .content::after { display: none; }
    :host(ee-remote-task-list) .task.legacy .content { padding-right: 92px !important; }
  }
  /* Unsubmitted tasks' header: "Updating…" in UI type with a small loader, then Clear and Run all as
     24px ghost buttons (never GEE's filled RUN ALL): Clear muted, Run all with an accent play */
  :host(ee-staleness-indicator) .text { font: 400 11px/14px var(--cur-font-ui) !important; text-transform: none !important; letter-spacing: 0 !important; }
  :host(ee-staleness-indicator) .stale { align-items: center; gap: 6px; }
  :host(ee-staleness-indicator) .spinner {
    flex: none; width: 12px !important; height: 12px !important; margin: 0 !important; font-size: 0; overflow: hidden;
    background: var(--cur-fg-muted) !important; background-image: none !important; ${maskCss('loader', '12px')} animation: cur-spin 1s linear infinite;
  }
  :host(ee-staleness-indicator) .spinner > * { visibility: hidden; }
  :host(ee-task-pane) .section-header { align-items: center; gap: 4px; }
  :host(ee-task-pane) ee-button.clear-button, :host(ee-task-pane) ee-button.run-all-button { margin: 0 !important; }
  :host(ee-button.clear-button) paper-button, :host(ee-button.run-all-button) paper-button,
  :host(ee-button.run-all-button) paper-button.action {
    height: 24px !important; min-width: 0 !important; margin: 0 !important; padding: 0 8px !important; box-sizing: border-box;
    display: inline-flex !important; align-items: center; gap: 6px; white-space: nowrap;
    border: 0 !important; border-radius: 6px !important; background: transparent !important; box-shadow: none !important;
    font: 500 12px/16px var(--cur-font-ui) !important; text-transform: none !important; letter-spacing: 0 !important;
  }
  :host(ee-button.clear-button) paper-button { color: var(--cur-fg-muted) !important; }
  :host(ee-button.run-all-button) paper-button, :host(ee-button.run-all-button) paper-button.action { color: var(--cur-fg) !important; }
  :host(ee-button.run-all-button) paper-button::before {
    content: ''; flex: none; width: 14px; height: 14px; background: var(--cur-accent); ${maskCss('play', '14px')}
  }
  :host(ee-button.clear-button) paper-button:hover, :host(ee-button.run-all-button) paper-button:hover,
  :host(ee-button.run-all-button) paper-button.action:hover { background: var(--cur-bg-hover) !important; color: var(--cur-fg-strong) !important; filter: none; }
  :host(ee-button.clear-button) paper-button[disabled], :host(ee-button.run-all-button) paper-button[disabled] { color: var(--cur-fg-subtle) !important; background: transparent !important; }
  :host(ee-button.run-all-button) paper-button[disabled]::before { background: var(--cur-fg-subtle); }

  /* settings */
  :host(settings-menu) .settings-menu-button { background: transparent !important; border: 1px solid transparent !important; border-radius: var(--cur-radius-sm) !important; }
  :host(settings-menu) .settings-menu-button:hover { background: var(--cur-bg-hover) !important; }
  :host(settings-menu) iron-icon, :host(settings-menu) .settings-icon { color: var(--cur-fg-muted); }
  :host(settings-menu) paper-item span.checked { color: var(--cur-accent) !important; }

  /* drag & drop */
  :host(drag-and-drop) #drag-container { background: var(--cur-bg-elev) !important; color: var(--cur-fg); border: 1px solid var(--cur-border-strong); border-radius: var(--cur-radius); box-shadow: var(--cur-shadow) !important; }
  :host(drag-and-drop) #drag-summary, :host(drag-and-drop) #drag-copy { background: var(--cur-accent-strong) !important; color: #fff !important; }

  /* Gemini / Ask panel — styled like a code editor's chat panel */
  :host(ee-gemini-panel) { color: var(--cur-fg); }
  :host(ee-gemini-panel) .chat-history-display { border-color: var(--cur-border) !important; }
  :host(ee-gemini-panel) .message-block.user-message { background: var(--cur-bg-hover) !important; border: 1px solid var(--cur-border-strong); border-radius: var(--cur-radius) !important; }
  :host(ee-gemini-panel) .input-area { background: var(--cur-bg-elev) !important; border: 1px solid var(--cur-border-strong) !important; border-radius: 10px !important; }
  :host(ee-gemini-panel) .input-area:hover { border-color: var(--cur-field-border-hover) !important; }
  :host(ee-gemini-panel) .input-area:focus-within { background: var(--cur-bg-elev) !important; border-color: var(--cur-accent) !important; }
  :host(ee-gemini-panel) .chat-input { color: var(--cur-fg) !important; caret-color: var(--cur-fg) !important; }
  :host(ee-gemini-panel) .chat-input::placeholder { color: var(--cur-fg-muted); }
  :host(ee-gemini-panel) .api-key-warning { background: var(--cur-bg-elev) !important; }
  :host(ee-gemini-panel) .send-button, :host(ee-gemini-panel) .gemini-icon { color: var(--cur-fg) !important; }
  :host(ee-gemini-panel) pre, :host(ee-gemini-panel) code {
    background: var(--cur-bg) !important; color: var(--cur-fg) !important; font-family: var(--cur-font-code) !important;
    border-radius: var(--cur-radius-sm); border: 1px solid var(--cur-border);
  }
  :host(ee-gemini-panel) a { color: var(--cur-accent); }
  `;

  // ---------------------------------------------------------------------------
  // Installation
  // ---------------------------------------------------------------------------
  // Re-running the script on a themed page only swaps the CSS (handy while tweaking).
  const existing = window.__orbit;
  if (existing) {
    existing.pageSheet.replaceSync(PAGE_CSS);
    existing.shadowSheet.replaceSync(SHADOW_CSS);
    return;
  }

  const pageSheet = new CSSStyleSheet();
  const shadowSheet = new CSSStyleSheet();
  pageSheet.replaceSync(PAGE_CSS);
  shadowSheet.replaceSync(SHADOW_CSS);

  const adopt = (root, sheet) => {
    try {
      const list = root.adoptedStyleSheets;
      if (list.includes(sheet)) return;
      root.adoptedStyleSheets = [...list, sheet]; // appended last => wins ties
    } catch (_) { /* detached / unsupported root */ }
  };

  // Document: adopted sheets cascade after every <link>/<style>, including the ones
  // Ace and GEE inject later at runtime.
  adopt(document, pageSheet);

  // Web fonts. @font-face rules registered by the document also serve shadow roots.
  if (CONFIG.webFonts) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CONFIG.webFonts;
    (document.head || document.documentElement).appendChild(link);
  }

  // Opening animation (DS OpeningAnimation): over the page from document-start until the workbench, the editor
  // and the map are in place, and for at least INTRO_MIN; a click or a key skips it; off with orbit.intro = off.
  // Never on a page that was already loaded (Orbit injected late) or in a frame.
  // GEE's Task Manager page (code.earthengine.google.com/tasks): no workbench, its own page (initTaskManager)
  const IS_TM = /^\/tasks\/?$/.test(location.pathname);
  const INTRO_KEY = 'orbit.intro';
  const introOn = () => { try { return localStorage.getItem(INTRO_KEY) !== 'off'; } catch (_) { return true; } };
  const initIntro = () => {
    if (!introOn() || IS_TM || window.top !== window || document.readyState !== 'loading') return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const INTRO_MIN = still ? 1200 : 3500;
    const INTRO_MAX = 15000;
    const el = document.createElement('div');
    el.id = 'cur-intro';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-label', 'Orbit for Earth Engine is loading');
    el.innerHTML = '<div class="cur-intro-stage"><div class="cur-intro-gee" role="img" aria-label="Earth Engine"></div>'
      + '<svg class="cur-intro-orbit" viewBox="0 0 148 148" aria-hidden="true"><circle cx="74" cy="74" r="73.5" pathLength="1"/></svg><span class="cur-intro-sat"></span>'
      + '<div class="cur-intro-brand"><span class="cur-intro-tile"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">'
      + '<path fill="none" d="M20.03 8.92A8.6 8.6 0 1 1 15.08 3.97"/><circle cx="18.08" cy="5.92" r="2.5" stroke="none"/><circle cx="12" cy="12" r="3" stroke="none"/></svg></span>'
      + '<span class="cur-intro-name">Orbit <span>for Earth Engine</span></span></div><div class="cur-intro-load"></div></div>'
      + '<p class="cur-intro-note">Independent project, not affiliated with Google.</p>';
    document.documentElement.appendChild(el);
    const t0 = performance.now();
    let done = false;
    const ready = () => !!(document.getElementById('cur-rail') && document.querySelector('.ace_editor') && document.querySelector('.gm-style'));
    const leave = () => {
      if (done) return;
      done = true;
      clearInterval(poll);
      clearTimeout(waiting);
      removeEventListener('keydown', skipKey, true);
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 650);
    };
    const skipKey = (e) => { e.preventDefault(); e.stopPropagation(); leave(); }; // the key is not typed into the page
    addEventListener('keydown', skipKey, true);
    el.addEventListener('pointerdown', leave);
    const waiting = setTimeout(() => { if (!ready()) el.classList.add('is-waiting'); }, 2700);
    const poll = setInterval(() => {
      const t = performance.now() - t0;
      if (t > INTRO_MAX || (t >= INTRO_MIN && ready())) leave();
    }, 150);
  };
  initIntro();

  // Shadow roots: patch attachShadow (open AND closed roots). Lit assigns its own
  // adoptedStyleSheets right after attachShadow, so ours is (re)appended a tick later.
  // Weak references: the Docs tab alone creates thousands of components.
  const roots = new Set();
  const track = (root) => { roots.add(new WeakRef(root)); adopt(root, shadowSheet); };
  const nativeAttach = Element.prototype.attachShadow;
  Element.prototype.attachShadow = function (init) {
    const root = nativeAttach.call(this, init);
    track(root);
    queueMicrotask(() => adopt(root, shadowSheet));
    setTimeout(() => adopt(root, shadowSheet), 0);
    return root;
  };

  // Components created before this script ran (e.g. when injected late).
  const sweep = (node) => {
    node.querySelectorAll('*').forEach((el) => {
      if (el.shadowRoot) {
        track(el.shadowRoot);
        sweep(el.shadowRoot);
      }
    });
  };
  // ---------------------------------------------------------------------------
  // Map kit. GEE keeps its google.maps.Map in a closure; the first call of any Map
  // method hands the instance over (prototype patch). The Maps API then places the
  // controls: base map button, full screen and zoom stacked at the bottom right
  // (RIGHT_BOTTOM grows upwards), and Google's Map/Satellite control is replaced by
  // the base map menu.
  // ---------------------------------------------------------------------------
  const DARK_ID = 'orbit-dark';
  const LIGHT_ID = 'orbit-light';
  const STYLED_IDS = [DARK_ID, LIGHT_ID]; // Orbit's own base maps, always listed
  // each theme keeps its own base map: orbit.basemap (dark, default Dark) and orbit.basemap.light (default Map)
  const BASEMAP_KEY = 'orbit.basemap';
  const basemapKey = () => (currentTheme === 'dark' ? BASEMAP_KEY : `${BASEMAP_KEY}.${currentTheme}`);
  const savedBasemap = () => {
    let v = null;
    try { v = localStorage.getItem(basemapKey()); } catch (_) { /* ignore */ }
    return v || { dark: DARK_ID, light: LIGHT_ID, classic: 'roadmap' }[currentTheme]; // Classic: GEE's own Map
  };
  const BASEMAPS = [
    { id: DARK_ID, label: 'Orbit Dark', icon: 'moon' },
    { id: LIGHT_ID, label: 'Orbit Light', icon: 'sun' },
    { id: 'roadmap', label: 'Map', icon: 'map' },
    { id: 'terrain', label: 'Terrain', icon: 'mountain' },
    { id: 'satellite', label: 'Satellite', icon: 'globe' },
    { id: 'hybrid', label: 'Satellite with labels', icon: 'tag' },
  ];
  const kitMaps = new WeakSet();
  let kitMap = null; // GEE's map, for the Maps list (views)
  // Dark: a styled base map in the theme's greys (Orbit's default; the choice is kept in orbit.basemap)
  const DARK_STYLE = [
    { elementType: 'geometry', stylers: [{ color: '#1e1e1e' }] },
    { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#8b8b8b' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#141414' }] },
    { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#333333' }] },
    { featureType: 'administrative.country', elementType: 'geometry.stroke', stylers: [{ color: '#4a4a4a' }] },
    { featureType: 'administrative.land_parcel', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#a6a6a6' }] },
    { featureType: 'landscape.natural', elementType: 'geometry', stylers: [{ color: '#1c1c1c' }] },
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ visibility: 'on' }, { color: '#1d201d' }] },
    { featureType: 'road', elementType: 'geometry.fill', stylers: [{ color: '#2b2b2b' }] },
    { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ visibility: 'off' }] },
    { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#6f6f6f' }] },
    { featureType: 'road.highway', elementType: 'geometry.fill', stylers: [{ color: '#363636' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0b0b0b' }] },
    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#5e5e5e' }] },
  ];
  // Orbit Light: the map in the theme's neutral greys, Apple-Maps-like (Orbit Light's default)
  const LIGHT_STYLE = [
    { elementType: 'geometry', stylers: [{ color: '#f2f2f4' }] },
    { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#68686d' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#fbfbfd' }] },
    { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#d1d1d6' }] },
    { featureType: 'administrative.country', elementType: 'geometry.stroke', stylers: [{ color: '#aeaeb2' }] },
    { featureType: 'administrative.land_parcel', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#3a3a3c' }] },
    { featureType: 'landscape.natural', elementType: 'geometry', stylers: [{ color: '#eeeff1' }] },
    { featureType: 'poi', stylers: [{ visibility: 'off' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ visibility: 'on' }, { color: '#dcebd6' }] },
    { featureType: 'road', elementType: 'geometry.fill', stylers: [{ color: '#ffffff' }] },
    { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ visibility: 'off' }] },
    { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#8e8e93' }] },
    { featureType: 'road.highway', elementType: 'geometry.fill', stylers: [{ color: '#f8dcc4' }] },
    { featureType: 'transit', stylers: [{ visibility: 'off' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c6dcec' }] },
    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#5b7a92' }] },
  ];
  const openBasemapMenu = (map, anchor) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
    const ids = (map.get('mapTypeControlOptions') || {}).mapTypeIds || BASEMAPS.map((b) => b.id);
    const current = map.getMapTypeId();
    // the theme's own base map first (Light in Orbit Light, Dark in Orbit Dark)
    const own = { dark: DARK_ID, light: LIGHT_ID, classic: 'roadmap' }[currentTheme];
    const known = BASEMAPS.filter((b) => STYLED_IDS.includes(b.id) || ids.includes(b.id))
      .sort((a, b) => (b.id === own) - (a.id === own));
    const custom = ids.filter((id) => !BASEMAPS.some((b) => b.id === id)).map((id) => {
      const t = map.mapTypes && map.mapTypes.get(id);
      return { id, label: (t && t.name) || id };
    });
    const row = (b) => ({ label: b.label, icon: b.icon || 'layers', selected: b.id === current, run: () => {
      map.setMapTypeId(b.id);
      try { localStorage.setItem(basemapKey(), b.id); } catch (_) { /* ignore */ }
    } });
    const items = [{ header: 'Base map' }, ...known.map(row)];
    if (custom.length) items.push('-', { header: 'Custom' }, ...custom.map(row));
    const show = mapShow();
    items.push('-', { header: 'Show on map' },
      ...[['coords', 'Coordinates'], ['grid', 'Grid'], ['overview', 'Overview map'], ['north', 'North arrow'], ['geoNames', 'Geometry names']]
        .map(([k, label]) => ({ label, toggle: show[k], run: (on) => setMapShow(k, on) })));
    menuEl = buildMenu(items);
    menuEl.classList.add('cur-basemap-menu');
    menuEl.setAttribute('aria-label', 'Base map');
    // each row leads with its map type's icon (custom types share the layers icon)
    const types = [...known, ...custom];
    menuEl.querySelectorAll('.cur-menu-item:not(.cur-mi-toggle)').forEach((el, i) => {
      if (!types[i]) return;
      el.setAttribute('role', 'menuitemradio');
      el.setAttribute('aria-checked', types[i].id === current ? 'true' : 'false');
    });
    document.body.appendChild(menuEl);
    const r = anchor.getBoundingClientRect();
    menuEl.style.right = `${Math.round(window.innerWidth - r.left + 8)}px`;
    menuEl.style.bottom = `${Math.max(6, Math.round(window.innerHeight - r.bottom))}px`;
    anchor.setAttribute('aria-expanded', 'true');
  };
  // Google's footer strip, found by content: the scale (a button with a label and a bar), Terms
  // (a link), the data attribution (©) and keyboard shortcuts (a button, the rest)
  const mapFooter = (map) => {
    const root = map.getDiv();
    // the overview is a second map inside this one's .gm-style, with its own footer: skip it
    const own = (el) => !el.closest('.cur-overview');
    const scale = [...root.querySelectorAll('button.gm-style-cc')].find((b) => own(b) && b.querySelector('span'));
    const out = { scale: null, shortcuts: null, data: null, terms: null, row: null, logo: [...root.querySelectorAll('a[href*="maps.google"]')].find(own) || null };
    if (!scale || !scale.parentElement) return out;
    out.scale = scale;
    out.row = scale.parentElement;
    for (const c of out.row.children) {
      if (c === scale) continue;
      if (c.querySelector('a[href]')) out.terms = c;
      else if (/©/.test(c.textContent)) out.data = c;
      else if (c.querySelector('button')) out.shortcuts = c;
    }
    return out;
  };
  const syncMapFooter = (map) => {
    const f = mapFooter(map);
    if (!f.row) return;
    if (!f.row.hasAttribute('cur-cc-row')) f.row.setAttribute('cur-cc-row', '');
    for (const k of ['scale', 'shortcuts', 'data', 'terms']) if (f[k] && f[k].getAttribute('cur-cc') !== k) f[k].setAttribute('cur-cc', k);
    const tile = map.getDiv().querySelector('.cur-kit-scale');
    const label = f.scale.querySelector('span');
    const bar = label && label.nextElementSibling;
    if (!tile || !label) return;
    const text = label.textContent.trim();
    tile.querySelector('.cur-scale-text').textContent = text;
    tile.querySelector('.cur-scale-bar').style.width = (bar && bar.style.width) || '60px';
    tile.setAttribute('aria-label', `Scale: ${text}`);
    tile.setAttribute('data-ready', '');
  };
  // Map info (map kit): Google's keyboard shortcuts, map data and "open in Google Maps", run by
  // clicking Google's own (hidden or visible) controls
  const openMapInfoMenu = (map, anchor) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
    const f = mapFooter(map);
    const shortcutBtn = f.shortcuts && f.shortcuts.querySelector('button');
    const dataBtn = f.data && f.data.querySelector('button');
    const items = [{ header: 'Map' }];
    if (shortcutBtn) items.push({ label: 'Keyboard shortcuts', icon: 'keyboard', run: () => shortcutBtn.click() });
    if (dataBtn) items.push({ label: 'Map data', icon: 'info', run: () => dataBtn.click() });
    // Google's scale switches between metric and imperial when clicked
    const scaleText = f.scale && f.scale.querySelector('span') && f.scale.querySelector('span').textContent;
    if (scaleText) {
      items.push({ label: /\b(mi|ft)\b/.test(scaleText) ? 'Show the scale in kilometres' : 'Show the scale in miles', icon: 'arrow-left-right', run: () => {
        f.scale.click();
        [50, 250, 600].forEach((t) => setTimeout(() => syncMapFooter(map), t));
      } });
    }
    if (f.logo) items.push({ label: 'Open in Google Maps', icon: 'external-link', run: () => f.logo.click() });
    menuEl = buildMenu(items);
    menuEl.classList.add('cur-basemap-menu');
    menuEl.setAttribute('aria-label', 'Map info');
    document.body.appendChild(menuEl);
    const r = anchor.getBoundingClientRect();
    menuEl.style.right = `${Math.round(window.innerWidth - r.left + 8)}px`;
    menuEl.style.bottom = `${Math.max(6, Math.round(window.innerHeight - r.bottom))}px`;
    anchor.setAttribute('aria-expanded', 'true');
  };
  // Measure (the palette's measure group). Distance: a geodesic path of any number of segments
  // (click the points; double-click, Enter or a click on the last point ends it), the running total
  // beside its end. Area: click vertices, double-click (or click the first point, or Enter) to close;
  // area and perimeter at the centroid. Units follow the scale. Another click starts again; Esc or the
  // pill's × stop. Returns { start(mode, latLng), stop, isOn, mode }.
  const R_EARTH = 6371008.8;
  const rad = (d) => (d * Math.PI) / 180;
  const geoDist = (p, q) => {
    const dLat = rad(q.lat() - p.lat()), dLng = rad(q.lng() - p.lng());
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(p.lat())) * Math.cos(rad(q.lat())) * Math.sin(dLng / 2) ** 2;
    return 2 * R_EARTH * Math.asin(Math.min(1, Math.sqrt(h)));
  };
  // spherical polygon area (the same formula as google.maps.geometry.spherical.computeArea)
  const geoArea = (pts) => {
    let t = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length];
      const t1 = Math.tan((Math.PI / 2 - rad(p.lat())) / 2), t2 = Math.tan((Math.PI / 2 - rad(q.lat())) / 2);
      const dl = rad(p.lng() - q.lng()), k = t1 * t2;
      t += 2 * Math.atan2(k * Math.sin(dl), 1 + k * Math.cos(dl));
    }
    return Math.abs(t) * R_EARTH * R_EARTH;
  };
  const scaleImperial = () => {
    const t = document.querySelector('.cur-kit-scale .cur-scale-text');
    return !!t && /\b(mi|ft)\b/.test(t.textContent);
  };
  const numFmt = (v, d) => v.toLocaleString(undefined, { maximumFractionDigits: d, minimumFractionDigits: d });
  const fmtDist = (m) => {
    if (scaleImperial()) {
      const mi = m / 1609.344;
      return mi < 0.1 ? `${numFmt(m * 3.28084, 0)} ft` : `${numFmt(mi, mi < 10 ? 2 : mi < 100 ? 1 : 0)} mi`;
    }
    return m < 1000 ? `${numFmt(m, 0)} m` : `${numFmt(m / 1000, m < 10000 ? 2 : m < 100000 ? 1 : 0)} km`;
  };
  const fmtArea = (m2) => {
    const sig = (v) => numFmt(v, v < 10 ? 2 : v < 100 ? 1 : 0);
    if (scaleImperial()) {
      const ac = m2 / 4046.8564224;
      if (ac < 1) return `${numFmt(m2 * 10.7639, 0)} ft²`;
      return ac < 64000 ? `${sig(ac)} ac` : `${sig(m2 / 2589988.11)} mi²`;
    }
    if (m2 < 10000) return `${numFmt(m2, 0)} m²`;
    return m2 < 1e9 ? `${sig(m2 / 10000)} ha` : `${sig(m2 / 1e6)} km²`;
  };
  const setupMeasure = (map, g, onState) => {
    let on = false, mode = 'distance', pts = [], done = false, pill = null, dblZoom = null;
    const listeners = [];
    const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--cur-accent').trim() || '#3a9ef6';
    // the polygon's centroid in (lng, lat), good enough to place a label
    const centroid = (ps) => {
      let a = 0, x = 0, y = 0;
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i], q = ps[(i + 1) % ps.length];
        const c = p.lng() * q.lat() - q.lng() * p.lat();
        a += c; x += (p.lng() + q.lng()) * c; y += (p.lat() + q.lat()) * c;
      }
      if (Math.abs(a) < 1e-12) return ps[0];
      return new g.LatLng(y / (3 * a), x / (3 * a));
    };
    const dot = () => ({ path: g.SymbolPath.CIRCLE, scale: 5, fillColor: accent(), fillOpacity: 1, strokeColor: '#ffffff', strokeWeight: 2 });
    const solid = new g.Polyline({ orbitOwn: true, geodesic: true, clickable: false, strokeWeight: 3, zIndex: 1000000 });
    const dashed = new g.Polyline({ orbitOwn: true, geodesic: true, clickable: false, strokeOpacity: 0, zIndex: 1000000 });
    const area = new g.Polygon({ orbitOwn: true, geodesic: true, clickable: false, strokeWeight: 0, fillOpacity: GEOM_STYLE.fillOpacity, zIndex: 999999 });
    let vertices = [];
    const paint = () => {
      const c = accent();
      solid.setOptions({ strokeColor: c });
      dashed.setOptions({ icons: [{ icon: { path: 'M 0,-1 0,1', strokeOpacity: 1, strokeColor: c, scale: 3 }, offset: '0', repeat: '12px' }] });
      area.setOptions({ fillColor: c });
    };
    class Label extends g.OverlayView {
      constructor() { super(); this.div = document.createElement('div'); this.div.className = 'cur-measure-label'; this.pos = null; }
      onAdd() { this.getPanes().floatPane.appendChild(this.div); }
      draw() {
        const proj = this.getProjection();
        const p = this.pos && proj && proj.fromLatLngToDivPixel(this.pos);
        if (!p) return;
        this.div.style.left = `${p.x}px`;
        this.div.style.top = `${p.y}px`;
        // a running total near the right edge would sit under the map kit: put it left of the point
        const c = proj.fromLatLngToContainerPixel(this.pos);
        const room = map.getDiv().clientWidth - 58 - 12;
        this.div.classList.toggle('is-left', !!c && this.div.classList.contains('is-end') && c.x + 12 + this.div.offsetWidth > room);
      }
      onRemove() { this.div.remove(); }
      // end: beside the point (a path's running total), else centred on it (an area)
      show(pos, text, end = false) { this.pos = pos; this.div.textContent = text; this.div.classList.toggle('is-end', end); this.draw(); }
    }
    const label = new Label();
    const hint = (t) => { if (pill) pill.querySelector('.cur-mp-hint').textContent = t; };
    const clearShapes = () => {
      solid.setMap(null); dashed.setMap(null); area.setMap(null);
      vertices.forEach((v) => v.setMap(null)); vertices = [];
      label.show(null, '');
    };
    const addVertex = (p, first) => {
      const v = new g.Marker({ orbitOwn: true, position: p, map, icon: dot(), clickable: !!first, cursor: first ? 'pointer' : undefined, zIndex: 1000001 });
      if (first) v.addListener('click', () => { if (mode === 'area' && !done && pts.length >= 3) finish(); });
      vertices.push(v);
    };
    // pixel closeness of two points (to drop a double click's repeated vertex)
    const near = (p, q, px = 6) => {
      const s = 256 * 2 ** map.getZoom() / 360;
      return Math.abs(p.lat() - q.lat()) * s < px && Math.abs(p.lng() - q.lng()) * s < px;
    };
    const pathLength = (ps) => ps.slice(1).reduce((a, p, i) => a + geoDist(ps[i], p), 0);
    const areaText = (ps) => {
      let per = 0;
      for (let i = 0; i < ps.length; i++) per += geoDist(ps[i], ps[(i + 1) % ps.length]);
      return `${fmtArea(geoArea(ps))} · ${fmtDist(per)}`;
    };
    const finish = () => {
      if (pts.length < (mode === 'area' ? 3 : 2)) return;
      done = true;
      dashed.setMap(null);
      if (mode === 'area') {
        solid.setPath([...pts, pts[0]]);
        area.setPath(pts);
        area.setMap(map);
        label.show(centroid(pts), areaText(pts));
      } else {
        solid.setPath(pts);
        label.show(pts[pts.length - 1], fmtDist(pathLength(pts)), true);
      }
      solid.setMap(map);
      hint('Click a point to start again');
    };
    const begin = (p) => {
      clearShapes();
      pts = [p];
      done = false;
      addVertex(p, mode === 'area');
      hint('Click the next point');
    };
    const onClick = (e) => {
      if (!e.latLng) return;
      if (!pts.length || done) { begin(e.latLng); return; }
      if (mode === 'area' && pts.length >= 3 && near(e.latLng, pts[0], 8)) { finish(); return; }
      if (near(e.latLng, pts[pts.length - 1], 8)) { finish(); return; } // a click on the last point ends the path
      pts.push(e.latLng);
      addVertex(e.latLng);
      solid.setPath(pts);
      solid.setMap(map);
      if (mode === 'distance') label.show(e.latLng, fmtDist(pathLength(pts)), true);
      hint(pts.length >= (mode === 'area' ? 3 : 2) ? 'Double-click to finish' : 'Click the next point');
    };
    const onMove = (e) => {
      if (!pts.length || done || !e.latLng) return;
      const last = pts[pts.length - 1];
      if (mode === 'distance') {
        dashed.setPath([last, e.latLng]);
        dashed.setMap(map);
        label.show(e.latLng, fmtDist(pathLength(pts) + geoDist(last, e.latLng)), true);
        return;
      }
      dashed.setPath(pts.length > 1 ? [last, e.latLng, pts[0]] : [last, e.latLng]);
      dashed.setMap(map);
      const ring = [...pts, e.latLng];
      area.setPath(ring);
      area.setMap(ring.length >= 3 ? map : null);
      label.show(ring.length >= 3 ? centroid(ring) : null, ring.length >= 3 ? areaText(ring) : '');
    };
    // two quick clicks reach Google as one click and a double click: the double click ends the shape
    const onDbl = (e) => {
      if (!pts.length || done || !e.latLng) return;
      if (!near(e.latLng, pts[pts.length - 1])) { pts.push(e.latLng); addVertex(e.latLng); }
      finish();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stop(); }
      if (e.key === 'Enter' && !done && pts.length >= (mode === 'area' ? 3 : 2)) { e.preventDefault(); e.stopPropagation(); finish(); }
    };
    const titleOf = () => (mode === 'area' ? 'Area' : 'Distance');
    const setMode = (m) => {
      mode = m;
      clearShapes();
      pts = [];
      done = false;
      paint();
      if (pill) { pill.querySelector('.cur-mp-title').textContent = titleOf(); hint('Click the first point'); }
      onState();
    };
    const stop = () => {
      if (!on) return;
      on = false;
      listeners.splice(0).forEach((l) => l.remove());
      document.removeEventListener('keydown', onKey, true);
      clearShapes();
      label.setMap(null);
      pts = [];
      if (pill) { pill.remove(); pill = null; }
      map.setOptions({ draggableCursor: null, disableDoubleClickZoom: dblZoom });
      onState();
    };
    const start = (m = mode, at = null) => {
      if (on) { setMode(m); if (at) begin(at); return; }
      // a drawing tool would add vertices on the same clicks: go back to the hand first (before
      // turning on, so the palette does not take this click as leaving the measure)
      const bar = map.getDiv().querySelector('.gmnoprint[role="menubar"]');
      const hand = bar && bar.querySelector('button, [role="menuitemradio"]');
      const active = bar && bar.querySelector('[aria-checked="true"]');
      if (hand && active && active !== hand) hand.click();
      on = true;
      label.setMap(map);
      listeners.push(g.event.addListener(map, 'click', onClick), g.event.addListener(map, 'mousemove', onMove), g.event.addListener(map, 'dblclick', onDbl));
      dblZoom = !!map.get('disableDoubleClickZoom');
      map.setOptions({ disableDoubleClickZoom: true, draggableCursor: 'crosshair' });
      document.addEventListener('keydown', onKey, true);
      pill = document.createElement('div');
      pill.className = 'cur-measure-pill';
      pill.setAttribute('role', 'status');
      pill.innerHTML = '<span class="cur-mp-dot"></span><span class="cur-mp-title"></span><span class="cur-mp-hint"></span>'
        + '<span class="cur-mp-sep" aria-hidden="true"></span>'
        + '<button type="button" class="cur-mp-close" aria-label="Stop measuring" title="Stop measuring (Esc)"></button>';
      pill.querySelector('.cur-mp-close').addEventListener('click', (e) => { e.stopPropagation(); stop(); });
      ['mousedown', 'dblclick', 'click', 'contextmenu'].forEach((t) => pill.addEventListener(t, (e) => e.stopPropagation()));
      map.getDiv().appendChild(pill);
      setMode(m);
      if (at) begin(at);
    };
    return { start, stop, isOn: () => on, mode: () => mode };
  };

  // The drawing palette, Orbit's own: two grouped buttons. Draw shows the current tool (GEE's hand,
  // point, line, polygon or rectangle); Measure shows the measure mode (distance or area). A click
  // opens the group to the right; a pick runs it (GEE's own palette button, kept hidden in the DOM)
  // and closes it, and the group's button takes the picked icon.
  const DRAW_TOOLS = [['hand', 'Pan the map'], ['map-pin', 'Draw a point'], ['spline', 'Draw a line'], ['pentagon', 'Draw a polygon'], ['square', 'Draw a rectangle']];
  const MEASURE_MODES = [['distance', 'ruler', 'Measure distance'], ['area', 'land-plot', 'Measure area']];
  const setupPalette = (map, measure, timelapse) => {
    const geeBar = () => map.getDiv().querySelector('.gmnoprint[role="menubar"]:not(.gm-style-mtc-bbw)');
    const geeTools = () => { const b = geeBar(); return b ? [...b.querySelectorAll(':scope > div button')] : []; };
    const pal = document.createElement('div');
    pal.className = 'cur-palette';
    pal.setAttribute('role', 'toolbar');
    pal.setAttribute('aria-orientation', 'vertical');
    pal.setAttribute('aria-label', 'Drawing tools');
    const btn = (icon, title, cls) => {
      const b = document.createElement('button');
      b.type = 'button';
      if (cls) b.className = cls;
      b.title = title;
      b.setAttribute('aria-label', title);
      b.style.setProperty('--i', `var(--cur-icon-${icon})`);
      return b;
    };
    const group = (name, label) => {
      const gEl = document.createElement('div');
      gEl.className = 'cur-pal-group';
      const main = btn('hand', label, 'cur-pal-main');
      main.setAttribute('aria-haspopup', 'true');
      main.setAttribute('aria-expanded', 'false');
      const fly = document.createElement('div');
      fly.className = 'cur-pal-fly';
      fly.setAttribute('role', 'group');
      fly.setAttribute('aria-label', label);
      gEl.append(main, fly);
      main.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = main.getAttribute('aria-expanded') === 'true';
        closeFly();
        if (!open) { main.setAttribute('aria-expanded', 'true'); const cur = fly.querySelector('[aria-checked="true"]') || fly.querySelector('button'); if (cur) cur.focus(); }
      });
      return { gEl, main, fly };
    };
    const draw = group('draw', 'Drawing tools');
    const meas = group('measure', 'Measure');
    const closeFly = () => pal.querySelectorAll('.cur-pal-main').forEach((m) => m.setAttribute('aria-expanded', 'false'));
    DRAW_TOOLS.forEach(([icon, title], i) => {
      if (i === 1) { const d = document.createElement('span'); d.className = 'cur-pal-div'; d.setAttribute('aria-hidden', 'true'); draw.fly.appendChild(d); }
      const b = btn(icon, title);
      b.setAttribute('role', 'menuitemradio');
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        if (measure.isOn()) measure.stop();
        if (timelapse && timelapse.isOn() && i > 0) timelapse.stop();
        const t = geeTools()[i];
        if (t && t.getAttribute('aria-checked') !== 'true') t.click();
        closeFly();
        setTimeout(sync, 0);
      });
      draw.fly.appendChild(b);
    });
    MEASURE_MODES.forEach(([mode, icon, title]) => {
      const b = btn(icon, title);
      b.setAttribute('role', 'menuitemradio');
      b.dataset.mode = mode;
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        closeFly();
        if (timelapse && timelapse.isOn()) timelapse.stop();
        if (measure.isOn() && measure.mode() === mode) measure.stop(); // picking the running mode stops it
        else measure.start(mode);
        sync();
      });
      meas.fly.appendChild(b);
    });
    const sep = document.createElement('span');
    sep.className = 'cur-pal-sep';
    sep.setAttribute('aria-hidden', 'true');
    pal.append(draw.gEl, sep, meas.gEl);
    // Timelapse: a plain button (no flyout), pressed while the tool is on
    const tlBtn = btn('clapperboard', 'Timelapse of an area', 'cur-pal-solo');
    if (timelapse) {
      tlBtn.addEventListener('click', (e) => { e.stopPropagation(); closeFly(); if (timelapse.isOn()) timelapse.stop(); else timelapse.start(); sync(); });
      const sep2 = sep.cloneNode();
      pal.append(sep2, tlBtn);
    }
    ['mousedown', 'dblclick', 'click', 'contextmenu', 'wheel'].forEach((t) => pal.addEventListener(t, (e) => e.stopPropagation()));
    document.addEventListener('mousedown', (e) => { if (!pal.contains(e.target)) closeFly(); }, true);
    pal.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pal.querySelector('.cur-pal-main[aria-expanded="true"]')) { e.stopPropagation(); closeFly(); } });
    const sync = () => {
      const bar = geeBar();
      if (!bar || !bar.parentElement) { pal.hidden = true; return; }
      if (pal.parentElement !== bar.parentElement) bar.parentElement.insertBefore(pal, bar);
      // GEE hides its palette (inline display: none) where drawing is off
      pal.hidden = /display:\s*none/.test(bar.getAttribute('style') || '');
      const measuring = measure.isOn();
      const idx = Math.max(0, geeTools().findIndex((t) => t.getAttribute('aria-checked') === 'true'));
      const [icon, title] = DRAW_TOOLS[idx];
      draw.main.style.setProperty('--i', `var(--cur-icon-${icon})`);
      draw.main.title = `${title} (click for the drawing tools)`;
      draw.main.toggleAttribute('data-on', idx > 0 && !measuring);
      draw.fly.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-checked', String(i === idx && !measuring)));
      const m = MEASURE_MODES.find((x) => x[0] === measure.mode()) || MEASURE_MODES[0];
      meas.main.style.setProperty('--i', `var(--cur-icon-${m[1]})`);
      meas.main.title = measuring ? `${m[2]} (on)` : `${m[2]} (click to choose distance or area)`;
      meas.main.setAttribute('aria-pressed', String(measuring));
      meas.fly.querySelectorAll('button').forEach((b) => b.setAttribute('aria-checked', String(measuring && b.dataset.mode === m[0])));
      tlBtn.setAttribute('aria-pressed', String(!!(timelapse && timelapse.isOn())));
    };
    sync();
    setInterval(sync, 400);
    return sync;
  };
  // The layer visualization editor's palette (DS Dialog): a ramp under the swatches shows the
  // gradient they make, in their order (GEE draws only the swatches)
  // GEE opens the editor to the left of the layer's gear, as if Layers sat at the map's right; Orbit
  // moved Layers to the left, so a dialog that would leave the window goes right of the card instead
  const placeVisPopup = () => {
    for (const pop of document.querySelectorAll('.modal-dialog.visualization-popup')) {
      if (getComputedStyle(pop).display === 'none') continue;
      const r = pop.getBoundingClientRect();
      if (r.left >= 8 && r.top >= 8 && r.right <= innerWidth - 8 && r.bottom <= innerHeight - 8) continue;
      const card = document.querySelector('.gm-style .map-control-list.layer-list > .inner');
      const c = card && card.getBoundingClientRect();
      let x = r.left < 8 && c ? c.right + 8 : r.left;
      x = Math.max(8, Math.min(x, innerWidth - r.width - 8));
      const y = Math.max(8, Math.min(r.top, innerHeight - r.height - 8));
      pop.style.left = `${Math.round(x + window.scrollX)}px`;
      pop.style.top = `${Math.round(y + window.scrollY)}px`;
    }
  };
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('.layers-list .edit-button')) { setTimeout(placeVisPopup, 0); setTimeout(placeVisPopup, 120); }
  }, true);
  const syncVisRamp = () => {
    placeVisPopup();
    for (const pal of document.querySelectorAll('.visualization-popup .ee-palette')) {
      const cols = [...pal.querySelectorAll('.palette-container .swatch')]
        .filter((sw) => sw.offsetParent)
        .map((sw) => getComputedStyle(sw).backgroundColor)
        .filter((c) => c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent');
      let ramp = pal.querySelector(':scope > .cur-vis-ramp');
      if (!ramp) { ramp = document.createElement('div'); ramp.className = 'cur-vis-ramp'; ramp.setAttribute('aria-hidden', 'true'); pal.appendChild(ramp); }
      const bg = cols.length ? `linear-gradient(90deg, ${(cols.length === 1 ? [cols[0], cols[0]] : cols).join(', ')})` : '';
      ramp.hidden = !cols.length;
      if (ramp.__bg !== bg) { ramp.__bg = bg; ramp.style.background = bg; }
    }
  };

  // ----- Timelapse (setupTimelapse; DS Timelapse) -----
  // The palette's Timelapse button: drag a rectangle on the map, pick what to animate (a Layers layer
  // that is an image collection, an image whose bands are years, or a collection by its ID), and
  // Orbit asks Earth Engine for one thumbnail per frame (getThumbURL in EPSG:3857, like the map),
  // draws the labels itself on a canvas (date, title, scale bar, north arrow, legend, attribution) and
  // plays the frames in a player that downloads MP4 (WebM where MP4 can't be recorded) or GIF, or
  // copies an Export.video script. Earth Engine's thumbnails allow CORS, so the canvas stays readable.
  const TL_MAX_FRAMES = 120;
  // the player and its menus open in the full-screen map when there is one
  const tlHost = () => document.fullscreenElement || document.body;
  const TL_KEY = 'orbit.timelapse';
  const TL_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const TL_FORMATS = [['y', '2020'], ['ym', '2020-06'], ['my', 'Jun 2020'], ['ymd', '2020-06-15']];
  const TL_STEPS = [['year', 'Year'], ['month', 'Month'], ['week', 'Week'], ['image', 'Each image']];
  const TL_COMBINE = [['mosaic', 'Mosaic'], ['median', 'Median'], ['mean', 'Mean']];
  const TL_SIZES = [480, 720, 1000];
  const TL_CORNERS = [['tl', 'Top left'], ['tr', 'Top right'], ['bl', 'Bottom left'], ['br', 'Bottom right']];
  const TL_YEAR = /(?:^|\D)((?:18|19|20)\d\d)(?!\d)/;
  const tlPad = (n) => String(n).padStart(2, '0');
  const tlDate = (t, f) => {
    const d = new Date(t);
    const y = d.getUTCFullYear(), m = d.getUTCMonth();
    if (f === 'y') return String(y);
    if (f === 'ym') return `${y}-${tlPad(m + 1)}`;
    if (f === 'my') return `${TL_MONTHS[m]} ${y}`;
    return `${y}-${tlPad(m + 1)}-${tlPad(d.getUTCDate())}`;
  };
  const tlIso = (t) => new Date(t).toISOString().slice(0, 10);
  const tlPrefs = () => {
    let v = {};
    try { v = JSON.parse(localStorage.getItem(TL_KEY) || '{}') || {}; } catch (_) { /* ignore */ }
    return {
      src: 'layer', layer: null, id: '', start: '', end: '', step: 'year', combine: 'median', bands: '', min: '', max: '', palette: '',
      size: 720, fps: 4, date: true, format: 'y', title: false, titleText: '', scale: true, north: true, legend: true, corner: 'tl', ...v,
    };
  };
  const saveTlPrefs = (p) => {
    const keep = {};
    ['src', 'id', 'start', 'end', 'step', 'combine', 'bands', 'min', 'max', 'palette', 'size', 'fps', 'date', 'format', 'title', 'titleText', 'scale', 'north', 'legend', 'corner']
      .forEach((k) => { keep[k] = p[k]; });
    try { localStorage.setItem(TL_KEY, JSON.stringify(keep)); } catch (_) { /* ignore */ }
  };
  // frames of a collection: the images' dates grouped by the step (UTC)
  const tlPeriods = (times, step) => {
    const ts = [...new Set(times.filter(Number.isFinite))].sort((a, b) => a - b);
    if (!ts.length) return [];
    if (step === 'image') return ts.map((t) => ({ t0: t, t1: t + 1, at: t }));
    const DAY = 86400000, w0 = ts[0] - (((ts[0] % DAY) + DAY) % DAY);
    const span = (t) => {
      const d = new Date(t), y = d.getUTCFullYear(), m = d.getUTCMonth();
      if (step === 'year') return [Date.UTC(y, 0, 1), Date.UTC(y + 1, 0, 1)];
      if (step === 'month') return [Date.UTC(y, m, 1), Date.UTC(y, m + 1, 1)];
      const k = Math.floor((t - w0) / (7 * DAY));
      return [w0 + k * 7 * DAY, w0 + (k + 1) * 7 * DAY];
    };
    const out = [];
    for (const t of ts) {
      const [a, b] = span(t);
      if (!out.length || out[out.length - 1].t0 !== a) out.push({ t0: a, t1: b, at: a });
    }
    return out;
  };
  const tlDefaultStep = (times) => {
    const ts = times.filter(Number.isFinite);
    if (ts.length <= 40) return 'image';
    const years = (Math.max(...ts) - Math.min(...ts)) / (365.25 * 86400000);
    return years >= 3 ? 'year' : years >= 0.4 ? 'month' : 'week';
  };
  const tlDefaultFormat = (step) => (step === 'year' ? 'y' : step === 'month' ? 'my' : 'ymd');
  // the collection behind a layer: Map.addLayer(collection) draws collection.mosaic()
  const tlCollectionOf = (m) => {
    try {
      if (m.imageFn === 'ImageCollection.mosaic' && m.imageArgs.collection) return { col: ee.ImageCollection(m.imageArgs.collection), how: 'mosaic' };
    } catch (_) { /* not a collection */ }
    return null;
  };
  const tlVisArgs = (vis) => {
    if (!vis) return null;
    const v = {};
    if (vis.bands && vis.bands.length) v.bands = vis.bands;
    if (vis.min && vis.min.length) v.min = vis.min;
    if (vis.max && vis.max.length) v.max = vis.max;
    if (vis.gamma && vis.gamma.length) v.gamma = vis.gamma;
    if (vis.palette && vis.palette.length) v.palette = vis.palette.map((c) => String(c).replace(/^#/, ''));
    return Object.keys(v).length ? v : null;
  };
  // a Layers row as a timelapse source (null when it is not one), with the reason
  const tlLayerSources = async () => {
    const rows = layerRows();
    const out = await Promise.all(rows.map(async (row, i) => {
      const name = ((row.querySelector('.name') || {}).textContent || `Layer ${i + 1}`).trim();
      const m = legendModel(reqForRow(rows, i));
      if (!m || m.kind === 'vector') return { name, ok: false, why: m ? 'Features, not images' : 'Not readable yet' };
      const vis = m.kind === 'image' ? { bands: m.bands, min: m.min, max: m.max, gamma: m.gamma, palette: m.palette } : null;
      const c = tlCollectionOf(m);
      if (c) return { name, ok: true, kind: 'col', col: c.col, how: c.how, vis, what: 'Collection · frames by date' };
      try {
        const bands = await evaluate(m.image.bandNames());
        const sel = vis && vis.bands && vis.bands.length === 1 ? vis.bands[0] : null;
        const pat = sel && TL_YEAR.test(sel) ? sel.replace(TL_YEAR.exec(sel)[1], '@') : null;
        const years = bands.filter((b) => TL_YEAR.test(b) && (!pat || b.replace(TL_YEAR.exec(b)[1], '@') === pat));
        if (years.length >= 2 && (!vis || !vis.bands || vis.bands.length <= 1)) {
          return { name, ok: true, kind: 'bands', image: m.image, bands: years, vis, what: `Image · ${years.length} bands by year` };
        }
      } catch (_) { /* fall through */ }
      return { name, ok: false, why: 'An image, not a collection' };
    }));
    return out;
  };
  // the frames as [{ label time or text, image }] for the current settings; times are counted first
  const tlFrames = async (src, p, region) => {
    if (src.kind === 'bands') {
      return src.bands.map((b) => {
        const v = tlVisArgs(src.vis) || {};
        v.bands = [b];
        return { label: TL_YEAR.exec(b)[1], image: ee.Image(src.image).select([b]).visualize(v), period: null, band: b };
      });
    }
    const col = src.col.filterBounds(region);
    const times = src.times || (src.times = await evaluate(col.limit(5000, 'system:time_start').aggregate_array('system:time_start')));
    const periods = tlPeriods(times, p.step);
    const vis = tlVisArgs(src.vis);
    return periods.map((q) => {
      const sub = col.filterDate(q.t0, q.t1);
      let img = p.combine === 'mosaic' ? sub.mosaic() : p.combine === 'mean' ? sub.mean() : sub.median();
      if (vis) img = img.visualize(vis);
      return { label: tlDate(q.at, p.format), image: img, period: q };
    });
  };
  const tlThumb = (img, params) => new Promise((ok, ko) => {
    img.getThumbURL(params, (url, err) => {
      if (err || !url) { ko(new Error(err || 'No thumbnail')); return; }
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => ok(im);
      im.onerror = () => ko(new Error('The thumbnail did not load'));
      im.src = url;
    });
  });
  // the frame size in pixels: the rectangle's Web Mercator aspect, even sides (H.264 needs them)
  const tlSize = (b, size) => {
    const y = (lat) => Math.log(Math.tan(Math.PI / 4 + rad(lat) / 2));
    const dx = rad(b.e - b.w), dy = y(b.n) - y(b.s);
    const a = dx / Math.max(dy, 1e-9);
    let W = a >= 1 ? size : size * a, H = a >= 1 ? size / a : size;
    W = Math.max(16, Math.round(W / 2) * 2); H = Math.max(16, Math.round(H / 2) * 2);
    return [W, H];
  };
  const tlKm = (b) => {
    const mid = (b.s + b.n) / 2;
    const w = 2 * R_EARTH * Math.asin(Math.min(1, Math.abs(Math.cos(rad(mid)) * Math.sin(rad(b.e - b.w) / 2))));
    const h = R_EARTH * rad(b.n - b.s);
    const f = (m) => (m >= 10000 ? `${Math.round(m / 1000)}` : m >= 1000 ? `${+(m / 1000).toFixed(1)}` : `${+(m / 1000).toFixed(2)}`);
    return `${f(w)} × ${f(h)} km`;
  };
  // the labels, drawn on each frame: content of the video, so the same in every theme
  const tlDraw = (ctx, frame, t) => {
    const { W, H, p, b, legend, attribution } = t;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, H);
    if (frame.img) ctx.drawImage(frame.img, 0, 0, W, H);
    // sizes follow the frame (1000px = 1), with a floor so small frames stay legible
    const s = Math.max(W, H) / 1000;
    const z = (px, min) => Math.round(Math.max(px * s, min));
    const pad = z(16, 10), gap = z(6, 4), inset = z(10, 7);
    const ui = getComputedStyle(document.documentElement).getPropertyValue('--cur-font-ui').trim() || 'system-ui, sans-serif';
    const font = (w, px) => `${w} ${px}px ${ui}`;
    const pill = (x, y, w, h, r = z(6, 5)) => { ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); };
    const text = (str, x, y, f, color = '#fff') => { ctx.font = f; ctx.fillStyle = color; ctx.textBaseline = 'middle'; ctx.fillText(str, x, y); };
    const width = (str, f) => { ctx.font = f; return ctx.measureText(str).width; };
    const top = p.corner[0] === 't', left = p.corner[1] === 'l';
    // date and title: one pill in the chosen corner, the title above the date
    const lines = [];
    if (p.title && p.titleText.trim()) { const px = z(20, 13); lines.push([p.titleText.trim(), font(600, px), Math.round(px * 1.3)]); }
    if (p.date && frame.label) { const px = z(28, 17); lines.push([frame.label, font(600, px), Math.round(px * 1.25)]); }
    let stackH = 0;
    if (lines.length) {
      const w = Math.max(...lines.map(([str, f]) => width(str, f))) + 2 * inset;
      const h = lines.reduce((sum, l) => sum + l[2], 0) + 2 * gap;
      const x = left ? pad : W - pad - w, y0 = top ? pad : H - pad - h;
      pill(x, y0, w, h);
      let yy = y0 + gap;
      lines.forEach(([str, f, lh]) => { text(str, x + inset, yy + lh / 2, f); yy += lh; });
      stackH = h + gap;
    }
    const small = font(500, z(13, 11)), tiny = font(400, z(11, 10));
    // north arrow: a dark disc at the top right, or the top left when the date is there
    if (p.north) {
      const r = z(16, 12), cx = p.corner === 'tr' ? pad + r : W - pad - r, cy = pad + r;
      ctx.fillStyle = 'rgba(0,0,0,.55)';
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      const u = r / 16;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(cx, cy - 11 * u); ctx.lineTo(cx + 6 * u, cy + 1 * u); ctx.lineTo(cx, cy - 2 * u); ctx.lineTo(cx - 6 * u, cy + 1 * u); ctx.closePath(); ctx.fill();
      ctx.textAlign = 'center';
      text('N', cx, cy + 7 * u, font(600, Math.max(9, Math.round(10 * u))));
      ctx.textAlign = 'left';
    }
    // scale bar at the bottom left (above the date when the date is there): Web Mercator's
    // horizontal scale at the centre latitude, on a dark pill
    if (p.scale) {
      const mpp = (rad(b.e - b.w) * R_EARTH * Math.cos(rad((b.s + b.n) / 2))) / W;
      const target = mpp * W * 0.2;
      const pow = 10 ** Math.floor(Math.log10(target));
      const len = [5, 2, 1].map((k) => k * pow).find((v) => v <= target) || pow;
      const px = Math.round(len / mpp);
      const label = len >= 1000 ? `${len / 1000} km` : `${len} m`;
      const fh = z(13, 11), barH = z(4, 3);
      const w = Math.max(px, width(label, small)) + 2 * inset, h = fh + barH + 3 * gap;
      const x = pad, y0 = H - pad - h - (p.corner === 'bl' ? stackH : 0);
      pill(x, y0, w, h);
      text(label, x + inset, y0 + gap + fh / 2, small);
      ctx.fillStyle = '#fff';
      ctx.fillRect(x + inset, y0 + h - gap - barH, px, barH);
    }
    // attribution and legend (a palette's gradient) at the bottom right
    let ay = H - pad - (p.corner === 'br' ? stackH : 0);
    if (attribution) {
      const fh = z(11, 10), w = width(attribution, tiny) + 2 * gap * 1.4, h = fh + 2 * gap;
      pill(W - pad - w, ay - h, w, h, z(4, 3));
      text(attribution, W - pad - w + gap * 1.4, ay - h / 2, tiny, 'rgba(255,255,255,.85)');
      ay -= h + gap;
    }
    if (p.legend && legend) {
      const fh = z(11, 10), lw = z(180, 120), gh = z(8, 6);
      const lh = gh + fh + 3 * gap, lx = W - pad - lw, ly = ay - lh;
      pill(lx, ly, lw, lh);
      const gx = lx + inset, gw = lw - 2 * inset, gy = ly + gap;
      const grad = ctx.createLinearGradient(gx, 0, gx + gw, 0);
      legend.colors.forEach((c, i) => grad.addColorStop(legend.colors.length > 1 ? i / (legend.colors.length - 1) : 0, c));
      ctx.fillStyle = grad;
      ctx.fillRect(gx, gy, gw, gh);
      const ty = gy + gh + gap + fh / 2;
      const lf = font(500, fh);
      text(legend.min, gx, ty, lf);
      text(legend.max, gx + gw - width(legend.max, lf), ty, lf);
      if (legend.name) { const nf = font(400, fh); text(legend.name, gx + gw / 2 - width(legend.name, nf) / 2, ty, nf, 'rgba(255,255,255,.8)'); }
    }
  };

  // GIF: one palette for every frame (median cut over a sample of all of them, so colours don't
  // flicker), nearest colour through a 6-bit cache, LZW like gif.js
  const tlMedianCut = (px, n = 256) => {
    let boxes = [Array.from({ length: px.length / 3 }, (_, i) => i)];
    const range = (ix) => {
      const lo = [255, 255, 255], hi = [0, 0, 0];
      for (const i of ix) for (let c = 0; c < 3; c++) { const v = px[i * 3 + c]; if (v < lo[c]) lo[c] = v; if (v > hi[c]) hi[c] = v; }
      const r = [hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]];
      const c = r[0] >= r[1] && r[0] >= r[2] ? 0 : r[1] >= r[2] ? 1 : 2;
      return { c, r: r[c] };
    };
    let info = boxes.map(range);
    while (boxes.length < n) {
      let k = -1, best = 0;
      info.forEach((f, i) => { const sc = f.r * Math.sqrt(boxes[i].length); if (boxes[i].length > 1 && sc > best) { best = sc; k = i; } });
      if (k < 0) break;
      const ix = boxes[k], c = info[k].c;
      ix.sort((a, b2) => px[a * 3 + c] - px[b2 * 3 + c]);
      const a = ix.slice(0, ix.length >> 1), b2 = ix.slice(ix.length >> 1);
      boxes.splice(k, 1, a, b2);
      info.splice(k, 1, range(a), range(b2));
    }
    const pal = new Uint8Array(n * 3);
    boxes.forEach((ix, j) => {
      let r = 0, g2 = 0, bl = 0;
      for (const i of ix) { r += px[i * 3]; g2 += px[i * 3 + 1]; bl += px[i * 3 + 2]; }
      const m = Math.max(1, ix.length);
      pal[j * 3] = Math.round(r / m); pal[j * 3 + 1] = Math.round(g2 / m); pal[j * 3 + 2] = Math.round(bl / m);
    });
    return pal;
  };
  const tlLzw = (ix, out) => {
    const MIN = 8, CLEAR = 256, EOI = 257;
    let size = MIN + 1, next = EOI + 1, cur = 0, bits = 0;
    const table = new Int32Array(4096 * 256);
    const bytes = [];
    const emit = (c) => {
      cur |= c << bits; bits += size;
      while (bits >= 8) { bytes.push(cur & 255); cur >>>= 8; bits -= 8; }
      if (next > (1 << size) - 1 && size < 12) size += 1;
    };
    emit(CLEAR);
    let prefix = ix[0];
    for (let i = 1; i < ix.length; i++) {
      const k = ix[i], key = prefix * 256 + k, v = table[key];
      if (v) { prefix = v - 1; continue; }
      emit(prefix);
      if (next < 4096) { table[key] = next + 1; next += 1; } else { emit(CLEAR); table.fill(0); size = MIN + 1; next = EOI + 1; }
      prefix = k;
    }
    emit(prefix);
    emit(EOI);
    if (bits > 0) bytes.push(cur & 255);
    out.push(MIN);
    for (let i = 0; i < bytes.length; i += 255) { const n = Math.min(255, bytes.length - i); out.push(n); for (let j = 0; j < n; j++) out.push(bytes[i + j]); }
    out.push(0);
  };
  const tlGif = async (canvases, fps, onProg, stopped) => {
    const W = canvases[0].width, H = canvases[0].height;
    const datas = canvases.map((c) => c.getContext('2d').getImageData(0, 0, W, H).data);
    const total = W * H * datas.length, stride = Math.max(1, Math.floor(total / 150000));
    const sample = [];
    let k = 0;
    for (const d of datas) for (let i = 0; i < W * H; i += 1) { if (k++ % stride === 0) sample.push(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]); }
    const pal = tlMedianCut(Uint8Array.from(sample));
    const cache = new Int16Array(1 << 18).fill(-1);
    const nearest = (r, g2, bl) => {
      const key = ((r >> 2) << 12) | ((g2 >> 2) << 6) | (bl >> 2);
      let v = cache[key];
      if (v >= 0) return v;
      let best = 1e9;
      for (let j = 0; j < 256; j++) {
        const dr = pal[j * 3] - r, dg = pal[j * 3 + 1] - g2, db = pal[j * 3 + 2] - bl, dd = dr * dr + dg * dg + db * db;
        if (dd < best) { best = dd; v = j; }
      }
      cache[key] = v;
      return v;
    };
    const out = [];
    const str = (s2) => { for (const ch of s2) out.push(ch.charCodeAt(0)); };
    const u16 = (v) => { out.push(v & 255, (v >> 8) & 255); };
    str('GIF89a'); u16(W); u16(H); out.push(0xf7, 0, 0);
    for (let i = 0; i < 768; i++) out.push(pal[i]);
    out.push(0x21, 0xff, 11); str('NETSCAPE2.0'); out.push(3, 1, 0, 0, 0);
    const delay = Math.max(2, Math.round(100 / fps));
    for (let f = 0; f < datas.length; f++) {
      if (stopped()) return null;
      const d = datas[f], ix = new Uint8Array(W * H);
      for (let i = 0; i < W * H; i++) ix[i] = nearest(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]);
      out.push(0x21, 0xf9, 4, 0x04); u16(delay); out.push(0, 0);
      out.push(0x2c); u16(0); u16(0); u16(W); u16(H); out.push(0);
      tlLzw(ix, out);
      onProg((f + 1) / datas.length);
      await new Promise((r) => setTimeout(r, 0));
    }
    out.push(0x3b);
    return new Blob([Uint8Array.from(out)], { type: 'image/gif' });
  };
  // MP4 (or WebM): the canvas recorded in real time, one requestFrame per frame
  const TL_VIDEO = ['video/mp4;codecs=avc1.42E01E', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
  const tlVideoType = () => (window.MediaRecorder ? TL_VIDEO.find((t) => MediaRecorder.isTypeSupported(t)) : null);
  const tlRecord = async (canvases, fps, onProg, stopped) => {
    const type = tlVideoType();
    if (!type) return null;
    const W = canvases[0].width, H = canvases[0].height;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.drawImage(canvases[0], 0, 0);
    const stream = c.captureStream(0);
    const track = stream.getVideoTracks()[0];
    const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: Math.round(W * H * fps * 0.6) + 2e6 });
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    const done = new Promise((r) => { rec.onstop = r; });
    rec.start();
    for (let i = 0; i <= canvases.length; i++) {
      if (stopped()) { rec.stop(); await done; return null; }
      ctx.drawImage(canvases[Math.min(i, canvases.length - 1)], 0, 0);
      if (track.requestFrame) track.requestFrame();
      onProg(Math.min(1, i / canvases.length));
      await new Promise((r) => setTimeout(r, 1000 / fps));
    }
    rec.stop();
    await done;
    track.stop();
    return new Blob(chunks, { type: type.split(';')[0] });
  };

  // the Export.video script for the same frames
  const tlScript = (st) => {
    const { b, p, src, frames, W, H } = st;
    const lines = ['// Timelapse made with Orbit for Earth Engine', `var region = ee.Geometry.Rectangle([${fx(b.w)}, ${fx(b.s)}, ${fx(b.e)}, ${fx(b.n)}], null, false);`];
    const vis = tlVisArgs(src.vis);
    let json = '';
    try { json = ee.Serializer.toCloudApiJSON(src.kind === 'bands' ? src.image : src.col); } catch (_) { /* by ID only */ }
    if (src.kind === 'bands') {
      lines.push(`var image = ee.Image(ee.Deserializer.fromCloudApiJSON(${JSON.stringify(json)}));`,
        `var bands = ${JSON.stringify(src.bands)};`,
        `var vis = ${JSON.stringify(vis || {})};`,
        'var frames = ee.ImageCollection(bands.map(function (b) {',
        '  var v = JSON.parse(JSON.stringify(vis)); v.bands = [b];',
        '  return image.select([b]).visualize(v);',
        '}));');
    } else {
      lines.push(src.id ? `var collection = ee.ImageCollection(${JSON.stringify(src.id)}).filterBounds(region);`
        : `var collection = ee.ImageCollection(ee.Deserializer.fromCloudApiJSON(${JSON.stringify(json)})).filterBounds(region);`);
      if (vis) lines.push(`var vis = ${JSON.stringify(vis)};`);
      lines.push(`// one frame per ${p.step === 'image' ? 'image' : p.step}: [start, end] in milliseconds`,
        `var periods = ${JSON.stringify(frames.map((f) => [f.period.t0, f.period.t1]))};`,
        'var frames = ee.ImageCollection(periods.map(function (q) {',
        `  return collection.filterDate(q[0], q[1]).${p.combine}()${vis ? '.visualize(vis)' : ''};`,
        '}));');
    }
    lines.push(`print(ui.Thumbnail(frames, { region: region, dimensions: ${Math.max(W, H)}, framesPerSecond: ${p.fps}, crs: 'EPSG:3857' }));`,
      'Export.video.toDrive({',
      '  collection: frames,',
      "  description: 'timelapse',",
      '  region: region,',
      `  dimensions: ${Math.max(W, H)},`,
      `  framesPerSecond: ${p.fps},`,
      "  crs: 'EPSG:3857',",
      '});',
      '// Export.video has no text: the date labels are drawn only in the timelapse Orbit makes.');
    return lines.join('\n');
  };

  const setupTimelapse = (map, g, onState) => {
    const st = { on: false, phase: 'off', b: null, p: tlPrefs(), sources: null, src: null, frames: null, info: '', busy: null, warn: '' };
    let rect = null, dim = null, chip = null, pill = null, panel = null, dragFrom = null, listeners = [], prevDrag = null;
    const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--cur-accent').trim() || '#3a9ef6';
    const boundsOf = () => {
      const r = rect && rect.getBounds();
      if (!r) return null;
      const sw = r.getSouthWest(), ne = r.getNorthEast();
      return { w: sw.lng(), s: sw.lat(), e: ne.lng(), n: ne.lat() };
    };
    class Chip extends g.OverlayView {
      constructor() { super(); this.div = document.createElement('div'); this.div.className = 'cur-tl-size'; }
      onAdd() { this.getPanes().floatPane.appendChild(this.div); }
      draw() {
        const b = boundsOf(), proj = this.getProjection();
        if (!b || !proj) { this.div.hidden = true; return; }
        const pt = proj.fromLatLngToDivPixel(new g.LatLng(b.s, b.e));
        this.div.hidden = false;
        this.div.style.left = `${Math.round(pt.x)}px`;
        this.div.style.top = `${Math.round(pt.y)}px`;
        this.div.textContent = tlKm(b);
      }
      onRemove() { this.div.remove(); }
    }
    const paintDim = () => {
      const b = boundsOf();
      if (!b) { if (dim) dim.setMap(null); return; }
      const outer = [{ lat: 85, lng: -179.99 }, { lat: 85, lng: 0 }, { lat: 85, lng: 179.99 }, { lat: -85, lng: 179.99 }, { lat: -85, lng: 0 }, { lat: -85, lng: -179.99 }];
      const inner = [{ lat: b.n, lng: b.w }, { lat: b.s, lng: b.w }, { lat: b.s, lng: b.e }, { lat: b.n, lng: b.e }];
      if (!dim) dim = new g.Polygon({ orbitOwn: true, clickable: false, strokeWeight: 0, fillColor: '#000000', fillOpacity: 0.35, zIndex: 999990, map });
      dim.setPaths([outer, inner]);
      if (!dim.getMap()) dim.setMap(map);
    };
    const onBounds = () => {
      paintDim();
      if (chip) chip.draw();
      if (st.b) {
        const b = boundsOf();
        if (b && (b.w !== st.b.w || b.s !== st.b.s || b.e !== st.b.e || b.n !== st.b.n)) { st.b = b; const cs = currentSource(); if (cs) cs.times = null; st.frames = null; queueAnalyze(); renderPanel(); }
      }
    };
    const makeRect = (bounds) => {
      if (!rect) {
        rect = new g.Rectangle({
          orbitOwn: true, bounds, editable: false, draggable: false, clickable: false,
          strokeColor: accent(), strokeWeight: 2, strokeOpacity: 1, fillColor: accent(), fillOpacity: 0.1, zIndex: 999991, map,
        });
        rect.addListener('bounds_changed', onBounds);
        chip = new Chip();
        chip.setMap(map);
      } else rect.setBounds(bounds);
      onBounds();
    };
    const setPill = (hint) => {
      if (!pill) {
        pill = document.createElement('div');
        pill.className = 'cur-measure-pill cur-tl-pill';
        pill.setAttribute('role', 'status');
        pill.innerHTML = '<span class="cur-mp-dot"></span><span class="cur-mp-title">Timelapse</span><span class="cur-mp-hint"></span>'
          + '<span class="cur-mp-sep" aria-hidden="true"></span>'
          + '<button type="button" class="cur-mp-close" aria-label="Close the timelapse" title="Close (Esc)"></button>';
        pill.querySelector('.cur-mp-close').addEventListener('click', (e) => { e.stopPropagation(); stop(); });
        ['mousedown', 'dblclick', 'click', 'contextmenu'].forEach((t) => pill.addEventListener(t, (e) => e.stopPropagation()));
        map.getDiv().appendChild(pill);
      }
      pill.querySelector('.cur-mp-hint').textContent = hint;
    };
    // selecting: the map stops panning and a drag draws the rectangle
    const select = () => {
      st.phase = 'select';
      closePanel();
      if (rect) rect.setOptions({ editable: false, draggable: false });
      setPill('Drag to select an area');
      prevDrag = map.get('draggable') !== false;
      map.setOptions({ draggable: false, draggableCursor: 'crosshair' });
      listeners.forEach((l) => l.remove());
      listeners = [
        g.event.addListener(map, 'mousedown', (e) => { if (e.latLng) { dragFrom = e.latLng; makeRect(new g.LatLngBounds(e.latLng, e.latLng)); } }),
        g.event.addListener(map, 'mousemove', (e) => {
          if (!dragFrom || !e.latLng) return;
          const a = dragFrom, c = e.latLng;
          makeRect({ north: Math.max(a.lat(), c.lat()), south: Math.min(a.lat(), c.lat()), east: Math.max(a.lng(), c.lng()), west: Math.min(a.lng(), c.lng()) });
        }),
      ];
      document.addEventListener('mouseup', onUp, true);
    };
    const onUp = () => {
      if (!dragFrom) return;
      dragFrom = null;
      const b = boundsOf();
      if (!b || Math.abs(b.e - b.w) < 1e-6 || Math.abs(b.n - b.s) < 1e-6) return; // a click: keep selecting
      adjust();
    };
    const adjust = () => {
      document.removeEventListener('mouseup', onUp, true);
      listeners.forEach((l) => l.remove());
      listeners = [];
      map.setOptions({ draggable: prevDrag !== false, draggableCursor: null });
      rect.setOptions({ editable: true, draggable: true });
      st.phase = 'adjust';
      st.b = boundsOf();
      setPill('Drag the corners to adjust');
      openPanel();
    };
    // from the right-click menu: the view, inset 10%
    const fromView = () => {
      const r = map.getBounds();
      if (!r) return;
      const sw = r.getSouthWest(), ne = r.getNorthEast();
      const dx = (ne.lng() - sw.lng()) * 0.1, dy = (ne.lat() - sw.lat()) * 0.1;
      start();
      makeRect({ west: sw.lng() + dx, east: ne.lng() - dx, south: sw.lat() + dy, north: ne.lat() - dy });
      adjust();
    };
    const onKey = (e) => {
      if (e.key !== 'Escape' || menuEl || document.querySelector('.cur-tl-modal')) return;
      e.preventDefault(); e.stopPropagation();
      stop();
    };
    const start = () => {
      if (st.on) { select(); return; }
      if (MAPTOOLS && MAPTOOLS.measure && MAPTOOLS.measure.isOn()) MAPTOOLS.measure.stop();
      const bar = map.getDiv().querySelector('.gmnoprint[role="menubar"]');
      const hand = bar && bar.querySelector('button, [role="menuitemradio"]');
      const active = bar && bar.querySelector('[aria-checked="true"]');
      if (hand && active && active !== hand) hand.click();
      st.on = true;
      window.addEventListener('keydown', onKey, true);
      select();
      onState();
    };
    const stop = () => {
      if (!st.on) return;
      st.on = false;
      st.phase = 'off';
      if (st.busy) st.busy.stopped = true;
      window.removeEventListener('keydown', onKey, true);
      document.removeEventListener('mouseup', onUp, true);
      listeners.forEach((l) => l.remove());
      listeners = [];
      dragFrom = null;
      map.setOptions({ draggable: prevDrag !== false, draggableCursor: null });
      if (rect) { rect.setMap(null); rect = null; }
      if (dim) { dim.setMap(null); dim = null; }
      if (chip) { chip.setMap(null); chip = null; }
      if (pill) { pill.remove(); pill = null; }
      closePanel();
      st.b = null;
      onState();
    };

    // ---- the settings card ----
    let analyzeTimer = 0;
    const queueAnalyze = () => { clearTimeout(analyzeTimer); analyzeTimer = setTimeout(analyze, 300); };
    const currentSource = () => {
      const p = st.p;
      if (p.src === 'col') {
        const id = p.id.trim();
        if (!id) return null;
        const key = `${id}|${p.start}|${p.end}`;
        if (st.src && st.src.key === key) return st.src;
        let col = ee.ImageCollection(id);
        if (p.start && p.end) col = col.filterDate(p.start, p.end);
        const list = (s2) => s2.split(/[\s,]+/).filter(Boolean);
        const nums = (s2) => list(s2).map(Number).filter(Number.isFinite);
        st.src = { key, kind: 'col', id, col, vis: { bands: list(p.bands), min: nums(p.min), max: nums(p.max), palette: list(p.palette).map((c) => (/^[0-9a-f]{6}$/i.test(c) ? `#${c}` : c)) }, name: id };
        return st.src;
      }
      const s2 = st.sources && st.sources.find((x) => x.ok && x.name === p.layer);
      return s2 || null;
    };
    const analyze = async () => {
      const src = currentSource();
      if (!src || !st.b) { st.frames = null; st.info = ''; renderPanel(); return; }
      if (st.p.src === 'col') { src.vis.bands = st.p.bands.split(/[\s,]+/).filter(Boolean); }
      const region = ee.Geometry.Rectangle([st.b.w, st.b.s, st.b.e, st.b.n], null, false);
      st.info = 'Counting frames…';
      renderPanel();
      const ticket = (analyze.n = (analyze.n || 0) + 1);
      try {
        if (src.kind === 'col' && !src.times) src.times = await evaluate(src.col.filterBounds(region).limit(5000, 'system:time_start').aggregate_array('system:time_start'));
        if (ticket !== analyze.n) return;
        if (src.kind === 'col' && !src.stepSet) {
          src.stepSet = true;
          if (st.p.src === 'layer') { st.p.step = tlDefaultStep(src.times); st.p.format = tlDefaultFormat(st.p.step); st.p.combine = src.how || 'mosaic'; }
        }
        st.frames = await tlFrames(src, st.p, region);
        st.info = '';
      } catch (e) {
        if (ticket !== analyze.n) return;
        st.frames = null;
        st.info = `Earth Engine: ${String(e.message || e).slice(0, 160)}`;
      }
      renderPanel();
    };
    const loadSources = async () => {
      st.sources = null;
      renderPanel();
      try { st.sources = await tlLayerSources(); } catch (_) { st.sources = []; }
      const ok = st.sources.filter((x) => x.ok);
      if (!ok.find((x) => x.name === st.p.layer)) st.p.layer = ok.length ? ok[0].name : null;
      if (!ok.length && st.p.src === 'layer' && st.sources.length === 0) { /* nothing on the map yet */ }
      queueAnalyze();
      renderPanel();
    };
    const openPanel = () => {
      if (panel) { renderPanel(); return; }
      panel = document.createElement('div');
      panel.className = 'cur-tl-panel';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Timelapse');
      ['mousedown', 'dblclick', 'click', 'contextmenu', 'wheel', 'keydown'].forEach((t) => panel.addEventListener(t, (e) => { if (t !== 'keydown' || e.key !== 'Escape') e.stopPropagation(); }));
      map.getDiv().appendChild(panel);
      st.src = null;
      loadSources();
      // a run changes the layers: read them again
      let sig = layerSig();
      layerWatch = setInterval(() => {
        const now = layerSig();
        if (now === sig || st.busy) return;
        sig = now;
        if (st.p.src === 'col') st.sources = null; else loadSources();
      }, 1000);
    };
    let layerWatch = 0;
    const layerSig = () => `${LAYER_REQS.length}|${layerRows().map((r) => (r.querySelector('.name') || {}).textContent).join('|')}`;
    const closePanel = () => { clearInterval(layerWatch); if (panel) { panel.remove(); panel = null; } };
    const esc = lgEsc;
    const seg = (key, opts) => `<div class="cur-ed-seg cur-tl-seg" role="radiogroup" data-k="${key}">${opts.map(([v, label, icon]) => `<button type="button" role="radio" data-v="${esc(v)}" aria-checked="${String(st.p[key]) === String(v)}"${icon ? ` style="--i: var(--cur-icon-${icon})" class="has-i"` : ''}>${esc(label)}</button>`).join('')}</div>`;
    const sw = (key, label) => `<div class="cur-ed-row"><span class="cur-ed-label">${esc(label)}</span><button type="button" class="cur-ed-switch" role="switch" data-k="${key}" aria-label="${esc(label)}" aria-checked="${!!st.p[key]}"></button></div>`;
    const field = (key, label, ph, cls = '') => `<label class="cur-tl-field ${cls}"><span>${esc(label)}</span><input type="text" data-k="${key}" value="${esc(st.p[key] || '')}" placeholder="${esc(ph)}" spellcheck="false"></label>`;
    const select2 = (key, label, opts) => {
      const cur = opts.find((o) => String(o[0]) === String(st.p[key])) || opts[0];
      return `<label class="cur-tl-field"><span>${esc(label)}</span><button type="button" class="cur-ed-select cur-tl-select" data-sel="${key}" aria-haspopup="menu">${esc(cur ? cur[1] : '')}</button></label>`;
    };
    const renderPanel = () => {
      if (!panel) return;
      const p = st.p, b = st.b;
      const [W, H] = b ? tlSize(b, p.size) : [0, 0];
      const src = currentSource();
      const n = st.frames ? st.frames.length : 0;
      const tooMany = n > TL_MAX_FRAMES;
      const layerOpts = (st.sources || []).map((x) => [x.name, x.name]);
      let html = `<div class="cur-tl-head"><span class="cur-tl-tile" aria-hidden="true"></span><span class="cur-tl-over">Timelapse</span>`
        + '<button type="button" class="cur-tl-x" data-act="close" aria-label="Close" title="Close (Esc)"></button></div><div class="cur-tl-body">';
      html += `<div class="cur-tl-area"><span>${b ? `${esc(tlKm(b))} · ${W} × ${H} px` : ''}</span><button type="button" class="cur-tl-ghost" data-act="redraw">Redraw</button></div>`;
      html += '<div class="cur-ed-sec">Source</div>' + seg('src', [['layer', 'Layer'], ['col', 'Collection']]);
      if (p.src === 'layer') {
        if (!st.sources) html += '<p class="cur-tl-hint">Reading the layers…</p>';
        else if (!st.sources.length) html += '<p class="cur-tl-hint">No layers on the map. Run a script that adds one, or use a collection.</p>';
        else {
          const curL = st.sources.find((x) => x.name === p.layer);
          html += `<label class="cur-tl-field"><span>Layer</span><button type="button" class="cur-ed-select cur-tl-select" data-sel="layer" aria-haspopup="menu">${esc(curL ? curL.name : 'Choose a layer')}</button></label>`;
          html += `<p class="cur-tl-hint">${esc(curL ? `${curL.what}. Frames follow the layer's visualization.` : 'None of the layers is a collection or an image with a band per year.')}</p>`;
        }
        void layerOpts;
      } else {
        html += field('id', 'Collection ID', 'LANDSAT/LC08/C02/T1_L2', 'is-code');
        html += `<div class="cur-tl-2">${field('start', 'Start', 'YYYY-MM-DD')}${field('end', 'End', 'YYYY-MM-DD')}</div>`;
        html += `<div class="cur-tl-3">${field('bands', 'Bands', 'SR_B4, SR_B3, SR_B2')}${field('min', 'Min', '7000')}${field('max', 'Max', '14000')}</div>`;
        html += field('palette', 'Palette (one band)', 'optional: 000000, ffffff');
      }
      if (src && src.kind === 'col') html += `<div class="cur-tl-2">${select2('step', 'Step', TL_STEPS)}${select2('combine', 'Combine', TL_COMBINE)}</div>`;
      html += '<div class="cur-ed-sec">Frames</div>';
      html += `<div class="cur-ed-row"><span class="cur-ed-label">Size</span>${seg('size', TL_SIZES.map((v) => [v, `${v}`]))}<span class="cur-tl-unit">px</span></div>`;
      html += `<div class="cur-ed-row"><span class="cur-ed-label">Speed</span><div class="cur-ed-step"><button type="button" data-fps="-1" aria-label="Slower"></button><span class="cur-ed-val">${p.fps}</span><span class="cur-ed-unit">fps</span><button type="button" data-d="1" data-fps="1" aria-label="Faster"></button></div></div>`;
      html += `<p class="cur-tl-sum">${esc(st.info || (st.frames ? `${n} frame${n === 1 ? '' : 's'} · ${+(n / p.fps).toFixed(1)} s` : ''))}</p>`;
      html += '<div class="cur-ed-sec">Labels</div>';
      const fmts = src && src.kind === 'bands' ? [['y', '1985']] : TL_FORMATS;
      html += `<div class="cur-ed-row"><span class="cur-ed-label">Date</span>${p.date ? `<button type="button" class="cur-ed-select cur-tl-select is-mini" data-sel="format" aria-haspopup="menu">${esc((fmts.find((f) => f[0] === p.format) || fmts[0])[1])}</button>` : ''}<button type="button" class="cur-ed-switch" role="switch" data-k="date" aria-label="Date" aria-checked="${!!p.date}"></button></div>`;
      html += sw('title', 'Title');
      if (p.title) html += `<label class="cur-tl-field is-bare"><input type="text" data-k="titleText" value="${esc(p.titleText)}" placeholder="Title" aria-label="Title"></label>`;
      html += sw('scale', 'Scale bar') + sw('north', 'North arrow');
      if (src && src.vis && src.vis.palette && src.vis.palette.length) html += sw('legend', 'Legend');
      html += `<div class="cur-ed-row"><span class="cur-ed-label">Position</span>${seg('corner', TL_CORNERS.map(([v, label]) => [v, '', `corner-${v}`]))}</div>`;
      html += '</div>';
      if (tooMany) html += `<div class="cur-tl-warn" role="alert">This makes ${n} frames; a preview takes at most ${TL_MAX_FRAMES}. Use a longer step, or Copy as script to export it with Export.video.</div>`;
      else if (st.warn) html += `<div class="cur-tl-warn" role="alert">${esc(st.warn)}</div>`;
      if (st.busy) {
        const k = st.busy.done / Math.max(1, st.busy.total);
        html += `<div class="cur-tl-foot is-busy"><span class="cur-tl-prog">Rendering frames ${st.busy.done} / ${st.busy.total}</span><span class="cur-tl-track"><i style="width:${Math.round(k * 100)}%"></i></span><button type="button" class="cur-tl-ghost" data-act="halt">Stop</button></div>`;
      } else {
        const can = !!(st.frames && n && !tooMany);
        html += `<div class="cur-tl-foot"><button type="button" class="cur-tl-ghost has-i" data-act="script" style="--i: var(--cur-icon-code)"${st.frames && n ? '' : ' disabled'}>Copy as script</button>`
          + `<button type="button" class="cur-tl-primary" data-act="create"${can ? '' : ' disabled'}>Create</button></div>`;
      }
      const focusKey = document.activeElement && panel.contains(document.activeElement) && document.activeElement.dataset ? (document.activeElement.dataset.k || document.activeElement.dataset.act || document.activeElement.dataset.sel) : null;
      const scroll = panel.querySelector('.cur-tl-body') ? panel.querySelector('.cur-tl-body').scrollTop : 0;
      panel.innerHTML = html;
      panel.querySelector('.cur-tl-body').scrollTop = scroll;
      if (focusKey) { const f = panel.querySelector(`[data-k="${focusKey}"]:not(input), [data-act="${focusKey}"], [data-sel="${focusKey}"]`); if (f) f.focus(); }
      wirePanel();
    };
    const setP = (k, v) => {
      st.p[k] = v;
      saveTlPrefs(st.p);
      if (k === 'step') st.p.format = tlDefaultFormat(v);
      if (['src', 'layer', 'id', 'start', 'end', 'step', 'combine', 'bands', 'min', 'max', 'palette', 'format'].includes(k)) {
        if (['id', 'start', 'end', 'src'].includes(k)) st.src = null;
        if (k === 'src' && v === 'layer' && !st.sources) { loadSources(); return; }
        st.frames = null;
        queueAnalyze();
      }
      st.warn = '';
    };
    const openSelect = (btn) => {
      if (menuEl) { const was = btn.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
      const key = btn.dataset.sel;
      const src = currentSource();
      let items;
      if (key === 'layer') items = (st.sources || []).map((x) => ({ label: x.name, hint: x.ok ? x.what : x.why, checked: x.name === st.p.layer, disabled: () => !x.ok, run: () => { setP('layer', x.name); if (src) src.stepSet = false; renderPanel(); } }));
      else {
        const opts = key === 'step' ? TL_STEPS : key === 'combine' ? TL_COMBINE : (src && src.kind === 'bands' ? [['y', '1985']] : TL_FORMATS);
        items = opts.map(([v, label]) => ({ label, checked: String(st.p[key]) === String(v), run: () => { setP(key, v); renderPanel(); } }));
      }
      menuEl = buildMenu(items);
      menuEl.classList.add('cur-tl-menu');
      tlHost().appendChild(menuEl);
      const r = btn.getBoundingClientRect();
      menuEl.style.minWidth = `${Math.round(r.width)}px`;
      menuEl.style.top = `${Math.round(Math.min(r.bottom + 4, window.innerHeight - menuEl.offsetHeight - 6))}px`;
      menuEl.style.left = `${Math.round(Math.min(r.left, window.innerWidth - menuEl.offsetWidth - 6))}px`;
      btn.setAttribute('aria-expanded', 'true');
    };
    const wirePanel = () => {
      panel.querySelectorAll('.cur-tl-seg button').forEach((bt) => bt.addEventListener('click', () => {
        const k = bt.parentElement.dataset.k;
        const v = k === 'size' ? Number(bt.dataset.v) : bt.dataset.v;
        setP(k, v);
        renderPanel();
      }));
      panel.querySelectorAll('.cur-ed-switch[data-k]').forEach((bt) => bt.addEventListener('click', () => { setP(bt.dataset.k, bt.getAttribute('aria-checked') !== 'true'); renderPanel(); }));
      panel.querySelectorAll('input[data-k]').forEach((inp) => {
        inp.addEventListener('input', () => { st.p[inp.dataset.k] = inp.value; saveTlPrefs(st.p); });
        inp.addEventListener('change', () => { setP(inp.dataset.k, inp.value); });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
      });
      panel.querySelectorAll('[data-fps]').forEach((bt) => bt.addEventListener('click', () => { setP('fps', Math.min(30, Math.max(1, st.p.fps + Number(bt.dataset.fps)))); renderPanel(); }));
      panel.querySelectorAll('[data-sel]').forEach((bt) => bt.addEventListener('click', (e) => { e.stopPropagation(); openSelect(bt); }));
      panel.querySelectorAll('[data-act]').forEach((bt) => bt.addEventListener('click', () => {
        const a = bt.dataset.act;
        if (a === 'close') stop();
        else if (a === 'redraw') select();
        else if (a === 'halt' && st.busy) st.busy.stopped = true;
        else if (a === 'script') scriptCopy();
        else if (a === 'create') create();
      }));
    };
    const scriptCopy = () => {
      const src = currentSource();
      if (!src || !st.frames) return;
      const [W, H] = tlSize(st.b, st.p.size);
      copyText(tlScript({ b: st.b, p: st.p, src, frames: st.frames, W, H }));
    };
    const legendOf = (src) => {
      const v = src && src.vis;
      if (!v || !v.palette || !v.palette.length) return null;
      return { colors: v.palette, min: v.min && v.min.length ? lgNum(v.min[0]) : '0', max: v.max && v.max.length ? lgNum(v.max[0]) : '1', name: v.bands && v.bands.length === 1 && src.kind !== 'bands' ? v.bands[0] : '' };
    };
    // render: thumbnails four at a time, then the labels on a canvas per frame
    const create = async () => {
      const src = currentSource();
      if (!src || !st.frames || st.busy) return;
      const frames = st.frames;
      const [W, H] = tlSize(st.b, st.p.size);
      const region = ee.Geometry.Rectangle([st.b.w, st.b.s, st.b.e, st.b.n], null, false);
      const busy = { done: 0, total: frames.length, stopped: false };
      st.busy = busy;
      st.warn = '';
      renderPanel();
      const imgs = new Array(frames.length).fill(null);
      let next = 0, failed = 0;
      const worker = async () => {
        while (next < frames.length && !busy.stopped) {
          const i = next++;
          try { imgs[i] = await tlThumb(frames[i].image, { region, dimensions: `${W}x${H}`, format: 'png', crs: 'EPSG:3857' }); } catch (e) { failed += 1; console.warn('[orbit] timelapse frame', e); }
          busy.done += 1;
          if (st.busy === busy) renderPanel();
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
      if (st.busy !== busy) return;
      st.busy = null;
      if (busy.stopped) { renderPanel(); return; }
      const ok = frames.map((f, i) => ({ label: f.label, img: imgs[i] })).filter((f) => f.img);
      st.warn = failed ? `${failed} frame${failed === 1 ? '' : 's'} failed and ${failed === 1 ? 'was' : 'were'} skipped.` : '';
      renderPanel();
      if (!ok.length) { st.warn = 'No frame could be made. Check the source and the area.'; renderPanel(); return; }
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const ctxInfo = { W, H, p: { ...st.p }, b: st.b, legend: legendOf(src), attribution: `Google Earth Engine · ${src.id || src.name}` };
      const canvases = ok.map((f) => {
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        tlDraw(c.getContext('2d'), f, ctxInfo);
        return c;
      });
      openPlayer({ canvases, labels: ok.map((f) => f.label), fps: st.p.fps, title: (st.p.title && st.p.titleText.trim()) || `Timelapse · ${src.id || src.name}`, script: () => scriptCopy() });
    };
    return { start, stop, fromView, isOn: () => st.on };
  };

  // the player: the chart modal's anatomy, the frames on a canvas, a transport row under them
  const openPlayer = ({ canvases, labels, fps: fps0, title, script }) => {
    const W = canvases[0].width, H = canvases[0].height;
    const vtype = tlVideoType();
    const vext = vtype && /mp4/.test(vtype) ? 'MP4' : 'WebM';
    const wrap = document.createElement('div');
    wrap.className = 'cur-chart-modal cur-tl-modal';
    wrap.innerHTML = '<div class="cur-cm-card cur-tl-card" role="dialog" aria-modal="true"><div class="cur-cm-head"><h2></h2>'
      + `<span class="cur-tl-enc" role="status"></span>${vtype ? `<button type="button" data-f="video">Download ${vext}</button>` : ''}<button type="button" data-f="gif">Download GIF</button>`
      + '<button type="button" data-f="script" class="is-code">Copy as script</button><span class="cur-cm-sep"></span>'
      + '<button type="button" class="cur-cm-close" aria-label="Close" title="Close (Esc)"></button></div>'
      + '<div class="cur-tl-stage"><canvas></canvas></div>'
      + '<div class="cur-tl-transport"><button type="button" class="cur-tl-play" aria-label="Pause" title="Play / pause (Space)"></button>'
      + '<button type="button" class="cur-tl-stepb" data-step="-1" aria-label="Previous frame" title="Previous frame (←)"></button>'
      + '<button type="button" class="cur-tl-stepb" data-step="1" aria-label="Next frame" title="Next frame (→)"></button>'
      + '<div class="cur-tl-scrub" role="slider" tabindex="0" aria-label="Frame"><span class="cur-tl-ticks"></span><i class="cur-tl-fill"></i><b class="cur-tl-thumb"></b></div>'
      + '<span class="cur-tl-now"></span><span class="cur-tl-count"></span>'
      + '<button type="button" class="cur-ed-select cur-tl-speed" aria-haspopup="menu" title="Speed"></button>'
      + '<button type="button" class="cur-tl-loop" aria-pressed="true" aria-label="Loop" title="Loop"></button></div></div>';
    wrap.querySelector('h2').textContent = title;
    tlHost().appendChild(wrap);
    const cv = wrap.querySelector('canvas');
    cv.width = W; cv.height = H;
    cv.style.aspectRatio = `${W} / ${H}`;
    const ctx = cv.getContext('2d');
    const n = canvases.length;
    let i = 0, playing = n > 1, speed = 1, loop = true, timer = 0, enc = null;
    const ticks = wrap.querySelector('.cur-tl-ticks');
    if (n <= 60) ticks.innerHTML = Array.from({ length: n }, (_, k) => `<i style="left:${n > 1 ? (k / (n - 1)) * 100 : 0}%"></i>`).join('');
    const show = () => {
      ctx.drawImage(canvases[i], 0, 0);
      const k = n > 1 ? i / (n - 1) : 0;
      wrap.querySelector('.cur-tl-fill').style.width = `${k * 100}%`;
      wrap.querySelector('.cur-tl-thumb').style.left = `${k * 100}%`;
      wrap.querySelector('.cur-tl-now').textContent = labels[i] || '';
      wrap.querySelector('.cur-tl-count').textContent = `${i + 1} / ${n}`;
      const sc = wrap.querySelector('.cur-tl-scrub');
      sc.setAttribute('aria-valuemin', '1'); sc.setAttribute('aria-valuemax', String(n)); sc.setAttribute('aria-valuenow', String(i + 1)); sc.setAttribute('aria-valuetext', labels[i] || String(i + 1));
      const pb = wrap.querySelector('.cur-tl-play');
      pb.classList.toggle('is-playing', playing);
      pb.setAttribute('aria-label', playing ? 'Pause' : 'Play');
      wrap.querySelector('.cur-tl-speed').textContent = `${speed}×`;
      wrap.querySelector('.cur-tl-loop').setAttribute('aria-pressed', String(loop));
    };
    const tick = () => {
      clearTimeout(timer);
      if (!playing) return;
      timer = setTimeout(() => {
        if (i >= n - 1 && !loop) { playing = false; show(); return; }
        i = (i + 1) % n;
        show();
        tick();
      }, 1000 / (fps0 * speed));
    };
    const go = (k) => { i = Math.max(0, Math.min(n - 1, k)); playing = false; clearTimeout(timer); show(); };
    const toggle = () => { playing = !playing; if (playing && i >= n - 1 && !loop) i = 0; show(); tick(); };
    wrap.querySelector('.cur-tl-play').addEventListener('click', toggle);
    wrap.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => go(i + Number(b.dataset.step))));
    wrap.querySelector('.cur-tl-loop').addEventListener('click', () => { loop = !loop; show(); });
    const speedBtn = wrap.querySelector('.cur-tl-speed');
    speedBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (menuEl) { closeMenu(); return; }
      menuEl = buildMenu([0.5, 1, 2].map((v) => ({ label: `${v}×`, checked: v === speed, run: () => { speed = v; show(); tick(); } })));
      menuEl.classList.add('cur-tl-menu');
      menuEl.style.zIndex = '1000200';
      tlHost().appendChild(menuEl);
      const r = speedBtn.getBoundingClientRect();
      menuEl.style.top = `${Math.round(r.top - menuEl.offsetHeight - 4)}px`;
      menuEl.style.left = `${Math.round(r.left)}px`;
    });
    const scrub = wrap.querySelector('.cur-tl-scrub');
    const at = (e) => { const r = scrub.getBoundingClientRect(); go(Math.round(((e.clientX - r.left) / Math.max(1, r.width)) * (n - 1))); };
    scrub.addEventListener('pointerdown', (e) => { scrub.setPointerCapture(e.pointerId); at(e); });
    scrub.addEventListener('pointermove', (e) => { if (scrub.hasPointerCapture(e.pointerId)) at(e); });
    const status = wrap.querySelector('.cur-tl-enc');
    const file = (title.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_') || 'timelapse').slice(0, 80);
    const encode = async (kind, btn) => {
      if (enc) return;
      enc = { stopped: false };
      const me = enc;
      wrap.querySelectorAll('[data-f="video"], [data-f="gif"]').forEach((b) => { b.disabled = true; });
      const label = kind === 'gif' ? 'Encoding GIF' : `Recording ${vext}`;
      const prog = (k) => { status.textContent = `${label} ${Math.round(k * 100)}%`; };
      prog(0);
      try {
        const blob = kind === 'gif' ? await tlGif(canvases, fps0, prog, () => me.stopped) : await tlRecord(canvases, fps0, prog, () => me.stopped);
        if (blob && !me.stopped) saveAs(`${file}.${kind === 'gif' ? 'gif' : vext.toLowerCase()}`, URL.createObjectURL(blob));
      } catch (e) { console.warn('[orbit] timelapse encode', e); }
      status.textContent = '';
      enc = null;
      wrap.querySelectorAll('[data-f="video"], [data-f="gif"]').forEach((b) => { b.disabled = false; });
      if (btn && btn.isConnected) btn.focus();
    };
    wrap.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.f === 'script') script();
      else encode(b.dataset.f, b);
    }));
    const close = () => {
      clearTimeout(timer);
      if (enc) enc.stopped = true;
      window.removeEventListener('keydown', onKey, true);
      wrap.remove();
    };
    const onKey = (e) => {
      if (menuEl) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (/^(INPUT|TEXTAREA)$/.test((e.target && e.target.tagName) || '') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === ' ' && !(e.target && e.target.tagName === 'BUTTON')) { e.preventDefault(); e.stopPropagation(); toggle(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); go(i - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); go(i + 1); }
    };
    window.addEventListener('keydown', onKey, true);
    wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) close(); });
    wrap.querySelector('.cur-cm-close').addEventListener('click', close);
    show();
    tick();
    wrap.querySelector('.cur-tl-play').focus();
  };

  // ----- Map tools: coordinates, right-click menu, grid, overview map, saved views, go to -----
  // What the map shows on top (base map menu > Show on map), kept in orbit.mapShow
  const SHOW_KEY = 'orbit.mapShow';
  const mapShow = () => {
    let v = {};
    try { v = JSON.parse(localStorage.getItem(SHOW_KEY) || '{}') || {}; } catch (_) { /* ignore */ }
    return { coords: v.coords !== false, grid: !!v.grid, overview: !!v.overview, north: v.north !== false, geoNames: v.geoNames !== false };
  };
  const setMapShow = (k, on) => {
    const v = mapShow();
    v[k] = on;
    try { localStorage.setItem(SHOW_KEY, JSON.stringify(v)); } catch (_) { /* ignore */ }
    if (MAPTOOLS) MAPTOOLS.sync();
  };
  let MAPTOOLS = null; // { sync, measure, coords }
  const COORD_KEY = 'orbit.coordFormat';
  const coordFormat = () => { try { return localStorage.getItem(COORD_KEY) === 'dms' ? 'dms' : 'dd'; } catch (_) { return 'dd'; } };
  const dms = (v, pos, neg) => {
    const a = Math.abs(v);
    let d = Math.floor(a), m = Math.floor((a - d) * 60), s = Math.round(((a - d) * 60 - m) * 60);
    if (s === 60) { s = 0; m += 1; }
    if (m === 60) { m = 0; d += 1; }
    return `${d}°${String(m).padStart(2, '0')}′${String(s).padStart(2, '0')}″ ${v < 0 ? neg : pos}`;
  };
  const fmtLatLng = (lat, lng, f = coordFormat()) => (f === 'dms'
    ? `${dms(lat, 'N', 'S')}, ${dms(lng, 'E', 'W')}`
    : `${lat.toFixed(5)}, ${lng.toFixed(5)}`);
  const fx = (v) => Number(v.toFixed(6));
  const copyText = (text) => {
    const done = () => { if (MAPTOOLS) MAPTOOLS.coords.copied(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => {});
    else {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.appendChild(t);
      t.select();
      try { document.execCommand('copy'); done(); } catch (_) { /* ignore */ }
      t.remove();
    }
  };
  // a short-lived accent ring where the map was sent (go to, center here)
  const pulseAt = (map, g, latLng) => {
    class Pulse extends g.OverlayView {
      onAdd() { this.div = document.createElement('div'); this.div.className = 'cur-map-pulse'; this.getPanes().floatPane.appendChild(this.div); }
      draw() {
        const p = this.getProjection().fromLatLngToDivPixel(latLng);
        if (p) { this.div.style.left = `${p.x}px`; this.div.style.top = `${p.y}px`; }
      }
      onRemove() { this.div.remove(); }
    }
    const o = new Pulse();
    o.setMap(map);
    setTimeout(() => o.setMap(null), 2600);
  };
  const goToLatLng = (lat, lng) => {
    const g = window.google && window.google.maps;
    if (!kitMap || !g) return;
    const p = new g.LatLng(lat, lng);
    kitMap.panTo(p);
    if (kitMap.getZoom() < 11) kitMap.setZoom(11);
    pulseAt(kitMap, g, p);
  };

  // Coordinates under the cursor: a pill at the bottom centre. A click copies them; DD / DMS
  // switches the format (orbit.coordFormat).
  const setupCoords = (map, g) => {
    const pill = document.createElement('div');
    pill.className = 'cur-coords';
    pill.innerHTML = '<button type="button" class="cur-coords-copy" title="Copy coordinates"><span class="cur-coords-text"></span></button>'
      + '<span class="cur-coords-sep" aria-hidden="true"></span><button type="button" class="cur-coords-fmt" title="Switch format (degrees / degrees, minutes, seconds)"></button>';
    const text = pill.querySelector('.cur-coords-text');
    const copyBtn = pill.querySelector('.cur-coords-copy');
    const fmtBtn = pill.querySelector('.cur-coords-fmt');
    let last = null, timer = 0;
    const paint = () => {
      fmtBtn.textContent = coordFormat() === 'dms' ? 'DMS' : 'DD';
      if (!pill.classList.contains('is-copied')) text.textContent = last ? fmtLatLng(last.lat(), last.lng()) : '';
      copyBtn.setAttribute('aria-label', last ? `Copy coordinates ${text.textContent}` : 'Coordinates');
      pill.toggleAttribute('data-ready', !!last);
    };
    g.event.addListener(map, 'mousemove', (e) => { if (e.latLng) { last = e.latLng; if (!pill.classList.contains('is-copied')) paint(); } });
    copyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (last) copyText(`${fx(last.lat())}, ${fx(last.lng())}`);
    });
    fmtBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      try { localStorage.setItem(COORD_KEY, coordFormat() === 'dms' ? 'dd' : 'dms'); } catch (_) { /* ignore */ }
      paint();
    });
    ['mousedown', 'dblclick', 'click', 'contextmenu'].forEach((t) => pill.addEventListener(t, (e) => e.stopPropagation()));
    map.getDiv().appendChild(pill);
    paint();
    return {
      el: pill,
      // the pill confirms copies (also from the right-click menu), shown even while it is off
      copied() {
        clearTimeout(timer);
        pill.classList.add('is-copied');
        pill.setAttribute('data-ready', '');
        text.textContent = 'Copied';
        timer = setTimeout(() => { pill.classList.remove('is-copied'); paint(); }, 1200);
      },
    };
  };

  // Lat / long grid: an SVG over the map (under its controls), redrawn as the view moves. The step
  // keeps lines about 90px or more apart; labels sit on the top and left edges.
  const GRID_STEPS = [90, 45, 30, 20, 10, 5, 2, 1, 0.5, 0.25, 0.1, 0.05, 0.025, 0.01, 0.005, 0.0025, 0.001, 0.0005, 0.00025, 0.0001];
  const setupGrid = (map, g) => {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'cur-grid');
    svg.setAttribute('aria-hidden', 'true');
    let on = false, raf = 0;
    const deg = (v, step, pos, neg) => {
      const d = Math.max(0, Math.ceil(-Math.log10(step) - 1e-9) + (String(step).includes('25') ? 1 : 0));
      const a = Math.abs(v);
      return `${a.toFixed(Math.min(d, 4))}°${a < 1e-9 ? '' : v < 0 ? neg : pos}`;
    };
    const draw = () => {
      raf = 0;
      const proj = map.getProjection();
      const c = map.getCenter();
      const b = map.getBounds();
      if (!on || !proj || !c || !b) return;
      const w = map.getDiv().clientWidth, h = map.getDiv().clientHeight;
      const z = 2 ** map.getZoom();
      const cp = proj.fromLatLngToPoint(c);
      const pxPerDeg = (256 * z) / 360;
      const step = [...GRID_STEPS].reverse().find((s) => s * pxPerDeg >= 90) || 90;
      const x0 = c.lng() - w / 2 / pxPerDeg, x1 = c.lng() + w / 2 / pxPerDeg;
      const yOf = (lat) => (proj.fromLatLngToPoint(new g.LatLng(lat, 0)).y - cp.y) * z + h / 2;
      const s = b.getSouthWest().lat(), n = b.getNorthEast().lat();
      let out = '';
      let labels = '';
      for (let lng = Math.ceil(x0 / step) * step; lng <= x1; lng += step) {
        const x = Math.round((lng - c.lng()) * pxPerDeg + w / 2) + 0.5;
        out += `M${x} 0V${h}`;
        let v = ((lng + 180) % 360 + 360) % 360 - 180;
        if (Math.abs(v + 180) < 1e-9 && lng > 0) v = 180;
        labels += `<g transform="translate(${x} 6)"><rect class="cur-grid-chip" x="-22" y="0" width="44" height="16" rx="4"/><text x="0" y="12" text-anchor="middle">${deg(v, step, 'E', 'W')}</text></g>`;
      }
      const lat0 = Math.max(-85, Math.floor(s / step) * step);
      for (let lat = lat0; lat <= Math.min(85, n); lat += step) {
        if (lat < s) continue;
        const y = Math.round(yOf(lat)) + 0.5;
        out += `M0 ${y}H${w}`;
        labels += `<g transform="translate(6 ${y})"><rect class="cur-grid-chip" x="0" y="-8" width="44" height="16" rx="4"/><text x="22" y="4" text-anchor="middle">${deg(lat, step, 'N', 'S')}</text></g>`;
      }
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('width', w);
      svg.setAttribute('height', h);
      svg.innerHTML = `<path class="cur-grid-line" d="${out}"/>${labels}`;
    };
    const queue = () => { if (on && !raf) raf = requestAnimationFrame(draw); };
    g.event.addListener(map, 'bounds_changed', queue);
    return {
      set(v) {
        on = v;
        if (!v) { svg.remove(); return; }
        const gm = map.getDiv().querySelector('.gm-style');
        const panes = gm && gm.firstElementChild;
        if (panes && svg.previousElementSibling !== panes) panes.after(svg);
        queue();
      },
    };
  };

  // Overview map: a second, small google.maps.Map bottom left, five zoom levels out, with the view
  // as a rectangle; a click there moves the main map. hookMaps must not take it for GEE's map.
  let buildingOwnMap = false;
  const setupOverview = (map, g) => {
    let mini = null, rect = null, card = null, raf = 0;
    const sync = () => {
      raf = 0;
      if (!mini || !map.getBounds()) return;
      mini.setCenter(map.getCenter());
      mini.setZoom(Math.max(0, map.getZoom() - 5));
      rect.setBounds(map.getBounds());
      const c = getComputedStyle(document.documentElement).getPropertyValue('--cur-accent').trim();
      if (c && rect.get('strokeColor') !== c) rect.setOptions({ strokeColor: c, fillColor: c }); // follows the theme
      const t = map.getMapTypeId();
      if (mini.getMapTypeId() !== t) mini.setMapTypeId(STYLED_IDS.includes(t) || ['roadmap', 'terrain', 'satellite', 'hybrid'].includes(t) ? t : 'roadmap');
    };
    const queue = () => { if (mini && !raf) raf = requestAnimationFrame(sync); };
    g.event.addListener(map, 'bounds_changed', queue);
    g.event.addListener(map, 'maptypeid_changed', queue);
    return {
      set(v) {
        if (!v) { if (card) { card.remove(); card = null; mini = null; rect = null; } return; }
        if (card) return;
        card = document.createElement('div');
        card.className = 'cur-overview';
        card.setAttribute('aria-label', 'Overview map');
        const box = document.createElement('div');
        box.className = 'cur-overview-map';
        card.appendChild(box);
        ['mousedown', 'dblclick', 'click', 'contextmenu', 'wheel'].forEach((t) => card.addEventListener(t, (e) => e.stopPropagation()));
        // inside the main map's .gm-style, right after its tiles: under every control, menu and card
        const gsMain = map.getDiv().querySelector('.gm-style');
        if (gsMain && gsMain.firstElementChild) gsMain.firstElementChild.after(card); else map.getDiv().appendChild(card);
        buildingOwnMap = true;
        try {
          mini = new g.Map(box, {
            center: map.getCenter(), zoom: Math.max(0, map.getZoom() - 5), disableDefaultUI: true, gestureHandling: 'none',
            keyboardShortcuts: false, clickableIcons: false, backgroundColor: 'transparent', draggableCursor: 'pointer',
          });
        } finally { buildingOwnMap = false; }
        kitMaps.add(mini);
        mini.mapTypes.set(DARK_ID, new g.StyledMapType(DARK_STYLE, { name: 'Orbit Dark' }));
        mini.mapTypes.set(LIGHT_ID, new g.StyledMapType(LIGHT_STYLE, { name: 'Orbit Light' }));
        const c = getComputedStyle(document.documentElement).getPropertyValue('--cur-accent').trim() || '#3a9ef6';
        rect = new g.Rectangle({ orbitOwn: true, map: mini, clickable: false, strokeColor: c, strokeWeight: 1.5, fillColor: c, fillOpacity: 0.12 });
        mini.addListener('click', (e) => { if (e.latLng) map.panTo(e.latLng); });
        sync();
      },
    };
  };

  // Saved views (map kit bookmark tile): name, centre and zoom, in orbit.views
  const VIEWS_KEY = 'orbit.views';
  const savedViews = () => { try { return JSON.parse(localStorage.getItem(VIEWS_KEY) || '[]') || []; } catch (_) { return []; } };
  const storeViews = (list) => { try { localStorage.setItem(VIEWS_KEY, JSON.stringify(list)); } catch (_) { /* ignore */ } };
  const openViewsMenu = (anchor, naming = false) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was && !naming) return; }
    if (!kitMap) return;
    const box = document.createElement('div');
    box.className = 'cur-menu cur-maps-menu cur-views-menu';
    box.setAttribute('role', 'menu');
    box.setAttribute('aria-label', 'Saved views');
    const head = document.createElement('div');
    head.className = 'cur-menu-header';
    head.textContent = 'Saved views';
    box.appendChild(head);
    const list = savedViews();
    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'cur-views-empty';
      empty.textContent = 'No saved views yet';
      box.appendChild(empty);
    }
    for (const v of list) {
      const row = document.createElement('div');
      row.className = 'cur-map-row';
      row.setAttribute('role', 'menuitem');
      row.tabIndex = 0;
      row.innerHTML = '<span class="cur-map-text"><span class="cur-map-name"></span><span class="cur-map-meta"></span></span>';
      row.querySelector('.cur-map-name').textContent = v.name;
      row.querySelector('.cur-map-meta').textContent = `z ${v.zoom} · ${v.center.lat.toFixed(2)}, ${v.center.lng.toFixed(2)}`;
      const del = document.createElement('button');
      del.type = 'button';
      del.title = `Delete ${v.name}`;
      del.setAttribute('aria-label', del.title);
      del.style.setProperty('--i', 'var(--cur-icon-trash)');
      del.addEventListener('click', (e) => {
        e.stopPropagation();
        storeViews(savedViews().filter((x) => x.id !== v.id));
        closeMenu();
        openViewsMenu(anchor);
      });
      row.appendChild(del);
      const go = () => { closeMenu(); kitMap.setCenter(v.center); kitMap.setZoom(v.zoom); };
      row.addEventListener('click', go);
      row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      box.appendChild(row);
    }
    const sep = document.createElement('div');
    sep.className = 'cur-menu-sep';
    box.appendChild(sep);
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'cur-menu-item cur-map-new cur-view-new';
    add.textContent = 'Save current view';
    const name = () => {
      const input = document.createElement('input');
      input.className = 'cur-map-rename cur-view-name';
      input.placeholder = 'View name';
      input.value = `View ${savedViews().length + 1}`;
      input.setAttribute('aria-label', 'View name');
      add.replaceWith(input);
      input.focus();
      input.select();
      let ended = false;
      const end = (save) => {
        if (ended) return;
        ended = true;
        if (save && input.value.trim()) {
          const c = kitMap.getCenter();
          storeViews([...savedViews(), { id: Date.now(), name: input.value.trim(), center: { lat: fx(c.lat()), lng: fx(c.lng()) }, zoom: kitMap.getZoom() }]);
        }
        closeMenu();
      };
      input.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Enter') end(true);
        if (e.key === 'Escape') end(false);
      });
      input.addEventListener('click', (e) => e.stopPropagation());
      input.addEventListener('blur', () => end(false));
    };
    add.addEventListener('click', (e) => { e.stopPropagation(); name(); });
    box.appendChild(add);
    menuEl = box;
    document.body.appendChild(box);
    const r = anchor.getBoundingClientRect();
    box.style.right = `${Math.round(window.innerWidth - r.left + 8)}px`;
    box.style.bottom = `${Math.max(6, Math.round(window.innerHeight - r.bottom))}px`;
    anchor.setAttribute('aria-expanded', 'true');
    if (naming) name();
  };

  // Right-click on the map: coordinates, copy as Earth Engine code, measure from here, centre here,
  // save the view
  const setupMapMenu = (map, g, viewsTile) => {
    let at = null;
    g.event.addListener(map, 'rightclick', (e) => {
      if (!e.latLng) return;
      at = e.latLng;
      const ev = e.domEvent;
      if (ev && ev.preventDefault) ev.preventDefault();
      closeMenu();
      const lat = at.lat(), lng = at.lng();
      const b = map.getBounds();
      const items = [
        { node: () => { const h = document.createElement('div'); h.className = 'cur-menu-header cur-mm-coords'; h.textContent = fmtLatLng(lat, lng); return h; } },
        { label: 'Copy coordinates', icon: 'copy', run: () => copyText(`${fx(lat)}, ${fx(lng)}`) },
        { label: 'Copy as ee.Geometry.Point', icon: 'map-pin', run: () => copyText(`ee.Geometry.Point([${fx(lng)}, ${fx(lat)}])`) },
      ];
      if (b) {
        const sw = b.getSouthWest(), ne = b.getNorthEast();
        items.push({ label: 'Copy view as ee.Geometry.Rectangle', icon: 'square', run: () => copyText(`ee.Geometry.Rectangle([${fx(sw.lng())}, ${fx(sw.lat())}, ${fx(ne.lng())}, ${fx(ne.lat())}])`) });
      }
      items.push('-',
        { label: 'Measure distance from here', icon: 'ruler', run: () => MAPTOOLS && MAPTOOLS.measure.start('distance', at) },
        { label: 'Measure area from here', icon: 'pentagon', run: () => MAPTOOLS && MAPTOOLS.measure.start('area', at) },
        { label: 'Timelapse of this view', icon: 'clapperboard', run: () => MAPTOOLS && MAPTOOLS.timelapse.fromView() },
        { label: 'Center map here', icon: 'locate-fixed', run: () => { map.panTo(at); pulseAt(map, g, at); } },
        '-',
        { label: 'Save this view', icon: 'bookmark-plus', run: () => setTimeout(() => openViewsMenu(viewsTile, true), 0) });
      menuEl = buildMenu(items);
      menuEl.classList.add('cur-map-menu');
      menuEl.setAttribute('aria-label', 'Map');
      document.body.appendChild(menuEl);
      const x = ev ? ev.clientX : 0, y = ev ? ev.clientY : 0;
      const mw = menuEl.offsetWidth, mh = menuEl.offsetHeight;
      menuEl.style.left = `${Math.round(Math.min(x + 2, window.innerWidth - mw - 6))}px`;
      menuEl.style.top = `${Math.round(Math.min(y + 2, window.innerHeight - mh - 6))}px`;
    });
    // no browser menu over the map itself (its controls, panels and fields keep theirs)
    map.getDiv().addEventListener('contextmenu', (e) => {
      const panes = map.getDiv().querySelector('.gm-style > div:first-child');
      if (panes && panes.contains(e.target)) e.preventDefault();
    });
  };

  // ----- Labels on the map: geometry imports by name, FeatureCollection layers by a property -----
  // One OverlayView per kind; only labels inside the view are drawn, and a label that would overlap
  // one already placed is dropped.
  const makeLabelLayer = (map, g, cls) => {
    class Labels extends g.OverlayView {
      constructor() { super(); this.items = []; this.box = document.createElement('div'); this.box.className = `cur-map-labels ${cls}`; }
      onAdd() { this.getPanes().floatPane.appendChild(this.box); }
      onRemove() { this.box.remove(); }
      draw() {
        const proj = this.getProjection();
        const b = map.getBounds();
        this.box.textContent = '';
        if (!proj || !b || !this.items.length) return;
        const placed = [];
        const frag = document.createDocumentFragment();
        for (const it of this.items) {
          const pos = new g.LatLng(it.lat, it.lng);
          if (!b.contains(pos)) continue;
          const p = proj.fromLatLngToDivPixel(pos);
          if (!p) continue;
          const w = it.text.length * (cls === 'is-geo' ? 7 : 6.2) + (it.color ? 14 : 0) + 4;
          const x = it.dx ? p.x + it.dx : p.x - w / 2;
          const r = { l: x, t: p.y - 9, r: x + w, b: p.y + 9 };
          if (placed.some((q) => r.l < q.r && r.r > q.l && r.t < q.b && r.b > q.t)) continue;
          placed.push(r);
          const d = document.createElement('div');
          d.className = 'cur-map-label';
          d.style.left = `${Math.round(x)}px`;
          d.style.top = `${Math.round(p.y)}px`;
          if (it.color) { const dot = document.createElement('i'); dot.style.background = it.color; d.appendChild(dot); }
          d.appendChild(document.createTextNode(it.text));
          frag.appendChild(d);
          if (placed.length >= 400) break;
        }
        this.box.appendChild(frag);
      }
      // not set(): MVCObject.set is how setMap stores the map
      setItems(items) {
        this.items = items;
        if (items.length && !this.getMap()) this.setMap(map);
        else if (!items.length && this.getMap()) this.setMap(null);
        else this.draw();
      }
    }
    const layer = new Labels();
    g.event.addListener(map, 'idle', () => { if (layer.getMap()) layer.draw(); });
    return layer;
  };

  // Geometry imports: GEE keeps their coordinates in the imports tree (off screen, see initGeoPanel).
  // Opening an entry's zippies renders them; they are read and closed again when the imports change.
  const geoCoords = (entry) => {
    const zip = entry.querySelector(':scope > .zippy');
    const head = zip && zip.querySelector(':scope > .header');
    const body = zip && zip.querySelector(':scope > .body');
    if (!head || !body) return null;
    const wasOpen = zip.classList.contains('expanded');
    if (!wasOpen) head.click();
    let opened = 0;
    for (let i = 0; i < 5; i++) {
      const c = [...body.querySelectorAll('.zippy.collapsed > .header')];
      if (!c.length || opened > 400) break;
      c.slice(0, 400 - opened).forEach((x) => x.click());
      opened += c.length;
    }
    const text = body.textContent;
    const open = [...body.querySelectorAll('.zippy.expanded > .header')].reverse();
    open.forEach((x) => x.click());
    if (!wasOpen) head.click();
    const type = (/type:\s*([A-Za-z]+)/.exec(text) || [])[1] || '';
    const pairs = [];
    const seen = new Set();
    for (const m of text.matchAll(/\[(-?\d+(?:\.\d+)?(?:e-?\d+)?),(-?\d+(?:\.\d+)?(?:e-?\d+)?)\]/g)) {
      const key = `${m[1]},${m[2]}`;
      if (seen.has(key)) continue; // a ring's closing vertex, or a pair repeated by its own row
      seen.add(key);
      pairs.push([Number(m[1]), Number(m[2])]);
    }
    return { type, pairs };
  };
  const setupGeoLabels = (map, g) => {
    const layer = makeLabelLayer(map, g, 'is-geo');
    let sig = '', cache = new Map(), last = 0, on = false;
    const sync = (force) => {
      if (!on) { if (layer.items.length) layer.setItems([]); sig = ''; return; }
      const imports = geoImports().filter((x) => x.layer); // geometries only (not imported datasets)
      const s = imports.map((x) => `${x.name}|${x.desc}|${x.visible}|${x.color}`).join(';');
      const editing = imports.some((x) => x.selected);
      if (!force && s === sig && !(editing && Date.now() - last > 3000)) return;
      sig = s;
      last = Date.now();
      const items = [];
      for (const x of imports) {
        let c = cache.get(x.name);
        if (!c || c.desc !== x.desc || editing) { c = { desc: x.desc, geo: geoCoords(x.entry) }; cache.set(x.name, c); }
        if (!x.visible || !c.geo || !c.geo.pairs.length) continue;
        const ps = c.geo.pairs;
        if (/Point/.test(c.geo.type)) ps.forEach(([lng, lat]) => items.push({ lat, lng, text: x.name, dx: 10 }));
        else if (/LineString/.test(c.geo.type) && ps.length > 1) {
          const [lng, lat] = ps[Math.floor((ps.length - 1) / 2)];
          items.push({ lat, lng, text: x.name });
        } else {
          const lng = ps.reduce((a, p) => a + p[0], 0) / ps.length, lat = ps.reduce((a, p) => a + p[1], 0) / ps.length;
          items.push({ lat, lng, text: x.name });
        }
      }
      layer.setItems(items);
    };
    setInterval(() => { try { sync(false); } catch (e) { console.warn('[orbit] geometry labels', e); } }, 800);
    return { set(v) { on = v; sync(true); } };
  };

  // FeatureCollection layers: GEE asks the API for each layer's map (POST …/maps) with the layer's
  // expression, in the Layers list's order. The expression of a drawn collection (Collection.draw /
  // FeatureCollection.style) gives the collection back through the page's ee client, which fetches
  // the centroids and the chosen property of up to 1,000 features. The choice is kept per layer name.
  // Each entry has a slot: its layer's place in add order (a run asks for its layers' maps in that
  // order, hidden layers included). A request made after the run's own ones comes from the layer
  // visualization editor: it takes the slot of the row whose edit button opened it, so the legend
  // follows the new style and the other rows keep theirs.
  const LAYER_REQS = [];
  const labelBy = {}; // layer name -> property
  let layerReqHooked = false;
  let editRow = null; // the Layers row whose visualization editor is open
  const hookLayerRequests = () => {
    if (layerReqHooked) return;
    layerReqHooked = true;
    document.addEventListener('mousedown', (e) => {
      const b = e.target && e.target.closest && e.target.closest('.layers-list > .layer .edit-button');
      if (b) editRow = b.closest('.layer');
    }, true);
    const X = XMLHttpRequest.prototype;
    const open = X.open, send = X.send;
    X.open = function curOpen(m, u, ...r) { this.__curUrl = u; return open.call(this, m, u, ...r); };
    X.send = function curSend(body) {
      try {
        const u = String(this.__curUrl || '');
        if (/earthengine\.googleapis\.com\/.*\/maps(\?|$)/.test(u) && typeof body === 'string') {
          const j = JSON.parse(body);
          if (j && j.expression) {
            const entry = { expression: j.expression, computing: true };
            this.addEventListener('loadend', () => { entry.computing = false; queueLayerLoading(); });
            queueLayerLoading();
            const rows = layerRows();
            const runN = LAYER_REQS.filter((x) => !x.edit).length;
            const ei = editRow && editRow.isConnected ? rows.indexOf(editRow) : -1;
            if (runN >= rows.length && ei >= 0) { entry.edit = true; entry.slot = rows.length - 1 - ei; } else entry.slot = runN;
            LAYER_REQS.push(entry);
            // the map name the API returns ties the request to its overlay (reqForRow)
            this.addEventListener('load', () => {
              try {
                const r = typeof this.response === 'object' && this.response ? this.response : JSON.parse(this.responseText);
                if (r && r.name) entry.mapName = mapKey(r.name);
              } catch (_) { /* not JSON */ }
            });
          }
        }
        // a tile of a layer's map: counted per map until it arrives (or fails, or is cancelled)
        const tile = /earthengine\.googleapis\.com\/.*\/maps\/[^/]+\/tiles\//.test(u) && mapKey(u);
        if (tile) {
          TILES_LOADING.set(tile, (TILES_LOADING.get(tile) || 0) + 1);
          this.addEventListener('loadend', () => { TILES_LOADING.set(tile, Math.max(0, (TILES_LOADING.get(tile) || 1) - 1)); queueLayerLoading(); });
          queueLayerLoading();
        }
      } catch (_) { /* not a map request */ }
      return send.call(this, body);
    };
  };
  const layerCollection = (req) => {
    if (!req || req.fc !== undefined) return req ? req.fc : null;
    req.fc = null;
    try {
      const vals = req.expression.values || {};
      const top = vals[req.expression.result];
      const fn = top && top.functionInvocationValue && top.functionInvocationValue.functionName;
      if (!/^(Collection\.draw|(Feature)?Collection\.style)$/.test(fn || '') || !window.ee || !ee.Deserializer) return null;
      const img = ee.Deserializer.decodeCloudApi(req.expression);
      if (img && img.args && img.args.collection) req.fc = ee.FeatureCollection(img.args.collection);
    } catch (e) { console.warn('[orbit] layer labels', e); }
    return req.fc;
  };
  const evaluate = (obj) => new Promise((ok, ko) => obj.evaluate((r, e) => (e ? ko(new Error(e)) : ok(r))));
  const layerRows = () => [...document.querySelectorAll('.gm-style .map-control-list.layer-list .layers-list > .layer')];
  // Loading on each Layers row (DS LayersCard): a shown layer whose map is being computed or whose
  // tiles are on their way gets cur-loading; GEE's own tile-loading canvas in the header is hidden.
  const TILES_LOADING = new Map(); // map name -> tile requests in flight
  let layerLoadingQueued = false;
  const rowShown = (row) => {
    const imgs = row.querySelectorAll('.map-control-checkbox-img');
    return !imgs.length || [...imgs].some((im) => !/display:\s*none/.test(im.getAttribute('style') || ''));
  };
  const syncLayerLoading = () => {
    layerLoadingQueued = false;
    const rows = layerRows();
    rows.forEach((row, i) => {
      const req = reqForRow(rows, i);
      const on = !!req && rowShown(row) && (req.computing || (!!req.mapName && TILES_LOADING.get(req.mapName) > 0));
      if (row.hasAttribute('cur-loading') !== on) row.toggleAttribute('cur-loading', on);
    });
    // the rows appear after their requests, and reqForRow needs every row's request: check again
    // while anything is in flight
    if (LAYER_REQS.some((r) => r.computing) || [...TILES_LOADING.values()].some((n) => n > 0)) setTimeout(queueLayerLoading, 250);
  };
  const queueLayerLoading = () => {
    if (layerLoadingQueued) return;
    layerLoadingQueued = true;
    requestAnimationFrame(syncLayerLoading);
  };
  const openLabelMenu = async (anchor, name, req) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
    const place = () => {
      document.body.appendChild(menuEl);
      const r = anchor.getBoundingClientRect();
      menuEl.style.top = `${Math.round(r.bottom + 4)}px`;
      menuEl.style.right = `${Math.max(6, Math.round(window.innerWidth - r.right))}px`;
      anchor.setAttribute('aria-expanded', 'true');
    };
    menuEl = buildMenu([{ header: 'Label by' }, { label: 'Loading properties…', disabled: () => true, run: () => {} }]);
    menuEl.classList.add('cur-label-menu');
    const loading = menuEl;
    place();
    let props = req.props;
    if (!props) {
      try {
        props = (await evaluate(layerCollection(req).first().propertyNames())).filter((p) => !/^system:/.test(p)).sort();
        req.props = props;
      } catch (e) { props = []; console.warn('[orbit] layer labels', e); }
    }
    if (menuEl !== loading) return; // closed meanwhile
    closeMenu();
    const cur = labelBy[name] || null;
    const pick = (p) => () => { if (p) labelBy[name] = p; else delete labelBy[name]; if (MAPTOOLS) MAPTOOLS.syncLayerLabels(true); };
    menuEl = buildMenu([{ header: 'Label by' }, { label: 'None', checked: !cur, run: pick(null) },
      ...(props.length ? props.map((p) => ({ label: p, checked: cur === p, run: pick(p) })) : [{ label: 'No properties', disabled: () => true, run: () => {} }])]);
    menuEl.classList.add('cur-label-menu');
    place();
  };
  const setupLayerLabels = (map, g) => {
    hookLayerRequests();
    const layer = makeLabelLayer(map, g, 'is-fc');
    const fetched = new WeakMap(); // req -> { prop, items } (or a pending promise)
    const sync = () => {
      const rows = layerRows();
      const items = [];
      rows.forEach((row, i) => {
        const req = reqForRow(rows, i);
        const nameEl = row.querySelector('.name');
        const name = nameEl ? nameEl.textContent.trim() : '';
        const isFc = !!layerCollection(req);
        let btn = row.querySelector(':scope > .cur-layer-label');
        if (!isFc) { if (btn) btn.remove(); return; }
        if (!btn) {
          btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'cur-layer-label';
          btn.setAttribute('aria-haspopup', 'menu');
          btn.setAttribute('aria-expanded', 'false');
          btn.addEventListener('mousedown', (e) => e.stopPropagation());
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const all = layerRows();
            const n = btn.parentElement.querySelector('.name');
            openLabelMenu(btn, n ? n.textContent.trim() : '', reqForRow(all, all.indexOf(btn.parentElement)));
          });
          const slider = row.querySelector('.opacity-slider');
          if (slider) slider.before(btn); else row.appendChild(btn);
        }
        const prop = labelBy[name];
        btn.setAttribute('aria-pressed', String(!!prop));
        btn.title = prop ? `Labels: ${prop}` : 'Label features';
        btn.setAttribute('aria-label', btn.title);
        if (!prop) return;
        const f = fetched.get(req);
        if (!f || f.prop !== prop) {
          const entry = { prop, items: null };
          fetched.set(req, entry);
          const fc = layerCollection(req);
          evaluate(fc.limit(1000).map((ft) => ee.Feature(ft.geometry().centroid(100), { v: ft.get(prop) })))
            .then((r) => {
              entry.items = r.features.filter((ft) => ft.geometry && ft.properties && ft.properties.v !== null && ft.properties.v !== undefined)
                .map((ft) => ({ lng: ft.geometry.coordinates[0], lat: ft.geometry.coordinates[1], text: String(typeof ft.properties.v === 'object' ? JSON.stringify(ft.properties.v) : ft.properties.v) }));
              sync();
            })
            .catch((e) => { entry.items = []; console.warn('[orbit] layer labels', e); });
          return;
        }
        const img = row.querySelector('.map-control-checkbox-img');
        const visible = img ? !/display:\s*none/.test(img.getAttribute('style') || '') : true;
        if (f.items && visible) items.push(...f.items);
      });
      layer.setItems(items);
    };
    setInterval(() => { try { sync(); } catch (e) { console.warn('[orbit] layer labels', e); } }, 700);
    return sync;
  };

  // Layer legends (board page 24 "Layers · styles"): a disclosure chevron on each Layers row opens the
  // layer's style under it, read from its map request: Image.visualize (bands, min, max, gamma, palette),
  // Collection.draw (color) or FeatureCollection.style (color, fillColor, width, lineType, pointShape,
  // pointSize, styleProperty). A row finds its request through its overlay, which holds the map name the
  // API returned (GEE's overlays are in add order, the rows newest first). What needs the server (band
  // names, *_class_* properties, feature count and geometry types, styles by property, classes in view)
  // is fetched with evaluate when a legend first opens.
  const mapKey = (s) => { const m = /projects\/[^/]+\/maps\/[0-9a-f]+(?:-[0-9a-f]+)?/.exec(String(s || '')); return m ? m[0] : null; };
  const ovMapName = new WeakMap();
  const overlayMapName = (ov) => {
    if (!ov || typeof ov !== 'object') return null;
    if (ovMapName.has(ov)) return ovMapName.get(ov);
    let found = null;
    const seen = new Set();
    const walk = (o, d) => {
      if (found || !o || typeof o !== 'object' || seen.has(o) || d > 2 || o instanceof Node) return;
      seen.add(o);
      for (const k of Object.keys(o)) {
        let v;
        try { v = o[k]; } catch (_) { continue; }
        if (typeof v === 'string') { const m = mapKey(v); if (m) { found = m; return; } } else walk(v, d + 1);
        if (found) return;
      }
    };
    walk(ov, 0);
    if (found) ovMapName.set(ov, found);
    return found;
  };
  const reqForRow = (rows, i) => {
    const ovs = kitMap ? kitMap.overlayMapTypes.getArray().filter(Boolean) : [];
    if (ovs.length === rows.length) {
      const name = overlayMapName(ovs[ovs.length - 1 - i]);
      if (name) {
        for (let k = LAYER_REQS.length - 1; k >= 0; k--) if (LAYER_REQS[k].mapName === name) return LAYER_REQS[k];
      }
    }
    // by slot: the latest request for the row's place in add order (the visualization editor's
    // requests replace their row's); hidden layers have no overlay, so this is the usual path
    const slot = rows.length - 1 - i;
    if (LAYER_REQS.filter((x) => !x.edit).length !== rows.length) return null;
    for (let k = LAYER_REQS.length - 1; k >= 0; k--) if (LAYER_REQS[k].slot === slot) return LAYER_REQS[k];
    return null;
  };
  const lgList = (v) => (v == null ? null : Array.isArray(v) ? v : typeof v === 'string' ? v.split(/\s*,\s*/).filter(Boolean) : typeof v === 'number' ? [v] : null);
  const lgColor = (c) => { const s = String(c == null ? '' : c).trim(); return /^[0-9a-f]{3}(?:[0-9a-f]{3})?(?:[0-9a-f]{2})?$/i.test(s) ? `#${s}` : s; };
  const lgEsc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const lgNum = (v) => (typeof v === 'number' ? String(+v.toPrecision(6)) : String(v));
  const lgInt = (v) => typeof v === 'number' && Number.isInteger(v);
  const legendModel = (req) => {
    if (!req) return null;
    if (req.model !== undefined) return req.model;
    if (!window.ee || !ee.Deserializer) return null; // try again later
    req.model = null;
    try {
      const vals = req.expression.values || {};
      const top = vals[req.expression.result];
      const fn = (top && top.functionInvocationValue && top.functionInvocationValue.functionName) || '';
      const obj = ee.Deserializer.decodeCloudApi(req.expression);
      const da = (obj && obj.args) || {};
      // style arguments as plain values, read from the expression (decoded ones are ee.Number, ee.String…)
      const plain = (n) => {
        if (!n || typeof n !== 'object') return undefined;
        if ('constantValue' in n) return n.constantValue;
        if (n.valueReference != null) return plain(vals[n.valueReference]);
        if (n.arrayValue) return (n.arrayValue.values || []).map(plain);
        return undefined;
      };
      const ta = (top && top.functionInvocationValue && top.functionInvocationValue.arguments) || {};
      const a = { ...da };
      Object.keys(ta).forEach((k) => { const v = plain(ta[k]); if (v !== undefined) a[k] = v; });
      if (fn === 'Image.visualize') {
        req.model = {
          kind: 'image', image: ee.Image(a.image), bands: lgList(a.bands), min: lgList(a.min), max: lgList(a.max),
          gamma: lgList(a.gamma), palette: (lgList(a.palette) || []).map(lgColor),
        };
        if (!req.model.palette.length) req.model.palette = null;
      } else if (/^(Collection\.draw|(Feature)?Collection\.style)$/.test(fn)) {
        const st = fn !== 'Collection.draw';
        req.model = {
          kind: 'vector', fc: ee.FeatureCollection(a.collection), color: lgColor(a.color || '000000'),
          fill: st && a.fillColor ? lgColor(a.fillColor) : null, width: st ? a.width : a.strokeWidth,
          lineType: st ? a.lineType : null, pointShape: st ? a.pointShape : null, pointSize: st ? a.pointSize : a.pointRadius,
          styleProperty: st ? a.styleProperty : null, styled: st,
        };
      } else {
        req.model = { kind: 'raw', image: ee.Image(obj) };
      }
      // what the image itself is (the timelapse needs a layer's collection): the decoded objects'
      // own fields are minified, so the function's name comes from the expression
      if (req.model && req.model.kind !== 'vector') {
        const node = (n) => (n && n.valueReference != null ? node(vals[n.valueReference]) : n);
        const imgNode = fn === 'Image.visualize' ? node(ta.image) : top;
        req.model.imageFn = (imgNode && imgNode.functionInvocationValue && imgNode.functionInvocationValue.functionName) || '';
        const dec = fn === 'Image.visualize' ? da.image : obj;
        req.model.imageArgs = (dec && dec.args) || {};
      }
    } catch (e) { console.warn('[orbit] legend', e); }
    return req.model;
  };
  const GEOM_KIND = { Point: 'point', MultiPoint: 'point', LineString: 'line', MultiLineString: 'line', LinearRing: 'line', Polygon: 'polygon', MultiPolygon: 'polygon' };
  const NAME_KEYS = /^(name|nome|label|rotulo|rótulo|class|classe|title|titulo|title_en|.*_name|.*_nome|name_.*|nm_.*)$/i;
  const fetchLegendData = async (m) => {
    if (m.kind !== 'vector') {
      const img = m.image;
      const d = await evaluate(ee.Dictionary({ b: img.bandNames(), p: img.toDictionary(img.propertyNames().filter(ee.Filter.stringContains('item', '_class_'))) }));
      return { bands: d.b || [], props: d.p || {} };
    }
    const fc = m.fc;
    const typed = fc.limit(5000).map((f) => f.set('__curT', ee.Algorithms.If(f.geometry(), f.geometry().type(), 'None')));
    const d = await evaluate(ee.Dictionary({ n: fc.size(), t: typed.aggregate_histogram('__curT') }));
    const out = { n: d.n, types: d.t || {} };
    if (m.styleProperty) {
      // the styles, and the properties that can name them (the first name-like one is pre-selected)
      const sp = m.styleProperty;
      const props = (await evaluate(fc.first().propertyNames())).filter((p) => p !== sp && !/^system:/.test(p)).sort();
      const s = await evaluate(fc.limit(5000).map((f) => ee.Feature(null, { s: ee.Algorithms.If(f.get(sp), f.get(sp), 0) })).aggregate_array('s'));
      const seen = new Map();
      (s || []).forEach((st, i) => {
        if (!st || typeof st !== 'object') return;
        const k = JSON.stringify(st);
        if (!seen.has(k)) seen.set(k, { style: st, first: i });
      });
      out.styles = [...seen.values()];
      out.props = props;
      out.defKey = props.find((p) => NAME_KEYS.test(p)) || null;
      out.names = {}; // property -> values, aligned with the sample
    }
    return out;
  };
  // the values of one property for the styled sample (names for the "labels:" picker)
  const fetchStyleNames = (m, key) => evaluate(m.fc.limit(5000).map((f) => ee.Feature(null, { n: ee.Algorithms.If(f.get(key), f.get(key), '') })).aggregate_array('n'));
  // a vector swatch: 16px SVG in the layer's colour (dot with a white ring, a stroke, or a square with fill)
  const vSwatch = (kind, st) => {
    const c = lgColor(st.color || '000000');
    const w = Math.max(1, Math.min(3, Number(st.width != null ? st.width : 2) || 2));
    const dash = st.lineType && st.lineType !== 'solid' ? ` stroke-dasharray="${st.lineType === 'dotted' ? '1 2' : '3 2'}"` : '';
    const fill = st.fillColor ? lgColor(st.fillColor) : c;
    const fo = st.fillColor ? '' : ' fill-opacity=".16"';
    let body;
    if (kind === 'point') {
      const sh = String(st.pointShape || 'circle');
      if (/^triangle/.test(sh)) body = `<path d="M8 2.5 14 13H2Z" fill="${c}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`;
      else if (sh === 'square') body = `<rect x="3" y="3" width="10" height="10" rx="1.5" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
      else if (sh === 'diamond') body = `<path d="M8 2 14 8 8 14 2 8Z" fill="${c}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`;
      else body = `<circle cx="8" cy="8" r="5" fill="${c}" stroke="#fff" stroke-width="2"/>`;
    } else if (kind === 'line') {
      body = `<path d="M2 12C5 4 9 15 14 4" fill="none" stroke="${c}" stroke-width="${Math.max(2, w)}" stroke-linecap="round"${dash}/>`;
    } else {
      body = `<rect x="2" y="2" width="12" height="12" rx="3" fill="${fill}"${fo} stroke="${c}" stroke-width="2"${dash}/>`;
    }
    return `<svg class="cur-lg-vsw" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">${body}</svg>`;
  };
  const KIND_LABEL = { point: ['Point', 'Points'], line: ['Line', 'Lines'], polygon: ['Polygon', 'Polygons'] };
  const lgCount = (n) => Number(n).toLocaleString('en-US');
  const imageClasses = (m, d) => {
    const band = (m.bands && m.bands[0]) || (d.bands && d.bands[0]);
    const p = d.props || {};
    const names = lgList(p[`${band}_class_names`]);
    const values = lgList(p[`${band}_class_values`]);
    const cpal = lgList(p[`${band}_class_palette`]);
    const nameOf = (v) => { if (!names) return null; const i = values ? values.indexOf(v) : -1; return i >= 0 ? names[i] : null; };
    const min = m.min && m.min[0], max = m.max && m.max[0];
    const pal = m.palette;
    const lookup = pal && lgInt(min) && lgInt(max) && max > min && pal.length === max - min + 1;
    // a lookup palette (one colour per code, MapBiomas' 0–N for example) with the band's class values:
    // only those classes, each in its code's colour
    if (lookup && values && values.every((v) => lgInt(v) && v >= min && v <= max)) {
      return values.map((v, i) => ({ v, color: pal[v - min], name: names ? names[i] : null }));
    }
    if (lookup && pal.length <= 256) return pal.map((c, i) => ({ v: min + i, color: c, name: nameOf(min + i) }));
    if (pal && values && pal.length === values.length) return values.map((v, i) => ({ v, color: pal[i], name: names ? names[i] : null }));
    if (!pal && min == null && max == null && values && cpal && cpal.length === values.length) {
      return values.map((v, i) => ({ v, color: lgColor(cpal[i]), name: names ? names[i] : null }));
    }
    return null;
  };
  const legendHtml = (name, m, d, st) => {
    const note = (t, info) => `<div class="cur-lg-note${info ? ' has-info' : ''}">${lgEsc(t)}</div>`;
    if (!d || d.state === 'loading') return note('Loading…');
    if (d.state === 'error') return note('Legend unavailable', true);
    if (m.kind === 'vector') {
      const groups = {};
      Object.entries(d.types || {}).forEach(([t, n]) => { const k = GEOM_KIND[t]; if (k) groups[k] = (groups[k] || 0) + n; });
      const kinds = ['point', 'line', 'polygon'].filter((k) => groups[k]);
      const main = kinds.length === 1 ? kinds[0] : (kinds.length ? null : 'polygon');
      const base = { color: m.color, fillColor: m.fill, width: m.width, lineType: m.lineType, pointShape: m.pointShape };
      let html = '';
      if (m.styleProperty && d.styles && d.styles.length) {
        const list = d.styles.slice(0, 64);
        const kind = main || kinds[kinds.length - 1] || 'polygon';
        const key = st.labelKey;
        const vals = key ? d.names[key] : null;
        html += `<div class="cur-lg-note">${list.length} style${list.length === 1 ? '' : 's'} · labels:<button type="button" class="cur-lg-pick" data-act="labelby" aria-haspopup="menu">${lgEsc(key || 'None')}</button></div>`;
        const shown = list.length > 12 && !st.more ? list.slice(0, 8) : list;
        html += shown.map((s) => {
          const nm = vals && vals[s.first] !== '' && vals[s.first] != null ? String(vals[s.first]) : null;
          const text = key && !vals ? '…' : (nm || lgColor(s.style.color || m.color));
          return `<div class="cur-lg-row">${vSwatch(kind, { ...base, ...s.style })}<span class="cur-lg-name" title="${lgEsc(text)}">${lgEsc(text)}</span></div>`;
        }).join('');
        if (shown.length < list.length) html += `<button type="button" class="cur-lg-more" data-act="more">+${list.length - shown.length} values</button>`;
        else if (st.more && list.length > 12) html += `<button type="button" class="cur-lg-more" data-act="more">Show fewer</button>`;
        return html;
      }
      if (main) {
        const one = d.n === 1;
        html += `<div class="cur-lg-row">${vSwatch(main, base)}<span class="cur-lg-name">${KIND_LABEL[main][one ? 0 : 1]}</span>${one ? '' : `<span class="cur-lg-count">${lgCount(d.n)} features</span>`}</div>`;
      } else {
        const exact = d.n <= 5000;
        html += kinds.map((k) => `<div class="cur-lg-row">${vSwatch(k, base)}<span class="cur-lg-name">${KIND_LABEL[k][1]}</span>${exact ? `<span class="cur-lg-count">${lgCount(groups[k])}</span>` : ''}</div>`).join('');
        if (!exact) html += note(`${lgCount(d.n)} features`);
      }
      if (m.styled) {
        const parts = [];
        if (m.width != null) parts.push(`width ${lgNum(m.width)}`);
        if (m.lineType && m.lineType !== 'solid') parts.push(m.lineType);
        if (m.fill) { const a = /^#[0-9a-f]{6}([0-9a-f]{2})$/i.exec(m.fill); parts.push(`fill ${a ? Math.round(parseInt(a[1], 16) / 2.55) : 100}%`); }
        if (groups.point && m.pointShape && m.pointShape !== 'circle') parts.push(m.pointShape);
        if (groups.point && m.pointSize != null) parts.push(`size ${lgNum(m.pointSize)}`);
        if (parts.length) html += note(parts.join(' · '));
      }
      return html;
    }
    // images
    const bands = m.bands || (d.bands || []).slice(0, m.kind === 'raw' ? (d.bands.length >= 3 ? 3 : 1) : (m.palette ? 1 : (d.bands.length >= 3 ? 3 : 1)));
    if (m.kind === 'raw' && bands.join(',') === 'vis-red,vis-green,vis-blue') return note('Styled in the script', true);
    const classes = imageClasses(m, d);
    if (classes) {
      let list = classes;
      let html = '';
      const many = classes.length > 12;
      if (many) {
        html += `<button type="button" class="cur-lg-switch" data-act="inview" role="switch" aria-checked="${st.inView}"><i></i>Only classes in view</button>`;
      }
      if (st.inView) {
        if (!st.counts) html += note('Reading the view…');
        else { list = classes.filter((c) => st.counts.has(Number(c.v))); html += note(`${list.length} of ${classes.length} classes in this view`); }
      } else {
        const band = bands[0];
        if (band && !many) html += `<div class="cur-lg-band">${lgEsc(band)} · ${classes.length} classes</div>`;
      }
      const named = classes.some((c) => c.name);
      const shown = list.length > 12 && !st.more ? list.slice(0, 8) : list;
      html += shown.map((c) => `<div class="cur-lg-row cur-lg-class${named ? '' : ' is-plain'}" title="${lgEsc(c.name ? `${c.v} · ${c.name}` : c.v)}"><span class="cur-lg-sw" style="background:${lgEsc(c.color)}"></span><span class="cur-lg-val">${lgEsc(lgNum(c.v))}</span>${named ? `<span class="cur-lg-name">${lgEsc(c.name || '')}</span>` : ''}</div>`).join('');
      if (shown.length < list.length) html += `<button type="button" class="cur-lg-more" data-act="more">+${list.length - shown.length} classes</button>`;
      else if (st.more && list.length > 12) html += `<button type="button" class="cur-lg-more" data-act="more">Show fewer</button>`;
      return html;
    }
    if (m.kind === 'raw') return note('No visualization parameters');
    const gamma = m.gamma && m.gamma.length ? note(`gamma ${m.gamma.map(lgNum).join(', ')}`) : '';
    if (bands.length === 3) {
      const ch = ['r', 'g', 'b'];
      return bands.map((b, i) => {
        const lo = m.min ? (m.min[i] != null ? m.min[i] : m.min[0]) : null;
        const hi = m.max ? (m.max[i] != null ? m.max[i] : m.max[0]) : null;
        return `<div class="cur-lg-row cur-lg-rgb"><span class="cur-lg-sw is-${ch[i]}"></span><span class="cur-lg-bandname">${lgEsc(b)}</span>${lo != null || hi != null ? `<span class="cur-lg-count">${lgNum(lo != null ? lo : 0)} – ${lgNum(hi != null ? hi : 1)}</span>` : ''}</div>`;
      }).join('') + gamma;
    }
    const ramp = m.palette ? (m.palette.length === 1 ? `${m.palette[0]}, ${m.palette[0]}` : m.palette.join(', ')) : '#000, #fff';
    return `<div class="cur-lg-band">${lgEsc(bands[0] || '')}</div><div class="cur-lg-bar" style="background:linear-gradient(90deg, ${lgEsc(ramp)})"></div>`
      + `<div class="cur-lg-ends"><span>${lgEsc(lgNum(m.min ? m.min[0] : 0))}</span><span>${lgEsc(lgNum(m.max ? m.max[0] : 1))}</span></div>${gamma}`;
  };
  const setupLegends = (map) => {
    const open = new Set(); // layer names with the legend open
    const more = new Set(); // layer names showing every class
    const inView = new Set(); // layer names with "Only classes in view"
    const labelKeys = new Map(); // layer name -> property naming its styles (null: None)
    const counts = new WeakMap(); // req -> { key, set }
    const viewKey = () => { const b = map.getBounds(); return b ? `${b.toUrlValue(4)}@${map.getZoom()}` : ''; };
    const readView = (req, m, d) => {
      const key = viewKey();
      const c = counts.get(req);
      if (c && c.key === key) return c.set;
      if (c && c.pending === key) return null;
      counts.set(req, { key: c ? c.key : null, set: c ? c.set : null, pending: key });
      const b = map.getBounds();
      const sw = b.getSouthWest(), ne = b.getNorthEast();
      const lat = map.getCenter().lat();
      const scale = (156543.03392 * Math.cos(lat * Math.PI / 180)) / 2 ** map.getZoom();
      const band = (m.bands && m.bands[0]) || d.bands[0];
      const rect = ee.Geometry.Rectangle([Math.max(-180, sw.lng()), Math.max(-85, sw.lat()), Math.min(180, ne.lng()), Math.min(85, ne.lat())], null, false);
      evaluate(m.image.select([band]).reduceRegion({ reducer: ee.Reducer.frequencyHistogram(), geometry: rect, scale, maxPixels: 1e9, bestEffort: true, tileScale: 2 }))
        .then((r) => {
          const h = (r && r[band]) || {};
          counts.set(req, { key, set: new Set(Object.keys(h).map(Number)) });
          sync();
        })
        .catch((e) => { console.warn('[orbit] legend view', e); counts.set(req, { key, set: new Set() }); sync(); });
      return c ? c.set : null;
    };
    let idleT = 0;
    map.addListener('idle', () => { clearTimeout(idleT); idleT = setTimeout(() => { if (inView.size) sync(); }, 300); });
    const ensureData = (req, m) => {
      if (req.data) return;
      req.data = { state: 'loading' };
      fetchLegendData(m)
        .then((d) => { req.data = { state: 'ok', ...d }; sync(); })
        .catch((e) => { console.warn('[orbit] legend', e); req.data = { state: 'error' }; sync(); });
    };
    const openLabelByMenu = (anchor, name, req) => {
      if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
      const d = req && req.data;
      if (!d || !d.props) return;
      const cur = labelKeys.has(name) ? labelKeys.get(name) : d.defKey;
      const pick = (k) => () => { labelKeys.set(name, k); sync(); };
      menuEl = buildMenu([{ header: 'Label by' }, { label: 'None', checked: !cur, run: pick(null) },
        ...(d.props.length ? d.props.map((p) => ({ label: p, checked: cur === p, run: pick(p) })) : [{ label: 'No properties', disabled: () => true, run: () => {} }])]);
      menuEl.classList.add('cur-label-menu');
      document.body.appendChild(menuEl);
      const r = anchor.getBoundingClientRect();
      menuEl.style.top = `${Math.round(r.bottom + 4)}px`;
      menuEl.style.left = `${Math.round(Math.min(r.left, window.innerWidth - menuEl.offsetWidth - 6))}px`;
      anchor.setAttribute('aria-expanded', 'true');
    };
    const onLegendClick = (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      e.stopPropagation();
      const name = e.currentTarget.dataset.name;
      if (b.dataset.act === 'labelby') { openLabelByMenu(b, name, e.currentTarget.__req); return; }
      const set = b.dataset.act === 'more' ? more : inView;
      if (set.has(name)) set.delete(name); else set.add(name);
      sync();
    };
    const sync = () => {
      const rows = layerRows();
      let anyLegend = false, anyOpen = false, allOpen = true;
      const names = [];
      rows.forEach((row, i) => {
        const req = reqForRow(rows, i);
        const m = legendModel(req);
        const nameEl = row.querySelector('.name');
        const name = nameEl ? nameEl.textContent.trim() : '';
        let tg = row.querySelector(':scope > .cur-legend-toggle');
        const next = row.nextElementSibling;
        let lg = next && next.classList.contains('cur-legend') ? next : null;
        if (!m) { if (tg) tg.remove(); if (lg) lg.remove(); return; }
        anyLegend = true;
        names.push(name);
        if (!tg) {
          tg = document.createElement('button');
          tg.type = 'button';
          tg.className = 'cur-legend-toggle';
          tg.addEventListener('mousedown', (e) => e.stopPropagation());
          tg.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const n = tg.parentElement.querySelector('.name');
            const key = n ? n.textContent.trim() : '';
            if (open.has(key)) open.delete(key); else open.add(key);
            sync();
          });
          row.prepend(tg);
        }
        const isOpen = open.has(name);
        if (tg.getAttribute('aria-expanded') !== String(isOpen)) {
          tg.setAttribute('aria-expanded', String(isOpen));
          tg.title = isOpen ? 'Hide style' : 'Show style';
          tg.setAttribute('aria-label', `${tg.title}: ${name}`);
        }
        if (!isOpen) { if (lg) lg.remove(); allOpen = false; return; }
        anyOpen = true;
        if (!lg) {
          lg = document.createElement('div');
          lg.className = 'cur-legend';
          lg.addEventListener('mousedown', (e) => e.stopPropagation());
          lg.addEventListener('click', onLegendClick);
          row.after(lg);
        }
        lg.dataset.name = name;
        lg.__req = req;
        ensureData(req, m);
        const d = req.data;
        const st = { more: more.has(name), inView: inView.has(name), counts: null, labelKey: null };
        if (d && d.state === 'ok' && d.styles) {
          st.labelKey = labelKeys.has(name) ? labelKeys.get(name) : d.defKey;
          const k = st.labelKey;
          if (k && !(k in d.names)) {
            d.names[k] = null;
            fetchStyleNames(m, k).then((v) => { d.names[k] = v || []; sync(); })
              .catch((err) => { console.warn('[orbit] legend labels', err); d.names[k] = []; sync(); });
          }
        }
        if (st.inView && d && d.state === 'ok' && m.kind !== 'vector') st.counts = readView(req, m, d);
        const html = legendHtml(name, m, d, st);
        // keep the picker's open state when the legend is redrawn while its menu is open
        if (lg.__html !== html && !(menuEl && lg.querySelector('.cur-lg-pick[aria-expanded="true"]'))) { lg.innerHTML = html; lg.__html = html; }
        const pad = nameEl ? `${nameEl.offsetLeft}px` : '62px';
        if (lg.style.paddingLeft !== pad) lg.style.paddingLeft = pad;
      });
      // a legend left behind (its row went away or moved) goes
      document.querySelectorAll('.gm-style .map-control-list.layer-list .layers-list > .cur-legend').forEach((l) => {
        const p = l.previousElementSibling;
        const t = p && p.classList.contains('layer') && p.querySelector(':scope > .cur-legend-toggle');
        if (!t || t.getAttribute('aria-expanded') !== 'true') l.remove();
      });
      for (const list of document.querySelectorAll('.gm-style .map-control-list.layer-list')) {
        list.classList.toggle('cur-legends-open', anyOpen);
        const title = list.querySelector('.title');
        if (!title) continue;
        let all = title.querySelector(':scope > .cur-legends-all');
        if (!all) {
          all = document.createElement('button');
          all.type = 'button';
          all.className = 'cur-legends-all';
          all.addEventListener('mousedown', (e) => e.stopPropagation());
          all.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const expand = all.dataset.expand === '1';
            open.clear();
            if (expand) all.__names.forEach((n) => open.add(n));
            sync();
          });
          const tog = title.querySelector(':scope > .cur-layers-toggle');
          if (tog) tog.before(all); else title.appendChild(all);
        }
        all.__names = names;
        all.hidden = !anyLegend;
        const expand = !(anyLegend && allOpen);
        all.dataset.expand = expand ? '1' : '0';
        const label = expand ? 'Expand all styles' : 'Collapse all styles';
        if (all.title !== label) { all.title = label; all.setAttribute('aria-label', label); }
      }
    };
    setInterval(() => { try { sync(); } catch (e) { console.warn('[orbit] legends', e); } }, 700);
    return sync;
  };

  // North arrow: decorative (the map never rotates), for screenshots; bottom left, above the overview
  const setupNorth = (map) => {
    const n = document.createElement('div');
    n.className = 'cur-north';
    n.setAttribute('role', 'img');
    n.setAttribute('aria-label', 'North');
    n.title = 'North';
    n.innerHTML = '<span>N</span>';
    return n; // setupMapKit puts it at the top of the kit column
  };
  const setupMapTools = (map, g, viewsTile) => {
    let palSync = () => {};
    const measure = setupMeasure(map, g, () => { if (measure && measure.isOn && measure.isOn() && timelapse.isOn()) timelapse.stop(); palSync(); });
    const timelapse = setupTimelapse(map, g, () => palSync());
    palSync = setupPalette(map, measure, timelapse);
    const coords = setupCoords(map, g);
    const grid = setupGrid(map, g);
    const overview = setupOverview(map, g);
    setupMapMenu(map, g, viewsTile);
    const north = setupNorth(map);
    const geoLabels = setupGeoLabels(map, g);
    const syncLayerLabels = setupLayerLabels(map, g);
    setupLegends(map);
    const sync = () => {
      const s = mapShow();
      coords.el.classList.toggle('is-off', !s.coords);
      grid.set(s.grid);
      overview.set(s.overview);
      north.classList.toggle('is-off', !s.north);
      geoLabels.set(s.geoNames);
    };
    MAPTOOLS = { sync, measure, timelapse, coords, syncLayerLabels, north };
    // Google builds .gm-style after the first tiles: place the grid once it exists
    const wait = setInterval(() => { if (map.getDiv().querySelector('.gm-style > div')) { clearInterval(wait); sync(); } }, 300);
  };

  // Go to coordinates from the title-bar search: "lat, lng" (or "lng, lat", Earth Engine's order)
  // adds a Coordinates section on top of GEE's results; Enter goes to the first.
  const parseCoords = (q) => {
    const m = /^\s*(-?\d+(?:\.\d+)?)\s*°?\s*([NSEW])?\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*°?\s*([NSEW])?\s*$/i.exec(q || '');
    if (!m) return [];
    let a = Number(m[1]), b = Number(m[3]);
    const ha = (m[2] || '').toUpperCase(), hb = (m[4] || '').toUpperCase();
    if (/[SW]/.test(ha)) a = -Math.abs(a);
    if (/[SW]/.test(hb)) b = -Math.abs(b);
    const ok = (lat, lng) => Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
    if (/[EW]/.test(ha) || /[NS]/.test(hb)) return ok(b, a) ? [{ lat: b, lng: a, note: 'lat, lng' }] : [];
    if (ha || hb) return ok(a, b) ? [{ lat: a, lng: b, note: 'lat, lng' }] : [];
    const out = [];
    if (ok(a, b)) out.push({ lat: a, lng: b, note: 'lat, lng' });
    if (ok(b, a) && a !== b) out.push({ lat: b, lng: a, note: 'lng, lat (Earth Engine order)' });
    return out;
  };
  const syncGoto = () => {
    const sb = document.querySelector('ee-search-box');
    const root = sb && sb.shadowRoot;
    const input = root && root.querySelector('input.search-textbox');
    const pane = root && root.querySelector('.results-pane');
    if (!input || !pane || input.__curGoto) return;
    input.__curGoto = true;
    const box = document.createElement('div');
    box.className = 'cur-goto';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Coordinates');
    let hits = [];
    const go = (h) => {
      goToLatLng(h.lat, h.lng);
      input.blur();
      box.hidden = true;
    };
    const render = () => {
      hits = parseCoords(input.value);
      box.hidden = !hits.length;
      if (!hits.length) return;
      if (pane.firstElementChild !== box) pane.prepend(box);
      box.innerHTML = '<div class="cur-goto-head">Coordinates</div>';
      hits.forEach((h, i) => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'cur-goto-row';
        row.innerHTML = '<span class="cur-goto-label"></span><span class="cur-goto-note"></span><span class="cur-goto-key"></span>';
        const lab = row.querySelector('.cur-goto-label');
        lab.textContent = 'Go to ';
        lab.appendChild(document.createElement('b')).textContent = `${h.lat.toFixed(5)}, ${h.lng.toFixed(5)}`;
        row.querySelector('.cur-goto-note').textContent = h.note;
        row.querySelector('.cur-goto-key').textContent = i === 0 ? '↵' : '';
        row.addEventListener('mousedown', (e) => e.preventDefault());
        row.addEventListener('click', (e) => { e.stopPropagation(); go(h); });
        box.appendChild(row);
      });
    };
    input.addEventListener('input', render);
    input.addEventListener('focus', render);
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || !hits.length) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      go(hits[0]);
    }, true);
  };
  // ----- Calendar (DS Calendar) -----
  // Date fields inside ui.* widgets (the DateSlider's) are native <input type=date>, whose picker is
  // Chrome's own and cannot be styled. A click (or Enter / Space / Alt+↓) on one opens Orbit's popover
  // instead; a pick writes the value and fires `change`, which is what GEE reads (it snaps the value to
  // its period). Dates are handled in UTC, as the input's value has no time zone.
  const CAL_SEL = '.ui-widget input[type="date"]';
  let calEl = null, calInput = null;
  const calIso = (t) => new Date(t).toISOString().slice(0, 10);
  const calParse = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; };
  const DAY = 864e5;
  const closeCalendar = (refocus) => {
    if (!calEl) return;
    calEl.remove(); calEl = null;
    if (calInput) { calInput.removeAttribute('cur-cal-open'); if (refocus) calInput.focus(); }
    calInput = null;
  };
  // the DateSlider's chosen period, from its readout ("Dec 21, 2021 - Jan 20, 2022")
  const calBand = (input) => {
    const ro = input.closest('.ee-time-slider') && input.closest('.ee-time-slider').querySelector('.readout');
    const parts = ro ? ro.textContent.split(/\s[-–]\s/) : [];
    if (parts.length !== 2) return null;
    const a = Date.parse(`${parts[0]} UTC`), b = Date.parse(`${parts[1]} UTC`);
    return Number.isNaN(a) || Number.isNaN(b) ? null : [a, b];
  };
  const openCalendar = (input) => {
    closeCalendar();
    calInput = input;
    input.setAttribute('cur-cal-open', '');
    const min = calParse(input.min), max = calParse(input.max);
    const today = (() => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); })();
    let sel = calParse(input.value);
    let focus = !Number.isNaN(sel) ? sel : Math.min(Math.max(today, Number.isNaN(min) ? -Infinity : min), Number.isNaN(max) ? Infinity : max);
    const band = calBand(input);
    const out = (t) => (!Number.isNaN(min) && t < min) || (!Number.isNaN(max) && t > max);
    const el = document.createElement('div');
    el.className = 'cur-cal';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Choose a date');
    const yr = (t) => new Date(t).getUTCFullYear();
    const hint = !Number.isNaN(min) && !Number.isNaN(max) ? `${yr(min)} – ${yr(max)}` : '';
    el.innerHTML = '<div class="cur-cal-head"><button type="button" class="cur-cal-nav" data-step="-1" aria-label="Previous month"></button>'
      + '<div class="cur-cal-title" aria-live="polite"></div><button type="button" class="cur-cal-nav" data-step="1" aria-label="Next month"></button></div>'
      + '<div class="cur-cal-grid" role="grid"></div>'
      + `<div class="cur-cal-foot"><button type="button" class="cur-cal-today">Today</button><span class="cur-cal-hint">${hint}</span></div>`;
    const grid = el.querySelector('.cur-cal-grid');
    const title = el.querySelector('.cur-cal-title');
    const render = (keepFocus) => {
      const f = new Date(focus);
      const y = f.getUTCFullYear(), m = f.getUTCMonth();
      title.textContent = new Date(Date.UTC(y, m, 1)).toLocaleString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
      grid.textContent = '';
      for (const w of ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']) {
        const h = document.createElement('span'); h.className = 'cur-cal-wd'; h.setAttribute('aria-hidden', 'true'); h.textContent = w; grid.appendChild(h);
      }
      const first = Date.UTC(y, m, 1);
      const start = first - new Date(first).getUTCDay() * DAY;
      for (let i = 0; i < 42; i++) {
        const t = start + i * DAY;
        const d = new Date(t);
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cur-cal-day';
        b.textContent = String(d.getUTCDate());
        b.dataset.t = String(t);
        b.setAttribute('aria-label', d.toLocaleDateString('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }));
        b.tabIndex = t === focus ? 0 : -1;
        if (d.getUTCMonth() !== m) b.classList.add('is-other');
        if (t === today) b.classList.add('is-today');
        if (t === sel) { b.classList.add('is-sel'); b.setAttribute('aria-pressed', 'true'); }
        if (band && t >= band[0] && t <= band[1]) {
          b.classList.add('in-band');
          if (t === band[0] || i % 7 === 0) b.classList.add('band-start');
          if (t === band[1] || i % 7 === 6) b.classList.add('band-end');
        }
        if (out(t)) { b.disabled = true; b.classList.add('is-out'); }
        grid.appendChild(b);
      }
      const prev = el.querySelector('[data-step="-1"]'), next = el.querySelector('[data-step="1"]');
      prev.disabled = !Number.isNaN(min) && first <= min;
      next.disabled = !Number.isNaN(max) && Date.UTC(y, m + 1, 1) > max;
      if (keepFocus) { const fb = grid.querySelector(`[data-t="${focus}"]`); if (fb) fb.focus(); }
    };
    const pick = (t) => {
      if (out(t)) return;
      input.value = calIso(t);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      closeCalendar(true);
    };
    const moveMonth = (n, keepFocus) => {
      const f = new Date(focus);
      const y = f.getUTCFullYear(), m = f.getUTCMonth() + n;
      const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      focus = Date.UTC(y, m, Math.min(f.getUTCDate(), last));
      render(keepFocus);
    };
    el.addEventListener('click', (e) => {
      const day = e.target.closest('.cur-cal-day');
      if (day) { pick(+day.dataset.t); return; }
      const nav = e.target.closest('.cur-cal-nav');
      if (nav) { moveMonth(+nav.dataset.step, false); return; }
      if (e.target.closest('.cur-cal-today')) { if (out(today)) { focus = today; render(true); } else pick(today); }
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeCalendar(true); return; }
      if (!e.target.closest('.cur-cal-day')) return;
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (step) { e.preventDefault(); focus += step * DAY; render(true); return; }
      if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); moveMonth(e.key === 'PageUp' ? -1 : 1, true); }
      if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); const dw = new Date(focus).getUTCDay(); focus += (e.key === 'Home' ? -dw : 6 - dw) * DAY; render(true); }
    });
    ['mousedown', 'wheel'].forEach((t) => el.addEventListener(t, (e) => e.stopPropagation()));
    document.body.appendChild(el);
    calEl = el;
    render(false);
    // under the field, or above it when there is no room
    const r = input.getBoundingClientRect();
    const h = el.offsetHeight, w = el.offsetWidth;
    const top = r.bottom + 6 + h > innerHeight - 8 && r.top - 6 - h > 8 ? r.top - 6 - h : r.bottom + 6;
    el.style.top = `${Math.round(Math.max(8, top))}px`;
    el.style.left = `${Math.round(Math.min(Math.max(8, r.left), innerWidth - w - 8))}px`;
    const fb = grid.querySelector(`[data-t="${focus}"]`);
    if (fb) fb.focus();
  };
  const initCalendar = () => {
    // the native picker opens on the click's default action: take it before GEE or Chrome
    document.addEventListener('click', (e) => {
      const input = e.target instanceof Element && e.target.closest(CAL_SEL);
      if (!input || input.disabled || input.readOnly) return;
      e.preventDefault();
      if (calInput === input) closeCalendar(); else openCalendar(input);
    }, true);
    document.addEventListener('keydown', (e) => {
      const input = e.target instanceof Element && e.target.matches(CAL_SEL) ? e.target : null;
      if (!input || input.disabled) return;
      if (e.key === 'Enter' || e.key === ' ' || (e.altKey && e.key === 'ArrowDown')) { e.preventDefault(); openCalendar(input); }
      if (e.key === 'Escape' && calInput === input) closeCalendar();
    }, true);
    document.addEventListener('mousedown', (e) => {
      if (calEl && !calEl.contains(e.target) && !(e.target instanceof Element && e.target.closest(CAL_SEL))) closeCalendar();
    }, true);
    addEventListener('resize', () => closeCalendar());
    // GEE redraws its widgets on every run: a calendar whose field left the page goes too
    setInterval(() => { if (calInput && !calInput.isConnected) closeCalendar(); }, 1000);
  };

  // ----- Script panels on the map (DS MapPanelLayout) -----
  // ui.Map.add(panel) with style.position puts the panel in a Google Maps control position, and Google
  // stacks it from the map's edge. Orbit moved its own controls (Layers to the top left, the palette and
  // the kit column to the right, the overview at the bottom left, the coordinates at the bottom centre),
  // so script panels landed behind them. Orbit places them itself: 10px from the edges, 8px apart, clear
  // of its controls (a panel that would overlap one moves past it, along its stack).
  const MAP_OBSTACLES = '.cur-basemap, .cur-palette, .map-control-list.layer-list, .map-control-list.geometry-editor, .cur-overview, .cur-kit-scale-slot, .cur-kit-scale';
  const MP_EDGE = 10, MP_GAP = 8, MP_FOOT = 30; // Google's logo and the attribution strip
  const mpVisible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' ? r : null; };
  const mpSet = (el, prop, v) => { if (el.style.getPropertyValue(prop) !== v || el.style.getPropertyPriority(prop) !== 'important') el.style.setProperty(prop, v, 'important'); };
  const layoutMapPanels = () => {
    for (const gs of document.querySelectorAll('.ui-root .gm-style')) {
      if (gs.closest('.cur-overview')) continue; // the overview's own map lives in the same .ui-map
      const mapHost = gs.closest('.ui-map');
      const panels = [...gs.querySelectorAll(':scope > div > .positioned-in-map'),
        ...(mapHost ? mapHost.querySelectorAll(':scope > .layout-absolute > .positioned') : [])].filter((p) => p.offsetParent);
      if (!panels.length) continue;
      const M = gs.getBoundingClientRect();
      if (!M.width || !M.height) continue;
      const obst = [];
      for (const o of document.querySelectorAll(MAP_OBSTACLES)) {
        if (o.closest('.positioned-in-map, .ui-map > .layout-absolute > .positioned')) continue;
        const r = mpVisible(o);
        if (r && r.right > M.left && r.left < M.right && r.bottom > M.top && r.top < M.bottom) {
          obst.push({ l: r.left - M.left, t: r.top - M.top, r: r.right - M.left, b: r.bottom - M.top });
        }
      }
      const W = M.width, H = M.height;
      // the coordinates bar shows only while the pointer is on the map: its place stays reserved
      const host = gs.closest('.ui-map') || gs.parentElement;
      if (host.querySelector('.cur-coords:not(.is-off)')) obst.push({ l: W / 2 - 130, r: W / 2 + 130, t: H - MP_EDGE - 28, b: H - MP_EDGE });
      // the right edge keeps clear of the column of map tools (kit and palette)
      let right = W - MP_EDGE;
      for (const o of obst) if (o.l > W - 80 && o.r > W - 20) right = Math.min(right, o.l - MP_EDGE);
      const groups = new Map();
      for (const p of panels) {
        const c = p.classList;
        const v = c.contains('top') ? 'top' : c.contains('bottom') ? 'bottom' : 'middle';
        const h = c.contains('left') ? 'left' : c.contains('right') ? 'right' : 'center';
        const k = `${v}-${h}`;
        if (!groups.has(k)) groups.set(k, { v, h, list: [] });
        groups.get(k).list.push(p);
      }
      for (const { v, h, list } of groups.values()) {
        const sizes = list.map((p) => ({ p, w: p.offsetWidth, h: p.offsetHeight }));
        const total = sizes.reduce((n, x) => n + x.h, 0) + MP_GAP * (sizes.length - 1);
        let y = v === 'top' ? MP_EDGE : v === 'bottom' ? H - MP_FOOT : Math.max(MP_EDGE, (H - total) / 2);
        for (const x of sizes) {
          const left = h === 'left' ? MP_EDGE : h === 'right' ? right - x.w : (W - x.w) / 2;
          let top = v === 'bottom' ? y - x.h : y;
          // move past any control it would cover, along the stack
          // (a move that would push it out of the map is not made: a tall panel stays where it fits)
          for (let i = 0; i < 6; i++) {
            const hit = obst.find((o) => left < o.r && left + x.w > o.l && top < o.b && top + x.h > o.t);
            if (!hit) break;
            const next = v === 'bottom' ? hit.t - MP_GAP - x.h : hit.b + MP_GAP;
            if (next < MP_EDGE || next + x.h > H - MP_EDGE) break;
            top = next;
          }
          y = v === 'bottom' ? top - MP_GAP : top + x.h + MP_GAP;
          const el = x.p;
          // left / top are relative to the panel's positioned parent, which need not sit at the map's corner
          const P = el.offsetParent.getBoundingClientRect();
          mpSet(el, 'margin', '0px');
          mpSet(el, 'left', `${Math.round(left + M.left - P.left)}px`);
          mpSet(el, 'top', `${Math.round(top + M.top - P.top)}px`);
          mpSet(el, 'right', 'auto');
          mpSet(el, 'bottom', 'auto');
          mpSet(el, 'transform', 'none'); // GEE centres its own with translate(-50%)
        }
      }
    }
  };
  let mpRaf = 0;
  const queueMapPanels = () => { if (!mpRaf) mpRaf = requestAnimationFrame(() => { mpRaf = 0; layoutMapPanels(); }); };
  let mpObserved = null;
  const watchMapPanels = () => {
    const root = document.querySelector('.ui-root');
    if (!root || root === mpObserved) return;
    mpObserved = root;
    const readouts = root.getElementsByClassName('readout'); // live
    // and the label of the chosen period is marked (accent); a readout that only repeats it ("2012") is hidden
    const sliders = root.getElementsByClassName('goog-slider-horizontal'); // live
    const dash = () => {
      // ui.Slider: the track is filled up to the thumb's centre
      for (const sl of sliders) {
        const th = sl.querySelector(':scope > .goog-slider-thumb'), sc = sl.querySelector(':scope > .goog-slider-scale');
        if (!th || !sc) continue;
        // GEE hides a disabled slider's thumb (display: none): its inline left still holds the value
        const v = `${(parseFloat(th.style.left) || 0) + (th.offsetWidth || 14) / 2 - sc.offsetLeft}px`;
        if (sl.style.getPropertyValue('--cur-fill') !== v) sl.style.setProperty('--cur-fill', v);
      }
      for (const ro of readouts) {
        if (ro.textContent.includes(' - ')) ro.textContent = ro.textContent.replace(' - ', ' – ');
        const ts = ro.closest('.ee-time-slider');
        const th = ts && ts.querySelector('.goog-timeslider-value-thumb');
        if (!th) continue;
        const r = th.getBoundingClientRect();
        let pick = null;
        for (const l of ts.getElementsByClassName('date-label')) {
          const x = l.getBoundingClientRect().left;
          const on = !pick && r.width > 0 && x >= r.left - 1 && x < r.right - 1;
          if (on) pick = l;
          if (l.classList.contains('cur-sel') !== on) l.classList.toggle('cur-sel', on);
        }
        const same = !!pick && pick.textContent.trim() === ro.textContent.trim();
        if (ro.classList.contains('cur-same') !== same) ro.classList.toggle('cur-same', same);
      }
    };
    new MutationObserver((muts) => {
      // the DateSlider's readout: an en dash between its dates ("Dec 21, 2021 – Jan 20, 2022")
      dash();
      for (const m of muts) {
        const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
        if (t && t.closest('.positioned-in-map, .ui-map > .layout-absolute > .positioned, .cur-overview, .cur-coords, .cur-basemap, .cur-palette, .map-control-list')) { queueMapPanels(); return; }
        for (const n of m.addedNodes) if (n.nodeType === 1 && (n.matches('.positioned-in-map, .positioned') || n.querySelector('.positioned-in-map, .positioned'))) { queueMapPanels(); return; }
      }
    }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
    dash();
  };

  const setupMapKit = (map) => {
    const g = window.google.maps;
    const P = g.ControlPosition;
    kitMap = map;
    map.mapTypes.set(DARK_ID, new g.StyledMapType(DARK_STYLE, { name: 'Orbit Dark' }));
    map.mapTypes.set(LIGHT_ID, new g.StyledMapType(LIGHT_STYLE, { name: 'Orbit Light' }));
    const styled = () => (STYLED_IDS.includes(savedBasemap()) ? savedBasemap() : null);
    if (styled()) map.setMapTypeId(styled());
    // GEE puts the road map back whenever it opens a script: the saved Dark / Light returns,
    // unless Map was chosen
    g.event.addListener(map, 'maptypeid_changed', () => {
      const id = styled();
      if (map.getMapTypeId() === 'roadmap' && id) setTimeout(() => map.setMapTypeId(id), 0);
    });
    const apply = () => {
      if (map.get('mapTypeControl') !== false) map.setOptions({ mapTypeControl: false });
      // the kit has its own zoom, under the north arrow
      if (map.get('zoomControl') !== false) map.setOptions({ zoomControl: false });
      // Google always puts its full-screen button at the very bottom; the kit has its own.
      if (map.get('fullscreenControl') !== false) map.setOptions({ fullscreenControl: false });
    };
    apply();
    // GEE (or a user script) may set these again: put them back.
    ['maptypecontrol_changed', 'zoomcontrol_changed', 'fullscreencontrol_changed']
      .forEach((ev) => g.event.addListener(map, ev, () => setTimeout(apply, 0)));
    const wrap = document.createElement('div');
    wrap.className = 'cur-basemap';
    // full screen (same target as Google's own button: the map's div)
    const fs = document.createElement('button');
    fs.type = 'button';
    fs.className = 'cur-kit-fullscreen';
    const syncFs = () => {
      const on = document.fullscreenElement === map.getDiv();
      fs.classList.toggle('is-on', on);
      fs.title = on ? 'Exit full screen' : 'Full screen';
      fs.setAttribute('aria-label', fs.title);
    };
    syncFs();
    document.addEventListener('fullscreenchange', syncFs);
    fs.addEventListener('click', (e) => {
      e.stopPropagation();
      if (document.fullscreenElement) document.exitFullscreen();
      else map.getDiv().requestFullscreen();
    });
    wrap.appendChild(fs);
    const maps = document.createElement('button');
    maps.type = 'button';
    maps.className = 'cur-kit-maps';
    maps.title = 'Maps';
    maps.setAttribute('aria-label', 'Maps');
    maps.setAttribute('aria-haspopup', 'menu');
    maps.setAttribute('aria-expanded', 'false');
    maps.addEventListener('click', (e) => { e.stopPropagation(); openMapsMenu(maps); });
    wrap.appendChild(maps);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.title = 'Base map';
    btn.setAttribute('aria-label', 'Base map');
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', (e) => { e.stopPropagation(); openBasemapMenu(map, btn); });
    wrap.appendChild(btn);
    // map footer: info and scale tiles under the base map button
    const info = document.createElement('button');
    info.type = 'button';
    info.className = 'cur-kit-info';
    info.title = 'Map info';
    info.setAttribute('aria-label', 'Map info');
    info.setAttribute('aria-haspopup', 'menu');
    info.setAttribute('aria-expanded', 'false');
    info.addEventListener('click', (e) => { e.stopPropagation(); openMapInfoMenu(map, info); });
    const scale = document.createElement('button');
    scale.type = 'button';
    scale.className = 'cur-kit-scale';
    scale.title = 'Scale';
    scale.innerHTML = '<span class="cur-scale-text"></span><span class="cur-scale-bar" aria-hidden="true"></span>';
    // a click opens the tile into the scale and closes it again; kept in orbit.scaleOpen
    const SCALE_KEY = 'orbit.scaleOpen';
    const setScaleOpen = (on) => scale.setAttribute('aria-expanded', String(on));
    try { setScaleOpen(localStorage.getItem(SCALE_KEY) === '1'); } catch (_) { setScaleOpen(false); }
    scale.addEventListener('click', (e) => {
      e.stopPropagation();
      const on = scale.getAttribute('aria-expanded') !== 'true';
      setScaleOpen(on);
      try { localStorage.setItem(SCALE_KEY, on ? '1' : '0'); } catch (_) { /* private mode */ }
    });
    const slot = document.createElement('div');
    slot.className = 'cur-kit-scale-slot';
    slot.appendChild(scale);
    // saved views, after the base map
    const views = document.createElement('button');
    views.type = 'button';
    views.className = 'cur-kit-views';
    views.title = 'Saved views';
    views.setAttribute('aria-label', 'Saved views');
    views.setAttribute('aria-haspopup', 'menu');
    views.setAttribute('aria-expanded', 'false');
    views.addEventListener('click', (e) => { e.stopPropagation(); openViewsMenu(views); });
    setupMapTools(map, g, views);
    watchHandles(map);
    wrap.append(views, info, slot);
    // zoom: one card, + and − with a hairline between, under the north arrow at the top
    const zoom = document.createElement('div');
    zoom.className = 'cur-kit-zoom';
    zoom.setAttribute('role', 'group');
    zoom.setAttribute('aria-label', 'Zoom');
    [['cur-kit-zoom-in', 'Zoom in', 1], ['cur-kit-zoom-out', 'Zoom out', -1]].forEach(([cls, label, d], k) => {
      if (k) { const hr = document.createElement('span'); hr.className = 'cur-kit-zoom-sep'; zoom.appendChild(hr); }
      const b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.title = label;
      b.setAttribute('aria-label', label);
      b.addEventListener('click', (e) => { e.stopPropagation(); map.setZoom(map.getZoom() + d); });
      zoom.appendChild(b);
    });
    wrap.prepend(MAPTOOLS.north, zoom);
    g.event.addListener(map, 'idle', () => setTimeout(() => syncMapFooter(map), 0));
    setInterval(() => syncMapFooter(map), 1500);
    wrap.index = -1;
    map.controls[P.RIGHT_BOTTOM].push(wrap);
  };
  // Geometry Imports as an icon: colour and type of the geometry layer being edited.
  // Type: the active drawing tool, else the layer's import line in the editor
  // ("var geometry: MultiPoint, …"). Polls (cheap DOM reads); never touches GEE's nodes
  // except for appending the badge.
  const GEO_TOOLS = [null, 'point', 'line', 'polygon', 'rectangle'];
  const geoEntryText = (name) => {
    const entry = [...document.querySelectorAll('.env-entry')].find((e) => {
      const l = e.querySelector('.env-entry-label');
      return l && l.textContent.trim() === name;
    });
    return entry ? (entry.querySelector('.zippy > .header') || entry).textContent : '';
  };
  const geoTypeOf = (name) => {
    const t = geoEntryText(name);
    if (/Point/i.test(t)) return 'point';
    if (/Line|Ring/i.test(t)) return 'line';
    if (/Polygon|Rectangle/i.test(t)) return 'polygon';
    return '';
  };
  // Layers card: a chevron button opens and closes it; the choice is kept (orbit.layersOpen)
  const LAYERS_KEY = 'orbit.layersOpen';
  const layersOpen = () => { try { return localStorage.getItem(LAYERS_KEY) !== '0'; } catch (_) { return true; } };
  const syncLayersToggle = () => {
    const open = layersOpen();
    for (const list of document.querySelectorAll('.gm-style .map-control-list.layer-list')) {
      const title = list.querySelector('.title');
      if (!title) continue;
      let btn = title.querySelector(':scope > .cur-layers-toggle');
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'cur-layers-toggle';
        btn.addEventListener('mousedown', (e) => e.stopPropagation());
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          try { localStorage.setItem(LAYERS_KEY, layersOpen() ? '0' : '1'); } catch (_) { /* ignore */ }
          syncLayersToggle();
        });
        title.appendChild(btn);
      }
      list.classList.toggle('cur-collapsed', !open);
      if (btn.getAttribute('aria-expanded') !== String(open)) {
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Collapse layers' : 'Expand layers');
        btn.title = open ? 'Collapse layers' : 'Expand layers';
      }
    }
  };
  const syncGeoBadges = () => {
    syncLayersToggle();
    syncStackChip();
    for (const ge of document.querySelectorAll('.gm-style .map-control-list.geometry-editor')) {
      let badge = ge.querySelector(':scope > .cur-geo-badge');
      if (!badge) { badge = document.createElement('span'); badge.className = 'cur-geo-badge'; ge.appendChild(badge); }
      const layer = ge.querySelector('.layer.selected');
      const tools = ge.parentElement && ge.parentElement.querySelector('.gmnoprint[role="menubar"]');
      const btns = tools ? [...tools.querySelectorAll(':scope > div button')] : [];
      const tool = GEO_TOOLS[btns.findIndex((b) => b.getAttribute('aria-checked') === 'true')] || null;
      let type = '';
      let color = '';
      if (layer) {
        const sw = layer.querySelector('.swatch');
        color = sw ? sw.style.backgroundColor : '';
        const name = layer.querySelector('.name');
        type = tool || geoTypeOf(name ? name.textContent.trim() : '');
      }
      const key = `${type}|${color}`;
      if (badge.dataset.key === key) continue;
      badge.dataset.key = key;
      badge.classList.toggle('is-active', !!layer);
      if (type) badge.dataset.type = type; else delete badge.dataset.type;
      if (color) badge.style.setProperty('--c', color); else badge.style.removeProperty('--c');
    }
    syncDrawStatus();
  };
  // Drawing status pill: the dot takes the colour of the geometry being edited, and a muted
  // "name, N vertices" follows GEE's own text (a span added before GEE's buttons).
  const syncDrawStatus = () => {
    for (const msg of document.querySelectorAll('.gm-style .drawingmanager-message')) {
      const buttons = msg.querySelector('.buttons');
      if (!buttons) continue;
      const root = msg.closest('.gm-style');
      const layer = root && root.querySelector('.map-control-list.geometry-editor .layer.selected');
      const sw = layer && layer.querySelector('.swatch');
      const nameEl = layer && layer.querySelector('.name');
      const name = nameEl ? nameEl.textContent.trim() : '';
      const color = sw ? sw.style.backgroundColor : '';
      const n = name ? /(\d+)\s+vert/i.exec(geoEntryText(name)) : null;
      const meta = name ? (n ? `${name}, ${n[1]} ${n[1] === '1' ? 'vertex' : 'vertices'}` : name) : '';
      let span = msg.querySelector('.cur-draw-meta');
      if (!span || span.nextSibling !== buttons) {
        if (span) span.remove();
        span = document.createElement('span');
        span.className = 'cur-draw-meta';
        buttons.parentNode.insertBefore(span, buttons);
      }
      if (span.textContent !== meta) span.textContent = meta;
      if (msg.style.getPropertyValue('--c') !== color) {
        if (color) msg.style.setProperty('--c', color); else msg.style.removeProperty('--c');
      }
    }
  };

  // One geometry style for GEE's drawn geometries and Orbit's measure: a 3px outline, a light fill
  // and vertices filled in the layer's colour with a white ring. GEE builds its geometries as
  // google.maps Polygon / Polyline objects and sets their style key by key (a polygon gets
  // strokeOpacity 0, strokeWeight 1, fillOpacity .65), so those keys are rewritten in the classes'
  // own set(). Orbit's overlays pass orbitOwn: true first in their options and are left alone.
  const GEOM_STYLE = { strokeWeight: 3, fillOpacity: 0.16 };
  // GEE's geometry layers, met through their overlays' layer key (getName, toGeometry, getEeObject)
  const GEE_GEO_LAYERS = new Set();
  const noteGeoLayer = (v) => {
    if (!v || typeof v.getName !== 'function' || typeof v.toGeometry !== 'function') return;
    GEE_GEO_LAYERS.delete(v);
    GEE_GEO_LAYERS.add(v); // the latest last
  };
  // an import as GeoJSON: a Geometry, or a Feature / FeatureCollection when it is configured as one
  const geoJsonOf = (name) => {
    let layer = null;
    GEE_GEO_LAYERS.forEach((l) => { try { if (l.getName() === name) layer = l; } catch (_) { /* gone */ } });
    if (!layer) return null;
    const geom = layer.toGeometry().toGeoJSON();
    let kind = 'Geometry';
    try { const eo = layer.getEeObject(); kind = (eo && eo.name && eo.name()) || kind; } catch (_) { /* keep Geometry */ }
    if (kind === 'Feature') return { type: 'Feature', geometry: geom, properties: {} };
    if (kind === 'FeatureCollection') {
      const parts = geom.type === 'GeometryCollection' ? geom.geometries
        : /^Multi/.test(geom.type) ? geom.coordinates.map((c) => ({ type: geom.type.slice(5), coordinates: c })) : [geom];
      return { type: 'FeatureCollection', features: parts.map((x) => ({ type: 'Feature', geometry: x, properties: {} })) };
    }
    return geom;
  };
  const styleGeometries = (g) => {
    const base = g.MVCObject.prototype.set;
    // points: GEE's pin becomes a dot in the layer's colour with a white ring, like the measure's vertices
    if (g.Marker && !Object.prototype.hasOwnProperty.call(g.Marker.prototype, 'set')) {
      g.Marker.prototype.set = function curPointSet(k, v) {
        if (k === 'orbitOwn') this.__orbitOwn = !!v;
        else if (k === 'layer') noteGeoLayer(v);
        else if (k === 'icon' && !this.__orbitOwn && v && typeof v === 'object' && typeof v.path === 'string' && v.fillColor) {
          v = { path: g.SymbolPath.CIRCLE, scale: 5, fillColor: v.fillColor, fillOpacity: 1, strokeColor: '#ffffff', strokeOpacity: 1, strokeWeight: 2 };
        }
        return base.call(this, k, v);
      };
    }
    [[g.Polygon, true], [g.Rectangle, true], [g.Circle, true], [g.Polyline, false]].forEach(([C, area]) => {
      if (!C || Object.prototype.hasOwnProperty.call(C.prototype, 'set')) return;
      C.prototype.set = function curGeomSet(k, v) {
        if (k === 'orbitOwn') this.__orbitOwn = !!v;
        else if (k === 'layer') noteGeoLayer(v);
        else if (!this.__orbitOwn && typeof v === 'number') {
          if (k === 'strokeWeight' && v > 0 && v < GEOM_STYLE.strokeWeight) v = GEOM_STYLE.strokeWeight;
          else if (area && k === 'strokeOpacity' && v === 0) v = 1;
          else if (area && k === 'fillOpacity' && v > GEOM_STYLE.fillOpacity) v = GEOM_STYLE.fillOpacity;
        }
        return base.call(this, k, v);
      };
    });
  };
  // Google's edit handles (9px divs with the layer colour as an inline border): CSS paints them like
  // the measure's vertices; the colour is copied into --cur-vtx, which Google never rewrites.
  const HANDLE_SEL = 'div[style*="width: 9px"][style*="border-radius"][style*="border-style: solid"]';
  const paintHandles = (root) => {
    root.querySelectorAll(HANDLE_SEL).forEach((h) => {
      const c = h.style.borderColor;
      if (c && h.style.getPropertyValue('--cur-vtx') !== c) h.style.setProperty('--cur-vtx', c);
      h.classList.add('cur-vtx');
    });
  };
  const watchHandles = (map) => {
    const div = map.getDiv();
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; paintHandles(div); });
    }).observe(div, { childList: true, subtree: true });
  };

  const hookMaps = (tries = 1200) => {
    const M = window.google && window.google.maps && window.google.maps.Map;
    if (!M) { if (tries > 0) setTimeout(() => hookMaps(tries - 1), 250); return; }
    try { styleGeometries(window.google.maps); } catch (e) { console.warn('[orbit] geometry style', e); }
    if (M.__curHooked) return;
    M.__curHooked = true;
    for (let p = M.prototype; p && p !== Object.prototype; p = Object.getPrototypeOf(p)) {
      for (const k of Object.getOwnPropertyNames(p)) {
        if (k === 'constructor') continue;
        const d = Object.getOwnPropertyDescriptor(p, k);
        if (!d || typeof d.value !== 'function' || !d.writable) continue;
        const f = d.value;
        p[k] = function curMapHook(...args) {
          if (this instanceof M && !buildingOwnMap && !kitMaps.has(this)) {
            kitMaps.add(this);
            const map = this;
            setTimeout(() => { try { setupMapKit(map); } catch (e) { console.warn('[orbit] map kit', e); } }, 0);
          }
          return f.apply(this, args);
        };
      }
    }
  };

  // ----- Run and keep layers -----
  // GEE runs a script in its JS-Interpreter, parsing it with the global acorn.parse. The run itself
  // arrives as "(function() { ///N@path\n  'use strict';\n  var exports = {};\n<imports>\n<editor text>
  // \n  return exports;\n})()". Every run's code is kept in its map's runs. A run that keeps layers gets the
  // earlier runs' code injected on the 'use strict' line, compacted to ONE line with escodegen: GEE maps
  // error lines from its own copy of the code, so no line may move. The earlier code runs inside a shim
  // that silences print, recentring (centerObject, setCenter, setZoom, setOptions) and Export.
  const RUN_HEAD = /^\(function\(\) \{ \/\/\/-?\d+@[^\n]*\n\s*'use strict';/;
  const KEEP_SHIM_HEAD = '(function(print,Map,Export){';
  const KEEP_SHIM_TAIL = '})(function(){},(function(){var m={};for(var k in Map)m[k]=Map[k];'
    + 'm.centerObject=m.setCenter=m.setZoom=m.setOptions=function(){};return m;})(),'
    + '(function(){var e={};for(var k in Export){e[k]={};for(var j in Export[k])e[k][j]=function(){};}return e;})());';
  // Maps: GEE has one google.maps.Map, so a "map" is virtual: a name, the runs whose layers it shows
  // (oldest first) and its view. Showing another map re-runs that map's scripts, silently.
  const MAPS = { list: [], active: 0, seq: 0 };
  const newMap = (name) => {
    MAPS.seq += 1;
    const m = { id: MAPS.seq, name: name || `Map ${MAPS.seq}`, runs: [], view: null };
    MAPS.list.push(m);
    return m;
  };
  const activeMap = () => {
    let m = MAPS.list.find((x) => x.id === MAPS.active);
    if (!m) { m = MAPS.list[0] || newMap(); MAPS.active = m.id; }
    return m;
  };
  // the next run that reaches GEE's parser: 'replace' (default), 'add' (keep the map's other
  // scripts) or 'render' (show the active map's scripts only, without the editor's code)
  let pending = { mode: 'replace', until: 0 };
  const editorText = () => {
    const el = document.querySelector('.editor-panel .ace_editor');
    const ed = el && el.env && el.env.editor;
    return ed ? ed.getValue() : null;
  };
  const runKey = () => {
    const tab = typeof activeTab === 'function' ? activeTab() : null;
    const label = scriptTitle().label;
    return { key: tab ? tab.id : label, label };
  };
  const injectRuns = (code, runs, parse) => {
    let inject;
    try {
      // try/catch: an earlier script's error must not stop the active one
      const src = runs.map((r) => `try{${KEEP_SHIM_HEAD}${r.code};${KEEP_SHIM_TAIL}}catch(e){}`).join('\n');
      inject = window.escodegen.generate(parse(src, { ecmaVersion: 5 }), { format: { compact: true } });
    } catch (e) {
      console.warn('[orbit] keep layers', e);
      return code;
    }
    return code.replace(/'use strict';/, () => `'use strict';${inject}`);
  };
  const onRunCode = (code, parse) => {
    const text = editorText();
    if (text == null || !code.includes(text)) return code; // a module loaded by require(), not the run
    const mode = Date.now() < pending.until ? pending.mode : 'replace';
    pending = { mode: 'replace', until: 0 };
    const m = activeMap();
    if (mode === 'render') {
      // the map's own scripts, without the editor's code (its imports stay declared, unused)
      const bare = text ? code.replace(text, () => '') : code;
      syncStackChip();
      return m.runs.length ? injectRuns(bare, m.runs, parse) : bare;
    }
    const { key, label } = runKey();
    const before = mode === 'add' ? m.runs.filter((r) => r.key !== key) : [];
    m.runs = [...before, { key, label, code }];
    syncStackChip();
    return before.length ? injectRuns(code, before, parse) : code;
  };
  const hookRunCapture = () => {
    const a = window.acorn;
    if (!a || typeof a.parse !== 'function' || a.parse.curOrbit || !window.escodegen) return;
    const parse = a.parse;
    const hooked = function curRunHook(code, opts, ...rest) {
      if (typeof code === 'string' && opts && 'sourceFile' in opts && RUN_HEAD.test(code)) {
        LAYER_REQS.length = 0; editRow = null; // the run's layers ask for their maps again, in the Layers list's order
        try { code = onRunCode(code, parse); } catch (e) { console.warn('[orbit] run hook', e); }
      }
      return parse.call(this, code, opts, ...rest);
    };
    hooked.curOrbit = true;
    a.parse = hooked;
  };
  // require() may load modules before GEE parses the script: the mode waits up to 20 s
  const startRun = (mode) => {
    pending = { mode, until: Date.now() + 20000 };
    clickOrig('run-button');
  };
  const runKeepingLayers = () => startRun('add');
  const saveView = (m) => {
    if (!kitMap) return;
    const c = kitMap.getCenter();
    if (c) m.view = { center: c.toJSON(), zoom: kitMap.getZoom() };
  };
  const restoreView = (m) => {
    if (!kitMap || !m.view) return;
    kitMap.setCenter(m.view.center);
    kitMap.setZoom(m.view.zoom);
  };
  const showMap = (id) => {
    const cur = activeMap();
    if (cur.id === id) return;
    saveView(cur);
    MAPS.active = id;
    const m = activeMap();
    restoreView(m);
    if (m.runs.length) startRun('render');
    else clickOrig('reset-button'); // an empty map: clear map, inspector and console
    syncStackChip();
  };
  const scriptName = (label) => label.replace(/\.js$/i, '');
  // Run: asks first when the map shows another script's layers (add, replace or new map)
  const requestRun = (anchor) => {
    const m = activeMap();
    const { key, label } = runKey();
    const others = m.runs.filter((r) => r.key !== key);
    if (!others.length) { startRun('replace'); return; }
    openRunPrompt(anchor, m, others, label);
  };
  const runInNewMap = (label) => {
    saveView(activeMap());
    const m = newMap(scriptName(label));
    MAPS.active = m.id;
    startRun('replace');
  };
  const openRunPrompt = (anchor, m, others, label) => {
    if (menuEl) { closeMenu(); return; }
    const box = document.createElement('div');
    box.className = 'cur-menu cur-run-prompt';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', `Run ${label}`);
    const h = document.createElement('p');
    h.className = 'cur-rp-title';
    h.textContent = `Run ${label}`;
    const note = document.createElement('p');
    note.className = 'cur-rp-note';
    const strong = document.createElement('span');
    strong.textContent = m.name;
    note.append(strong, ` shows layers from ${others.map((r) => r.label).join(', ')}.`);
    box.append(h, note);
    const opts = [
      { icon: 'layers-plus', title: `Add to ${m.name}`, text: 'Keep its layers and add these on top.', key: '↵', run: () => startRun('add') },
      { icon: 'rotate-ccw', title: `Replace layers in ${m.name}`, text: 'Clear the map, then add these.', key: 'R', run: () => startRun('replace') },
      { icon: 'map-plus', title: 'New map', text: `Open these in a new map; ${m.name} stays as it is.`, key: 'N', run: () => runInNewMap(label) },
    ];
    const buttons = opts.map((o) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cur-rp-option';
      b.style.setProperty('--i', `var(--cur-icon-${o.icon})`);
      const t = document.createElement('span');
      t.className = 'cur-rp-text';
      const t1 = document.createElement('span');
      t1.textContent = o.title;
      const t2 = document.createElement('span');
      t2.textContent = o.text;
      t.append(t1, t2);
      const k = document.createElement('kbd');
      k.textContent = o.key;
      b.append(t, k);
      b.addEventListener('click', (e) => { e.stopPropagation(); closeMenu(); o.run(); });
      box.appendChild(b);
      return b;
    });
    const foot = document.createElement('p');
    foot.className = 'cur-rp-foot';
    foot.textContent = `Shift-click Run or ${KEEP_HINT} adds without asking.`;
    box.appendChild(foot);
    box.addEventListener('keydown', (e) => {
      const i = buttons.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        buttons[(i + (e.key === 'ArrowDown' ? 1 : buttons.length - 1)) % buttons.length].focus();
      } else if (/^[rn]$/i.test(e.key) && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        buttons[e.key.toLowerCase() === 'r' ? 1 : 2].click();
      }
    });
    menuEl = box;
    document.body.appendChild(box);
    const r = anchor.getBoundingClientRect();
    box.style.top = `${Math.round(r.bottom + 6)}px`;
    box.style.left = `${Math.round(Math.max(8, Math.min(r.right - box.offsetWidth, window.innerWidth - box.offsetWidth - 8)))}px`;
    buttons[0].focus();
  };
  // Maps button (map kit): the maps by name; pick one to show it, rename or close on hover
  const openMapsMenu = (anchor) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
    const cur = activeMap();
    const box = document.createElement('div');
    box.className = 'cur-menu cur-maps-menu';
    box.setAttribute('role', 'menu');
    box.setAttribute('aria-label', 'Maps');
    const head = document.createElement('div');
    head.className = 'cur-menu-header';
    head.textContent = 'Maps';
    box.appendChild(head);
    for (const m of MAPS.list) {
      const row = document.createElement('div');
      row.className = 'cur-map-row';
      row.setAttribute('role', 'menuitemradio');
      row.setAttribute('aria-checked', String(m.id === cur.id));
      row.tabIndex = 0;
      const text = document.createElement('span');
      text.className = 'cur-map-text';
      const name = document.createElement('span');
      name.className = 'cur-map-name';
      name.textContent = m.name;
      const meta = document.createElement('span');
      meta.className = 'cur-map-meta';
      meta.textContent = m.runs.length ? m.runs.map((r) => r.label).join(', ') : 'Empty';
      text.append(name, meta);
      row.appendChild(text);
      const act = (icon, title, run) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.title = title;
        b.setAttribute('aria-label', title);
        b.style.setProperty('--i', `var(--cur-icon-${icon})`);
        b.addEventListener('click', (e) => { e.stopPropagation(); run(); });
        row.appendChild(b);
      };
      act('pencil', `Rename ${m.name}`, () => {
        const input = document.createElement('input');
        input.className = 'cur-map-rename';
        input.value = m.name;
        input.setAttribute('aria-label', 'Map name');
        name.replaceWith(input);
        input.focus();
        input.select();
        const done = (save) => {
          if (save && input.value.trim()) m.name = input.value.trim();
          closeMenu();
          syncStackChip();
        };
        input.addEventListener('keydown', (e) => {
          e.stopPropagation();
          if (e.key === 'Enter') done(true);
          if (e.key === 'Escape') done(false);
        });
        input.addEventListener('click', (e) => e.stopPropagation());
        input.addEventListener('blur', () => done(true));
      });
      if (MAPS.list.length > 1) {
        act('trash', `Close ${m.name}`, () => {
          const wasActive = m.id === activeMap().id;
          MAPS.list = MAPS.list.filter((x) => x !== m);
          closeMenu();
          if (wasActive) { MAPS.active = 0; showMapForce(activeMap()); } else syncStackChip();
        });
      }
      const pick = () => { closeMenu(); showMap(m.id); };
      row.addEventListener('click', pick);
      row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      box.appendChild(row);
    }
    const sep = document.createElement('div');
    sep.className = 'cur-menu-sep';
    box.appendChild(sep);
    const add = document.createElement('button');
    add.type = 'button';
    add.className = 'cur-menu-item cur-map-new';
    add.textContent = 'New map';
    add.addEventListener('click', (e) => { e.stopPropagation(); closeMenu(); const m = newMap(); showMap(m.id); });
    box.appendChild(add);
    menuEl = box;
    document.body.appendChild(box);
    const r = anchor.getBoundingClientRect();
    box.style.right = `${Math.round(window.innerWidth - r.left + 8)}px`;
    box.style.bottom = `${Math.max(6, Math.round(window.innerHeight - r.bottom))}px`;
    anchor.setAttribute('aria-expanded', 'true');
  };
  // after closing the active map: show whichever map is now active
  const showMapForce = (m) => {
    restoreView(m);
    if (m.runs.length) startRun('render');
    else clickOrig('reset-button');
    syncStackChip();
  };
  // Layers card: the map's name while there are several maps, else "2 scripts" while layers of
  // more than one script are on the map
  const syncStackChip = () => {
    const m = activeMap();
    const n = m.runs.length;
    const text = MAPS.list.length > 1 ? m.name : (n > 1 ? `${n} scripts` : '');
    for (const title of document.querySelectorAll('.gm-style .map-control-list.layer-list .title')) {
      let chip = title.querySelector(':scope > .cur-layers-stack');
      if (!text) { if (chip) chip.remove(); continue; }
      if (!chip) {
        chip = document.createElement('span');
        chip.className = 'cur-layers-stack';
        title.insertBefore(chip, title.querySelector(':scope > .cur-layers-toggle'));
      }
      if (chip.textContent !== text) chip.textContent = text;
      chip.title = n ? `${m.name}: ${m.runs.map((r) => r.label).join(', ')}` : `${m.name} is empty`;
    }
  };


  // ---------- charts (DS Chart and ChartNext) ----------
  // GEE draws ui.Chart with google.visualization classes: new LineChart(el).draw(data, options, state),
  // then listens to the chart's ready / select / error / statechange events and reads getSelection()
  // on select. Orbit wraps each class's draw:
  //  - ChartNext: when ECharts is there and the chart only uses what chartToEcharts can translate, the
  //    chart is drawn with ECharts, and the instance answers GEE's calls (getSelection, getImageURI,
  //    clearChart) and fires its events;
  //  - otherwise Google Charts draws it, with Orbit's defaults filled in where the script set none.
  // Every option the script (or GEE) set wins.
  const CHART_TYPES = ['LineChart', 'AreaChart', 'ColumnChart', 'BarChart', 'ScatterChart', 'ComboChart',
    'SteppedAreaChart', 'Histogram', 'PieChart', 'BubbleChart', 'CandlestickChart'];
  const CHARTS = new Set(); // drawn charts, redrawn when the theme changes
  const isPlain = (o) => o && typeof o === 'object' && !Array.isArray(o) && Object.getPrototypeOf(o) === Object.prototype;
  const deepClone = (o) => (Array.isArray(o) ? o.map(deepClone) : isPlain(o) ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deepClone(v)])) : o);
  const fillIn = (target, defs) => {
    for (const [k, v] of Object.entries(defs)) {
      if (target[k] === undefined) target[k] = isPlain(v) ? fillIn({}, v) : v;
      else if (isPlain(target[k]) && isPlain(v)) fillIn(target[k], v);
    }
    return target;
  };
  const reducedMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const chartTokens = () => {
    const cs = getComputedStyle(document.documentElement);
    const v = (n) => cs.getPropertyValue('--cur-' + n).trim();
    return {
      v, font: (v('font-ui').split(',')[0] || 'Arial').replace(/["']/g, '').trim(), fontStack: v('font-ui') || 'sans-serif',
      fg: v('fg'), muted: v('fg-muted'), subtle: v('fg-subtle'), border: v('border'), strong: v('border-strong'),
      bg: v('bg'), elev: v('bg-elev'), hair: v('hairline'),
      colors: Array.from({ length: 8 }, (_, i) => v('chart-' + (i + 1))).filter(Boolean),
    };
  };
  // ui.Chart's own default legend (top, aligned to the end) gives way to the DS's (top, start)
  const dropGeeLegend = (o) => {
    const lg = o.legend;
    if (isPlain(lg) && lg.position === 'top' && lg.alignment === 'end' && Object.keys(lg).length === 2) delete o.legend;
  };
  const legendPosOf = (o) => (o.legend === 'none' ? 'none' : (isPlain(o.legend) && o.legend.position) || (typeof o.legend === 'string' ? o.legend : 'top'));

  // ---- Google Charts: Orbit defaults (DS Chart, stage 1) ----
  const chartDefaults = (type, opts) => {
    const t = chartTokens();
    const text = { color: t.muted, fontSize: 11 };
    const axisTitle = { color: t.muted, fontSize: 11, italic: false };
    const legendPos = legendPosOf(opts);
    const d = {
      fontName: t.font, fontSize: 11,
      backgroundColor: 'transparent',
      titleTextStyle: { color: t.fg, fontSize: 13, bold: true },
      legend: { position: 'top', alignment: 'start', textStyle: { color: t.muted, fontSize: 12 } },
      colors: t.colors,
      tooltip: { isHtml: true },
    };
    if (!reducedMotion()) d.animation = { startup: true, duration: 300, easing: 'out' };
    if (type === 'PieChart') {
      return Object.assign(d, { pieHole: 0.6, pieSliceBorderColor: t.bg, pieSliceText: 'none',
        chartArea: { backgroundColor: 'transparent', left: 16, right: 16, top: opts.title ? 52 : 32, bottom: 16 } });
    }
    Object.assign(d, {
      chartArea: { backgroundColor: 'transparent', left: 48, right: 16,
        top: legendPos === 'top' ? (opts.title ? 52 : 32) : (opts.title ? 32 : 16), bottom: 36 },
      hAxis: { textStyle: text, titleTextStyle: axisTitle, baselineColor: 'transparent', slantedText: false, maxAlternation: 1 },
      vAxis: { textStyle: text, titleTextStyle: axisTitle, gridlines: { color: t.border, count: 5 },
        minorGridlines: { count: 0 }, baselineColor: t.strong, format: 'short' },
    });
    if (/^(Line|Area|Column|Bar|Combo|SteppedArea|Candlestick)Chart$|^Histogram$/.test(type)) {
      d.hAxis.gridlines = { color: 'transparent' };
      d.hAxis.minorGridlines = { count: 0 };
    } else {
      d.hAxis.gridlines = { color: t.border };
      d.hAxis.minorGridlines = { count: 0 };
    }
    if (/^(Line|Area|Combo|SteppedArea)Chart$/.test(type)) {
      Object.assign(d, { lineWidth: 2, pointSize: 0, focusTarget: 'category',
        crosshair: { trigger: 'both', orientation: 'vertical', color: t.subtle } });
    }
    if (/^(Area|SteppedArea)Chart$/.test(type)) d.areaOpacity = 0.12;
    if (/^(Column|Bar|Combo)Chart$/.test(type)) d.bar = { groupWidth: '76%' };
    if (type === 'Histogram') {
      Object.assign(d, { bar: { gap: 1 }, histogram: { hideBucketItems: true } });
      Object.assign(d.hAxis, { format: 'short', gridlines: { color: 'transparent', count: 8 } });
    }
    if (type === 'ScatterChart') Object.assign(d, { pointSize: 6, dataOpacity: 0.8 });
    return d;
  };
  // after a Google draw: round the legend's swatches and the tops of columns (Google draws plain rects)
  const roundChartMarks = (chart, el, colors) => {
    const svg = el && el.querySelector('svg');
    if (!svg) return;
    const fills = new Set((colors || []).map((c) => String(c).toLowerCase()));
    let top = 0;
    try { top = chart.getChartLayoutInterface().getChartAreaBoundingBox().top; } catch (e) { /* not a core chart */ }
    const bars = [];
    for (const r of svg.querySelectorAll('rect')) {
      const f = (r.getAttribute('fill') || '').toLowerCase();
      if (!fills.has(f)) continue;
      const x = +r.getAttribute('x'), y = +r.getAttribute('y'), w = +r.getAttribute('width'), h = +r.getAttribute('height');
      if (top && y + h <= top + 1 && w <= 24 && h <= 16) { // a legend marker: an 8px dot on the same centre
        r.setAttribute('x', x + w / 2 - 4); r.setAttribute('y', y + h / 2 - 4);
        r.setAttribute('width', 8); r.setAttribute('height', 8); r.setAttribute('rx', 4); r.setAttribute('ry', 4);
        continue;
      }
      if (w > 3 && h > 4) bars.push({ r, x, y, w, h });
    }
    if (!bars.length) return;
    // the baseline is where most bars end; bars above it get round tops, bars below it round bottoms
    const ends = new Map();
    for (const b of bars) { const k = Math.round(b.y + b.h); ends.set(k, (ends.get(k) || 0) + 1); }
    const base = [...ends.entries()].sort((a, b) => b[1] - a[1])[0][0];
    const vertical = bars.filter((b) => Math.abs(b.y + b.h - base) < 1.5 || Math.abs(b.y - base) < 1.5);
    if (vertical.length < bars.length / 2) return; // horizontal bars (BarChart): leave them square
    for (const { r, x, y, w, h } of vertical) {
      const rad = Math.min(2, w / 2, h / 2);
      const up = Math.abs(y + h - base) < 1.5;
      const d = up
        ? `M${x},${y + h}V${y + rad}Q${x},${y} ${x + rad},${y}H${x + w - rad}Q${x + w},${y} ${x + w},${y + rad}V${y + h}Z`
        : `M${x},${y}V${y + h - rad}Q${x},${y + h} ${x + rad},${y + h}H${x + w - rad}Q${x + w},${y + h} ${x + w},${y + h - rad}V${y}Z`;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      for (const a of r.attributes) if (!/^(x|y|width|height|rx|ry)$/.test(a.name)) p.setAttribute(a.name, a.value);
      p.setAttribute('d', d);
      r.replaceWith(p);
    }
  };
  // a Google chart with some series hidden from its legend: the values become null (the legend entry stays)
  const hideSeries = (gv, data, opts, hidden) => {
    if (!hidden.size || !gv.DataView || !data || typeof data.getNumberOfColumns !== 'function') return data;
    const t = chartTokens();
    const view = new gv.DataView(data);
    const cols = [];
    let s = -1;
    for (let c = 0; c < data.getNumberOfColumns(); c++) {
      const role = (data.getColumnRole && data.getColumnRole(c)) || '';
      if (c > 0 && !role) s++;
      if (c > 0 && !role && hidden.has(s)) {
        cols.push({ type: data.getColumnType(c), label: data.getColumnLabel(c), calc: () => null });
        opts.series = opts.series || {};
        opts.series[s] = Object.assign({}, opts.series[s], { color: t.subtle });
      } else cols.push(c);
    }
    view.setColumns(cols);
    return view;
  };

  // ---- ECharts (DS ChartNext, stage 2) ----
  const ECH_TYPES = new Set(['LineChart', 'AreaChart', 'ColumnChart', 'BarChart', 'ScatterChart', 'SteppedAreaChart', 'Histogram', 'PieChart']);
  const escHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const shortNum = (v) => {
    if (typeof v !== 'number' || !isFinite(v)) return String(v);
    const a = Math.abs(v);
    const f = (x, u) => +x.toFixed(x < 10 ? 1 : 0) + u;
    if (a >= 1e9) return f(v / 1e9, 'B');
    if (a >= 1e6) return f(v / 1e6, 'M');
    if (a >= 1e4) return f(v / 1e3, 'K');
    if (a >= 100) return String(Math.round(v));
    if (a === 0 || a >= 1) return String(+v.toFixed(2));
    return String(+v.toPrecision(2));
  };
  const fullNum = (v) => (typeof v === 'number' ? (Math.abs(v) >= 1e4 ? v.toLocaleString('en-US', { maximumFractionDigits: 2 }) : String(+v.toPrecision(6))) : String(v));
  const dashOf = (d) => (Array.isArray(d) && d.length ? d : undefined);
  const niceStep = (span, n) => {
    const raw = span / Math.max(1, n), p = Math.pow(10, Math.floor(Math.log10(raw)));
    return [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw) || raw;
  };
  const tipCard = (head, rows) => '<div class="cur-ech-tip">' + (head !== '' && head != null ? '<div class="cur-ech-tip__h">' + escHtml(head) + '</div>' : '') +
    rows.map((r) => '<div class="cur-ech-tip__r"><i style="background:' + escHtml(r.color) + '"></i><span>' + escHtml(r.name) + '</span><b>' + escHtml(r.value) + '</b></div>').join('') + '</div>';
  // the table GEE hands over, read through the DataTable API; null when Orbit can't draw it faithfully
  const readTable = (dt) => {
    if (!dt || typeof dt.getNumberOfColumns !== 'function') return null;
    const nc = dt.getNumberOfColumns(), nr = dt.getNumberOfRows();
    if (nc < 2) return null;
    const cols = [];
    for (let c = 0; c < nc; c++) {
      const role = (dt.getColumnRole && dt.getColumnRole(c)) || '';
      if (role && role !== 'domain' && role !== 'data') return null; // tooltips, intervals, annotations, styles
      cols.push({ c, type: dt.getColumnType(c), label: dt.getColumnLabel(c) || dt.getColumnId(c) || '' });
    }
    for (const col of cols.slice(1)) if (col.type !== 'number') return null;
    const rows = [];
    for (let r = 0; r < nr; r++) rows.push(cols.map(({ c }) => dt.getValue(r, c)));
    return { dom: cols[0], series: cols.slice(1), rows };
  };
  const chartToEcharts = (type, dt, o0) => {
    if (!ECH_TYPES.has(type)) return null;
    const o = o0 || {};
    if (o.trendlines && Object.keys(o.trendlines).length) return null;
    if (o.orientation === 'vertical' || o.isStacked === 'percent' || o.isStacked === 'relative') return null;
    const sOpt = (i) => (o.series && (o.series[i] || o.series[String(i)])) || {};
    const tab = readTable(dt);
    if (!tab) return null;
    for (let i = 0; i < tab.series.length; i++) {
      const so = sOpt(i);
      if (so.targetAxisIndex || so.type) return null; // two value axes, or mixed series types
    }
    const t = chartTokens();
    const H = o.hAxis || {}, V = o.vAxis || {};
    const colorOf = (i) => sOpt(i).color || (o.colors && o.colors[i]) || t.colors[i % t.colors.length];
    const legendPos = legendPosOf(o);
    const many = tab.rows.length > 200;
    const anim = !reducedMotion() && !(o.animation && o.animation.duration === 0);
    const textStyle = { fontFamily: t.fontStack, fontSize: 11, color: t.muted };
    const titleH = o.title ? 24 : 0;
    const legendTop = legendPos === 'top' ? 24 : 0;
    const base = {
      backgroundColor: 'transparent', animation: anim, animationDuration: 400, animationEasing: 'cubicOut',
      animationDurationUpdate: 300, textStyle,
      color: tab.series.map((_, i) => colorOf(i)),
      title: o.title ? { text: String(o.title), left: 0, top: 0, padding: 0,
        textStyle: { color: t.fg, fontSize: 13, fontWeight: 600, fontFamily: t.fontStack } } : undefined,
      legend: legendPos === 'none' ? { show: false } : {
        type: 'scroll', icon: 'circle', itemWidth: 8, itemHeight: 8, itemGap: 16,
        textStyle: { color: t.muted, fontSize: 12, fontFamily: t.fontStack }, inactiveColor: t.subtle,
        pageIconSize: 8, pageIconColor: t.muted, pageIconInactiveColor: t.subtle, pageTextStyle: { color: t.muted },
        ...(legendPos === 'right' ? { orient: 'vertical', right: 0, top: 'middle' }
          : legendPos === 'bottom' ? { left: 0, bottom: 0 }
          : legendPos === 'left' ? { orient: 'vertical', left: 0, top: 'middle' }
          : { left: 0, right: 32, top: titleH }),
      },
      tooltip: { confine: true, backgroundColor: t.elev, borderColor: t.hair, borderWidth: 1, padding: [8, 10],
        extraCssText: 'border-radius:8px;box-shadow:var(--cur-shadow);', textStyle: { color: t.fg } },
    };
    const grid = { left: 4, right: legendPos === 'right' ? 110 : 20, top: titleH + legendTop + 10, bottom: legendPos === 'bottom' ? 28 : 4, containLabel: true };
    const domName = (tab.dom.label && tab.series.length) ? tab.dom.label : '';
    const axisName = (txt, gap, vertical) => (txt ? { name: String(txt), nameLocation: 'middle', nameGap: gap,
      nameTextStyle: { color: t.muted, fontSize: 11, fontFamily: t.fontStack }, ...(vertical ? { nameRotate: 90 } : {}) } : {});
    const viewWin = (ax) => { const w = ax.viewWindow || {}; const r = {}; if (w.min != null) r.min = w.min instanceof Date ? +w.min : w.min; if (w.max != null) r.max = w.max instanceof Date ? +w.max : w.max; return r; };
    const valueAxis = (ax, vertical) => ({
      type: ax.logScale || ax.scaleType === 'log' ? 'log' : 'value', splitNumber: 4, scale: !(ax.viewWindow && ax.viewWindow.min != null) && type === 'ScatterChart',
      axisLabel: { color: t.muted, fontSize: 11, formatter: shortNum, hideOverlap: true },
      splitLine: { lineStyle: { color: t.border } }, axisLine: { show: false }, axisTick: { show: false },
      ...viewWin(ax), ...axisName(ax.title, vertical ? 40 : 26, vertical),
    });
    const domType = tab.dom.type;
    const timeDom = domType === 'date' || domType === 'datetime';
    const fmtDom = (x) => (x instanceof Date ? x.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', ...(domType === 'datetime' ? { hour: '2-digit', minute: '2-digit' } : {}) }) : typeof x === 'number' ? fullNum(x) : String(x == null ? '' : x));

    if (type === 'PieChart') {
      const data = tab.rows.map((r, i) => ({ name: fmtDom(r[0]), value: r[1], itemStyle: { color: (o.slices && o.slices[i] && o.slices[i].color) || (o.colors && o.colors[i]) || t.colors[i % t.colors.length] } }));
      const total = data.reduce((s, d) => s + (+d.value || 0), 0);
      const hole = o.pieHole != null ? o.pieHole : 0.6;
      const rightLegend = legendPos !== 'none' && legendPos !== 'bottom';
      const cx = rightLegend ? '36%' : '50%', cy = `calc(50% + ${titleH / 2}px)`;
      return Object.assign(base, {
        // each entry carries its share of the whole, in the code font
        legend: legendPos === 'none' ? { show: false } : Object.assign(base.legend, rightLegend ? { orient: 'vertical', left: 'auto', right: 0, top: 'middle' } : {}, {
          formatter: (n) => {
            const d = data.find((x) => x.name === n);
            const pct = d && total ? (100 * (+d.value || 0) / total) : null;
            return pct == null ? n : `{n|${n}}{p|${pct >= 10 ? Math.round(pct) : +pct.toFixed(1)}%}`;
          },
          textStyle: Object.assign({}, base.legend && base.legend.textStyle, { rich: {
            n: { color: t.muted, fontSize: 12, fontFamily: t.fontStack, padding: [0, 8, 0, 0] },
            p: { color: t.fg, fontSize: 12, fontFamily: t.v('font-code') || 'monospace' },
          } }),
        }),
        tooltip: Object.assign(base.tooltip, { trigger: 'item', formatter: (p) => tipCard(p.name, [{ color: p.color, name: (tab.series[0] && tab.series[0].label) || 'Value', value: fullNum(p.value) + '  ·  ' + p.percent + '%' }]) }),
        graphic: hole > 0 ? [{ type: 'group', left: cx, top: 'middle', bounding: 'raw', children: [
          { type: 'text', style: { text: Math.abs(total) >= 1e5 ? shortNum(total) : total.toLocaleString('en-US', { maximumFractionDigits: Math.abs(total) >= 100 ? 0 : 2 }), fill: t.fg, font: `600 14px ${t.fontStack}`, textAlign: 'center', textVerticalAlign: 'bottom' } },
          { type: 'text', top: 2, style: { text: 'total', fill: t.muted, font: `400 11px ${t.fontStack}`, textAlign: 'center', textVerticalAlign: 'top' } },
        ] }] : undefined,
        series: [{ type: 'pie', radius: [Math.round(hole * 82) + '%', '82%'], center: [cx, '50%'], data, label: { show: false }, labelLine: { show: false },
          itemStyle: { borderColor: t.bg, borderWidth: 1.5, borderRadius: 2 }, emphasis: { scale: true, scaleSize: 4 } }],
      });
    }

    if (type === 'Histogram') {
      const vals = [];
      for (const r of tab.rows) for (let i = 1; i < r.length; i++) if (typeof r[i] === 'number' && isFinite(r[i])) vals.push(r[i]);
      if (!vals.length) return null;
      const hs = o.histogram || {};
      let lo = Math.min(...vals), hi = Math.max(...vals);
      if (hs.minValue != null) lo = Math.min(lo, hs.minValue);
      if (hs.maxValue != null) hi = Math.max(hi, hs.maxValue);
      const size = hs.bucketSize || niceStep(hi - lo || 1, Math.min(40, Math.max(8, Math.round(Math.sqrt(vals.length)))));
      const start = Math.floor(lo / size) * size;
      const nb = Math.max(1, Math.ceil((hi - start) / size + 1e-9));
      const series = tab.series.map((s, i) => {
        const counts = new Array(nb).fill(0);
        for (const r of tab.rows) { const x = r[i + 1]; if (typeof x === 'number' && isFinite(x)) counts[Math.min(nb - 1, Math.floor((x - start) / size))]++; }
        return { name: s.label, type: 'bar', data: counts.map((n, b) => [start + (b + 0.5) * size, n]), barWidth: '96%', barGap: '0%',
          itemStyle: { borderRadius: [2, 2, 0, 0], color: colorOf(i) }, emphasis: { focus: 'series' } };
      });
      return Object.assign(base, { grid,
        legend: tab.series.length < 2 ? { show: false } : base.legend,
        tooltip: Object.assign(base.tooltip, { trigger: 'item', formatter: (p) => tipCard(shortNum(p.value[0] - size / 2) + ' – ' + shortNum(p.value[0] + size / 2), [{ color: p.color, name: p.seriesName || 'Count', value: fullNum(p.value[1]) }]) }),
        xAxis: { type: 'value', min: start, max: start + nb * size, interval: size * Math.max(1, Math.ceil(nb / 6)), axisLabel: { color: t.muted, fontSize: 11, formatter: shortNum, hideOverlap: true },
          splitLine: { show: false }, axisLine: { lineStyle: { color: t.strong } }, axisTick: { show: false }, ...axisName(H.title, 26) },
        yAxis: Object.assign(valueAxis(Object.assign({ title: 'Count' }, V), true), { minInterval: 1 }),
        series,
      });
    }

    const horizontal = type === 'BarChart';
    const scatter = type === 'ScatterChart';
    const bars = type === 'ColumnChart' || horizontal;
    const area = type === 'AreaChart' || type === 'SteppedAreaChart';
    const stacked = !!o.isStacked;
    const numDom = domType === 'number';
    // columns always on categories; so are stacked lines and areas (ECharts would stack a value domain's x too)
    // integer domains with few rows (years, for example) read best as categories: 1985, 1990… not 1985, 1990, 2000
    const intDom = numDom && tab.rows.length <= 200 && tab.rows.every((r) => Number.isInteger(r[0]));
    const catAxis = !scatter && (!timeDom && !numDom || bars || stacked || intDom);
    const domAxis = catAxis
      ? { type: 'category', data: tab.rows.map((r) => fmtDom(r[0])), boundaryGap: bars,
          axisLabel: { color: t.muted, fontSize: 11, hideOverlap: true }, axisLine: { lineStyle: { color: t.strong } }, axisTick: { show: false }, ...axisName(H.title || '', 26) }
      : { type: timeDom ? 'time' : 'value', scale: !timeDom, splitNumber: 5, ...(scatter ? {} : { min: 'dataMin', max: 'dataMax' }), axisLabel: { color: t.muted, fontSize: 11, hideOverlap: true, ...(timeDom ? {} : { formatter: shortNum }) },
          splitLine: { show: scatter, lineStyle: { color: t.border } }, axisLine: { show: !scatter, lineStyle: { color: t.strong } }, axisTick: { show: false },
          ...viewWin(H), ...axisName(H.title || (scatter ? domName : ''), 26) };
    const valAx = valueAxis(V, true);
    const lineW = (i) => { const so = sOpt(i); return so.lineWidth != null ? so.lineWidth : o.lineWidth != null ? o.lineWidth : 2; };
    const ptSize = (i) => { const so = sOpt(i); return so.pointSize != null ? so.pointSize : o.pointSize != null ? o.pointSize : scatter ? 6 : 0; };
    const lone = tab.series.length === 1;
    // bar.groupWidth (GEE sets 100% on its histograms) becomes the gap between categories
    const gw = o.bar && o.bar.groupWidth;
    const gwPct = typeof gw === 'string' && /%$/.test(gw) ? parseFloat(gw) : null;
    const catGap = gwPct != null && isFinite(gwPct) ? Math.max(0, Math.min(90, 100 - gwPct)) + '%' : '24%';
    const series = tab.series.map((s, i) => {
      const so = sOpt(i);
      const data = tab.rows.map((r, row) => {
        const y = r[i + 1];
        const x = r[0] instanceof Date ? +r[0] : r[0];
        return catAxis ? { value: y, row } : { value: [x, y], row };
      });
      const common = { name: s.label, data, emphasis: { focus: 'series' }, color: colorOf(i) };
      if (bars) return Object.assign(common, { type: 'bar', stack: stacked ? 'all' : undefined, barGap: '12%', barCategoryGap: catGap,
        itemStyle: { borderRadius: horizontal ? [0, 2, 2, 0] : [2, 2, 0, 0], opacity: o.dataOpacity != null ? o.dataOpacity : 1 } });
      if (scatter) return Object.assign(common, { type: 'scatter', symbolSize: ptSize(i) || 6, itemStyle: { opacity: o.dataOpacity != null ? o.dataOpacity : 0.8 }, emphasis: { focus: 'series', scale: 1.6 } });
      const pts = ptSize(i);
      const fill = area
        ? { opacity: o.areaOpacity != null ? o.areaOpacity : 0.28 }
        : lone && lineW(i) > 0 && !stacked ? { color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: colorOf(i) + '33' }, { offset: 1, color: colorOf(i) + '00' }] } } : undefined;
      return Object.assign(common, {
        type: 'line', stack: stacked || area && o.isStacked ? 'all' : undefined, step: type === 'SteppedAreaChart' ? 'end' : undefined,
        smooth: (so.curveType || o.curveType) === 'function' ? 0.35 : false, connectNulls: !!o.interpolateNulls,
        showSymbol: pts > 0, symbol: 'circle', symbolSize: pts > 0 ? pts : 6, sampling: many ? 'lttb' : undefined,
        lineStyle: { width: lineW(i), type: dashOf(so.lineDashStyle || o.lineDashStyle) }, areaStyle: fill,
      });
    });
    const axisTip = !scatter;
    const fmtVal = (v) => (Array.isArray(v) ? fullNum(v[1]) : fullNum(v));
    return Object.assign(base, {
      grid,
      tooltip: Object.assign(base.tooltip, axisTip ? {
        trigger: 'axis',
        axisPointer: bars ? { type: 'shadow', shadowStyle: { color: t.border, opacity: 0.5 } } : { type: 'line', lineStyle: { color: t.subtle, width: 1, type: 'solid' } },
        formatter: (ps) => {
          if (!ps.length) return '';
          const p0 = ps[0], row = p0.data && p0.data.row;
          const head = row != null ? fmtDom(tab.rows[row][0]) : p0.axisValueLabel;
          return tipCard(head, ps.map((p) => ({ color: p.color, name: p.seriesName, value: fmtVal(p.value) })));
        },
      } : { trigger: 'item', formatter: (p) => tipCard(p.seriesName, [{ color: p.color, name: domName || 'x', value: fullNum(p.value[0]) }, { color: p.color, name: (tab.series[p.seriesIndex] || {}).label || 'y', value: fullNum(p.value[1]) }]) }),
      xAxis: horizontal ? valAx : domAxis,
      yAxis: horizontal ? Object.assign(domAxis, { inverse: true }) : valAx,
      dataZoom: many && !horizontal ? [{ type: 'inside', xAxisIndex: 0, filterMode: scatter ? 'empty' : 'filter' }] : undefined,
      series,
    });
  };
  // the chart's container fills the ui.Chart card (GEE sizes the card: 200px, or the script's height),
  // unless the script fixed the chart's own width or height
  const fitChartBox = (el, o) => {
    const card = el.parentElement;
    const inCard = card && card.classList.contains('ui-chart');
    // GEE's resize handler passes the card's own outer size as width / height: that means "fill the card"
    if (inCard) {
      const near = (v, n) => typeof v === 'number' && n && Math.abs(v - n) <= 2;
      if (near(o.width, card.offsetWidth)) delete o.width;
      if (near(o.height, card.offsetHeight)) delete o.height;
    }
    // GEE's pop-out is a bare div: make it a labelled button that the keyboard reaches
    const pop = inCard && card.querySelector(':scope > .pop-out-icon');
    if (pop && !pop.hasAttribute('role')) {
      pop.setAttribute('role', 'button');
      pop.setAttribute('tabindex', '0');
      pop.setAttribute('aria-label', 'Expand chart');
      pop.title = 'Expand chart';
      pop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pop.click(); } });
    }
    const px = (v) => (typeof v === 'number' ? v + 'px' : String(v));
    el.style.width = o.width ? px(o.width) : '100%';
    if (!o.width) { el.style.flex = '1 1 auto'; el.style.minWidth = '0'; }
    el.style.height = o.height ? px(o.height) : inCard ? '100%' : '248px';
    if (inCard) el.style.alignSelf = 'stretch';
  };
  // the expanded chart's text scale: font sizes, legend marks and gaps, axis name gaps, point sizes,
  // line widths, the title and legend rows (grid / legend top) and the donut total's font
  const SCALE_KEYS = new Set(['fontSize', 'itemWidth', 'itemHeight', 'itemGap', 'nameGap', 'symbolSize']);
  const scaleOption = (o, k, key, parent) => {
    if (Array.isArray(o)) return o.map((x) => scaleOption(x, k, key, parent));
    if (o == null || typeof o !== 'object') {
      if (typeof o === 'number' && (SCALE_KEYS.has(key) || (key === 'top' && (parent === 'legend' || parent === 'grid'))
        || (key === 'width' && parent === 'lineStyle') || (key === 'right' && parent === 'grid'))) return Math.round(o * k * 10) / 10;
      if (typeof o === 'string' && key === 'font') return o.replace(/(\d+(?:\.\d+)?)px/, (m, n) => Math.round(n * k) + 'px');
      return o;
    }
    if (o instanceof Date || typeof o.colorStops !== 'undefined') return o;
    const r = {};
    for (const [kk, v] of Object.entries(o)) r[kk] = typeof v === 'function' ? v : scaleOption(v, k, kk, key);
    return r;
  };
  // draw a chart instance with ECharts; returns false when it can't
  const echartsDraw = (inst, type, data, options) => {
    const ec = window.echarts;
    const el = inst.getContainer && inst.getContainer();
    if (!ec || !el) return false;
    const o = deepClone(options || {});
    dropGeeLegend(o);
    fitChartBox(el, o);
    let opt;
    try { opt = chartToEcharts(type, data, o); } catch (e) { opt = null; }
    if (!opt) return false;
    if (inst.__orbitScale && inst.__orbitScale !== 1) opt = scaleOption(opt, inst.__orbitScale);
    const gv = google.visualization;
    if (!inst.__ec) {
      // GEE makes a new chart object for the same container when it redraws on a resize: the old
      // one's ECharts instance is disposed. Otherwise the container may hold Google's SVG: start clean.
      const prev = ec.getInstanceByDom(el);
      if (prev) {
        for (const c of CHARTS) if (c !== inst && c.__ec === prev) { c.__ec = null; CHARTS.delete(c); }
        prev.dispose();
      }
      el.textContent = '';
      el.classList.add('cur-ech');
      inst.__ec = ec.init(el, null, { renderer: 'svg', width: 'auto', height: 'auto' });
      inst.__ecSel = [];
      inst.getSelection = () => inst.__ecSel.slice();
      inst.setSelection = (s) => { inst.__ecSel = Array.isArray(s) ? s.slice() : []; };
      inst.getImageURI = () => inst.__ec.getDataURL({ type: 'png', pixelRatio: 2, backgroundColor: chartTokens().bg });
      inst.clearChart = () => { if (inst.__ec) { inst.__ec.dispose(); inst.__ec = null; } el.classList.remove('cur-ech'); CHARTS.delete(inst); };
      const select = (row, column) => {
        inst.__ecSel = row == null && column == null ? [] : [{ row, column }];
        if (gv.events) gv.events.trigger(inst, 'select', {});
      };
      // lines have no marks to click at rest: a click in the plot picks the nearest row, and the
      // series whose point there is nearest the pointer (what Google does with a focused category)
      inst.__ec.getZr().on('click', (e) => {
        const c = inst.__ec;
        if (!c) return;
        const opt = c.getOption();
        const ss = (opt.series || []).filter((x) => x.type === 'line');
        if (!ss.length || !c.containPixel('grid', [e.offsetX, e.offsetY])) return;
        let best = null;
        ss.forEach((sr) => {
          const si = opt.series.indexOf(sr);
          (sr.data || []).forEach((d, i) => {
            const v = d && d.value;
            if (v == null || (Array.isArray(v) && v[1] == null)) return;
            const px = c.convertToPixel({ seriesIndex: si }, Array.isArray(v) ? v : [i, v]);
            if (!px) return;
            const dist = Math.abs(px[0] - e.offsetX) * 4 + Math.abs(px[1] - e.offsetY);
            if (!best || dist < best.dist) best = { dist, row: d.row, column: si + 1 };
          });
        });
        if (best) select(best.row, best.column);
      });
      inst.__ec.on('click', (p) => {
        if (p.seriesType === 'line') return;
        const row = p.data && p.data.row != null ? p.data.row : (p.componentSubType === 'pie' ? p.dataIndex : null);
        const column = p.componentSubType === 'pie' ? null : (p.seriesIndex != null ? p.seriesIndex + 1 : null);
        select(row, column);
      });
      inst.__ec.on('legendselectchanged', (p) => {
        // like Google's legend click: a selection of the whole column (GEE reports the series' name)
        const i = (inst.__ecSeries || []).indexOf(p.name);
        inst.__ecSel = i < 0 ? [] : [{ row: null, column: i + 1 }];
        if (gv.events) gv.events.trigger(inst, 'select', {});
      });
      if (window.ResizeObserver) {
        // resized a frame later: resizing inside the observer's callback makes Chrome report a
        // "ResizeObserver loop" error, which GEE prints in the Console
        let raf = 0;
        const ro = new ResizeObserver(() => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => { if (inst.__ec && el.isConnected && el.clientWidth) inst.__ec.resize(); });
        });
        ro.observe(el);
      }
    }
    inst.__ecSeries = (opt.series || []).map((s) => s.name);
    inst.__ec.setOption(opt, true);
    inst.__ec.resize();
    CHARTS.add(inst);
    setTimeout(() => { if (gv.events) gv.events.trigger(inst, 'ready', {}); }, 0);
    return true;
  };

  const hookCharts = () => {
    const gv = window.google && google.visualization;
    if (!gv) return false;
    let n = 0;
    for (const type of CHART_TYPES) {
      const C = gv[type];
      if (!C || !C.prototype || typeof C.prototype.draw !== 'function') continue;
      if (C.prototype.draw.__orbit) { n++; continue; }
      const orig = C.prototype.draw;
      const wrapped = function (data, options, state) {
        const el = this.getContainer && this.getContainer();
        if (el && !this.__orbitModal) el.__orbitChart = this;
        this.__orbitType = type;
        this.__orbitArgs = [data, deepClone(options || {}), state];
        this.__orbitRender = () => {
          const [d0, o0, st] = this.__orbitArgs;
          if (echartsDraw(this, type, d0, o0)) return undefined;
          if (this.__ec) this.clearChart();
          let opts = o0, d = d0;
          try {
            opts = deepClone(o0);
            dropGeeLegend(opts);
            fillIn(opts, chartDefaults(type, opts));
            const k = this.__orbitScale || 1;
            if (k !== 1) {
              if (opts.fontSize == null) opts.fontSize = 12;
              const sz = (x) => { if (isPlain(x)) Object.keys(x).forEach((kk) => { if (kk === 'fontSize' && typeof x[kk] === 'number') x[kk] = Math.round(x[kk] * k); else sz(x[kk]); }); };
              sz(opts);
            }
            if (el) fitChartBox(el, opts);
            this.__orbitColors = opts.colors;
            d = hideSeries(gv, d0, opts, this.__orbitHidden || new Set());
            if (gv.events && !this.__orbitReady) {
              this.__orbitReady = true;
              const round = () => { try { roundChartMarks(this, el || (this.getContainer && this.getContainer()), this.__orbitColors); } catch (e) { /* leave it as drawn */ } };
              gv.events.addListener(this, 'ready', round);
              gv.events.addListener(this, 'animationfinish', round);
              // a click on a legend entry hides or shows that series (stage 1)
              gv.events.addListener(this, 'select', () => {
                if (this.__ec) return;
                const sel = (this.getSelection && this.getSelection()) || [];
                const s = sel[0];
                if (!s || s.row != null || s.column == null) return;
                const hid = this.__orbitHidden || (this.__orbitHidden = new Set());
                let idx = -1;
                for (let c = 1, k = -1; c <= s.column; c++) if (!((d0.getColumnRole && d0.getColumnRole(c)) || '')) { k++; if (c === s.column) idx = k; }
                if (idx < 0) return;
                if (hid.has(idx)) hid.delete(idx); else hid.add(idx);
                setTimeout(() => this.__orbitRender && this.__orbitRender(), 0);
              });
            }
          } catch (e) { opts = o0; d = d0; }
          CHARTS.add(this);
          return orig.call(this, d, opts, st);
        };
        // GEE draws into a container that is not rendered yet (detached, or in a widget still hidden).
        // Google Charts then measures text as nothing: it drops the vertical axis labels, and it caches
        // the bad legend widths, which hides legends for good. So such a chart is drawn as soon as its
        // container is rendered, and drawn again when its width changes (Google only; ECharts follows
        // its container by itself), unless the script fixed the chart's width.
        const width = () => Math.round(el.getBoundingClientRect().width);
        const shown = () => el.isConnected && el.getClientRects().length > 0;
        if (el && window.ResizeObserver && !this.__orbitRO) {
          let t = 0;
          this.__orbitRO = new ResizeObserver(() => {
            clearTimeout(t);
            t = setTimeout(() => {
              if (this.__ec || !shown() || this.__orbitWait || this.__orbitArgs[1].width) return;
              const w = width();
              if (!w || Math.abs(w - this.__orbitDrawnW) < 2) return;
              this.__orbitDrawnW = w;
              this.__orbitRender();
            }, 60);
          });
          this.__orbitRO.observe(el);
        }
        if (el && !shown()) {
          if (!this.__orbitWait) {
            const t0 = Date.now();
            const wait = () => {
              if (shown() || Date.now() - t0 > 30000) { this.__orbitWait = 0; this.__orbitRender(); if (shown()) this.__orbitDrawnW = width(); return; }
              this.__orbitWait = requestAnimationFrame(wait);
            };
            this.__orbitWait = requestAnimationFrame(wait);
          }
          return undefined;
        }
        if (el) setTimeout(() => { this.__orbitDrawnW = width(); }, 0);
        return this.__orbitRender();
      };
      wrapped.__orbit = true;
      C.prototype.draw = wrapped;
      n++;
    }
    return n > 0;
  };
  // ---------- the expanded chart: GEE's pop-out opens a new window; Orbit opens a modal instead
  const chartCsv = (dt) => {
    const q = (v) => {
      if (v == null) return '';
      const t = v instanceof Date ? v.toISOString() : String(v);
      return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
    };
    const nc = dt.getNumberOfColumns(), nr = dt.getNumberOfRows();
    const lines = [Array.from({ length: nc }, (_, c) => q(dt.getColumnLabel(c) || dt.getColumnId(c))).join(',')];
    for (let r = 0; r < nr; r++) lines.push(Array.from({ length: nc }, (_, c) => q(dt.getValue(r, c))).join(','));
    return lines.join('\n');
  };
  const saveAs = (name, href) => {
    const a = document.createElement('a');
    a.href = href; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    if (href.startsWith('blob:')) setTimeout(() => URL.revokeObjectURL(href), 4000);
  };
  const openChartModal = (src, opener) => {
    const gv = google.visualization;
    const C = gv[src.__orbitType];
    if (!C || !src.__orbitArgs) return false;
    const [data, o0, state] = src.__orbitArgs;
    const opts = deepClone(o0);
    const title = typeof opts.title === 'string' && opts.title.trim() ? opts.title.trim() : '';
    delete opts.title; delete opts.width;
    opts.height = '100%'; // fill the modal's body
    const isTable = src.__orbitType === 'Table';
    if (isTable) { opts.width = '100%'; opts.page = 'disable'; delete opts.pageSize; delete opts.startPage; }
    const name = (title || (isTable ? 'Table' : src.__orbitType.replace(/Chart$/, '') + ' chart'));
    const file = name.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_') || 'chart';
    const wrap = document.createElement('div');
    wrap.className = 'cur-chart-modal';
    wrap.innerHTML = `<div class="cur-cm-card" role="dialog" aria-modal="true"><div class="cur-cm-head"><h2></h2>`
      + `<span class="cur-cm-zico" title="Text size"></span><span class="cur-cm-zoom" role="group" aria-label="Text size">`
      + `<button type="button" data-z="-1" aria-label="Smaller text" title="Smaller text (−)"></button><button type="button" class="cur-cm-zv" data-z="0" title="Reset to 125% (0)"></button>`
      + `<button type="button" data-z="1" aria-label="Larger text" title="Larger text (+)"></button></span><span class="cur-cm-sep"></span>`
      + `<span class="cur-cm-over">Download</span><button type="button" data-f="csv">CSV</button><button type="button" data-f="svg">SVG</button><button type="button" data-f="png">PNG</button>`
      + `<span class="cur-cm-sep"></span><button type="button" class="cur-cm-close" aria-label="Close" title="Close (Esc)"></button></div>`
      + `<div class="cur-cm-body"><div class="cur-cm-plot"></div></div></div>`;
    wrap.querySelector('h2').textContent = name;
    wrap.querySelector('.cur-cm-card').setAttribute('aria-label', name);
    // a table downloads as CSV only, and its text size is a zoom on the plot (Table has no font options)
    if (isTable) { wrap.querySelectorAll('[data-f="svg"], [data-f="png"]').forEach((b) => b.remove()); wrap.classList.add('is-table'); }
    document.body.appendChild(wrap);
    const plot = wrap.querySelector('.cur-cm-plot');
    // text scale: opens at 125%, 75–200% in steps of 25, remembered
    const ZDEF = 1.25, ZMIN = 0.75, ZMAX = 2;
    let k = parseFloat(localStorage.getItem('orbit.chartScale'));
    if (!(k >= ZMIN && k <= ZMAX)) k = ZDEF;
    let chart = null;
    const zv = wrap.querySelector('.cur-cm-zv');
    const showZ = () => {
      zv.textContent = Math.round(k * 100) + '%';
      wrap.querySelector('[data-z="-1"]').disabled = k <= ZMIN + 1e-6;
      wrap.querySelector('[data-z="1"]').disabled = k >= ZMAX - 1e-6;
      plot.style.setProperty('--cur-chart-k', String(k));
      if (isTable) { plot.style.zoom = String(k); plot.style.height = `${100 / k}%`; }
    };
    const setZ = (nk) => {
      nk = Math.round(Math.min(ZMAX, Math.max(ZMIN, nk)) * 4) / 4;
      if (nk === k) return;
      k = nk;
      if (k === ZDEF) localStorage.removeItem('orbit.chartScale'); else localStorage.setItem('orbit.chartScale', String(k));
      showZ();
      if (chart && !isTable) { chart.__orbitScale = k; try { chart.__orbitRender ? chart.__orbitRender() : chart.draw(data, opts, state); } catch (e) { /* keep the drawing */ } }
    };
    wrap.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => {
      const d = +b.dataset.z;
      setZ(d === 0 ? ZDEF : k + d * 0.25);
    }));
    showZ();
    try {
      chart = new C(plot);
      chart.__orbitModal = true;
      chart.__orbitScale = k;
      chart.draw(data, opts, state);
    } catch (e) { /* leave the modal empty rather than break the page */ }
    const close = () => {
      document.removeEventListener('keydown', onKey, true);
      try { if (chart && chart.__ec) chart.clearChart(); } catch (e) { /* gone */ }
      if (chart) CHARTS.delete(chart);
      wrap.remove();
      if (opener && opener.isConnected) opener.focus();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA)$/.test((e.target && e.target.tagName) || '')) return;
      const d = e.key === '+' || e.key === '=' ? 1 : e.key === '-' || e.key === '_' ? -1 : e.key === '0' ? 0 : null;
      if (d == null) return;
      e.preventDefault(); e.stopPropagation();
      setZ(d === 0 ? ZDEF : k + d * 0.25);
    };
    document.addEventListener('keydown', onKey, true);
    wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) close(); });
    wrap.querySelector('.cur-cm-close').addEventListener('click', close);
    wrap.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.f;
      try {
        if (f === 'csv') {
          saveAs(file + '.csv', URL.createObjectURL(new Blob([chartCsv(data)], { type: 'text/csv;charset=utf-8' })));
        } else if (f === 'png') {
          const uri = chart.__ec ? chart.__ec.getDataURL({ type: 'png', pixelRatio: 2, backgroundColor: chartTokens().bg }) : chart.getImageURI();
          saveAs(file + '.png', uri);
        } else {
          let svg = chart.__ec && chart.__ec.renderToSVGString ? chart.__ec.renderToSVGString() : '';
          if (!svg) { const el = plot.querySelector('svg'); svg = el ? new XMLSerializer().serializeToString(el) : ''; }
          if (svg) saveAs(file + '.svg', URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })));
        }
      } catch (e) { /* nothing to save */ }
    }));
    wrap.querySelector('.cur-cm-close').focus();
    return true;
  };
  // Tables (ui.Chart of type Table = google.visualization.Table) are not drawn by Orbit, but they are chart
  // cards too: their draw is noted (data, options, container) so the expand button opens Orbit's modal,
  // and the card's head counts the rows. Table has no getContainer: the container is the instance's Element.
  const hookTable = () => {
    const gv = window.google && google.visualization;
    const C = gv && gv.Table;
    if (!C || !C.prototype || typeof C.prototype.draw !== 'function') return false;
    if (C.prototype.draw.__orbit) return true;
    const orig = C.prototype.draw;
    const wrapped = function (data, options, state) {
      if (!this.__orbitModal) {
        const el = this.__orbitEl || Object.values(this).find((v) => v instanceof HTMLElement);
        if (el) {
          this.__orbitEl = el;
          el.__orbitChart = this;
        }
      }
      this.__orbitType = 'Table';
      this.__orbitArgs = [data, deepClone(options || {}), state];
      const out = orig.call(this, data, options, state);
      const el = this.__orbitEl;
      const card = el && el.parentElement && el.parentElement.classList.contains('ui-chart') ? el.parentElement : null;
      if (card && !this.__orbitModal) {
        let head = card.querySelector(':scope > .cur-table-head');
        if (!head) { head = document.createElement('div'); head.className = 'cur-table-head'; card.insertBefore(head, el); }
        let n = null;
        try { n = data.getNumberOfRows(); } catch (e) { /* no count */ }
        head.textContent = n == null ? 'Table' : `Table · ${n} row${n === 1 ? '' : 's'}`;
      }
      return out;
    };
    wrapped.__orbit = true;
    C.prototype.draw = wrapped;
    return true;
  };
  // the pop-out's click is taken before GEE's own listener on the icon
  const hookChartPopOut = () => {
    if (hookChartPopOut.done) return;
    hookChartPopOut.done = true;
    document.addEventListener('click', (e) => {
      const pop = e.target instanceof Element && e.target.closest('.ui-chart > .pop-out-icon');
      if (!pop) return;
      const host = [...pop.parentElement.children].find((c) => c.__orbitChart);
      if (!host || !host.__orbitChart.__orbitArgs) return;
      if (openChartModal(host.__orbitChart, pop)) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
  };

  // the theme changed: redraw every chart on the page with the new tokens
  const redrawCharts = () => {
    for (const c of [...CHARTS]) {
      const el = c.getContainer && c.getContainer();
      if (!el || !el.isConnected) { CHARTS.delete(c); continue; }
      try { if (c.__orbitRender) c.__orbitRender(); } catch (e) { /* keep the old drawing */ }
    }
  };

  const start = () => {
    hookMaps();
    hookChartPopOut();
    { const t = setInterval(() => { if (hookCharts()) clearInterval(t); }, 1000); }
    { const t = setInterval(() => { if (hookTable()) clearInterval(t); }, 1000); }
    setInterval(hookRunCapture, 1000);
    setInterval(syncGeoBadges, 400);
    adopt(document, pageSheet);
    sweep(document);
    // Safety net: some components replace adoptedStyleSheets on re-render.
    setInterval(() => roots.forEach((ref) => {
      const root = ref.deref();
      if (root) adopt(root, shadowSheet); else roots.delete(ref);
    }), 2000);
    if (IS_TM) { initTaskManager(); return; }
    tuneAce();
    initLayout();
  };

  // Ace caches glyph metrics; after the font changes it must re-measure.
  // ----- Editor settings (Orbit menu > Editor settings…) -----
  // Font, size, line height, ligatures, indentation and display options of the code editor (Ace),
  // stored in localStorage (orbit.editor) and applied live: the panel floats over the editor with
  // no scrim. Size, line height and ligatures go through CSS variables on <html> (the Ace rules read
  // them); the font replaces --cur-font-editor; the rest are Ace options, set again on every new
  // session (GEE makes one per opened script).
  const EDITOR_KEY = 'orbit.editor';
  const EDITOR_FONTS = [
    ['system', 'Menlo (System)', null, null],
    ['jetbrains', 'JetBrains Mono', '"JetBrains Mono", monospace', null], // already loaded by CONFIG.webFonts
    ['fira', 'Fira Code', '"Fira Code", monospace', 'Fira+Code:wght@400;500'],
    ['source', 'Source Code Pro', '"Source Code Pro", monospace', 'Source+Code+Pro:ital,wght@0,400;0,500;1,400'],
    ['plex', 'IBM Plex Mono', '"IBM Plex Mono", monospace', 'IBM+Plex+Mono:ital,wght@0,400;0,500;1,400'],
    ['roboto', 'Roboto Mono', '"Roboto Mono", monospace', 'Roboto+Mono:ital,wght@0,400;0,500;1,400'],
    ['ubuntu', 'Ubuntu Mono', '"Ubuntu Mono", monospace', 'Ubuntu+Mono:ital,wght@0,400;0,700;1,400'],
    ['courier', 'Courier New', '"Courier New", Courier, monospace', null],
  ];
  const EDITOR_DEFAULTS = {
    font: 'system', size: 14, lineHeight: 1.6, ligatures: false,
    tabSize: 2, softTabs: true,
    wrap: false, lineNumbers: true, guides: true, activeLine: true, invisibles: false, brackets: true,
  };
  const editorPrefs = () => {
    let v = {};
    try { v = JSON.parse(localStorage.getItem(EDITOR_KEY) || '{}') || {}; } catch (_) { /* defaults */ }
    return { ...EDITOR_DEFAULTS, ...v };
  };
  const fontFamilyOf = (key) => {
    const f = EDITOR_FONTS.find((x) => x[0] === key);
    return f && f[2];
  };
  const loadedFonts = new Set();
  const loadEditorFont = (key) => {
    const f = EDITOR_FONTS.find((x) => x[0] === key);
    if (!f || !f[3] || loadedFonts.has(key)) return Promise.resolve();
    loadedFonts.add(key);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${f[3]}&display=swap`;
    document.head.appendChild(link);
    return new Promise((res) => {
      link.addEventListener('load', () => (document.fonts ? document.fonts.load(`14px ${f[2].split(',')[0]}`).then(res, res) : res()));
      link.addEventListener('error', res);
    });
  };
  const mainAce = () => {
    const el = document.querySelector('.editor-panel .ace_editor') || document.querySelector('.ace_editor');
    return el && (el.env && el.env.editor || (window.ace && window.ace.edit && window.ace.edit(el)));
  };
  const hookedEditors = new WeakSet();
  const applyEditorPrefs = () => {
    const p = editorPrefs();
    const root = document.documentElement.style;
    const fam = fontFamilyOf(p.font);
    if (fam) root.setProperty('--cur-font-editor', fam); else root.removeProperty('--cur-font-editor');
    root.setProperty('--cur-editor-size', `${p.size}px`);
    root.setProperty('--cur-editor-lh', `${Math.round(p.size * p.lineHeight)}px`);
    root.setProperty('--cur-editor-liga', p.ligatures ? 'contextual' : 'none');
    const ed = mainAce();
    if (!ed) return false;
    const session = () => {
      const s = ed.getSession();
      s.setTabSize(p.tabSize);
      s.setUseSoftTabs(p.softTabs);
      s.setUseWrapMode(p.wrap);
    };
    if (!hookedEditors.has(ed)) {
      hookedEditors.add(ed);
      ed.on('changeSession', () => setTimeout(() => { const q = editorPrefs(); const s = ed.getSession(); s.setTabSize(q.tabSize); s.setUseSoftTabs(q.softTabs); s.setUseWrapMode(q.wrap); }, 0));
    }
    session();
    ed.setOptions({
      fontSize: `${p.size}px`,
      fontFamily: getComputedStyle(ed.container).fontFamily,
      showLineNumbers: p.lineNumbers,
      displayIndentGuides: p.guides,
      highlightActiveLine: p.activeLine,
      highlightGutterLine: p.activeLine,
      showInvisibles: p.invisibles,
      behavioursEnabled: p.brackets,
    });
    if (ed.renderer.updateFontSize) ed.renderer.updateFontSize();
    ed.resize(true);
    return true;
  };
  const setEditorPref = (k, v) => {
    const p = editorPrefs();
    p[k] = v;
    const out = {};
    for (const key of Object.keys(EDITOR_DEFAULTS)) if (p[key] !== EDITOR_DEFAULTS[key]) out[key] = p[key];
    if (Object.keys(out).length) localStorage.setItem(EDITOR_KEY, JSON.stringify(out));
    else localStorage.removeItem(EDITOR_KEY);
    if (k === 'font') loadEditorFont(v).then(applyEditorPrefs);
    applyEditorPrefs();
  };
  // Ace caches glyph metrics: apply once Ace exists, and again when web fonts arrive
  // Ace measures itself only when told: resize it whenever its box changes (pane drags, layouts, the console)
  let aceObserved = null;
  const fitAce = () => {
    const el = document.querySelector('.editor-panel .ace_editor');
    if (!el || el === aceObserved || typeof ResizeObserver === 'undefined') return;
    aceObserved = el;
    let t = 0;
    new ResizeObserver(() => { cancelAnimationFrame(t); t = requestAnimationFrame(() => { const ed = mainAce(); if (ed) ed.resize(); }); }).observe(el);
  };
  const tuneAce = () => {
    const tryFit = (n) => { fitAce(); if (!aceObserved && n > 0) setTimeout(() => tryFit(n - 1), 1000); };
    tryFit(30);
    const tryIt = (n) => { if (!applyEditorPrefs() && n > 0) setTimeout(() => tryIt(n - 1), 1000); };
    loadEditorFont(editorPrefs().font).then(() => tryIt(0));
    tryIt(30);
    if (document.fonts) document.fonts.ready.then(() => tryIt(0));
  };

  let edPanel = null;
  const closeEditorSettings = () => {
    if (!edPanel) return;
    edPanel.remove();
    edPanel = null;
    document.removeEventListener('keydown', edPanelKey, true);
    document.removeEventListener('mousedown', edPanelOutside, true);
  };
  const edPanelKey = (e) => {
    if (e.key !== 'Escape' || !edPanel) return;
    if (edPanel.querySelector('.cur-ed-fontmenu')) { edPanel.querySelector('.cur-ed-fontmenu').remove(); e.stopPropagation(); return; }
    e.stopPropagation();
    closeEditorSettings();
  };
  const edPanelOutside = (e) => { if (edPanel && !edPanel.contains(e.target)) closeEditorSettings(); };
  const openEditorSettings = () => {
    if (edPanel) { closeEditorSettings(); return; }
    const p = editorPrefs();
    const panel = document.createElement('div');
    panel.className = 'cur-ed-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Editor settings');
    panel.innerHTML = '<div class="cur-ed-head"><span class="cur-ed-icon" aria-hidden="true"></span><h2>Editor</h2>'
      + '<button type="button" class="cur-ed-reset">Reset</button>'
      + '<button type="button" class="cur-ed-close" aria-label="Close" title="Close (Esc)"></button></div><div class="cur-ed-body"></div>';
    const body = panel.querySelector('.cur-ed-body');
    const section = (t) => { const h = document.createElement('div'); h.className = 'cur-ed-sec'; h.textContent = t; body.appendChild(h); };
    const row = (label, control) => {
      const r = document.createElement('div');
      r.className = 'cur-ed-row';
      const l = document.createElement('span');
      l.className = 'cur-ed-label';
      l.textContent = label;
      r.append(l, control);
      body.appendChild(r);
      return r;
    };
    const segmented = (key, options, fmt = String) => {
      const g = document.createElement('div');
      g.className = 'cur-ed-seg';
      g.setAttribute('role', 'radiogroup');
      for (const o of options) {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('role', 'radio');
        b.textContent = fmt(o);
        b.setAttribute('aria-checked', String(p[key] === o));
        b.addEventListener('click', () => {
          g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
          p[key] = o;
          setEditorPref(key, o);
        });
        g.appendChild(b);
      }
      return g;
    };
    const toggle = (key, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cur-ed-switch';
      b.setAttribute('role', 'switch');
      b.setAttribute('aria-checked', String(!!p[key]));
      b.setAttribute('aria-label', label);
      b.addEventListener('click', () => {
        const on = b.getAttribute('aria-checked') !== 'true';
        b.setAttribute('aria-checked', String(on));
        p[key] = on;
        setEditorPref(key, on);
      });
      return b;
    };
    // TEXT
    section('Text');
    const fontBtn = document.createElement('button');
    fontBtn.type = 'button';
    fontBtn.className = 'cur-ed-select';
    fontBtn.setAttribute('aria-haspopup', 'listbox');
    const fontLabel = () => {
      const f = EDITOR_FONTS.find((x) => x[0] === p.font) || EDITOR_FONTS[0];
      fontBtn.textContent = f[1];
      fontBtn.style.fontFamily = f[2] || CONFIG.editorFont;
    };
    fontLabel();
    fontBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = panel.querySelector('.cur-ed-fontmenu');
      if (open) { open.remove(); return; }
      const m = document.createElement('div');
      m.className = 'cur-menu cur-ed-fontmenu';
      m.setAttribute('role', 'listbox');
      for (const [key, name, fam, css] of EDITOR_FONTS) {
        if (css) loadEditorFont(key); // so each row shows its own font
        const it = document.createElement('div');
        it.className = 'cur-menu-item';
        it.setAttribute('role', 'option');
        it.setAttribute('aria-selected', String(key === p.font));
        if (key === p.font) it.style.setProperty('--cur-mi-icon', 'var(--cur-icon-check)');
        else it.classList.add('no-icon');
        it.innerHTML = '<span class="cur-mi-label"></span>';
        const lab = it.querySelector('.cur-mi-label');
        lab.textContent = name;
        lab.style.fontFamily = fam || CONFIG.editorFont;
        it.addEventListener('click', (ev) => {
          ev.stopPropagation();
          p.font = key;
          fontLabel();
          m.remove();
          setEditorPref('font', key);
        });
        m.appendChild(it);
      }
      const r = fontBtn.getBoundingClientRect(), pr = panel.getBoundingClientRect();
      m.style.top = `${Math.round(r.bottom - pr.top + 4)}px`;
      m.style.right = `${Math.round(pr.right - r.right)}px`;
      panel.appendChild(m);
    });
    row('Font', fontBtn);
    const step = document.createElement('div');
    step.className = 'cur-ed-step';
    step.innerHTML = '<button type="button" aria-label="Smaller" data-d="-1"></button><span class="cur-ed-val"></span><span class="cur-ed-unit">px</span><button type="button" aria-label="Larger" data-d="1"></button>';
    const val = step.querySelector('.cur-ed-val');
    val.textContent = p.size;
    step.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      p.size = Math.min(24, Math.max(10, p.size + Number(b.dataset.d)));
      val.textContent = p.size;
      setEditorPref('size', p.size);
    }));
    row('Size', step);
    row('Line height', segmented('lineHeight', [1.4, 1.6, 1.8, 2], (x) => x.toFixed(1)));
    row('Ligatures', toggle('ligatures', 'Ligatures'));
    // INDENTATION
    section('Indentation');
    row('Tab size', segmented('tabSize', [2, 4, 8]));
    row('Indent with', segmented('softTabs', [true, false], (x) => (x ? 'Spaces' : 'Tabs')));
    // DISPLAY
    section('Display');
    row('Word wrap', toggle('wrap', 'Word wrap'));
    row('Line numbers', toggle('lineNumbers', 'Line numbers'));
    row('Indent guides', toggle('guides', 'Indent guides'));
    row('Active line', toggle('activeLine', 'Highlight the active line'));
    row('Invisibles', toggle('invisibles', 'Show invisible characters'));
    row('Auto-close brackets', toggle('brackets', 'Auto-close brackets and quotes'));
    panel.querySelector('.cur-ed-close').addEventListener('click', closeEditorSettings);
    panel.querySelector('.cur-ed-reset').addEventListener('click', () => {
      localStorage.removeItem(EDITOR_KEY);
      applyEditorPrefs();
      closeEditorSettings();
      openEditorSettings();
    });
    panel.addEventListener('mousedown', (e) => { if (!e.target.closest('.cur-ed-fontmenu, .cur-ed-select')) { const m = panel.querySelector('.cur-ed-fontmenu'); if (m) m.remove(); } });
    // over the editor's top right
    const ed = document.querySelector('.editor-panel .ace_editor') || document.querySelector('.ace_editor');
    const r = ed ? ed.getBoundingClientRect() : { top: 80, right: window.innerWidth - 20 };
    panel.style.top = `${Math.max(48, Math.round(r.top + 8))}px`;
    panel.style.left = `${Math.max(56, Math.round(r.right - 340 - 16))}px`;
    document.body.appendChild(panel);
    edPanel = panel;
    document.addEventListener('keydown', edPanelKey, true);
    setTimeout(() => document.addEventListener('mousedown', edPanelOutside, true), 0);
  };

  // ---------------------------------------------------------------------------
  // Layout switcher: map below / above / right / left of the code area.
  //
  // The editor is three nested Closure goog.ui.SplitPane components laid out in px:
  //   outer (vertical):   [code group]  /  [map: .ui-root]
  //   code group (horiz): [scripts | editor]  |  [console]
  // GEE's build still exposes SplitPane#setOrientation, so the outer pane can be turned
  // horizontal natively. GEE's resize handler, however, always sizes the inner panes as
  // if the outer pane were vertical, so their (minified) setSize is wrapped to use the
  // real size of the container they live in. Dragging the dividers stays native.
  // ---------------------------------------------------------------------------
  // orientation: outer pane (code vs map). code: orientation of the code group
  // ([scripts | editor] vs console) — side by side the console docks under the editor,
  // like a code editor's bottom panel. splits: share given to the FIRST container of
  // [outer, code group, scripts|editor] when the user switches layout.
  const LAYOUTS = {
    'map-bottom': { orientation: 'vertical', code: 'horizontal', mapFirst: false, splits: [0.45, 0.74, 0.39], title: 'Map below the code' },
    'map-top': { orientation: 'vertical', code: 'horizontal', mapFirst: true, splits: [0.55, 0.74, 0.39], title: 'Map above the code' },
    'map-right': { orientation: 'horizontal', code: 'vertical', mapFirst: false, splits: [0.5, 0.68, 0.32], title: 'Map right of the code' },
    'map-left': { orientation: 'horizontal', code: 'vertical', mapFirst: true, splits: [0.5, 0.68, 0.32], title: 'Map left of the code' },
  };

  // Move a SplitPane divider through Closure's own drag code (synthetic mouse events), so
  // GEE lays everything out and remembers the size exactly as if the user had dragged it.
  // A drag that starts from a divider left outside its pane (stale sizes) lands short, so it
  // is repeated until the divider sits where it should.
  const moveDivider = (paneEl, fraction, vertical) => {
    for (let attempt = 0; attempt < 3; attempt++) {
      const handle = paneEl.querySelector(':scope > .goog-splitpane-handle');
      if (!handle) return;
      const box = paneEl.getBoundingClientRect();
      const h = handle.getBoundingClientRect();
      const target = vertical ? box.top + box.height * fraction : box.left + box.width * fraction;
      if (Math.abs((vertical ? h.top : h.left) - target) < 4) return;
      dragHandle(handle, h, target, vertical);
    }
  };
  const dragHandle = (handle, h, target, vertical) => {
    const from = { clientX: h.left + h.width / 2, clientY: h.top + h.height / 2 };
    const to = vertical
      ? { clientX: from.clientX, clientY: target + h.height / 2 }
      : { clientX: target + h.width / 2, clientY: from.clientY };
    // goog.fx.Dragger reads screenX/Y as well as clientX/Y, so both must agree.
    const fire = (target, type, at) => target.dispatchEvent(new MouseEvent(type, {
      bubbles: true, cancelable: true, view: window, button: 0, buttons: type === 'mouseup' ? 0 : 1,
      ...at, screenX: at.clientX, screenY: at.clientY,
    }));
    fire(handle, 'mousedown', from);
    fire(document, 'mousemove', { clientX: (from.clientX + to.clientX) / 2, clientY: (from.clientY + to.clientY) / 2 });
    fire(document, 'mousemove', to);
    fire(document, 'mouseup', to);
  };
  const LAYOUT_KEY = 'orbit.layout';
  let currentLayout = 'map-bottom';

  // Find the SplitPane component through the Closure listeners on its handle.
  const splitPaneOf = (el) => {
    const handle = el && el.querySelector(':scope > .goog-splitpane-handle');
    if (!handle) return null;
    const seen = new Set();
    const search = (obj, depth) => {
      if (!obj || typeof obj !== 'object' || seen.has(obj) || depth > 4 || obj instanceof Node || obj === window) return null;
      seen.add(obj);
      if (typeof obj.setOrientation === 'function') return obj;
      for (const v of Object.values(obj)) {
        const found = search(v, depth + 1);
        if (found) return found;
      }
      return null;
    };
    for (const key of Object.keys(handle)) {
      if (key.startsWith('closure_lm_')) {
        const found = search(handle[key], 0);
        if (found) return found;
      }
    }
    return null;
  };

  // SplitPane#setSize is minified; decorateInternal calls it as this.X(new Size(a.width, a.height)).
  const setSizeNameOf = (pane) => {
    for (let p = Object.getPrototypeOf(pane); p && p !== Object.prototype; p = Object.getPrototypeOf(p)) {
      for (const name of Object.getOwnPropertyNames(p)) {
        const fn = p[name];
        const m = typeof fn === 'function' && /this\.(\w+)\(new \w+\(\w\.width,\s*\w\.height\)\)/.exec(fn.toString());
        if (m && typeof pane[m[1]] === 'function') return m[1];
      }
    }
    return null;
  };

  // GEE also passes the first pane's size (px) it computed for the default layout; when the
  // pane is turned (rotated), that size is meaningless, so the pane keeps its own instead.
  const fitToContainer = (el, rotated = () => false) => {
    const pane = splitPaneOf(el);
    const name = pane && setSizeNameOf(pane);
    if (!name || pane.__curFitted) return !!(pane && pane.__curFitted);
    const original = pane[name];
    pane[name] = function (size, ...rest) {
      const box = el.parentElement;
      // GEE sizes this pane from the viewport; the real box differs once the layout or the rail changes it.
      if (size && box && box.clientWidth && box.clientHeight) {
        size = new size.constructor(box.clientWidth, box.clientHeight);
      }
      return rotated() ? original.call(this, size) : original.call(this, size, ...rest);
    };
    pane.__curFitted = true;
    return true;
  };

  const codeRotated = () => LAYOUTS[currentLayout].code !== 'horizontal';

  const layoutParts = () => {
    const outerEl = document.querySelector('#main > .goog-splitpane');
    if (!outerEl) return null;
    const first = outerEl.querySelector(':scope > .goog-splitpane-first-container');
    const second = outerEl.querySelector(':scope > .goog-splitpane-second-container');
    const code = outerEl.querySelector(':scope > div > .goog-splitpane');
    const map = outerEl.querySelector(':scope > div > .ui-root');
    const outer = splitPaneOf(outerEl);
    if (!first || !second || !code || !map || !outer) return null;
    const nested = code.querySelector(':scope > .goog-splitpane-first-container > .goog-splitpane');
    return { outerEl, outer, first, second, code, codePane: splitPaneOf(code), nested, map };
  };

  const applyLayout = (mode, { resetSplit = false } = {}) => {
    const parts = layoutParts();
    const layout = LAYOUTS[mode];
    if (!parts || !layout) return false;
    if (!fitToContainer(parts.code, codeRotated) || (parts.nested && !fitToContainer(parts.nested))) return false;
    currentLayout = mode;
    const [a, b] = layout.mapFirst ? [parts.map, parts.code] : [parts.code, parts.map];
    if (a.parentElement !== parts.first) parts.first.appendChild(a);
    if (b.parentElement !== parts.second) parts.second.appendChild(b);
    parts.outer.setOrientation(layout.orientation);
    if (parts.codePane) parts.codePane.setOrientation(layout.code);
    document.documentElement.dataset.curLayout = mode;
    try { localStorage.setItem(LAYOUT_KEY, mode); } catch (_) { /* private mode */ }
    // Let GEE run its own layout pass (outer pane, then the wrapped inner panes).
    window.dispatchEvent(new Event('resize'));
    const tick = () => new Promise((r) => setTimeout(r, 60));
    // A pane squeezed below this (e.g. sizes GEE remembered from another layout) gets reset.
    const MIN_PANE = 140;
    const squeezed = (el, orientation) => {
      if (!el) return false;
      const axis = orientation === 'vertical' ? 'height' : 'width';
      return [...el.querySelectorAll(':scope > .goog-splitpane-first-container, :scope > .goog-splitpane-second-container')]
        .some((c) => c.getBoundingClientRect()[axis] < MIN_PANE);
    };
    (async () => {
      await tick();
      resetSplit = resetSplit || squeezed(parts.outerEl, layout.orientation)
        || squeezed(parts.code, layout.code) || squeezed(parts.nested, 'horizontal');
      if (resetSplit) {
        // outer, then code group, then scripts|editor: each needs the previous layout pass
        const panes = [[parts.outerEl, layout.orientation], [parts.code, layout.code], [parts.nested, 'horizontal']];
        for (let i = 0; i < panes.length; i++) {
          const [el, orientation] = panes[i];
          if (!el) continue;
          moveDivider(el, layout.splits[i], orientation === 'vertical');
          window.dispatchEvent(new Event('resize'));
          await tick();
        }
      }
      relayout();
      window.dispatchEvent(new Event('resize'));
      const el = document.querySelector('.ace_editor');
      const ed = el && el.env && el.env.editor;
      if (ed) ed.resize(true);
    })();
    document.querySelectorAll('#cur-layout-switch button').forEach((btn) =>
      btn.setAttribute('aria-pressed', String(btn.dataset.mode === mode)));
    return true;
  };

  const initLayout = () => {
    let saved = 'map-bottom';
    try { saved = localStorage.getItem(LAYOUT_KEY) || saved; } catch (_) { /* ignore */ }
    let tries = 120; // GEE builds its panes asynchronously: wait up to ~60 s
    const attempt = () => {
      const parts = layoutParts();
      const head = document.querySelector('#head');
      const userBox = head && head.querySelector('user-box');
      if (!parts || !userBox || !fitToContainer(parts.code, codeRotated)) {
        if (--tries > 0) setTimeout(attempt, 500);
        return;
      }
      if (!document.getElementById('cur-layout-switch')) {
        const bar = document.createElement('div');
        bar.id = 'cur-layout-switch';
        bar.setAttribute('role', 'group');
        bar.setAttribute('aria-label', 'Map position');
        for (const [mode, { title }] of Object.entries(LAYOUTS)) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.dataset.mode = mode;
          btn.title = title;
          btn.setAttribute('aria-label', title);
          btn.setAttribute('aria-pressed', 'false');
          btn.addEventListener('click', () => applyLayout(mode, { resetSplit: mode !== currentLayout }));
          bar.appendChild(btn);
        }
        head.insertBefore(bar, userBox);
      }
      applyLayout(LAYOUTS[saved] ? saved : 'map-bottom');
      initWorkbench();
    };
    attempt();
  };

  // ---------------------------------------------------------------------------
  // Activity rail (left) and editor tabs.
  //
  // The rail is a proxy: its buttons click the original Scripts/Docs/Assets/AI and
  // Inspector/Console/Tasks/Ask tabs (whose strips are then hidden) and mirror their state.
  // The outer SplitPane is narrowed by the rail width through its wrapped setSize.
  //
  // Editor tabs: GEE has one editor and one "current script". A tab remembers a script's
  // tree path (repo + folders + file) and, while it is in the background, its unsaved text.
  // Switching opens the script through GEE's own tree (so Save/Run/Get Link keep working on
  // the active tab), answers GEE's "abandon changes?" prompt (the text is already stashed),
  // and puts the stashed text back. "New Script" tabs go through Reset > Clear script.
  // ---------------------------------------------------------------------------
  const RAIL_ICONS = {
    scripts: 'files', docs: 'book-open', assets: 'database', ai: 'sparkles',
    inspector: 'scan-search', console: 'terminal', tasks: 'list-checks', ask: 'messages-square',
  };
  const TABS_KEY = 'orbit.tabs';
  const NEW_LABEL = 'New Script';
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const waitFor = async (fn, ms = 4000) => {
    for (const end = Date.now() + ms; ;) {
      const v = fn();
      if (v || Date.now() > end) return v;
      await sleep(100);
    }
  };
  const aceEditor = () => {
    const el = document.querySelector('.editor-panel .ace_editor') || document.querySelector('.ace_editor');
    return el && el.env && el.env.editor;
  };
  // GEE only re-lays out on a real viewport change (a synthetic resize event is ignored), so
  // the outer SplitPane's setSize is called directly; it cascades to the inner panes. The
  // goog.math.Size class comes from the Dragger's limits Rect (its getSize keeps its name).
  let SizeCtor = null;
  const sizeCtorOf = (pane) => {
    if (SizeCtor) return SizeCtor;
    for (const v of Object.values(pane)) {
      if (!v || typeof v !== 'object' || v instanceof Node) continue;
      for (const r of Object.values(v)) {
        if (r && typeof r === 'object' && 'left' in r && 'width' in r && typeof r.getSize === 'function') {
          SizeCtor = r.getSize().constructor;
          return SizeCtor;
        }
      }
    }
    return null;
  };
  const relayout = () => {
    const outerEl = document.querySelector('#main > .goog-splitpane');
    const pane = outerEl && splitPaneOf(outerEl);
    const name = pane && setSizeNameOf(pane);
    const Size = pane && sizeCtorOf(pane);
    if (!name || !Size) return false;
    // #main fills the window below the title bar; GEE's own height assumed its 61px bar
    const top = outerEl.parentElement.getBoundingClientRect().top;
    const height = Math.max(200, Math.round(window.innerHeight - top)) || parseFloat(outerEl.style.height) || outerEl.clientHeight;
    pane[name](new Size(outerEl.parentElement.clientWidth, height));
    // the outer pane sizes its children's elements but not their own layout: do the inner panes too
    const code = outerEl.querySelector(':scope > div > .goog-splitpane');
    const nested = code && code.querySelector(':scope > .goog-splitpane-first-container > .goog-splitpane');
    for (const el of [code, nested]) {
      const p = el && splitPaneOf(el);
      const n = p && setSizeNameOf(p);
      const box = el && el.parentElement;
      if (n && box) p[n](new Size(box.clientWidth, box.clientHeight));
    }
    return true;
  };
  const resizeAll = () => {
    relayout();
    window.dispatchEvent(new Event('resize'));
    setTimeout(() => { const ed = aceEditor(); if (ed) ed.resize(true); }, 60);
  };
  // Closure/Polymer widgets want the full pointer sequence, not just click().
  const press = (el, types = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    const at = { bubbles: true, cancelable: true, composed: true, view: window, button: 0,
      clientX: r.left + Math.min(8, r.width / 2), clientY: r.top + r.height / 2 };
    for (const type of types) {
      el.dispatchEvent(type.startsWith('pointer') ? new PointerEvent(type, at) : new MouseEvent(type, at));
    }
  };

  // ----- outer pane narrowed by the rail -----
  const fitOuter = (outerEl) => {
    const pane = splitPaneOf(outerEl);
    const name = pane && setSizeNameOf(pane);
    if (!name) return false;
    if (pane.__curOuter) return true;
    const original = pane[name];
    pane[name] = function (size, ...rest) {
      const main = outerEl.parentElement;
      if (size && main && main.clientWidth && document.documentElement.classList.contains('cur-rail')) {
        // and the height left below the 40px title bar (GEE computes it for its own 61px one)
        const height = Math.round(window.innerHeight - main.getBoundingClientRect().top);
        size = new size.constructor(main.clientWidth, height > 200 ? height : size.height);
      }
      return original.call(this, size, ...rest);
    };
    pane.__curOuter = true;
    return true;
  };

  // ----- rail -----
  let panels = { side: null, panel: null };
  let railSig = '';
  const tabButtons = (tp) => (tp && tp.shadowRoot ? [...tp.shadowRoot.querySelectorAll('.header > button')] : []);
  const tabLabel = (btn) => [...btn.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim()
    || btn.textContent.trim();
  const findPanels = () => {
    const parts = layoutParts();
    if (!parts || !parts.nested) return null;
    const sideBox = parts.nested.querySelector(':scope > .goog-splitpane-first-container');
    const panelBox = parts.code.querySelector(':scope > .goog-splitpane-second-container');
    const all = [...document.querySelectorAll('ee-tab-panel')];
    const side = all.find((tp) => sideBox && sideBox.contains(tp));
    const panel = all.find((tp) => panelBox && panelBox.contains(tp));
    return side && panel && tabButtons(side).length && tabButtons(panel).length ? { side, panel } : null;
  };
  const sideContainer = () => {
    const parts = layoutParts();
    return parts && parts.nested && parts.nested.querySelector(':scope > .goog-splitpane-first-container');
  };
  const sideCollapsed = () => { const c = sideContainer(); return !!c && c.getBoundingClientRect().width < 4; };
  // SplitPane's own double-click on the divider snaps the first pane closed and back open.
  const toggleSide = () => {
    const parts = layoutParts();
    const handle = parts && parts.nested && parts.nested.querySelector(':scope > .goog-splitpane-handle');
    if (handle) handle.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    setTimeout(() => { const ed = aceEditor(); if (ed) ed.resize(true); updateRail(); }, 60);
  };

  // ----- account: GEE's user-box (help, feedback, project/avatar menus) driven from the rail -----
  const geeUser = () => {
    const sr = document.querySelector('user-box') && document.querySelector('user-box').shadowRoot;
    const mbs = sr ? [...sr.querySelectorAll('ee-menu-button')] : [];
    const listOf = (m) => (m && m.shadowRoot ? m.shadowRoot.querySelector('paper-listbox') : null);
    const project = listOf(mbs.find((m) => m.classList.contains('project')));
    const headers = project ? [...project.querySelectorAll('paper-item.header')].map((p) => p.textContent.trim()) : [];
    const img = sr && sr.querySelector('img.user-picture');
    const pid = sr && sr.querySelector('.project-id');
    return {
      help: listOf(mbs.find((m) => m.querySelector('ee-icon.help-icon'))),
      feedback: listOf(mbs.find((m) => m.querySelector('ee-icon.feedback-icon'))),
      project,
      email: headers.find((t) => t.includes('@')) || '',
      projectId: (pid && pid.textContent.trim()) || headers.find((t) => !t.includes('@')) || '',
      picture: (img && img.src) || '',
    };
  };
  // Run one of GEE's menu items (looked up by its text when clicked; Lit may have re-rendered).
  const clickGee = (which, re) => {
    const list = geeUser()[which];
    const item = list && [...list.querySelectorAll('paper-item')].find((p) => re.test(p.textContent.trim()));
    if (item) item.click();
  };
  const escapeRe = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // A GEE listbox as menu entries: disabled rows become section headers, dividers separators.
  const menuFromList = (which) => {
    const list = geeUser()[which];
    const out = [];
    if (!list) return out;
    for (const p of list.querySelectorAll('paper-item')) {
      const t = p.textContent.trim();
      if (p.hasAttribute('disabled') || p.classList.contains('header')) out.push({ header: t });
      else out.push({ label: t, run: () => clickGee(which, new RegExp(`^${escapeRe(t)}$`)) });
      if (p.classList.contains('divider')) out.push('-');
    }
    while (out[out.length - 1] === '-') out.pop();
    return out;
  };
  const avatarNode = (u) => {
    if (u.picture) { const i = document.createElement('img'); i.src = u.picture; i.alt = ''; i.referrerPolicy = 'no-referrer'; return i; }
    const d = document.createElement('span'); // no picture: a person icon (CSS) on a neutral disc
    d.className = 'cur-rail-initial';
    return d;
  };
  // the Task Manager page has no user-box: its header's account menu (picture, email; Switch Account)
  const tmUser = () => {
    const app = document.querySelector('ee-task-manager-app');
    const sr = app && app.shadowRoot;
    const hs = sr && sr.querySelector('ee-header') && sr.querySelector('ee-header').shadowRoot;
    const img = hs && hs.querySelector('img.user-picture');
    return { email: (img && img.alt) || '', picture: (img && img.src) || '', projectId: sr ? ((sr.querySelector('.project b') || {}).textContent || '').trim() : '', menu: hs && hs.querySelector('ee-menu-button.account') };
  };
  const tmAccountItem = (re) => {
    const mb = tmUser().menu;
    const all = [];
    const walk = (r) => { for (const e of r.querySelectorAll('*')) { if (e.tagName === 'PAPER-ITEM') all.push(e); if (e.shadowRoot) walk(e.shadowRoot); } };
    if (mb) { walk(mb); if (mb.shadowRoot) walk(mb.shadowRoot); }
    return all.find((p) => re.test(p.textContent.trim()));
  };
  const accountMenu = () => {
    const u = IS_TM ? tmUser() : geeUser();
    const card = () => {
      const c = document.createElement('div');
      c.className = 'cur-account-card';
      const who = document.createElement('div');
      who.className = 'cur-account-who';
      who.innerHTML = '<span class="cur-account-email"></span><span class="cur-account-sub"></span>';
      who.firstChild.textContent = u.email || 'Signed in';
      who.lastChild.textContent = u.projectId || 'No Cloud project';
      who.title = u.projectId ? `${u.email}\nCloud project: ${u.projectId}` : u.email;
      c.append(avatarNode(u), who);
      return c;
    };
    if (IS_TM) {
      // the project lives here, as in the Code Editor: Change project opens GEE's Choose Project
      return [{ node: card }, '-',
        { label: 'Change project', icon: 'repeat', run: () => { const sr = document.querySelector('ee-task-manager-app').shadowRoot; const b = sr && sr.querySelector('.project ee-button'); if (b) b.click(); } },
        { label: 'Switch account', icon: 'user', run: () => { const it = tmAccountItem(/^Switch Account/i); if (it) it.click(); } }];
    }
    return [
      { node: card },
      '-',
      { label: 'Project info', icon: 'info', run: () => clickGee('project', /^Project Info/i) },
      { label: 'Change project', icon: 'repeat', run: () => clickGee('project', /^Change Cloud Project/i) },
      { label: 'Register a new project', icon: 'badge-plus', run: () => clickGee('project', /^Register/i) },
      '-',
      { label: 'Help', icon: 'help', sub: menuFromList('help') },
      { label: 'Feedback', icon: 'message', sub: menuFromList('feedback') },
      '-',
      { label: 'Sign out', icon: 'log-out', danger: true, run: () => clickGee('project', /^Sign out/i) },
    ];
  };
  const openAccountMenu = (anchor) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
    menuEl = buildMenu(accountMenu());
    menuEl.classList.add('cur-account-menu', 'cur-menu-right');
    document.body.appendChild(menuEl);
    const r = anchor.getBoundingClientRect();
    menuEl.style.left = `${Math.round(r.right + 10)}px`;
    menuEl.style.bottom = `${Math.max(6, Math.round(window.innerHeight - r.bottom))}px`;
    anchor.setAttribute('aria-expanded', 'true');
  };
  const accountButton = () => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cur-rail-account';
    b.setAttribute('aria-label', 'Account');
    b.setAttribute('aria-haspopup', 'menu');
    b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<span class="cur-rail-tip"></span>';
    b.addEventListener('click', (e) => { e.stopPropagation(); openAccountMenu(b); });
    refreshAccount(b);
    return b;
  };
  const refreshAccount = (btn = document.querySelector('.cur-rail-account')) => {
    if (!btn) return;
    const u = IS_TM ? tmUser() : geeUser();
    const key = `${u.picture}|${u.email}|${u.projectId}`;
    if (btn.dataset.who === key) return;
    btn.dataset.who = key;
    btn.querySelectorAll('img, .cur-rail-initial').forEach((n) => n.remove());
    btn.prepend(avatarNode(u));
    btn.querySelector('.cur-rail-tip').textContent = u.projectId ? `Account · ${u.projectId}` : 'Account';
  };

  // ----- Orbit menu (the rail's Orbit button): the theme's own settings and links -----
  const ORBIT_REPO = 'https://github.com/joaosiqueira/orbit4ee';
  // the Chrome extension's build writes its version here (its scripts have no GM_info); empty when hot-loaded
  const BUILD_VERSION = '';
  const orbitVersion = () => { try { return GM_info.script.version; } catch (_) { return BUILD_VERSION; } };
  const openUrl = (url) => window.open(url, '_blank', 'noopener');
  const THEME_ICONS = { dark: 'moon', light: 'sun', classic: 'app-window' };
  const setTheme = (mode) => {
    if (mode === currentTheme) return;
    currentTheme = mode;
    try { localStorage.setItem(THEME_KEY, mode); } catch (e) { /* private mode */ }
    document.documentElement.setAttribute('cur-theme', mode);
    paintSyntax(savedSyntax());
    if (kitMap) kitMap.setMapTypeId(savedBasemap()); // each theme keeps its own base map
    redrawCharts();
  };
  const orbitMenu = () => [
    { node: () => {
      const c = railPiece('cur-orbit-card');
      c.innerHTML = '<span class="cur-orbit-tile"></span><span><span class="cur-orbit-name">Orbit for Earth Engine</span><span class="cur-orbit-version"></span></span>';
      const v = orbitVersion();
      c.querySelector('.cur-orbit-version').textContent = v ? `Version ${v}` : 'Development build';
      return c;
    } },
    '-',
    { label: 'Theme', icon: THEME_ICONS[currentTheme], sub: [['dark', 'Orbit Dark'], ['light', 'Orbit Light'], ['classic', 'Orbit Classic']].map(([mode, label]) => ({
      icon: THEME_ICONS[mode],
      label, selected: mode === currentTheme, run: () => setTheme(mode),
    })) },
    ...(IS_TM ? [] : [{ label: 'Map position', icon: LAYOUT_ICONS[currentLayout] || 'panel-bottom', sub: Object.entries(LAYOUTS).map(([mode, { title }]) => ({
      label: title, icon: LAYOUT_ICONS[mode], selected: mode === currentLayout, run: () => applyLayout(mode, { resetSplit: mode !== currentLayout }),
    })) },
    // three dots per scheme: keyword, string, number
    { label: 'Editor colours', icon: 'palette', sub: themeSchemes().map(([key, t]) => ({
      label: t.label, checked: key === savedSyntax(), swatches: [0, 1, 2].map((i) => t.colors[i]),
      preview: () => paintSyntax(key), run: () => setSyntax(key),
    })), leave: () => paintSyntax(savedSyntax()) },
    { label: 'Editor settings…', icon: 'type', run: () => openEditorSettings() }]),
    { label: 'Opening animation', toggle: introOn(), run: (on) => { try { localStorage.setItem(INTRO_KEY, on ? 'on' : 'off'); } catch (_) { /* private mode */ } } },
    '-',
    { label: "What's new", icon: 'sparkles', run: () => openUrl(`${ORBIT_REPO}/blob/master/CHANGELOG.md`) },
    { label: 'Report a problem', icon: 'bug', run: () => openUrl(`${ORBIT_REPO}/issues/new`) },
    { label: 'Source code', icon: 'code-xml', run: () => openUrl(ORBIT_REPO) },
    '-',
    { node: () => { const n = railPiece('cur-orbit-note'); n.textContent = 'Independent project, not affiliated with Google.'; return n; } },
  ];
  const openOrbitMenu = (anchor) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
    menuEl = buildMenu(orbitMenu());
    menuEl.classList.add('cur-orbit-menu', 'cur-menu-right');
    document.body.appendChild(menuEl);
    const r = anchor.getBoundingClientRect();
    menuEl.style.left = `${Math.round(r.right + 16)}px`;
    menuEl.style.bottom = `${Math.max(6, Math.round(window.innerHeight - r.bottom))}px`;
    anchor.setAttribute('aria-expanded', 'true');
  };
  const orbitButton = () => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cur-rail-orbit';
    b.setAttribute('aria-label', 'Orbit');
    b.setAttribute('aria-haspopup', 'menu');
    b.setAttribute('aria-expanded', 'false');
    b.style.setProperty('--cur-rail-icon', 'var(--cur-icon-orbit)');
    b.innerHTML = '<span class="cur-rail-tip">Orbit</span>';
    b.addEventListener('click', (e) => { e.stopPropagation(); openOrbitMenu(b); });
    return b;
  };

  const railButton = (key, icon, label, onClick) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.key = key;
    b.setAttribute('aria-label', label);
    b.setAttribute('aria-pressed', 'false');
    b.style.setProperty('--cur-rail-icon', `var(--cur-icon-${icon})`);
    b.innerHTML = '<span class="cur-rail-bar"></span><span class="cur-rail-tip"></span><span class="cur-rail-badge"></span>';
    b.querySelector('.cur-rail-tip').textContent = label;
    b.addEventListener('click', onClick);
    return b;
  };
  const railPiece = (cls) => { const d = document.createElement('div'); d.className = cls; return d; };

  const buildRail = () => {
    const found = findPanels();
    if (!found) return false;
    panels = found;
    let rail = document.getElementById('cur-rail');
    if (!rail) {
      rail = document.createElement('nav');
      rail.id = 'cur-rail';
      rail.setAttribute('aria-label', 'Activity bar');
      document.body.appendChild(rail);
    }
    const sideBtns = tabButtons(panels.side);
    const panelBtns = tabButtons(panels.panel);
    const sig = [...sideBtns, '|', ...panelBtns].map((b) => (b === '|' ? b : tabLabel(b))).join(',');
    if (sig !== railSig) {
      railSig = sig;
      rail.textContent = '';
      rail.appendChild(railButton('code', 'code-xml', 'Editor', () => {
        if (!sideCollapsed()) toggleSide();
        const ed = aceEditor();
        if (ed) ed.focus();
      }));
      rail.appendChild(railPiece('cur-rail-sep'));
      sideBtns.forEach((b, i) => {
        const label = tabLabel(b);
        rail.appendChild(railButton(`side:${i}`, RAIL_ICONS[label.toLowerCase()] || 'circle', label, () => {
          const btn = tabButtons(panels.side)[i];
          if (!btn) return;
          if (geoOpen) { // leaving the Geometries panel for a GEE panel
            geoOpen = false;
            placeGeoPanel();
            btn.click();
            if (sideCollapsed()) toggleSide();
          } else if (sideCollapsed()) { btn.click(); toggleSide(); } else if (btn.classList.contains('selected')) toggleSide(); else btn.click();
          setTimeout(updateRail, 30);
        }));
      });
      rail.appendChild(railButton('geo', 'shapes', 'Geometries', toggleGeo));
      rail.appendChild(railPiece('cur-rail-sep'));
      panelBtns.forEach((b, i) => {
        const label = tabLabel(b);
        rail.appendChild(railButton(`panel:${i}`, RAIL_ICONS[label.toLowerCase()] || 'circle', label, () => {
          const btn = tabButtons(panels.panel)[i];
          if (btn) btn.click();
          setTimeout(updateRail, 30);
        }));
      });
      rail.appendChild(railPiece('cur-rail-spacer'));
      rail.appendChild(orbitButton());
      rail.appendChild(accountButton());
    }
    panels.side.setAttribute('cur-railed', '');
    panels.panel.setAttribute('cur-railed', '');
    updateRail();
    return true;
  };

  // Run shows "Running" while GEE's Console tab is marked "processing" (a script is evaluating).
  // Running: the Console tab is processing (it is in the background), or a printed value is still
  // loading (.explorer.loading in an ee-console-log): GEE marks the open Console tab with neither.
  const syncRunning = (panelBtns = panels.panel ? tabButtons(panels.panel) : []) => {
    const run = document.getElementById('cur-run');
    if (!run) return;
    const running = panelBtns.some((b) => /console/i.test(tabLabel(b)) && b.classList.contains('processing'))
      || !!document.querySelector('ee-console > ee-console-log > .loading');
    if (running === run.hasAttribute('data-running')) return;
    run.toggleAttribute('data-running', running);
    run.setAttribute('aria-label', running ? 'Running' : 'Run');
    if (!run.dataset.title) run.dataset.title = run.title;
    run.title = running ? 'Running' : run.dataset.title;
  };
  // ⌘K focuses the title-bar search (macOS only: Ctrl+K is Ace's "find next" elsewhere).
  const initSearchShortcut = () => {
    if (!/Mac/i.test(navigator.platform || navigator.userAgent)) return;
    const textbox = () => {
      const box = document.querySelector('#search-container ee-search-box') || document.querySelector('ee-search-box');
      return box && box.shadowRoot && box.shadowRoot.querySelector('.search-textbox');
    };
    if (!textbox()) return;
    document.documentElement.style.setProperty('--cur-search-hint', '"⌘K"');
    window.addEventListener('keydown', (e) => {
      if (!e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.key.toLowerCase() !== 'k') return;
      const t = textbox();
      if (!t) return;
      e.preventDefault();
      e.stopPropagation();
      t.focus();
      if (t.select) t.select();
    }, true);
  };

  // Tasks: the rail's Tasks button counts the tasks waiting to be run (GEE's unsubmitted list) and, when
  // a script emits a new one, pulses and shows a toast (DS ActivityRail, Toast)
  let taskSeen = null; // names already announced
  // Run in the toast: the new tasks run one after the other through GEE's own RUN on each row. RUN opens GEE's
  // task configuration dialog (body > ee-image|table|video…-config-dialog, removed when it closes); the next one
  // opens when it is gone, and a dialog closed without submitting (the task still waits) stops the sequence.
  const waitingRows = () => {
    const sr = document.querySelector('ee-task-pane') && document.querySelector('ee-task-pane').shadowRoot;
    return sr ? [...sr.querySelectorAll('.client-task-list .task.awaiting-user-config')] : [];
  };
  const taskRowName = (t) => (t.querySelector('.content') || t).textContent.trim();
  const configDialog = () => [...document.body.children].find((c) => /-config-dialog$/i.test(c.tagName));
  let runningQueue = false;
  const runWaitingTasks = async (names) => {
    if (runningQueue) return true;
    runningQueue = true;
    try {
      for (const name of names) {
        const row = waitingRows().find((t) => taskRowName(t) === name);
        const b = row && row.querySelector('ee-button.run-button');
        if (!b) continue;
        const before = waitingRows().filter((t) => taskRowName(t) === name).length;
        b.click();
        if (!(await waitFor(() => !!configDialog(), 5000))) return false;
        await waitFor(() => !configDialog(), 30 * 60 * 1000);
        await new Promise((r) => setTimeout(r, 300));
        if (waitingRows().filter((t) => taskRowName(t) === name).length >= before) break; // cancelled: stop here
      }
      return true;
    } finally {
      runningQueue = false;
    }
  };
  const taskToast = (names, open, allNew = true) => {
    document.querySelectorAll('.cur-toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'cur-toast';
    t.setAttribute('role', 'status');
    const ic = document.createElement('span');
    ic.className = 'cur-toast-ic';
    const txt = document.createElement('div');
    txt.className = 'cur-toast-txt';
    const b = document.createElement('b');
    b.textContent = names.length > 1 ? `${names.length} new tasks` : 'New task';
    const sm = document.createElement('span');
    sm.textContent = names.length > 1 ? names.join(', ') : names[0];
    sm.title = names.join('\n');
    txt.append(b, sm);
    const go = document.createElement('button');
    go.type = 'button';
    go.className = 'cur-toast-btn';
    go.textContent = 'Open Tasks';
    go.addEventListener('click', () => { t.remove(); open(); });
    // Run (one), Run all (every waiting task is new), Run N new (older ones wait too): only the new tasks run
    const run = document.createElement('button');
    run.type = 'button';
    run.className = 'cur-toast-btn cur-toast-run';
    run.textContent = names.length === 1 ? 'Run' : allNew ? 'Run all' : `Run ${names.length} new`;
    run.title = names.length === 1 ? `Run ${names[0]}` : `Run the ${names.length} new tasks, one dialog after the other`;
    run.addEventListener('click', async () => { t.remove(); if (!(await runWaitingTasks(names))) open(); });
    go.classList.add('is-ghost');
    const x = document.createElement('button');
    x.type = 'button';
    x.className = 'cur-toast-x';
    x.title = 'Dismiss';
    x.setAttribute('aria-label', 'Dismiss');
    x.addEventListener('click', () => t.remove());
    t.append(ic, txt, run, go, x);
    document.body.appendChild(t);
    let left = 6000;
    let since = Date.now();
    let timer = setTimeout(function out() { t.classList.add('is-out'); setTimeout(() => t.remove(), 200); }, left);
    t.addEventListener('mouseenter', () => { clearTimeout(timer); left -= Date.now() - since; });
    t.addEventListener('mouseleave', () => { since = Date.now(); timer = setTimeout(() => { t.classList.add('is-out'); setTimeout(() => t.remove(), 200); }, Math.max(1500, left)); });
  };
  const syncTaskBadge = (rb, open) => {
    const pane = document.querySelector('ee-task-pane');
    const sr = pane && pane.shadowRoot;
    if (!sr) return;
    const waiting = [...sr.querySelectorAll('.client-task-list .task.awaiting-user-config')];
    const names = waiting.map((t) => (t.querySelector('.content') || t).textContent.trim());
    const badge = rb.querySelector('.cur-rail-badge');
    const n = String(waiting.length || '');
    if (badge.textContent !== n) badge.textContent = n;
    const tip = rb.querySelector('.cur-rail-tip');
    const tt = waiting.length ? `Tasks · ${waiting.length} to run` : 'Tasks';
    if (tip && tip.textContent !== tt) tip.textContent = tt;
    if (taskSeen === null) { taskSeen = new Set(names); return; } // tasks already there at load are not news
    const fresh = names.filter((x) => !taskSeen.has(x));
    taskSeen = new Set(names);
    if (!fresh.length) return;
    rb.classList.remove('cur-rail-pulse');
    void rb.offsetWidth;
    rb.classList.add('cur-rail-pulse');
    const ring = document.createElement('span');
    ring.className = 'cur-rail-ring';
    rb.append(ring);
    setTimeout(() => { ring.remove(); rb.classList.remove('cur-rail-pulse'); }, 1000);
    if (!open) taskToast(fresh, () => rb.click(), fresh.length === names.length);
  };
  const updateRail = () => {
    const rail = document.getElementById('cur-rail');
    if (!rail || !panels.side) return;
    refreshAccount();
    const collapsed = sideCollapsed();
    const sideBtns = tabButtons(panels.side);
    const panelBtns = tabButtons(panels.panel);
    if ([...sideBtns, '|', ...panelBtns].map((b) => (b === '|' ? b : tabLabel(b))).join(',') !== railSig) { buildRail(); return; }
    syncRunning(panelBtns);
    rail.querySelectorAll('button[data-key]').forEach((rb) => {
      const [group, idx] = rb.dataset.key.split(':');
      let pressed = false;
      if (group === 'code') {
        pressed = collapsed;
        const n = tabs.length;
        rb.querySelector('.cur-rail-badge').textContent = n > 1 ? String(n) : '';
        rb.querySelector('.cur-rail-tip').textContent = n > 1 ? `Editor · ${n} open` : 'Editor';
      } else if (group === 'geo') {
        pressed = geoOpen && !collapsed;
        const n = document.querySelectorAll('.editor-panel .env-entry').length;
        rb.querySelector('.cur-rail-badge').textContent = n ? String(n) : '';
      } else {
        const src = (group === 'side' ? sideBtns : panelBtns)[+idx];
        if (!src) return;
        pressed = src.classList.contains('selected') && !(group === 'side' && (collapsed || geoOpen));
        for (const cls of ['error', 'highlight', 'processing']) rb.classList.toggle(cls, src.classList.contains(cls));
        if (group === 'panel' && /^Tasks$/i.test(tabLabel(src))) syncTaskBadge(rb, src.classList.contains('selected'));
      }
      rb.setAttribute('aria-pressed', String(pressed));
    });
  };

  // ----- the script repositories' API (git underneath: earthengine.googlesource.com) -----
  // GEE's /repo/* endpoints need the XSRF headers GEE itself sends; they are noted as GEE sets them.
  const REPO_XSRF = {};
  {
    const P = XMLHttpRequest.prototype;
    const setHeader = P.setRequestHeader;
    P.setRequestHeader = function (k, v) { if (/xsrf/i.test(k)) REPO_XSRF[k] = v; return setHeader.apply(this, arguments); };
  }
  let repoBusy = 0;
  const repoGet = async (ep, params) => {
    if (!Object.keys(REPO_XSRF).length) await waitFor(() => Object.keys(REPO_XSRF).length, 8000);
    while (repoBusy >= 4) await sleep(60); // at most four at once (a folder asks one per script)
    repoBusy++;
    try { return await repoFetch(ep, params); } finally { repoBusy--; }
  };
  const repoFetch = async (ep, params) => {
    const r = await fetch(`/repo/${ep}?${new URLSearchParams(params)}`, { headers: { ...REPO_XSRF }, credentials: 'same-origin' });
    if (!r.ok) throw new Error(`repo/${ep}: ${r.status}`);
    return JSON.parse((await r.text()).replace(/^\)\]\}'\n?/, ''));
  };
  // a file's commits ({ sha, timestamp, author, message, deleted }, newest first) and its text at a commit
  const HIST_CACHE = new Map();
  const fileHistory = (repo, path, fresh = false) => {
    const key = `${repo}:${path}`;
    const hit = HIST_CACHE.get(key);
    if (hit && !fresh && Date.now() - hit.at < 60000) return hit.p;
    const p = repoGet('file/history', { repo, path });
    HIST_CACHE.set(key, { at: Date.now(), p });
    p.catch(() => HIST_CACHE.delete(key));
    return p;
  };
  const TEXT_CACHE = new Map();
  const fileAt = (repo, path, sha) => {
    const key = `${repo}:${path}@${sha}`;
    if (!TEXT_CACHE.has(key)) {
      const p = repoGet('file/load', sha ? { repo, path, base: sha } : { repo, path });
      TEXT_CACHE.set(key, p);
      p.catch(() => TEXT_CACHE.delete(key));
    }
    return TEXT_CACHE.get(key);
  };
  const GIT_HOST = 'https://earthengine.googlesource.com';
  const gitWeb = (repo, path) => `${GIT_HOST}/${repo}${path ? `/+/refs/heads/master/${path.split('/').map(encodeURIComponent).join('/')}` : ''}`;
  const scriptLink = (repo, path) => `https://code.earthengine.google.com/?scriptPath=${encodeURIComponent(`${repo}:${path}`)}`;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const relTime = (ts) => {
    const s = Date.now() / 1000 - ts;
    if (s < 60) return 'now';
    if (s < 3600) return `${Math.floor(s / 60)}m`;
    if (s < 86400) return `${Math.floor(s / 3600)}h`;
    if (s < 7 * 86400) return `${Math.floor(s / 86400)}d`;
    if (s < 35 * 86400) return `${Math.floor(s / (7 * 86400))}w`;
    if (s < 365 * 86400) return `${Math.max(1, Math.floor(s / (30 * 86400)))}mo`;
    return `${Math.floor(s / (365 * 86400))}y`;
  };
  const authorName = (a) => String(a || '').replace(/\s*<[^>]*>\s*$/, '');
  const fullTime = (ts) => {
    const d = new Date(ts * 1000);
    return `${MONTHS[d.getMonth()]} ${d.getDate()} ${d.getFullYear()}, ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  // ----- script tree helpers -----
  const itemName = (item) => {
    const n = item.querySelector(':scope > drag-and-drop .tree-item-name, :scope > ee-zippy > [slot=header] .tree-item-name')
      || item.querySelector(':scope > drag-and-drop');
    return n ? n.textContent.trim() : '';
  };
  const repoName = (zippy) => {
    const h = zippy.querySelector(':scope > .header drag-and-drop') || zippy.querySelector(':scope > .header');
    return h ? h.textContent.trim() : '';
  };
  const ownerOf = (item) => {
    const p = item.parentElement && item.parentElement.closest('.tree-item.tree-folder, .zippy.tree');
    if (p && p.classList.contains('tree-root')) return p.parentElement && p.parentElement.closest('.zippy.tree');
    return p;
  };
  const treePathOf = (file) => {
    const names = [itemName(file)];
    for (let o = ownerOf(file); o; o = o.classList.contains('zippy') ? null : ownerOf(o)) {
      names.unshift(o.classList.contains('zippy') ? repoName(o) : itemName(o));
    }
    return names;
  };
  const levelItems = (owner) => [...owner.querySelectorAll('.tree-item:not(.tree-root)')].filter((i) => ownerOf(i) === owner);
  const findTreeFile = async (names) => {
    const [repo, ...rest] = names;
    for (const zippy of [...document.querySelectorAll('.zippy.tree')].filter((z) => repoName(z) === repo)) {
      let owner = zippy;
      for (let i = 0; owner && i < rest.length; i++) {
        const last = i === rest.length - 1;
        const find = () => levelItems(owner).find((it) => itemName(it) === rest[i]
          && it.classList.contains(last ? 'tree-file' : 'tree-folder'));
        let it = find();
        if (!it) { // expand this level once, then wait for GEE to load it
          const toggle = owner.classList.contains('zippy')
            ? owner.querySelector(':scope > .header') : owner.querySelector(':scope > ee-zippy > [slot=header], :scope > drag-and-drop');
          if (toggle) toggle.click();
          it = await waitFor(find, 6000);
        }
        owner = it;
      }
      if (owner && owner !== zippy) return owner;
    }
    return null;
  };
  const resolveByLabel = (label) => {
    const hits = new Map();
    document.querySelectorAll('.tree-item.tree-file').forEach((f) => {
      if (itemName(f) === label) { const names = treePathOf(f); hits.set(names.join('/'), names); }
    });
    return hits.size === 1 ? [...hits.values()][0] : null;
  };

  // ----- GEE state -----
  const scriptTitle = () => {
    // "Name.js - Earth Engine Code Editor", "*New Script - ...", or just the app name while loading
    const m = /^(\*?)(.*?)\s+-\s+Earth Engine/.exec(document.title);
    return m ? { label: m[2], dirty: !!m[1] } : { label: NEW_LABEL, dirty: false };
  };
  // GEE's "Unsaved changes ... Abandon changes?" prompt; its buttons live in the dialog's shadow root.
  const abandonButton = () => {
    for (const d of document.querySelectorAll('ee-dialog.popup-alert')) {
      if (!/unsaved changes/i.test(d.textContent)) continue;
      const ok = (d.shadowRoot || d).querySelector('ee-button.ok-button');
      if (ok && ok.getBoundingClientRect().width > 0) return ok;
    }
    return null;
  };
  // Wait for GEE to reach a state, answering "abandon changes?" on the way (text is stashed).
  const settle = async (done, ms = 10000) => {
    for (const end = Date.now() + ms; Date.now() < end;) {
      if (done()) { await sleep(120); return true; }
      const ok = abandonButton();
      if (ok) { press(ok); await sleep(250); }
      await sleep(100);
    }
    return false;
  };
  const clearScript = async () => {
    const reset = document.querySelector('.editor-panel .reset-button');
    const menuButton = reset && reset.nextElementSibling;
    if (!menuButton) return false;
    press(menuButton, ['mousedown', 'mouseup']);
    const item = await waitFor(() => [...document.querySelectorAll('.goog-menu .goog-menuitem')]
      .find((i) => i.offsetParent && /clear script/i.test(i.textContent)), 1500);
    if (!item) { press(menuButton, ['mousedown', 'mouseup']); return false; }
    press(item, ['mouseover', 'mousedown', 'mouseup', 'click']);
    return settle(() => { const s = scriptTitle(); return s.label === NEW_LABEL && !s.dirty; });
  };

  // ----- tabs model -----
  let tabs = [];
  let activeId = null;
  let busy = false;
  let pendingOpen = null;
  let seq = 0;
  const newId = () => `t${Date.now().toString(36)}${(seq++).toString(36)}`;
  const activeTab = () => tabs.find((t) => t.id === activeId) || null;
  const tabKey = (t) => (t.kind === 'file' && t.names ? t.names.join('/') : null);

  const save = () => {
    const cur = activeTab();
    const ed = aceEditor();
    if (cur && ed) {
      const { dirty } = scriptTitle();
      cur.dirty = dirty;
      cur.text = dirty || cur.kind === 'new' ? ed.getValue() : null;
    }
    try {
      localStorage.setItem(TABS_KEY, JSON.stringify({
        activeId, tabs: tabs.map(({ id, kind, names, label, dirty, text }) => ({ id, kind, names, label, dirty, text })),
      }));
    } catch (_) { /* quota / private mode */ }
  };
  const stashActive = () => save();

  const renderTabs = () => {
    const header = document.querySelector('.editor-panel > .header');
    if (!header) return;
    let strip = document.getElementById('cur-editor-tabs');
    if (!strip || strip.parentElement !== header) {
      strip = document.createElement('div');
      strip.id = 'cur-editor-tabs';
      strip.setAttribute('role', 'tablist');
      header.insertBefore(strip, header.firstChild);
    }
    strip.textContent = '';
    const live = scriptTitle();
    for (const t of tabs) {
      const loaded = t.id === activeId;
      const isActive = loaded && !docActive && !histActive;
      const el = document.createElement('div');
      el.className = 'cur-etab';
      el.setAttribute('role', 'tab');
      el.setAttribute('aria-selected', String(isActive));
      el.dataset.kind = t.kind;
      el.title = t.names ? `${t.names[0]}:${t.names.slice(1).join('/')}` : t.label;
      const dirty = loaded ? live.dirty : (t.dirty || (t.kind === 'new' && !!t.text));
      if (dirty) el.dataset.dirty = '';
      if (t.confirm) el.dataset.confirm = '';
      if (busy && loaded) el.dataset.busy = '';
      const label = document.createElement('span');
      label.className = 'cur-etab-label';
      label.textContent = loaded ? live.label : t.label;
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'cur-etab-close';
      close.title = t.confirm ? 'Unsaved changes: click again to discard' : 'Close';
      close.setAttribute('aria-label', close.title);
      close.addEventListener('click', (e) => { e.stopPropagation(); closeTab(t.id); });
      el.addEventListener('click', () => showScript(t.id));
      el.addEventListener('auxclick', (e) => { if (e.button === 1) closeTab(t.id); });
      el.append(label, close);
      strip.appendChild(el);
      if (isActive) setTimeout(() => el.scrollIntoView({ block: 'nearest', inline: 'nearest' }), 0);
    }
    for (const d of docTabs) {
      const el = document.createElement('div');
      el.className = 'cur-etab';
      el.setAttribute('role', 'tab');
      el.setAttribute('aria-selected', String(d.id === docActive));
      el.dataset.kind = 'doc';
      el.title = `Documentation: ${d.name}`;
      // a special tab, never a script: the book icon, then the member's own name
      const label = document.createElement('span');
      label.className = 'cur-etab-label';
      label.textContent = d.name.split('.').pop();
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'cur-etab-close';
      close.title = 'Close';
      close.setAttribute('aria-label', 'Close');
      close.addEventListener('click', (e) => { e.stopPropagation(); closeDoc(d.id); });
      el.addEventListener('click', () => showDoc(d.id));
      el.addEventListener('auxclick', (e) => { if (e.button === 1) closeDoc(d.id); });
      el.append(label, close);
      strip.appendChild(el);
      if (d.id === docActive) setTimeout(() => el.scrollIntoView({ block: 'nearest', inline: 'nearest' }), 0);
    }
    // the revision history tab (DS RevisionHistory): one at most, after the doc tab, never kept across reloads
    if (histTab) {
      const el = document.createElement('div');
      el.className = 'cur-etab';
      el.setAttribute('role', 'tab');
      el.setAttribute('aria-selected', String(histActive));
      el.dataset.kind = 'hist';
      el.title = `Revision history: ${histTab.name}`;
      const label = document.createElement('span');
      label.className = 'cur-etab-label';
      label.textContent = histTab.name;
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'cur-etab-close';
      close.title = 'Close';
      close.setAttribute('aria-label', 'Close');
      close.addEventListener('click', (e) => { e.stopPropagation(); closeHistory(); });
      el.addEventListener('click', () => showHist());
      el.addEventListener('auxclick', (e) => { if (e.button === 1) closeHistory(); });
      el.append(label, close);
      strip.appendChild(el);
      if (histActive) setTimeout(() => el.scrollIntoView({ block: 'nearest', inline: 'nearest' }), 0);
    }
    const plus = document.createElement('button');
    plus.type = 'button';
    plus.className = 'cur-etab-new';
    plus.title = 'New script tab (open more from the Scripts tree)';
    plus.setAttribute('aria-label', plus.title);
    plus.addEventListener('click', () => newTab());
    strip.appendChild(plus);
    updateRail();
  };

  const withBusy = async (fn) => {
    if (busy) return false;
    busy = true;
    // while a tab opens, GEE's "abandon changes?" prompt (answered by settle), its backdrop and the
    // Reset menu (clearScript) stay invisible: they would flash otherwise
    document.documentElement.classList.add('cur-switching');
    renderTabs();
    try { return await fn(); } finally {
      busy = false;
      document.documentElement.classList.remove('cur-switching');
      save();
      renderTabs();
    }
  };

  // Bring tab `t` into GEE's editor (the previous one must already be stashed).
  const load = async (t) => {
    if (t.kind === 'file' && !t.names) t.names = resolveByLabel(t.label);
    let ok;
    if (t.kind === 'file' && t.names) {
      const file = await findTreeFile(t.names);
      if (file) file.click();
      ok = !!file && await settle(() => { const s = scriptTitle(); return s.label === t.label && !s.dirty; });
    } else {
      ok = await clearScript();
    }
    if (!ok) return false;
    activeId = t.id;
    const ed = aceEditor();
    if (ed && t.text != null && (t.dirty || t.kind === 'new') && ed.getValue() !== t.text) ed.setValue(t.text, -1);
    redrawMapAfterSwitch();
    return true;
  };
  // GEE clears the map when it opens a script; the map on show belongs to the Maps list, not to the
  // tab, so its scripts are drawn again (silently)
  const redrawMapAfterSwitch = () => {
    if (activeMap().runs.length) setTimeout(() => startRun('render'), 600);
  };

  const activate = (id) => withBusy(async () => {
    const t = tabs.find((x) => x.id === id);
    if (!t || id === activeId) return;
    stashActive();
    if (!(await load(t))) console.warn('[orbit] could not open', t.label);
  });

  const newTab = () => withBusy(async () => {
    hideDoc();
    stashActive();
    const t = { id: newId(), kind: 'new', names: null, label: NEW_LABEL, dirty: false, text: '' };
    if (await clearScript()) { tabs.push(t); activeId = t.id; redrawMapAfterSwitch(); }
  });

  const closeTab = async (id) => {
    if (busy) return;
    const t = tabs.find((x) => x.id === id);
    if (!t) return;
    const isActive = id === activeId;
    const dirty = isActive ? scriptTitle().dirty : (t.dirty || (t.kind === 'new' && !!t.text));
    if (dirty && !t.confirm) { // first click arms, second discards
      t.confirm = true;
      renderTabs();
      setTimeout(() => { t.confirm = false; renderTabs(); }, 2500);
      return;
    }
    const idx = tabs.indexOf(t);
    if (!isActive) { tabs.splice(idx, 1); save(); renderTabs(); return; }
    const next = tabs[idx + 1] || tabs[idx - 1];
    await withBusy(async () => {
      tabs.splice(idx, 1);
      activeId = null;
      if (next) { if (await load(next)) return; }
      const blank = { id: newId(), kind: 'new', names: null, label: NEW_LABEL, dirty: false, text: '' };
      tabs.push(blank);
      await clearScript();
      activeId = blank.id;
    });
  };

  // A script opened outside the tabs (tree click, Save As, Clear script, a shared link...).
  const onTitle = () => {
    if (busy) return;
    const { label } = scriptTitle();
    const cur = activeTab();
    if (pendingOpen && label === pendingOpen.label) {
      const { names } = pendingOpen;
      pendingOpen = null;
      const key = names.join('/');
      const known = tabs.find((t) => tabKey(t) === key);
      if (known) {
        activeId = known.id;
        const ed = aceEditor();
        if (known.dirty && known.text != null && ed) setTimeout(() => ed.setValue(known.text, -1), 150);
      } else {
        const t = { id: newId(), kind: 'file', names, label, dirty: false, text: null };
        tabs.splice(cur ? tabs.indexOf(cur) + 1 : tabs.length, 0, t);
        activeId = t.id;
      }
    } else if (cur && label !== cur.label) {
      if (label === NEW_LABEL) { // Reset > Clear script
        const t = { id: newId(), kind: 'new', names: null, label, dirty: false, text: '' };
        tabs.splice(tabs.indexOf(cur) + 1, 0, t);
        activeId = t.id;
      } else if (cur.kind === 'new') { // saved under a name
        Object.assign(cur, { kind: 'file', label, names: resolveByLabel(label) });
        if (!cur.names) setTimeout(() => { if (!cur.names) { cur.names = resolveByLabel(cur.label); save(); } }, 2000);
      } else {
        const names = resolveByLabel(label);
        const known = names && tabs.find((t) => tabKey(t) === names.join('/'));
        if (known) activeId = known.id;
        else {
          const t = { id: newId(), kind: 'file', names, label, dirty: false, text: null };
          tabs.splice(tabs.indexOf(cur) + 1, 0, t);
          activeId = t.id;
        }
      }
    }
    save();
    renderTabs();
  };

  const initTabs = () => {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem(TABS_KEY) || 'null'); } catch (_) { /* ignore */ }
    const { label } = scriptTitle();
    tabs = stored && Array.isArray(stored.tabs) ? stored.tabs.filter((t) => t && t.id && t.label) : [];
    // the script GEE shows right now is the active tab
    let cur = tabs.find((t) => t.id === (stored && stored.activeId) && t.label === label)
      || tabs.find((t) => t.label === label && (t.kind === 'new') === (label === NEW_LABEL));
    const ed = aceEditor();
    const pristineNew = label === NEW_LABEL && ed && !ed.getValue();
    const wanted = stored && tabs.find((t) => t.id === stored.activeId);
    if (!cur && pristineNew && wanted) {
      // GEE starts on an empty New Script: reopen the tab that was active last time.
      activeId = null;
      withBusy(async () => {
        if (!(await load(wanted))) {
          const t = { id: newId(), kind: 'new', names: null, label: NEW_LABEL, dirty: false, text: '' };
          tabs.push(t);
          activeId = t.id;
        }
      });
    } else {
      if (!cur) {
        cur = { id: newId(), kind: label === NEW_LABEL ? 'new' : 'file', names: label === NEW_LABEL ? null : resolveByLabel(label),
          label, dirty: false, text: null };
        tabs.push(cur);
      }
      activeId = cur.id;
      if (ed && cur.text && pristineNew && cur.kind === 'new') ed.setValue(cur.text, -1);
      save();
      renderTabs();
    }

    // tree clicks: stash the current tab first, then let GEE open the script
    document.addEventListener('click', (e) => {
      if (busy || !(e.isTrusted || e.orbitNav)) return;
      const item = e.target.closest && e.target.closest('.tree-item.tree-file');
      if (!item || e.target.closest('.button')) return;
      const names = treePathOf(item);
      if (docActive || histActive) { hideDoc(); renderTabs(); }
      const cur2 = activeTab();
      if (cur2 && tabKey(cur2) === names.join('/')) return;
      stashActive();
      pendingOpen = { names, label: names[names.length - 1] };
      settle(() => !pendingOpen || scriptTitle().label === pendingOpen.label, 8000);
    }, true);

    const titleEl = document.querySelector('title');
    if (titleEl) new MutationObserver(() => { onTitle(); }).observe(titleEl, { childList: true, characterData: true, subtree: true });
    let saveTimer = 0;
    const ed2 = aceEditor();
    if (ed2) ed2.on('change', () => { clearTimeout(saveTimer); saveTimer = setTimeout(() => { if (!busy) save(); }, 800); });
    initDocTabs();
    initScriptNav();
    initAssetNav();
  };

  // ----- doc tabs (DS DocsPage, board 6.3): a method's reference opened as an editor tab -----
  // GEE opens one ee-docs-popup (appended to <body>, its `node` holding the method: name, signature
  // {args, description, returns}, isStatic, isConstructor) wherever a method is asked for; Orbit closes
  // it at once (it is never seen: html.cur-tabs hides it) and shows the method in a doc tab instead.
  // The script stays loaded in GEE's editor underneath, so its tab, Run and the map keep working.
  const DOCS_KEY = 'orbit.docTabs';
  let docTabs = [];
  let docActive = null;
  let docIndex = null;
  const docNodes = () => {
    if (docIndex && docIndex.size > 100) return docIndex;
    const map = new Map();
    const list = document.querySelector('ee-docs-list');
    const walk = (root) => {
      for (const n of root.querySelectorAll('ee-node-summary')) if (n.node && n.node.name) map.set(n.node.name, n.node);
      for (const e of root.querySelectorAll('*')) if (e.shadowRoot) walk(e.shadowRoot);
    };
    if (list && list.shadowRoot) walk(list.shadowRoot);
    docIndex = map;
    return map;
  };
  const plainNode = (n) => ({
    name: n.name, isStatic: !!n.isStatic, isConstructor: !!n.isConstructor, isFunction: !!n.isFunction, typeName: n.typeName,
    signature: n.signature ? {
      description: n.signature.description || '', returns: n.signature.returns || '',
      args: (n.signature.args || []).map((a) => ({ name: a.name, type: a.type, optional: !!a.optional, default: a.default, description: a.description || '' })),
    } : null,
  });
  const saveDocs = () => {
    try { localStorage.setItem(DOCS_KEY, JSON.stringify(docTabs.map(({ id, name, node }) => ({ id, name, node })))); } catch (_) { /* quota */ }
  };
  const docView = () => {
    const panel = document.querySelector('.editor-panel');
    if (!panel) return null;
    let v = document.getElementById('cur-doc');
    if (!v || v.parentElement !== panel) {
      v = document.createElement('div');
      v.id = 'cur-doc';
      panel.appendChild(v);
      const el = v;
      new ResizeObserver(() => el.classList.toggle('cur-doc-narrow', el.clientWidth > 0 && el.clientWidth < 720)).observe(el);
      // GEE cancels wheel events over the editor panel (they are Ace's), so the page and its outline
      // would never scroll: the doc view scrolls its own panes and keeps the event to itself
      v.addEventListener('wheel', (e) => {
        const box = e.target.closest && e.target.closest('.cur-doc-main');
        e.stopPropagation();
        if (!box) return;
        const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? box.clientHeight : 1;
        box.scrollBy({ left: e.deltaX * k, top: e.deltaY * k });
        e.preventDefault();
      }, { passive: false });
    }
    return v;
  };
  const syncDocView = () => {
    const panel = document.querySelector('.editor-panel');
    const d = docTabs.find((x) => x.id === docActive);
    if (!panel) return;
    panel.classList.toggle('cur-doc-on', !!d);
    if (d) renderDoc(docView(), d);
    else {
      const ed = aceEditor();
      if (ed) setTimeout(() => ed.resize(true), 0);
    }
  };
  const hideDoc = () => { hideHist(); if (docActive) { docActive = null; syncDocView(); markDocNav(); } };
  const showScript = (id) => {
    if (docActive || histActive) { hideDoc(); renderTabs(); }
    if (id !== activeId) activate(id);
  };
  const showDoc = (id) => {
    if (busy) return;
    hideHist();
    docActive = id;
    syncDocView();
    renderTabs();
    markDocNav();
  };
  // there is one doc tab: a method asked for replaces the one on show
  const openDoc = (node) => {
    const name = node && node.name;
    if (!name) return;
    let d = docTabs[0];
    if (!d) { d = { id: newId() }; docTabs = [d]; }
    Object.assign(d, { name, node: plainNode(node) });
    saveDocs();
    showDoc(d.id);
  };
  const closeDoc = (id) => {
    const i = docTabs.findIndex((x) => x.id === id);
    if (i < 0) return;
    docTabs.splice(i, 1);
    if (docActive === id) {
      const next = docTabs[i] || docTabs[i - 1];
      docActive = next ? next.id : null;
      syncDocView();
    }
    saveDocs();
    renderTabs();
  };
  const docUrl = (name) => `https://developers.google.com/earth-engine/apidocs/${name.toLowerCase().replace(/\./g, '-')}`;
  const docKind = (n) => (n.isConstructor ? 'Constructor' : !n.isFunction ? (n.typeName || 'Object')
    : n.isStatic ? (n.name.split('.').length > 2 || !/^ee\./.test(n.name) ? 'Static method' : 'Function') : 'Method');
  // what the page shows: the receiver of an instance method is its first argument
  const docParts = (n) => {
    const segs = n.name.split('.');
    const method = segs[segs.length - 1];
    const parent = segs.slice(0, -1).join('.');
    const args = (n.signature && n.signature.args) || [];
    const instance = n.isFunction && !n.isStatic && args.length > 0;
    return { method, parent, receiver: instance ? args[0] : null, args: instance ? args.slice(1) : args };
  };
  const docEsc = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const docValue = (v) => {
    const t = typeof v === 'string' ? JSON.stringify(v) : String(v);
    return `<span class="${typeof v === 'string' ? 's' : 'v'}">${docEsc(t)}</span>`;
  };
  const docSignature = (n, plain = false) => {
    const { method, parent, receiver, args } = docParts(n);
    const head = receiver ? `${receiver.name}.` : (parent ? `${parent}.` : '');
    const fn = n.isConstructor && !receiver ? n.name : method;
    if (plain) {
      const list = args.map((a) => `${a.name}${a.optional ? '?' : ''}: ${a.type}${a.default !== undefined && a.default !== null ? ` = ${JSON.stringify(a.default)}` : ''}`);
      return `${n.isConstructor ? fn : head + fn}(${list.join(', ')})${n.signature && n.signature.returns ? ` → ${n.signature.returns}` : ''}`;
    }
    const one = (a) => `<span class="p">${docEsc(a.name)}</span>: <span class="t">${docEsc(a.type)}</span>${a.optional && a.default !== undefined ? ` = ${docValue(a.default)}` : ''}`;
    const list = args.length > 2 ? `\n${args.map((a) => `  ${one(a)}`).join(',\n')}\n` : args.map(one).join(', ');
    const pre = n.isConstructor && !receiver ? `<span class="f">${docEsc(fn)}</span>` : `${receiver ? `<span class="p">${docEsc(receiver.name)}</span>.` : docEsc(head)}<span class="f">${docEsc(fn)}</span>`;
    const ret = n.signature && n.signature.returns ? ` → <span class="t">${docEsc(n.signature.returns)}</span>` : '';
    return `${pre}(${list})${ret}`;
  };
  const insertDoc = (n) => {
    const { receiver, args } = docParts(n);
    const req = args.filter((a) => !a.optional).map((a) => a.name).join(', ');
    const text = receiver ? `.${docParts(n).method}(${req})` : `${n.name}(${req})`;
    hideDoc();
    renderTabs();
    const ed = aceEditor();
    if (!ed) return;
    ed.insert(text);
    ed.focus();
  };
  const renderDoc = (v, d) => {
    const n = d.node;
    const { method, parent, receiver, args } = docParts(n);
    const sig = n.signature;
    const desc = sig && sig.description ? sig.description.split(/\n+/).filter(Boolean).map((p) => `<p>${docEsc(p)}</p>`).join('') : '';
    const argRow = (a, recv = false) => `<div class="cur-doc-arg"><span class="n">${docEsc(a.name)}<small>${recv ? 'this object' : a.optional ? 'optional' : 'required'}</small></span>`
      + `<span class="t">${docEsc(a.type)}</span><span class="d">${docEsc(a.description)}${a.optional && a.default !== undefined ? `${a.description ? ' ' : ''}Default: <code>${docEsc(typeof a.default === 'string' ? JSON.stringify(a.default) : String(a.default))}</code>` : ''}</span></div>`;
    const all = (receiver ? [argRow(receiver, true)] : []).concat(args.map((a) => argRow(a)));
    v.innerHTML = `<div class="cur-doc-main"><div class="cur-doc-inner">
      <div class="cur-doc-head"><div class="cur-doc-crumbs"><button type="button" class="cur-doc-ov cur-doc-crumb" title="Show ${docEsc(parent || n.name)} in Docs">${docEsc(parent.split('.').join(' · ') || n.name)}</button><span class="cur-doc-kind">${docEsc(docKind(n))}</span></div>
        <button type="button" class="cur-doc-btn" data-act="copy" style="--i: var(--cur-icon-copy)" title="Copy signature" aria-label="Copy signature"></button>
        <button type="button" class="cur-doc-btn" data-act="insert" style="--i: var(--cur-icon-import)" title="Insert into script" aria-label="Insert into script"></button>
        <a class="cur-doc-btn" href="${docUrl(n.name)}" target="_blank" rel="noopener" style="--i: var(--cur-icon-external-link)" title="Open in the Earth Engine reference" aria-label="Open in the Earth Engine reference"></a></div>
      <h1 class="cur-doc-title">${docEsc(n.isConstructor ? n.name : method)}</h1>
      ${sig ? `<pre class="cur-doc-sig">${docSignature(n)}</pre>` : ''}
      ${desc ? `<div class="cur-doc-desc">${desc}</div>` : ''}
      ${sig ? `<section class="cur-doc-sec"><h2 class="cur-doc-ov">Arguments <span>${all.length}</span></h2>${all.length
        ? `<div class="cur-doc-args"><div class="cur-doc-arg is-head"><span>Name</span><span>Type</span><span>Description</span></div>${all.join('')}</div>`
        : '<div class="cur-doc-empty">No arguments.</div>'}</section>` : ''}
      ${sig && sig.returns ? `<section class="cur-doc-sec"><h2 class="cur-doc-ov">Returns</h2><div class="cur-doc-ret">${docEsc(sig.returns)}</div></section>` : ''}
      <a class="cur-doc-more" href="${docUrl(n.name)}" target="_blank" rel="noopener">Open in the Earth Engine reference</a>
    </div></div>`;
    v.querySelector('[data-act="copy"]').addEventListener('click', (e) => {
      copyText(docSignature(n, true));
      const b = e.currentTarget;
      b.style.setProperty('--i', 'var(--cur-icon-check)');
      setTimeout(() => b.style.setProperty('--i', 'var(--cur-icon-copy)'), 1200);
    });
    v.querySelector('[data-act="insert"]').addEventListener('click', () => insertDoc(n));
    v.querySelector('.cur-doc-crumb').addEventListener('click', () => revealInDocNav(n.isConstructor ? n.name : parent));
    const main = v.querySelector('.cur-doc-main');
    if (main) main.scrollTop = 0;
  };
  // ----- Docs navigator (DS DocsNavigator, board 6.1 / 6.3): the Docs side panel as screens -----
  // GEE's ee-docs-list (one tree of ee-zippy groups holding ee-node-summary members) stays in the DOM,
  // hidden; its groups become screens: all groups first, then one group per screen (deeper groups open
  // one more screen). A member opens in the doc tab. The path on show is kept in orbit.docsPath.
  const DOCS_PATH_KEY = 'orbit.docsPath';
  let docTree = null;
  let docPath = [];
  let docFilter = '';
  try { const p = JSON.parse(localStorage.getItem(DOCS_PATH_KEY) || '[]'); if (Array.isArray(p)) docPath = p.filter((x) => typeof x === 'string'); } catch (_) { /* ignore */ }
  const buildDocTree = () => {
    const list = document.querySelector('ee-docs-list');
    const sr = list && list.shadowRoot;
    if (!sr) return null;
    const slot = (z, name) => [...z.children].find((c) => c.getAttribute('slot') === name);
    const group = (z) => {
      const h = slot(z, 'header');
      const b = slot(z, 'body');
      const g = { title: h ? h.textContent.trim() : '', groups: [], members: [] };
      for (const c of (b ? b.children : [])) {
        if (c.tagName === 'EE-ZIPPY') g.groups.push(group(c));
        else if (c.tagName === 'EE-NODE-SUMMARY' && c.node && c.node.name) g.members.push(c.node);
      }
      g.total = g.members.length + g.groups.reduce((t, x) => t + x.total, 0);
      return g;
    };
    const root = { title: '', groups: [...sr.children].filter((c) => c.tagName === 'EE-ZIPPY').map(group), members: [] };
    root.total = root.groups.reduce((t, x) => t + x.total, 0);
    return root.groups.length && root.total > 100 ? root : null;
  };
  const docGroupAt = (path) => {
    let g = docTree;
    const chain = [];
    for (const t of path) {
      const next = g && g.groups.find((x) => x.title === t);
      if (!next) break;
      chain.push(next);
      g = next;
    }
    return chain;
  };
  const docAllMembers = (g, out = []) => { out.push(...g.members); g.groups.forEach((x) => docAllMembers(x, out)); return out; };
  const docArgs = (n) => {
    const args = (n.signature && n.signature.args) || [];
    return (n.isFunction && !n.isStatic ? args.slice(1) : args).map((a) => a.name).join(', ');
  };
  const dnEl = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const dnIcon = (icon, cls = 'cur-dnav-ic') => { const e = dnEl('span', cls); e.style.setProperty('--i', `var(--cur-icon-${icon})`); return e; };
  // loading: skeleton rows while GEE has not listed anything yet (DS DocsNavigator / ScriptsNavigator / AssetsNavigator)
  const dnSkel = (label) => {
    const w = dnEl('div', 'cur-dnav-skel');
    w.setAttribute('role', 'status');
    const t = dnEl('div', 'cur-dnav-skel-label');
    t.append(dnIcon('loader', 'cur-dnav-skel-ic'), label);
    w.append(t);
    [62, 78, 54, 70, 46, 66, 58].forEach((pct) => { const r = dnEl('div', 'cur-dnav-skel-row'); r.style.setProperty('--w', `${pct}%`); w.append(r); });
    return w;
  };
  // a screen that takes a while to open (GEE loads projects, repositories and folders lazily): after
  // 250 ms the list gives way to skeleton rows, "Opening <name>…", while the header stays usable
  const dnSlow = (nav, isCurrent, name) => setTimeout(() => {
    if (!isCurrent() || !nav.classList.contains('is-loading')) return;
    const list = nav.querySelector('.cur-dnav-list');
    if (!list || list.querySelector(':scope > .cur-dnav-skel')) return;
    list.textContent = '';
    list.append(dnSkel(name ? `Opening ${name}…` : 'Loading…'));
  }, 400);
  const dnSec = (label, count) => {
    const h = dnEl('div', 'cur-dnav-sec', label);
    if (count != null) h.append(' ', dnEl('span', '', String(count)));
    return h;
  };
  const dnGroupRow = (g, label = g.title) => {
    const b = dnEl('button', 'cur-dnav-row is-group');
    b.type = 'button';
    b.title = g.title;
    b.append(dnIcon('braces'), dnEl('code', '', label), dnEl('small', '', String(g.total)), dnIcon('chevron', 'cur-dnav-go'));
    b.addEventListener('click', () => { docPath = [...docPath, g.title]; docFilter = ''; renderDocNav(true); });
    return b;
  };
  const dnMemberRow = (n, label, hit = '') => {
    const b = dnEl('button', `cur-dnav-row${hit ? ' cur-dnav-hit' : ''}`);
    b.type = 'button';
    b.title = n.name;
    b.dataset.name = n.name;
    const code = dnEl('code');
    const at = hit ? label.toLowerCase().indexOf(hit.toLowerCase()) : -1;
    if (at >= 0) code.append(label.slice(0, at), dnEl('mark', '', label.slice(at, at + hit.length)), label.slice(at + hit.length));
    else code.append(label);
    code.append(dnEl('span', '', `(${docArgs(n)})`));
    b.append(code);
    if (hit) b.append(dnEl('small', '', n.name.split('.').slice(0, -1).join('.')));
    b.addEventListener('click', () => openDoc(n));
    return b;
  };
  const markDocNav = () => {
    if (typeof markScriptNav === 'function') markScriptNav();
    const cur = docActive && docTabs[0] ? docTabs[0].name : null;
    document.querySelectorAll('.cur-dnav .cur-dnav-row[data-name]').forEach((r) => {
      if (r.dataset.name === cur) r.setAttribute('aria-current', 'page'); else r.removeAttribute('aria-current');
    });
  };
  const docNavHost = () => {
    const list = document.querySelector('ee-docs-list');
    return list && list.parentElement;
  };
  const renderDocNav = (moved = false) => {
    const host = docNavHost();
    if (!host) return;
    if (!docTree) docTree = buildDocTree();
    if (docTree && !docTree.groups.length) docTree = null;
    let nav = host.querySelector(':scope > .cur-dnav');
    if (!nav) {
      nav = dnEl('div', 'cur-dnav');
      host.appendChild(nav);
      host.classList.add('cur-dnav-host');
    }
    if (!docTree) { // GEE has not built the API list yet: the 1 s check draws it when it has
      nav.textContent = '';
      nav.append(dnSkel('Loading the API reference…'));
      return;
    }
    const chain = docGroupAt(docPath);
    docPath = chain.map((g) => g.title);
    try { localStorage.setItem(DOCS_PATH_KEY, JSON.stringify(docPath)); } catch (_) { /* ignore */ }
    const g = chain[chain.length - 1] || null;
    const had = nav.querySelector('.cur-dnav-filter input');
    const focused = had && document.activeElement === had;
    nav.textContent = '';
    if (g) {
      const title = dnEl('div', 'cur-dnav-title');
      const crumbs = dnEl('div', 'cur-dnav-crumbs');
      const back = dnEl('button', 'cur-dnav-back');
      back.type = 'button';
      back.title = 'Back';
      back.setAttribute('aria-label', 'Back');
      back.addEventListener('click', () => { docPath = docPath.slice(0, -1); docFilter = ''; renderDocNav(true); });
      const home = dnEl('button', 'cur-dnav-home');
      home.type = 'button';
      home.title = 'All groups';
      home.setAttribute('aria-label', 'All groups');
      home.addEventListener('click', () => { docPath = []; docFilter = ''; renderDocNav(true); });
      crumbs.append(back, home);
      // the group's own name parts before it: a link where that part is a screen of the path
      const parts = g.title.split('.');
      parts.slice(0, -1).forEach((part, i) => {
        const t = parts.slice(0, i + 1).join('.');
        const at = chain.findIndex((x) => x.title === t);
        crumbs.append(dnEl('i', '', '/'));
        if (at >= 0) {
          const c = dnEl('button', 'cur-dnav-crumb', part);
          c.type = 'button';
          c.addEventListener('click', () => { docPath = docPath.slice(0, at + 1); docFilter = ''; renderDocNav(true); });
          crumbs.append(c);
        } else crumbs.append(dnEl('span', 'cur-dnav-crumb is-text', part));
      });
      const head = dnEl('div', 'cur-dnav-head');
      const tile = dnEl('span', 'cur-dnav-tile');
      tile.append(dnIcon('braces', 'cur-dnav-tile-ic'));
      const name = dnEl('div', 'cur-dnav-name');
      const b = dnEl('b');
      if (parts.length > 1) b.append(dnEl('span', '', `${parts.slice(0, -1).join('.')}.`));
      b.append(parts[parts.length - 1]);
      name.append(b); // no member count under the name (DS DocsNavigator)
      head.append(tile, name);
      title.append(crumbs, head);
      nav.append(title);
    }
    const fwrap = dnEl('label', 'cur-dnav-filter');
    const input = dnEl('input');
    input.type = 'search';
    input.placeholder = g ? `Filter in ${g.title}` : 'Filter all methods';
    input.setAttribute('aria-label', input.placeholder);
    input.spellcheck = false;
    input.value = docFilter;
    fwrap.append(input);
    nav.append(fwrap);
    const list = dnEl('div', 'cur-dnav-list');
    nav.append(list);
    const fill = () => {
      list.textContent = '';
      const q = docFilter.trim();
      if (q) {
        const pool = g ? docAllMembers(g) : docAllMembers(docTree);
        const lq = q.toLowerCase();
        const hits = pool.filter((n) => n.name.split('.').pop().toLowerCase().includes(lq))
          .sort((a, b) => {
            const x = a.name.split('.').pop().toLowerCase(), y = b.name.split('.').pop().toLowerCase();
            return (x.startsWith(lq) ? 0 : 1) - (y.startsWith(lq) ? 0 : 1) || x.length - y.length || x.localeCompare(y);
          });
        list.append(dnSec('Results', hits.length));
        if (!hits.length) list.append(dnEl('div', 'cur-dnav-empty', 'No methods match.'));
        hits.slice(0, 200).forEach((n) => list.append(dnMemberRow(n, n.name.split('.').pop(), q)));
      } else if (!g) {
        list.append(dnSec('Earth Engine API', docTree.groups.length));
        docTree.groups.forEach((x) => list.append(dnGroupRow(x)));
      } else {
        const short = (n) => (n.name.startsWith(`${g.title}.`) ? n.name.slice(g.title.length + 1) : n.name);
        const ctor = g.members.filter((n) => n.name === g.title);
        const stat = g.members.filter((n) => n.name !== g.title && n.isStatic);
        const inst = g.members.filter((n) => n.name !== g.title && !n.isStatic);
        if (g.groups.length) { list.append(dnSec('Groups', g.groups.length)); g.groups.forEach((x) => list.append(dnGroupRow(x, x.title.split('.').pop()))); }
        if (ctor.length) { list.append(dnSec(ctor.length > 1 ? 'Constructors' : 'Constructor')); ctor.forEach((n) => list.append(dnMemberRow(n, n.name))); }
        if (stat.length) { list.append(dnSec(inst.length || ctor.length ? 'Static methods' : 'Functions', stat.length)); stat.forEach((n) => list.append(dnMemberRow(n, short(n)))); }
        if (inst.length) { list.append(dnSec('Methods', inst.length)); inst.forEach((n) => list.append(dnMemberRow(n, short(n)))); }
      }
      markDocNav();
    };
    input.addEventListener('input', () => { docFilter = input.value; fill(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && input.value) { e.preventDefault(); e.stopPropagation(); input.value = ''; docFilter = ''; fill(); }
      if (e.key === 'Enter') { const first = list.querySelector('.cur-dnav-row'); if (first) first.click(); }
    });
    fill();
    if (focused) input.focus();
    if (moved) {
      list.scrollTop = 0;
      nav.classList.remove('cur-dnav-in');
      void nav.offsetWidth;
      nav.classList.add('cur-dnav-in');
      const cur = list.querySelector('.cur-dnav-row[aria-current]');
      if (cur) cur.scrollIntoView({ block: 'center' });
    }
  };
  // the doc page's breadcrumb: show that group in the Docs panel (and open the panel)
  const revealInDocNav = (title) => {
    if (!docTree) docTree = buildDocTree();
    if (!docTree) return;
    const find = (g, path) => {
      for (const x of g.groups) {
        if (x.title === title) return [...path, x.title];
        const r = find(x, [...path, x.title]);
        if (r) return r;
      }
      return null;
    };
    const path = find(docTree, []);
    if (!path) return;
    docPath = path;
    docFilter = '';
    renderDocNav(true);
    const rail = document.querySelector('#cur-rail button[aria-label="Docs"]');
    if (rail && rail.getAttribute('aria-pressed') !== 'true') rail.click();
  };

  // ----- Scripts navigator (DS ScriptsNavigator, board 6.4 / 6.5) -----
  // The Scripts panel as screens, like the Docs navigator: repositories first, then one repository or
  // folder per screen. GEE's tree stays in the DOM, hidden (.cur-snav-host), and is driven: a screen
  // expands its repository or folder in GEE (which loads it lazily) and reads the items; a script row
  // clicks GEE's item (through the tabs' tree listener); the row's actions click GEE's own buttons.
  // The screen on show is the workspace: the first save of a new script, and New file / New folder,
  // default to it (prefillSave).
  const SCRIPTS_PATH_KEY = 'orbit.scriptsPath';
  let snavPath = []; // [repository, folder, ...]
  let snavFilter = '';
  let snavSeq = 0;
  let snavDirty = false;
  try { const p = JSON.parse(localStorage.getItem(SCRIPTS_PATH_KEY) || '[]'); if (Array.isArray(p)) snavPath = p.filter((x) => typeof x === 'string'); } catch (_) { /* ignore */ }
  const snavHost = () => document.querySelector('.repo-manager');
  const snavGroups = (host) => [...host.querySelectorAll(':scope > .repo-list')].map((l) => {
    const z = l.querySelector(':scope > ee-zippy');
    const head = z && z.querySelector(':scope > [slot=header]');
    const m = /\((\d+)\)/.exec(head ? head.textContent : '');
    return { label: ((/label-(\w+)/.exec(l.className) || [])[1] || ''), zippy: z, head, count: m ? +m[1] : null,
      repos: [...l.querySelectorAll('.repos-container > .zippy.tree')] };
  });
  const snavRepos = (host) => [...host.querySelectorAll('.zippy.tree')];
  const snavRepo = (host, name) => snavRepos(host).find((z) => repoName(z) === name) || null;
  const snavLoaded = (owner) => (owner.classList.contains('zippy')
    ? !owner.classList.contains('collapsed') && levelItems(owner).length > 0
    : levelItems(owner).length > 0 || owner.classList.contains('empty'));
  const snavOpen = (owner) => {
    if (owner.classList.contains('zippy')) {
      if (owner.classList.contains('collapsed')) { const h = owner.querySelector(':scope > .header'); if (h) h.click(); }
    } else {
      const z = owner.querySelector(':scope > ee-zippy');
      if (z && !z.hasAttribute('expanded')) { const h = z.querySelector(':scope > [slot=header]'); if (h) h.click(); }
    }
  };
  const snavWritable = (zippy) => !!zippy && /\baccess-(owner|writer)\b/.test(zippy.className);
  // the user's own prefix ("users/name/"), so their repositories show by their short name
  const snavMine = (host) => {
    const own = snavGroups(host).find((g) => g.label === 'owner');
    const r = own && own.repos[0] && repoName(own.repos[0]);
    return r ? r.replace(/[^/]+$/, '') : '';
  };
  const snavRepoParts = (name, mine) => (mine && name.startsWith(mine)
    ? [mine, name.slice(mine.length)] : [name.replace(/[^/]+$/, ''), name.replace(/^.*\//, '')]);
  // walk the path in GEE's tree, opening each level; drops what no longer exists
  const snavResolve = async (host, path, seq) => {
    const chain = [];
    if (!path.length) return chain;
    let repo = snavRepo(host, path[0]);
    if (!repo) { // its access group may be closed
      snavGroups(host).forEach((g) => { if (g.zippy && !g.zippy.hasAttribute('expanded') && g.head) g.head.click(); });
      repo = await waitFor(() => snavRepo(host, path[0]), 3000);
    }
    if (!repo || seq !== snavSeq) return chain;
    chain.push({ name: path[0], el: repo });
    let owner = repo;
    for (let i = 1; i <= path.length; i++) {
      if (!snavLoaded(owner)) { snavOpen(owner); await waitFor(() => snavLoaded(owner), 5000); }
      if (seq !== snavSeq || i === path.length) break;
      const next = levelItems(owner).find((it) => it.classList.contains('tree-folder') && itemName(it) === path[i]);
      if (!next) break;
      chain.push({ name: path[i], el: next });
      owner = next;
    }
    return chain;
  };
  const snavCurrent = () => {
    const t = activeTab();
    return { label: scriptTitle().label, key: t && tabKey(t), dirty: scriptTitle().dirty, doc: !!docActive || histActive };
  };
  const snavAct = (icon, label, btn, danger) => {
    const b = dnEl('button', `cur-snav-act${danger ? ' is-danger' : ''}`);
    b.type = 'button';
    b.title = label;
    b.setAttribute('aria-label', label);
    b.style.setProperty('--i', `var(--cur-icon-${icon})`);
    b.addEventListener('click', (e) => { e.stopPropagation(); press(btn, ['mousedown', 'mouseup', 'click']); });
    return b;
  };
  // GEE's inline renamer is placed over its own (hidden) item: run it and put it over the row
  const renameRow = async (item, row) => {
    const btn = item.querySelector(':scope > .rename-button');
    if (!btn) return;
    press(btn, ['mousedown', 'mouseup', 'click']);
    const box = await waitFor(() => [...document.querySelectorAll('body > .ee-renamer')].find((x) => x.style.display !== 'none'), 1500);
    if (!box || !row.isConnected) return;
    const r = row.getBoundingClientRect();
    box.classList.add('cur-snav-renamer');
    Object.assign(box.style, { left: `${Math.round(r.left)}px`, top: `${Math.round(r.top)}px`, width: `${Math.round(r.width)}px` });
    const f = box.querySelector('input');
    if (f) { f.focus(); f.select(); }
  };
  // Duplicate: open the script, then GEE's Save as
  const duplicateScript = async (item, name) => {
    if (scriptTitle().label !== name) {
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
      ev.orbitNav = true;
      item.dispatchEvent(ev);
      if (!(await waitFor(() => scriptTitle().label === name, 8000))) return;
      await sleep(300);
    }
    pickFrom('save-button', /^Save as/i);
  };
  const snavMenu = (anchor, items) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
    menuEl = buildMenu(items);
    menuEl.classList.add('cur-side-menu');
    document.body.appendChild(menuEl);
    const r = anchor.getBoundingClientRect();
    const h = menuEl.offsetHeight;
    menuEl.style.left = `${Math.round(Math.min(r.left, window.innerWidth - menuEl.offsetWidth - 8))}px`;
    menuEl.style.top = `${Math.round(r.bottom + 4 + h > window.innerHeight ? Math.max(8, r.top - h - 4) : r.bottom + 4)}px`;
    anchor.setAttribute('aria-expanded', 'true');
  };
  const snavFileRow = (item, path, hit, where) => {
    const name = itemName(item);
    const wrap = dnEl('div', 'cur-snav-item');
    const b = dnEl('button', `cur-dnav-row${hit ? ' cur-dnav-hit' : ''}`);
    b.type = 'button';
    b.title = path.join('/');
    b.dataset.path = path.join('/');
    b.dataset.label = name;
    const code = dnEl('code');
    const at = hit ? name.toLowerCase().indexOf(hit.toLowerCase()) : -1;
    if (at >= 0) code.append(name.slice(0, at), dnEl('mark', '', name.slice(at, at + hit.length)), name.slice(at + hit.length));
    else code.append(name);
    b.append(dnIcon('file-code', 'cur-dnav-ic cur-snav-file'), code);
    if (where) b.append(dnEl('small', '', where));
    b.addEventListener('click', () => {
      const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
      ev.orbitNav = true;
      item.dispatchEvent(ev);
    });
    wrap.append(b);
    const acts = dnEl('div', 'cur-snav-acts');
    const repo = path[0];
    const file = path.slice(1).join('/');
    // the last change, from the file's history (cached; GEE's tree has no dates)
    const when = dnEl('small', 'cur-snav-when');
    b.append(when);
    fileHistory(repo, file).then((h) => {
      const c = h && h[0];
      if (!c) return;
      when.textContent = relTime(c.timestamp);
      b.title = `${path.join('/')}\nLast change ${fullTime(c.timestamp)} by ${authorName(c.author)}: ${c.message}`;
    }, () => {});
    const hist = dnEl('button', 'cur-snav-act');
    hist.type = 'button';
    hist.title = 'Revision history';
    hist.setAttribute('aria-label', 'Revision history');
    hist.style.setProperty('--i', 'var(--cur-icon-history)');
    hist.addEventListener('click', (e) => { e.stopPropagation(); openHistory({ type: 'FILE', repo, path: file, name, opener: hist }); });
    const more = dnEl('button', 'cur-snav-act');
    more.type = 'button';
    more.title = 'More actions';
    more.setAttribute('aria-label', 'More actions');
    more.setAttribute('aria-haspopup', 'menu');
    more.style.setProperty('--i', 'var(--cur-icon-ellipsis)');
    more.addEventListener('click', (e) => {
      e.stopPropagation();
      const gb = (cls) => item.querySelector(`:scope > .${cls}`);
      const req = `require('${repo}:${file.replace(/\.js$/, '')}')`;
      snavMenu(more, [
        { label: 'Open', icon: 'file-code', run: () => b.click() },
        { label: 'Revision history…', icon: 'history', run: () => openHistory({ type: 'FILE', repo, path: file, name, opener: more }) },
        '-',
        { label: 'Copy require(…)', icon: 'braces', run: () => copyText(req) },
        gb('import-button') && { label: 'Import into script', icon: 'import', run: () => press(gb('import-button'), ['mousedown', 'mouseup', 'click']) },
        { label: 'Copy link', icon: 'link', run: () => copyText(scriptLink(repo, file)) },
        { label: 'Open in Google Source', icon: 'external-link', run: () => window.open(gitWeb(repo, file), '_blank', 'noopener') },
        '-',
        { label: 'Duplicate…', icon: 'copy-plus', run: () => duplicateScript(item, name) },
        gb('rename-button') && { label: 'Rename', icon: 'pencil', run: () => renameRow(item, b) },
        gb('delete-button') && { label: 'Delete', icon: 'trash', danger: true, run: () => press(gb('delete-button'), ['mousedown', 'mouseup', 'click']) },
      ].filter(Boolean));
    });
    acts.append(hist, more);
    if (acts.children.length) wrap.append(acts);
    return wrap;
  };
  const snavFolderRow = (item, onOpen) => {
    const b = dnEl('button', 'cur-dnav-row is-group');
    b.type = 'button';
    b.title = itemName(item);
    const n = levelItems(item).length;
    b.append(dnIcon('folder', 'cur-dnav-ic cur-snav-folder'), dnEl('code', '', itemName(item)));
    if (n) b.append(dnEl('small', '', String(n)));
    b.append(dnIcon('chevron', 'cur-dnav-go'));
    b.addEventListener('click', onOpen);
    return b;
  };
  const markScriptNav = () => {
    const cur = snavCurrent();
    document.querySelectorAll('.cur-snav .cur-dnav-row[data-path]').forEach((r) => {
      const on = !cur.doc && r.dataset.label === cur.label && (!cur.key || cur.key === r.dataset.path);
      if (on) r.setAttribute('aria-current', 'page'); else r.removeAttribute('aria-current');
      r.classList.toggle('is-dirty', on && cur.dirty);
    });
  };
  const snavGo = (path) => { snavPath = path; snavFilter = ''; renderScriptNav(true); };
  const renderScriptNav = async (moved = false) => {
    const host = snavHost();
    if (!host) return;
    const seq = ++snavSeq;
    let nav = host.querySelector(':scope > .cur-snav');
    if (!nav) {
      nav = dnEl('div', 'cur-dnav cur-snav');
      const head = host.querySelector(':scope > .cur-side-head');
      if (head) head.after(nav); else host.prepend(nav);
      host.classList.add('cur-snav-host');
    }
    const need = snavPath.length && !snavRepo(host, snavPath[0]);
    if (need || (snavPath.length && moved)) nav.classList.add('is-loading');
    if (!nav.firstChild) nav.classList.add('is-loading');
    if (!nav.firstChild) nav.append(dnSkel(need || !snavPath.length ? 'Loading repositories…' : `Opening ${snavPath[snavPath.length - 1].split('/').pop()}…`));
    if (moved && snavPath.length) dnSlow(nav, () => seq === snavSeq, snavPath[snavPath.length - 1].split('/').pop());
    // the access groups are opened once, so every repository is listed
    if (!snavPath.length) snavGroups(host).forEach((g) => { if (g.zippy && !g.zippy.hasAttribute('expanded') && g.head) g.head.click(); });
    const chain = await snavResolve(host, snavPath, seq);
    if (seq !== snavSeq) return;
    nav.classList.remove('is-loading');
    if (snavDirty) { snavDirty = false; setTimeout(() => { if (seq === snavSeq) renderScriptNav(false); }, 250); }
    snavPath = chain.map((c) => c.name);
    try { localStorage.setItem(SCRIPTS_PATH_KEY, JSON.stringify(snavPath)); } catch (_) { /* ignore */ }
    const mine = snavMine(host);
    const owner = chain.length ? chain[chain.length - 1].el : null;
    const repoEl = chain.length ? chain[0].el : null;
    const had = nav.querySelector('.cur-dnav-filter input');
    const focused = had && document.activeElement === had;
    const keepScroll = !moved && nav.querySelector('.cur-dnav-list') ? nav.querySelector('.cur-dnav-list').scrollTop : 0;
    nav.textContent = '';
    if (owner) {
      const title = dnEl('div', 'cur-dnav-title');
      const crumbs = dnEl('div', 'cur-dnav-crumbs');
      const back = dnEl('button', 'cur-dnav-back');
      back.type = 'button';
      back.title = 'Back';
      back.setAttribute('aria-label', 'Back');
      back.addEventListener('click', () => snavGo(snavPath.slice(0, -1)));
      const home = dnEl('button', 'cur-dnav-home');
      home.type = 'button';
      home.title = 'All repositories';
      home.setAttribute('aria-label', 'All repositories');
      home.addEventListener('click', () => snavGo([]));
      crumbs.append(back, home);
      const [pre, short] = snavRepoParts(snavPath[0], mine);
      // the repository's git tools, at the crumbs' right end
      const tools = dnEl('span', 'cur-snav-tools');
      const tool = (icon, label, run) => {
        const t = dnEl('button', 'cur-snav-act');
        t.type = 'button';
        t.title = label;
        t.setAttribute('aria-label', label);
        t.style.setProperty('--i', `var(--cur-icon-${icon})`);
        t.addEventListener('click', (e) => { e.stopPropagation(); run(t); });
        return t;
      };
      const repoBtn = (cls) => repoEl.querySelector(`:scope > .header > .${cls}`);
      tools.append(
        tool('terminal', 'Copy git clone command', (t) => { copyText(`git clone ${GIT_HOST}/${snavPath[0]}`); flashCopied(t); }),
        tool('external-link', 'Open in Google Source', () => window.open(gitWeb(snavPath[0], snavPath.slice(1).join('/')), '_blank', 'noopener')),
      );
      if (repoBtn('history-button')) tools.append(tool('history', 'Revision history', (t) => { histOpener = t; histRepo = snavPath[0]; press(repoBtn('history-button'), ['mousedown', 'mouseup', 'click']); }));
      if (repoBtn('config-button')) tools.append(tool('settings', 'Configure', () => press(repoBtn('config-button'), ['mousedown', 'mouseup', 'click'])));
      if (chain.length === 1) {
        const g = snavGroups(host).find((x) => x.repos.includes(repoEl));
        if (g) crumbs.append(dnEl('i', '', '/'), dnEl('span', 'cur-dnav-crumb is-text', g.label));
      } else {
        chain.slice(0, -1).forEach((c, i) => {
          const cb = dnEl('button', 'cur-dnav-crumb', i ? c.name : short);
          cb.type = 'button';
          cb.addEventListener('click', () => snavGo(snavPath.slice(0, i + 1)));
          crumbs.append(dnEl('i', '', '/'), cb);
        });
      }
      crumbs.append(tools);
      const head = dnEl('div', 'cur-dnav-head');
      const tile = dnEl('span', 'cur-dnav-tile');
      tile.append(dnIcon(chain.length === 1 ? 'package' : 'folder-open', 'cur-dnav-tile-ic'));
      const name = dnEl('div', 'cur-dnav-name');
      const b = dnEl('b');
      if (chain.length === 1) { if (pre) b.append(dnEl('span', '', pre)); b.append(short); } else {
        b.append(dnEl('span', '', `${[short, ...snavPath.slice(1, -1)].join('/')}/`), snavPath[snavPath.length - 1]);
      }
      // no folder / script count under the name (DS ScriptsNavigator); an empty one says so
      name.append(b);
      if (!levelItems(owner).length) name.append(dnEl('small', '', 'Empty'));
      head.append(tile, name);
      title.append(crumbs, head);
      if (snavWritable(repoEl)) {
        const ws = dnEl('div', 'cur-snav-ws');
        ws.title = 'New files and folders, and the first save of a new script, go here';
        ws.append(dnIcon('folder-check', 'cur-snav-ws-ic'), dnEl('span', '', 'New scripts are saved here'));
        title.append(ws);
      }
      nav.append(title);
    }
    const fwrap = dnEl('label', 'cur-dnav-filter');
    const input = dnEl('input');
    input.type = 'search';
    input.placeholder = owner ? `Filter in ${snavPath.length > 1 ? snavPath[snavPath.length - 1] : snavRepoParts(snavPath[0], mine)[1]}` : 'Filter repositories';
    input.setAttribute('aria-label', input.placeholder);
    input.spellcheck = false;
    input.value = snavFilter;
    fwrap.append(input);
    nav.append(fwrap);
    const list = dnEl('div', 'cur-dnav-list');
    nav.append(list);
    const repoRow = (z) => {
      const rb = dnEl('button', 'cur-dnav-row is-group');
      rb.type = 'button';
      const full = repoName(z);
      rb.title = full;
      const [p2, s2] = snavRepoParts(full, mine);
      const code = dnEl('code');
      if (p2 && p2 !== mine) code.append(dnEl('span', '', p2));
      code.append(s2);
      rb.append(dnIcon('package', 'cur-dnav-ic cur-snav-repo'), code, dnIcon('chevron', 'cur-dnav-go'));
      rb.addEventListener('click', () => snavGo([full]));
      return rb;
    };
    const fill = () => {
      list.textContent = '';
      const q = snavFilter.trim().toLowerCase();
      if (!owner) {
        const groups = snavGroups(host);
        let shown = 0;
        for (const g of groups) {
          const rs = g.repos.filter((z) => !q || repoName(z).toLowerCase().includes(q));
          if (!rs.length && q) continue;
          list.append(dnSec(g.label, g.count != null ? g.count : rs.length));
          rs.forEach((z) => { list.append(repoRow(z)); shown++; });
        }
        const ex = host.querySelector(':scope > .zippy.tree.examples');
        if (!q && !groups.some((g) => g.repos.length)) { list.textContent = ''; list.append(dnSkel('Loading repositories…')); return; }
        if (ex && (!q || 'examples'.includes(q))) { list.append(dnSec('Examples'), repoRow(ex)); shown++; }
        if (q && !shown) list.append(dnEl('div', 'cur-dnav-empty', 'No repositories match.'));
        return;
      }
      if (q) { // everything GEE has loaded under this screen
        const hits = [];
        const walk = (o, rel) => levelItems(o).forEach((it) => {
          const n = itemName(it);
          if (it.classList.contains('tree-folder')) walk(it, [...rel, n]);
          else if (n.toLowerCase().includes(q)) hits.push([it, rel]);
        });
        walk(owner, []);
        list.append(dnSec('Results', hits.length));
        if (!hits.length) list.append(dnEl('div', 'cur-dnav-empty', 'No scripts match.'));
        hits.slice(0, 200).forEach(([it, rel]) => list.append(snavFileRow(it, [...snavPath, ...rel, itemName(it)], snavFilter.trim(), rel.join('/'))));
        markScriptNav();
        return;
      }
      const items = levelItems(owner);
      const folders = items.filter((i) => i.classList.contains('tree-folder'));
      const files = items.filter((i) => i.classList.contains('tree-file'));
      if (folders.length) {
        list.append(dnSec('Folders', folders.length));
        folders.forEach((f) => list.append(snavFolderRow(f, () => snavGo([...snavPath, itemName(f)]))));
      }
      if (files.length) {
        list.append(dnSec('Scripts', files.length));
        files.forEach((f) => list.append(snavFileRow(f, [...snavPath, itemName(f)])));
      }
      if (!items.length) {
        const empty = dnEl('div', 'cur-dnav-empty cur-snav-empty', 'This folder is empty.');
        if (snavWritable(repoEl)) {
          const nb = dnEl('button', 'cur-snav-new');
          nb.type = 'button';
          nb.append(dnIcon('file-plus', 'cur-dnav-ic'), 'New file');
          nb.addEventListener('click', () => pressGeeMenuItem(document.querySelector('ee-new-script-menu'), /^File$/i));
          empty.append(nb);
        }
        list.append(empty);
      }
      markScriptNav();
    };
    input.addEventListener('input', () => { snavFilter = input.value; fill(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && input.value) { e.preventDefault(); e.stopPropagation(); input.value = ''; snavFilter = ''; fill(); }
      if (e.key === 'Enter') { const first = list.querySelector('.cur-dnav-row'); if (first) first.click(); }
    });
    fill();
    if (focused) input.focus();
    if (moved) {
      list.scrollTop = 0;
      nav.classList.remove('cur-dnav-in');
      void nav.offsetWidth;
      nav.classList.add('cur-dnav-in');
      const cur = list.querySelector('.cur-dnav-row[aria-current]');
      if (cur) cur.scrollIntoView({ block: 'center' });
    } else list.scrollTop = keepScroll;
  };
  // the workspace for GEE's save dialog: [repository, folders] when the screen is a writable folder
  // (the navigator's first screen falls back to the last writable screen shown, orbit.scriptsWorkspace)
  const SCRIPTS_WS_KEY = 'orbit.scriptsWorkspace';
  const snavWorkspace = () => {
    const host = snavHost();
    if (!host) return null;
    const repo = snavPath.length && snavRepo(host, snavPath[0]);
    if (repo && snavWritable(repo)) {
      try { localStorage.setItem(SCRIPTS_WS_KEY, JSON.stringify(snavPath)); } catch (_) { /* ignore */ }
      return [...snavPath];
    }
    if (snavPath.length) return null;
    try {
      const last = JSON.parse(localStorage.getItem(SCRIPTS_WS_KEY) || 'null');
      if (Array.isArray(last) && last.length && last.every((x) => typeof x === 'string') && snavWritable(snavRepo(host, last[0]))) return last;
    } catch (_) { /* ignore */ }
    return null;
  };
  // GEE's save / new file / new folder dialog (ee-commit-config-dialog: a repository select and a path
  // in it), filled with the workspace: the first save of a new script and creations, never a Save as
  // GEE's save / new file / new folder dialog (ee-commit-config-dialog: a repository select and a path in
  // it; GEE reads both on OK) for the first save of a new script and for creations, never a Save as.
  // With a workspace it is locked to it: the select is hidden, the field shows the workspace
  // ("mapbiomas / curso /") and only the name is typed; the folders are put back in front of the name
  // just before GEE reads it (capture phase of OK / Enter). "Change location" unlocks it.
  const prefillSave = async (d) => {
    const ws = snavWorkspace();
    if (!ws) return;
    let sr, dd, inp;
    for (let i = 0; i < 40 && !(dd && inp); i++) {
      await new Promise((r) => requestAnimationFrame(r));
      sr = d.shadowRoot;
      dd = sr && sr.querySelector('ee-dropdown-menu.repo-select');
      inp = sr && sr.querySelector('ee-input.script-path');
    }
    const cfg = d.config;
    if (!dd || !inp || !cfg) return;
    const firstSave = cfg.action === 'update' && cfg.fileType === 'file' && scriptTitle().label === NEW_LABEL && !String(cfg.filepath || '').includes('/');
    if (!firstSave && cfg.action !== 'create') return;
    const repos = d.writeableRepoNames || [];
    const at = repos.indexOf(ws[0]);
    if (at < 0) return;
    dd.selectedIndex = at;
    const folders = ws.slice(1);
    const prefix = folders.length ? `${folders.join('/')}/` : '';
    const field = (function deep(root) {
      const x = root.querySelector('input');
      if (x) return x;
      for (const el of root.querySelectorAll('*')) if (el.shadowRoot) { const y = deep(el.shadowRoot); if (y) return y; }
      return null;
    })(inp.shadowRoot || inp);
    const pi = inp.shadowRoot && inp.shadowRoot.querySelector('paper-input');
    const picker = sr.querySelector('.path-picker');
    const box = sr.querySelector('.save-script-content .filepath');
    if (!picker || !box || picker.querySelector('.cur-ws-path')) return;
    const wsLabel = `${[snavRepoParts(ws[0], snavMine(snavHost()))[1], ...folders].join(' / ')} /`;
    const path = document.createElement('span');
    path.className = 'cur-ws-path';
    const pathTx = document.createElement('span');
    pathTx.textContent = wsLabel;
    path.append(pathTx);
    path.title = [ws[0], ...folders].join('/');
    const hint = document.createElement('div');
    hint.className = 'cur-ws-hint';
    const hintTx = document.createElement('span');
    const change = document.createElement('button');
    change.type = 'button';
    change.className = 'cur-ws-change';
    hint.append(hintTx, change);
    box.append(hint);
    const locked = () => d.hasAttribute('cur-ws');
    // locked: the workspace's repository picked, its folders shown before the name; unlocked: the folders back in the field
    const lock = (on) => {
      const v = String(inp.value || '');
      if (on) {
        dd.selectedIndex = at;
        inp.value = prefix && v.startsWith(prefix) ? v.slice(prefix.length) : v.replace(/^.*\//, '');
        picker.insertBefore(path, inp);
      } else {
        inp.value = prefix + v;
        path.remove();
      }
      d.toggleAttribute('cur-ws', on);
      if (pi) pi.toggleAttribute('cur-tight', on);
      hintTx.textContent = on ? 'Saved in your workspace. ' : '';
      change.textContent = on ? 'Change location' : `Use workspace (${wsLabel.replace(/ \/$/, '')})`;
      if (field) { field.focus(); const fv = field.value; try { field.setSelectionRange(on ? 0 : fv.lastIndexOf('/') + 1, fv.length); } catch (_) { /* ignore */ } }
    };
    const compose = () => { if (locked() && prefix && !String(inp.value).startsWith(prefix)) inp.value = prefix + String(inp.value).replace(/^\/+/, ''); };
    const isOk = (e) => e.composedPath().some((el) => el.classList && el.classList.contains('ok-button'));
    for (const type of ['pointerdown', 'mousedown', 'click']) sr.addEventListener(type, (e) => { if (isOk(e)) compose(); }, true);
    sr.addEventListener('keydown', (e) => { if (e.key === 'Enter') compose(); }, true);
    change.addEventListener('click', () => lock(!locked()));
    inp.value = String(inp.value || cfg.filepath || '').replace(/^.*\//, '');
    lock(true);
    if (field) {
      await new Promise((r) => setTimeout(r, 50));
      try { field.focus(); field.select(); } catch (_) { /* ignore */ }
    }
  };


  // ----- Assets navigator (DS AssetsNavigator, board 6.7) -----
  // The Assets panel as screens, like Scripts: the Cloud projects and the legacy root first, then one
  // project or folder per screen, its assets grouped by kind. GEE's tree (.project-list) stays in the
  // DOM, hidden, and is driven the same way (lazy projects and folders are opened in GEE and read);
  // a click on an asset opens GEE's asset details; actions click GEE's own buttons.
  const ASSETS_PATH_KEY = 'orbit.assetsPath';
  let anavPath = []; // [root, folder, ...]
  let anavFilter = '';
  let anavSeq = 0;
  let anavDirty = false; // GEE changed the tree while a screen was opening: look again once it is open
  try { const p = JSON.parse(localStorage.getItem(ASSETS_PATH_KEY) || '[]'); if (Array.isArray(p)) anavPath = p.filter((x) => typeof x === 'string'); } catch (_) { /* ignore */ }
  const anavHost = () => document.querySelector('.asset-manager');
  const anavLists = (host) => [...host.querySelectorAll(':scope > .project-list')].map((pl) => {
    const t = pl.querySelector(':scope > .title');
    const title = t ? t.textContent.trim() : '';
    return { title, legacy: /legacy/i.test(title), roots: [...pl.querySelectorAll('.roots-list .zippy.tree')] };
  });
  const anavRoot = (host, name) => [...host.querySelectorAll('.project-list .zippy.tree')].find((z) => repoName(z) === name) || null;
  const anavIsLegacy = (host, z) => anavLists(host).some((l) => l.legacy && l.roots.includes(z));
  const assetId = (host, path) => {
    const z = anavRoot(host, path[0]);
    const base = z && !anavIsLegacy(host, z) && !path[0].includes('/') ? `projects/${path[0]}/assets` : path[0];
    return [base, ...path.slice(1)].join('/');
  };
  const ASSET_KINDS = [
    ['image-collection', 'Image collections', 'square-stack', 'ee.ImageCollection'],
    ['image', 'Images', 'image', 'ee.Image'],
    ['table', 'Tables', 'table', 'ee.FeatureCollection'],
  ];
  const assetKind = (item) => ASSET_KINDS.find(([k]) => item.classList.contains(`file-type-${k}`)) || null;
  const anavGo = (path) => { anavPath = path; anavFilter = ''; renderAssetNav(true); };
  const anavTool = (icon, label, run) => {
    const t = dnEl('button', 'cur-snav-act');
    t.type = 'button';
    t.title = label;
    t.setAttribute('aria-label', label);
    t.style.setProperty('--i', `var(--cur-icon-${icon})`);
    t.addEventListener('click', (e) => { e.stopPropagation(); run(t); });
    return t;
  };
  const anavPress = (el) => { if (el) press(el, ['mousedown', 'mouseup', 'click']); };
  const anavAssetRow = (host, item, path, hit, where) => {
    const name = itemName(item);
    const kind = assetKind(item);
    const id = assetId(host, path);
    const wrap = dnEl('div', 'cur-snav-item');
    const b = dnEl('button', `cur-dnav-row${hit ? ' cur-dnav-hit' : ''}`);
    b.type = 'button';
    b.title = id;
    const code = dnEl('code');
    const at = hit ? name.toLowerCase().indexOf(hit.toLowerCase()) : -1;
    if (at >= 0) code.append(name.slice(0, at), dnEl('mark', '', name.slice(at, at + hit.length)), name.slice(at + hit.length));
    else code.append(name);
    b.append(dnIcon(kind ? kind[2] : 'file-code', `cur-dnav-ic cur-anav-${kind ? kind[0] : 'file'}`), code);
    if (where) b.append(dnEl('small', '', where));
    b.addEventListener('click', () => anavPress(item.querySelector(':scope > drag-and-drop') || item));
    wrap.append(b);
    const gb = (cls) => item.querySelector(`:scope > .${cls}`);
    const acts = dnEl('div', 'cur-snav-acts');
    if (gb('import-button')) acts.append(anavTool('import', 'Import into script', () => anavPress(gb('import-button'))));
    const more = anavTool('ellipsis', 'More actions', () => snavMenu(more, [
      { label: 'Open details', icon: 'info', run: () => b.click() },
      gb('import-button') && { label: 'Import into script', icon: 'import', run: () => anavPress(gb('import-button')) },
      '-',
      { label: 'Copy asset ID', icon: 'copy', run: () => copyText(id) },
      kind && { label: `Copy as ${kind[3]}(…)`, icon: 'braces', run: () => copyText(`${kind[3]}('${id}')`) },
      '-',
      gb('share-button') && { label: 'Share…', icon: 'users', run: () => anavPress(gb('share-button')) },
      gb('rename-button') && { label: 'Rename', icon: 'pencil', run: () => renameRow(item, b) },
      gb('delete-button') && { label: 'Delete', icon: 'trash', danger: true, run: () => anavPress(gb('delete-button')) },
    ].filter(Boolean)));
    more.setAttribute('aria-haspopup', 'menu');
    acts.append(more);
    wrap.append(acts);
    return wrap;
  };
  const renderAssetNav = async (moved = false) => {
    const host = anavHost();
    if (!host) return;
    const seq = ++anavSeq;
    let nav = host.querySelector(':scope > .cur-anav');
    if (!nav) {
      nav = dnEl('div', 'cur-dnav cur-snav cur-anav');
      const head = host.querySelector(':scope > .cur-side-head');
      if (head) head.after(nav); else host.prepend(nav);
      host.classList.add('cur-anav-host');
    }
    const needRoot = anavPath.length && !anavRoot(host, anavPath[0]);
    if (needRoot || (anavPath.length && moved)) nav.classList.add('is-loading');
    if (!nav.firstChild) nav.classList.add('is-loading');
    if (!nav.firstChild) nav.append(dnSkel(needRoot || !anavPath.length ? 'Loading projects…' : `Opening ${anavPath[anavPath.length - 1]}…`));
    if (moved && anavPath.length) dnSlow(nav, () => seq === anavSeq, anavPath[anavPath.length - 1]);
    if (needRoot) await waitFor(() => anavRoot(host, anavPath[0]), 10000);
    if (seq !== anavSeq) return;
    // walk the path in GEE's tree, opening each level (projects and folders load lazily)
    const chain = [];
    if (anavPath.length) {
      const root = anavRoot(host, anavPath[0]);
      if (root) {
        chain.push({ name: anavPath[0], el: root });
        let owner = root;
        for (let i = 1; i <= anavPath.length; i++) {
          if (!snavLoaded(owner)) { snavOpen(owner); await waitFor(() => snavLoaded(owner), 6000); }
          if (seq !== anavSeq || i === anavPath.length) break;
          const next = levelItems(owner).find((it) => it.classList.contains('tree-folder') && itemName(it) === anavPath[i]);
          if (!next) break;
          chain.push({ name: anavPath[i], el: next });
          owner = next;
        }
      }
    }
    if (seq !== anavSeq) return;
    nav.classList.remove('is-loading');
    if (anavDirty) { anavDirty = false; setTimeout(() => { if (seq === anavSeq) renderAssetNav(false); }, 250); }
    anavPath = chain.map((c) => c.name);
    try { localStorage.setItem(ASSETS_PATH_KEY, JSON.stringify(anavPath)); } catch (_) { /* ignore */ }
    const owner = chain.length ? chain[chain.length - 1].el : null;
    const rootEl = chain.length ? chain[0].el : null;
    const had = nav.querySelector('.cur-dnav-filter input');
    const focused = had && document.activeElement === had;
    const keepScroll = !moved && nav.querySelector('.cur-dnav-list') ? nav.querySelector('.cur-dnav-list').scrollTop : 0;
    // GEE changes its tree all the time (loading, hover classes): a redraw that would show the same screen
    // is skipped, so the panel never flickers while folders are opened
    const kindOf = (i) => (i.classList.contains('tree-folder') ? 'f' : [...i.classList].find((c) => c.startsWith('file-type-')) || '');
    const headLen = (el) => (el ? el.children.length : 0);
    const sig = JSON.stringify([anavPath, anavFilter,
      owner ? levelItems(owner).map((i) => `${itemName(i)}|${kindOf(i)}`) : anavLists(host).map((l) => l.roots.map((z) => repoName(z))),
      owner && anavFilter.trim() ? owner.querySelectorAll('*').length : 0,
      rootEl ? headLen(rootEl.querySelector(':scope > .header')) : 0,
      owner && owner !== rootEl ? headLen(owner.querySelector(':scope > ee-zippy > [slot=header]')) : 0]);
    const curList = nav.querySelector(':scope > .cur-dnav-list');
    if (!moved && nav.__orbitSig === sig && curList && !curList.querySelector(':scope > .cur-dnav-skel')) return;
    nav.__orbitSig = sig;
    nav.textContent = '';
    const legacy = rootEl ? anavIsLegacy(host, rootEl) : false;
    const short = (n) => n.replace(/^.*\//, '');
    if (owner) {
      const title = dnEl('div', 'cur-dnav-title');
      const crumbs = dnEl('div', 'cur-dnav-crumbs');
      const back = dnEl('button', 'cur-dnav-back');
      back.type = 'button';
      back.title = 'Back';
      back.setAttribute('aria-label', 'Back');
      back.addEventListener('click', () => anavGo(anavPath.slice(0, -1)));
      const home = dnEl('button', 'cur-dnav-home');
      home.type = 'button';
      home.title = 'All projects';
      home.setAttribute('aria-label', 'All projects');
      home.addEventListener('click', () => anavGo([]));
      crumbs.append(back, home);
      if (chain.length === 1) crumbs.append(dnEl('i', '', '/'), dnEl('span', 'cur-dnav-crumb is-text', legacy ? 'Legacy assets' : 'Cloud projects'));
      else chain.slice(0, -1).forEach((c, i) => {
        const cb = dnEl('button', 'cur-dnav-crumb', i ? c.name : short(c.name));
        cb.type = 'button';
        cb.addEventListener('click', () => anavGo(anavPath.slice(0, i + 1)));
        crumbs.append(dnEl('i', '', '/'), cb);
      });
      const id = assetId(host, anavPath);
      const tools = dnEl('span', 'cur-snav-tools');
      tools.append(anavTool('copy', 'Copy asset path', (t) => { copyText(id); flashCopied(t); }));
      const hb = (cls) => (chain.length === 1 ? rootEl.querySelector(`:scope > .header > .${cls}`) : owner.querySelector(`:scope > ee-zippy > [slot=header] > .${cls}`));
      if (hb('quota-button')) tools.append(anavTool('gauge', 'Quota usage', () => anavPress(hb('quota-button'))));
      if (hb('share-button')) tools.append(anavTool('users', chain.length === 1 ? 'Share project' : 'Share', () => anavPress(hb('share-button'))));
      if (hb('home-button')) tools.append(anavTool('external-link', 'Open the Cloud project', () => anavPress(hb('home-button'))));
      crumbs.append(tools);
      const head = dnEl('div', 'cur-dnav-head');
      const tile = dnEl('span', 'cur-dnav-tile');
      tile.append(dnIcon(chain.length === 1 ? (legacy ? 'database' : 'cloud') : 'folder-open', 'cur-dnav-tile-ic'));
      const name = dnEl('div', 'cur-dnav-name');
      const b = dnEl('b');
      const cut = id.lastIndexOf('/');
      if (cut > 0) b.append(dnEl('span', '', id.slice(0, cut + 1)));
      b.append(id.slice(cut + 1));
      // no item count under the name (DS AssetsNavigator); an empty one says so
      name.append(b);
      if (!levelItems(owner).length) name.append(dnEl('small', '', 'Empty'));
      head.append(tile, name);
      title.append(crumbs, head);
      nav.append(title);
    }
    const fwrap = dnEl('label', 'cur-dnav-filter');
    const input = dnEl('input');
    input.type = 'search';
    input.placeholder = owner ? `Filter in ${short(anavPath[anavPath.length - 1])}` : 'Filter projects';
    input.setAttribute('aria-label', input.placeholder);
    input.spellcheck = false;
    input.value = anavFilter;
    fwrap.append(input);
    nav.append(fwrap);
    const list = dnEl('div', 'cur-dnav-list');
    nav.append(list);
    const rootRow = (z, leg) => {
      const rb = dnEl('button', 'cur-dnav-row is-group');
      rb.type = 'button';
      const full = repoName(z);
      rb.title = leg ? full : `projects/${full}`;
      rb.append(dnIcon(leg ? 'database' : 'cloud', 'cur-dnav-ic cur-snav-repo'), dnEl('code', '', full), dnIcon('chevron', 'cur-dnav-go'));
      rb.addEventListener('click', () => anavGo([full]));
      return rb;
    };
    const fill = () => {
      list.textContent = '';
      const q = anavFilter.trim().toLowerCase();
      if (!owner) {
        let shown = 0;
        if (!q && !anavLists(host).some((l) => l.roots.length)) { list.append(dnSkel('Loading projects…')); return; }
        for (const l of anavLists(host)) {
          const rs = l.roots.filter((z) => !q || repoName(z).toLowerCase().includes(q));
          if (!rs.length) continue;
          list.append(dnSec(l.legacy ? 'Legacy assets' : 'Cloud projects', rs.length));
          rs.forEach((z) => { list.append(rootRow(z, l.legacy)); shown++; });
        }
        if (q && !shown) list.append(dnEl('div', 'cur-dnav-empty', 'No projects match.'));
        return;
      }
      if (q) {
        const hits = [];
        const walk = (o, rel) => levelItems(o).forEach((it) => {
          const n = itemName(it);
          if (it.classList.contains('tree-folder')) walk(it, [...rel, n]);
          else if (n.toLowerCase().includes(q)) hits.push([it, rel]);
        });
        walk(owner, []);
        list.append(dnSec('Results', hits.length));
        if (!hits.length) list.append(dnEl('div', 'cur-dnav-empty', 'No assets match.'));
        hits.slice(0, 200).forEach(([it, rel]) => list.append(anavAssetRow(host, it, [...anavPath, ...rel, itemName(it)], anavFilter.trim(), rel.join('/'))));
        return;
      }
      const items = levelItems(owner);
      const folders = items.filter((i) => i.classList.contains('tree-folder'));
      if (folders.length) {
        list.append(dnSec('Folders', folders.length));
        folders.forEach((f) => list.append(snavFolderRow(f, () => anavGo([...anavPath, itemName(f)]))));
      }
      for (const [k, label] of ASSET_KINDS) {
        const xs = items.filter((i) => i.classList.contains(`file-type-${k}`));
        if (!xs.length) continue;
        list.append(dnSec(label, xs.length));
        xs.forEach((x) => list.append(anavAssetRow(host, x, [...anavPath, itemName(x)])));
      }
      if (!items.length) {
        const empty = dnEl('div', 'cur-dnav-empty cur-snav-empty', 'This folder is empty.');
        const nb = dnEl('button', 'cur-snav-new');
        nb.type = 'button';
        nb.append(dnIcon('plus', 'cur-dnav-ic'), 'New…');
        nb.addEventListener('click', () => { const add = host.querySelector('.cur-side-head button[aria-label="New asset"]'); if (add) add.click(); });
        empty.append(nb);
        list.append(empty);
      }
    };
    input.addEventListener('input', () => { anavFilter = input.value; fill(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && input.value) { e.preventDefault(); e.stopPropagation(); input.value = ''; anavFilter = ''; fill(); }
      if (e.key === 'Enter') { const first = list.querySelector('.cur-dnav-row'); if (first) first.click(); }
    });
    fill();
    if (focused) input.focus();
    if (moved) {
      list.scrollTop = 0;
      nav.classList.remove('cur-dnav-in');
      void nav.offsetWidth;
      nav.classList.add('cur-dnav-in');
    } else list.scrollTop = keepScroll;
  };
  const initAssetNav = () => {
    let t = 0;
    let watched = null;
    setInterval(() => {
      const host = anavHost();
      if (!host) return;
      if (host !== watched) {
        watched = host;
        new MutationObserver((muts) => {
          if (muts.every((m) => m.target.closest && m.target.closest('.cur-anav'))) return;
          // a screen that is opening redraws when it is ready: GEE's loading must not restart it
          const nav = host.querySelector(':scope > .cur-anav');
          if (nav && nav.classList.contains('is-loading')) { anavDirty = true; return; }
          clearTimeout(t);
          t = setTimeout(() => renderAssetNav(false), 250);
        }).observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'expanded'] });
      }
      if (!host.querySelector(':scope > .cur-anav')) renderAssetNav();
    }, 400);
  };

  // Asset details (asset-dialog; DS AssetDetails): GEE's title "Asset details: <name> (<Type>)" becomes a head
  // with the kind's tile, the name and a kind pill; Delete / Share / Import become ghost icon buttons
  const AD_KINDS = {
    imagecollection: ['Image collection', 'square-stack', '--cur-syn-property'],
    image: ['Image', 'image', '--cur-syn-constant'],
    table: ['Table', 'table', '--cur-syn-function'],
    featurecollection: ['Table', 'table', '--cur-syn-function'],
    folder: ['Folder', 'folder', '--cur-syn-type'],
  };
  const syncAssetDialog = (ad) => {
    const sr = ad.shadowRoot;
    const ed = sr && sr.querySelector('ee-dialog');
    const esr = ed && ed.shadowRoot;
    if (!esr) return;
    if (!ed.hasAttribute('cur-asset')) ed.setAttribute('cur-asset', '');
    [['delete-button', 'trash'], ['share-button', 'users'], ['import-button', 'import'], ['add-image-button', 'plus']].forEach(([id, ic]) => {
      const b = sr.getElementById(id);
      if (b && b.getAttribute('cur-ic') !== ic) { b.setAttribute('cur-btn', 'ghost'); b.setAttribute('cur-ic', ic); }
    });
    const cp = sr.querySelector('.asset-id ee-icon.copy-icon');
    if (cp && !cp.hasAttribute('cur-copy')) { cp.setAttribute('cur-copy', ''); cp.setAttribute('role', 'button'); cp.setAttribute('aria-label', 'Copy asset ID'); cp.title = 'Copy asset ID'; }
    const bar = esr.querySelector('.paper-dialog-title');
    const h2 = bar && bar.querySelector('h2');
    if (!h2) return;
    const text = h2.textContent.trim();
    let head = bar.querySelector(':scope > .cur-ad-head');
    if (head && head.dataset.src === text) return;
    const m = /^(?:Asset details:\s*)?(.*?)(?:\s*\((\w+)\))?$/.exec(text) || [];
    const [label, icon, color] = AD_KINDS[String(m[2] || '').toLowerCase()] || [m[2] || '', 'file-code', '--cur-accent'];
    if (!head) { head = document.createElement('div'); head.className = 'cur-ad-head'; h2.before(head); }
    head.dataset.src = text;
    head.textContent = '';
    const tile = document.createElement('span');
    tile.className = 'cur-ad-tile';
    tile.style.setProperty('--i', `var(--cur-icon-${icon})`);
    tile.style.setProperty('--k', `var(${color})`);
    const name = document.createElement('span');
    name.className = 'cur-ad-name';
    name.textContent = m[1] || text;
    name.title = text;
    head.append(tile, name);
    if (label) { const k = document.createElement('span'); k.className = 'cur-ad-kind'; k.textContent = label; head.append(k); }
  };

  // Share (an ee-share-dialog in a host's shadow root, e.g. share-asset-dialog; DS ShareDialog)
  // GEE's project picker ("Choose a Cloud Project for your tasks": body > ee-dialog > .project-selector-dialog >
  // ee-mwc-project-selector (shadow) > ee-autocomplete (shadow: mwc-textfield + mwc-menu of mwc-list-items: Refresh,
  // overline sections, name + project ID). Orbit's dialog anatomy (DS ProjectDialog); GEE's autocomplete keeps the
  // filtering and the pick, its menu floats (menuFixed), so the dialog never clips it.
  const syncProjectDialog = (dlg) => {
    const ps = dlg.querySelector('ee-mwc-project-selector');
    const ac = ps && ps.shadowRoot && ps.shadowRoot.querySelector('ee-autocomplete');
    const esr = dlg.shadowRoot;
    const acs = ac && ac.shadowRoot;
    if (!acs || !esr) return;
    const bar = esr.querySelector('.paper-dialog-title');
    const h2 = bar && bar.querySelector('h2');
    if (!bar || !h2) return;
    if (!dlg.hasAttribute('cur-project')) {
      dlg.setAttribute('cur-project', '');
      ac.setAttribute('cur-pp', '');
      ac.menuFixed = true;
    }
    if (!bar.querySelector(':scope > .cur-ad-head')) {
      const head = document.createElement('div');
      head.className = 'cur-ad-head';
      const tile = document.createElement('span');
      tile.className = 'cur-ad-tile';
      tile.style.setProperty('--i', 'var(--cur-icon-folder)');
      const name = document.createElement('span');
      name.className = 'cur-ad-name';
      name.textContent = 'Choose project';
      head.append(tile, name);
      h2.before(head);
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'cur-up-x';
      x.title = 'Close';
      x.setAttribute('aria-label', 'Close');
      x.addEventListener('click', () => { const c = esr.querySelector('ee-button.cancel-button'); if (c) c.click(); });
      bar.append(x);
    }
    const ok = esr.querySelector('ee-button.ok-button');
    if (ok && !ok.hasAttribute('cur-ok')) { ok.setAttribute('cur-ok', 'check'); ok.style.setProperty('--cur-ok-label', '"Select"'); }
    const desc = dlg.querySelector('.project-selector-dialog > p.description');
    if (desc && !desc.dataset.cur) { desc.dataset.cur = '1'; desc.textContent = 'Only tasks from the selected project are shown.'; }
    if (!dlg.querySelector('.cur-pp-label')) {
      const lb = document.createElement('div');
      lb.className = 'cur-pp-label';
      lb.textContent = 'Project';
      ps.before(lb);
    }
    const tf = acs.querySelector('mwc-textfield');
    if (tf && !tf.hasAttribute('cur-pp')) { tf.setAttribute('cur-pp', ''); tf.placeholder = 'Search projects'; }
    const menu = acs.querySelector('mwc-menu');
    const surf = menu && menu.shadowRoot && menu.shadowRoot.querySelector('mwc-menu-surface');
    if (surf && !surf.hasAttribute('cur-pp')) surf.setAttribute('cur-pp', '');
    const mark = () => {
      for (const li of acs.querySelectorAll('mwc-list-item:not([cur-pp])')) {
        li.setAttribute('cur-pp', '');
        const t = li.querySelector('.title');
        const st = li.querySelector('.subtitle');
        if (t && st && t.textContent.trim() === st.textContent.trim()) st.setAttribute('cur-same', '');
      }
      const rf = acs.querySelector('mwc-list-item.header.primary > span');
      if (rf && rf.textContent.trim() === 'Refresh') rf.textContent = 'Refresh list';
      for (const h of acs.querySelectorAll('mwc-list-item.header.secondary')) {
        const tx = h.textContent.trim();
        const nx = /earth engine/i.test(tx) ? 'Earth Engine projects' : /all cloud/i.test(tx) ? 'All Cloud projects' : tx;
        if (tx !== nx) h.textContent = nx;
      }
    };
    if (!acs.__orbitPP) {
      acs.__orbitPP = new MutationObserver(mark);
      acs.__orbitPP.observe(acs, { childList: true, subtree: true });
    }
    mark();
  };
  // GEE's task configuration dialog (body > ee-image|table|video|…-config-dialog, opened by a waiting task's Run; DS
  // TaskConfigDialog, board 9.8): Orbit's dialog anatomy. Each shadow host inside gets cur-tc so SHADOW_CSS can reach its
  // parts; fields are marked cur-tcf with their label in data-cur-label (drawn above the box), GEE's floating label hidden.
  const TC_KINDS = [[/image/i, 'Export image', 'image'], [/table|feature/i, 'Export table', 'table'], [/video/i, 'Export video', 'film'], [/tile|map/i, 'Export map tiles', 'map']];
  const TC_DEST = [[/^drive/i, 'drive', 'Drive'], [/cloud storage/i, 'gcs', 'Cloud Storage'], [/feature view/i, 'fv', 'Feature View'], [/bigquery/i, 'bq', 'BigQuery'], [/asset/i, 'asset', 'Asset']];
  const tcLabel = (l) => (l || '').replace(/\s*\*\s*$/, '').replace(/\s*\(no spaces\)/i, '').replace(/\s*\(m\/px\)/i, '').replace(/\s*\(px\)/i, '')
    .replace(/^Coordinate Reference System \(CRS\)$/i, 'CRS').replace(/^Drive folder$/i, 'Folder').replace(/^Filename$/i, 'File name')
    .replace(/^File format$/i, 'Format').replace(/^GCS bucket name$/i, 'Bucket').replace(/^Output prefix$/i, 'Prefix').replace(/^Table Name$/, 'Table name');
  const tcField = (el) => {
    if (el.hasAttribute('cur-tcf') && el.__orbitTcDone) return;
    const raw = el.getAttribute('label') || el.label || '';
    el.setAttribute('cur-tcf', '');
    el.dataset.curLabel = tcLabel(raw);
    if (/m\/px/i.test(raw)) el.dataset.curSuffix = 'm/px';
    else if (/\(px\)/i.test(raw)) el.dataset.curSuffix = 'px';
    if (el.tagName === 'PAPER-INPUT') {
      el.setAttribute('cur-field', ''); el.setAttribute('cur-plain', '');
      const pc = el.shadowRoot && el.shadowRoot.querySelector('paper-input-container');
      if (pc) { pc.setAttribute('cur-field', ''); el.__orbitTcDone = true; }
      if (/drive folder/i.test(raw)) { const f = el.shadowRoot && el.shadowRoot.querySelector('input'); if (f) f.placeholder = 'My Drive root'; }
    } else if (el.tagName === 'EE-DROPDOWN-MENU') {
      el.setAttribute('cur-field', ''); el.setAttribute('cur-plain', '');
      const pdm = el.shadowRoot && el.shadowRoot.querySelector('paper-dropdown-menu-light');
      if (pdm) { pdm.setAttribute('cur-field', ''); pdm.setAttribute('cur-plain', ''); pdm.setAttribute('cur-tcsel', ''); el.__orbitTcDone = true; }
    }
  };
  const syncTaskConfig = (d) => {
    const sr = d.shadowRoot;
    const dlg = sr && sr.querySelector('ee-dialog');
    const esr = dlg && dlg.shadowRoot;
    const bar = esr && esr.querySelector('.paper-dialog-title');
    const h2 = bar && bar.querySelector('h2');
    if (!h2) return;
    // every ee-* host inside, light or shadow (the destinations nest theirs: ee-asset-selector, ee-bigquery-config-input)
    const roots = [];
    const walk = (h) => {
      roots.push(h);
      for (const r of [h, h.shadowRoot]) for (const c of r.querySelectorAll('*')) if (c.shadowRoot && /^EE-/.test(c.tagName) && c.tagName !== 'EE-DIALOG' && !roots.includes(c)) walk(c);
    };
    walk(d);
    for (const host of roots) {
      if (!host.hasAttribute('cur-tc')) host.setAttribute('cur-tc', '');
      for (const el of host.shadowRoot.querySelectorAll('paper-input[label], ee-dropdown-menu[label], ee-dropdown-menu.pyramiding-policy, ee-dropdown-menu.dimension-select')) tcField(el);
      const tabs = host.shadowRoot.querySelector('paper-tabs');
      if (tabs && !tabs.hasAttribute('cur-tc')) {
        tabs.setAttribute('cur-tc', '');
        for (const t of tabs.querySelectorAll('paper-tab')) {
          t.setAttribute('cur-tc', '');
          const h4 = t.querySelector('h4');
          const tx = h4 ? h4.textContent.trim() : '';
          const m = TC_DEST.find(([re]) => re.test(tx));
          if (m) { t.dataset.curD = m[1]; if (h4 && !h4.querySelector('span')) { const sp = document.createElement('span'); sp.textContent = m[2]; h4.textContent = ''; h4.append(sp); } }
          t.title = tx;
        }
      }
    }
    const pyr = d.querySelector('ee-destination-input');
    const pp = pyr && pyr.shadowRoot && pyr.shadowRoot.querySelector('ee-dropdown-menu.pyramiding-policy');
    if (pp && !pp.dataset.curLabel) pp.dataset.curLabel = 'Pyramiding policy';
    const as = pyr && pyr.shadowRoot && pyr.shadowRoot.querySelector('ee-asset-selector');
    if (as && as.shadowRoot && !as.hasAttribute('cur-tcf')) {
      as.setAttribute('cur-tc', '');
      as.setAttribute('cur-tcf', '');
      as.dataset.curLabel = 'Asset ID';
      const rs = as.shadowRoot.querySelector('ee-dropdown-menu');
      const pdm = rs && rs.shadowRoot && rs.shadowRoot.querySelector('paper-dropdown-menu-light');
      if (rs) { rs.setAttribute('cur-field', ''); rs.setAttribute('cur-plain', ''); }
      if (pdm) { pdm.setAttribute('cur-field', ''); pdm.setAttribute('cur-plain', ''); pdm.setAttribute('cur-tcsel', ''); }
      const ai = as.shadowRoot.querySelector('paper-input');
      if (ai) {
        ai.setAttribute('cur-field', ''); ai.setAttribute('cur-plain', '');
        const pc = ai.shadowRoot && ai.shadowRoot.querySelector('paper-input-container');
        if (pc) pc.setAttribute('cur-field', '');
        const f = ai.shadowRoot && ai.shadowRoot.querySelector('input');
        if (f) f.placeholder = 'Asset name';
      }
    }
    if (!dlg.hasAttribute('cur-tconf')) dlg.setAttribute('cur-tconf', '');
    if (!bar.querySelector(':scope > .cur-ad-head')) {
      const t = h2.textContent;
      const k = TC_KINDS.find(([re]) => re.test(t)) || [null, 'Run task', 'upload'];
      const head = document.createElement('div');
      head.className = 'cur-ad-head';
      const tile = document.createElement('span');
      tile.className = 'cur-ad-tile';
      tile.style.setProperty('--i', `var(--cur-icon-${k[2]})`);
      const name = document.createElement('span');
      name.className = 'cur-ad-name';
      name.textContent = k[1];
      head.append(tile, name);
      h2.before(head);
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'cur-up-x';
      x.title = 'Close';
      x.setAttribute('aria-label', 'Close');
      x.addEventListener('click', () => { const c = esr.querySelector('ee-button.cancel-button'); if (c) c.click(); });
      bar.append(x);
    }
    const ok = esr.querySelector('ee-button.ok-button');
    if (ok && !ok.hasAttribute('cur-ok')) { ok.setAttribute('cur-ok', 'play'); ok.style.setProperty('--cur-ok-label', '"Run"'); }
    const nm = sr.querySelector('form > paper-input.description');
    if (nm && !sr.querySelector('.cur-tc-hint')) {
      const hint = document.createElement('div');
      hint.className = 'cur-tc-hint';
      hint.textContent = 'Letters, numbers, - and _ only.';
      nm.after(hint);
    }
    const zp = sr.querySelector('ee-zippy.task-config-preview');
    const zc = zp && zp.shadowRoot && zp.shadowRoot.querySelector('.zippy');
    if (zc) {
      const st = () => zp.toggleAttribute('cur-open', !zc.classList.contains('collapsed'));
      if (!zp.__orbitTc) { zp.__orbitTc = new MutationObserver(st); zp.__orbitTc.observe(zc, { attributes: true, attributeFilter: ['class'] }); }
      st();
    }
    const em = sr.querySelector('form > ee-error-message');
    if (em) em.toggleAttribute('cur-empty', !(em.shadowRoot ? em.shadowRoot.textContent : em.textContent).trim());
    const zh = sr.querySelector('ee-zippy.task-config-preview > p.header');
    if (zh && zh.textContent.trim() === 'Task configuration') zh.textContent = 'Task configuration (JSON)';
  };
  const syncShareDialog = (sd) => {
    const sr = sd.shadowRoot;
    const ed = sr && sr.querySelector('ee-dialog');
    const esr = ed && ed.shadowRoot;
    if (!esr) return;
    if (!ed.hasAttribute('cur-share')) ed.setAttribute('cur-share', '');
    const field = (el, plain) => {
      if (!el || el.hasAttribute('cur-field')) return;
      el.setAttribute('cur-field', '');
      if (plain) el.setAttribute('cur-plain', '');
      const in1 = el.shadowRoot && el.shadowRoot.querySelector('paper-input, paper-dropdown-menu-light, paper-input-container');
      if (in1) { in1.setAttribute('cur-field', ''); if (plain) in1.setAttribute('cur-plain', ''); }
      const c = in1 && in1.shadowRoot && in1.shadowRoot.querySelector('paper-input-container');
      if (c) c.setAttribute('cur-field', '');
    };
    sr.querySelectorAll('.acl-row > paper-input, .acl-row > ee-dropdown-menu').forEach((x) => field(x, true));
    const pi = sr.querySelector('.acl-row-new > paper-input');
    const inp = pi && pi.shadowRoot && pi.shadowRoot.querySelector('input');
    if (inp && !inp.placeholder) inp.placeholder = 'Email, group or domain';
    sr.querySelectorAll('.acl-row > ee-button').forEach((b) => { if (!b.hasAttribute('cur-btn')) b.setAttribute('cur-btn', 'outline'); });
    [['.acl-row-new', 'Add people, groups or a domain'], ['.acl-row-new-app', 'Give an app read access']].forEach(([sel, text]) => {
      const row = sr.querySelector(sel);
      if (row && !(row.previousElementSibling && row.previousElementSibling.classList.contains('cur-sh-label'))) {
        const l = document.createElement('div'); l.className = 'cur-sh-label'; l.textContent = text; row.before(l);
      }
    });
    for (const cb of sd.parentNode.querySelectorAll('ee-copy-box')) {
      const t = cb.shadowRoot && cb.shadowRoot.querySelector('paper-textarea');
      if (t && !t.hasAttribute('cur-field')) {
        t.setAttribute('cur-field', '');
        const c = t.shadowRoot && t.shadowRoot.querySelector('paper-input-container');
        if (c) c.setAttribute('cur-field', '');
        const ic = cb.shadowRoot.querySelector('.wrapper > ee-icon');
        if (ic) { ic.setAttribute('cur-copy', ''); ic.setAttribute('role', 'button'); ic.setAttribute('aria-label', 'Copy link'); ic.title = 'Copy link'; }
      }
    }
    const bar = esr.querySelector('.paper-dialog-title');
    const h2 = bar && bar.querySelector('h2');
    if (!h2) return;
    const text = h2.textContent.trim();
    let head = bar.querySelector(':scope > .cur-ad-head');
    if (head && head.dataset.src === text) return;
    const m = /^Share\s+(\w+):\s*(.*)$/.exec(text) || [];
    const kind = AD_KINDS[String(m[1] || '').toLowerCase()];
    if (!head) { head = document.createElement('div'); head.className = 'cur-ad-head'; h2.before(head); }
    head.dataset.src = text;
    head.textContent = '';
    const tile = document.createElement('span');
    tile.className = 'cur-ad-tile';
    tile.style.setProperty('--i', 'var(--cur-icon-users)');
    const name = document.createElement('span');
    name.className = 'cur-ad-name';
    name.textContent = m[1] ? `Share ${kind ? kind[0].toLowerCase() : m[1]}` : text;
    head.append(tile, name);
    if (m[2]) { const p = document.createElement('span'); p.className = 'cur-sh-path'; p.textContent = m[2]; p.title = m[2]; head.append(p); }
  };

  // Upload (body > ee-upload-dialog > ee-dialog[cur-upload]; DS UploadDialog). GEE's sections stay and are
  // marked: a head (upload tile, "Upload image"), overline section labels, the file picker as a dropzone,
  // the asset ID locked to the Assets navigator's workspace (like the Save dialog), the properties as a
  // table, Advanced options behind a disclosure, "Learn more" in the footer. Run by syncEmptyStates.
  const upMark = (el, ...attrs) => { if (el) attrs.forEach((a) => { if (!el.hasAttribute(a)) el.setAttribute(a, ''); }); };
  const upField = (el, plain) => {
    if (!el) return;
    upMark(el, 'cur-field');
    if (plain) upMark(el, 'cur-plain');
    const in1 = el.tagName === 'PAPER-INPUT' ? el : el.shadowRoot && el.shadowRoot.querySelector('paper-input, paper-dropdown-menu-light');
    if (!in1) return;
    upMark(in1, 'cur-field');
    if (plain) upMark(in1, 'cur-plain');
    const c = in1.shadowRoot && in1.shadowRoot.querySelector('paper-input-container');
    if (c) upMark(c, 'cur-field');
  };
  // the workspace: the Assets navigator's project / folder screen, as [root item of GEE's select, folders]
  const uploadWorkspace = (items) => {
    const host = anavHost();
    if (!host || !anavPath.length) return null;
    const full = `${assetId(host, anavPath)}/`;
    const at = items.findIndex((it) => full.startsWith(String(it)));
    if (at < 0) return null;
    const rest = full.slice(String(items[at]).length);
    return { at, prefix: rest, label: `${anavPath.join(' / ')} /`, full };
  };
  const lockUpload = (d, sr) => {
    const dd = sr.querySelector('#root-id-select');
    const tr = sr.querySelector('#asset-id-trailer');
    const row = dd && dd.parentElement;
    if (!dd || !tr || !row || row.querySelector('.cur-ws-path')) return;
    const ws = uploadWorkspace(dd.items || []);
    if (!ws) return;
    dd.selectedIndex = ws.at;
    tr.value = String(tr.value || '').replace(/^.*\//, '');
    row.setAttribute('cur-ws', '');
    const path = document.createElement('span');
    path.className = 'cur-ws-path';
    const tx = document.createElement('span');
    tx.textContent = ws.label;
    path.append(tx);
    path.title = ws.full;
    tr.before(path);
    const hint = document.createElement('div');
    hint.className = 'cur-ws-hint';
    hint.append('Saved in your workspace. ');
    const change = document.createElement('button');
    change.type = 'button';
    change.className = 'cur-ws-change';
    change.textContent = 'Change location';
    hint.append(change);
    row.after(hint);
    const locked = () => row.hasAttribute('cur-ws');
    const compose = () => { if (locked() && ws.prefix && !String(tr.value).startsWith(ws.prefix)) tr.value = ws.prefix + String(tr.value).replace(/^\/+/, ''); };
    const isOk = (e) => e.composedPath().some((el) => el.classList && el.classList.contains('ok-button'));
    for (const type of ['pointerdown', 'mousedown', 'click']) sr.addEventListener(type, (e) => { if (isOk(e)) compose(); }, true);
    sr.addEventListener('keydown', (e) => { if (e.key === 'Enter') compose(); }, true);
    const back = document.createElement('div');
    back.className = 'cur-ws-hint';
    back.append('Saving outside your workspace. ');
    const use = document.createElement('button');
    use.type = 'button';
    use.className = 'cur-ws-change';
    use.textContent = 'Use workspace';
    back.append(use);
    change.addEventListener('click', () => {
      row.removeAttribute('cur-ws');
      tr.value = ws.prefix + String(tr.value);
      path.remove();
      hint.replaceWith(back);
      try { tr.focus(); } catch (_) { /* ignore */ }
    });
    use.addEventListener('click', () => {
      dd.selectedIndex = ws.at;
      tr.value = String(tr.value || '').replace(/^.*\//, '');
      row.setAttribute('cur-ws', '');
      tr.before(path);
      back.replaceWith(hint);
    });
  };
  const UPLOAD_KINDS = { image: ['Upload image', 'image'], shapefile: ['Upload shapefile', 'table'], csv: ['Upload CSV', 'table'] };
  const syncUploadDialog = (d) => {
    const sr = d.shadowRoot;
    const ed = sr && sr.querySelector('ee-dialog');
    const esr = ed && ed.shadowRoot;
    const pd = esr && esr.querySelector('paper-dialog');
    if (!pd) return;
    if (!pd.opened) { d.__orbitOpen = false; return; }
    upMark(ed, 'cur-upload');
    // head: tile + name, an × that cancels
    const bar = esr.querySelector('.paper-dialog-title');
    const h2 = bar && bar.querySelector('h2');
    if (h2) {
      const text = h2.textContent.trim();
      let head = bar.querySelector(':scope > .cur-ad-head');
      if (!head || head.dataset.src !== text) {
        const kind = (/upload a new (\w+)/i.exec(text) || [])[1] || '';
        const [label, icon] = UPLOAD_KINDS[kind.toLowerCase()] || [text, 'upload'];
        if (!head) { head = document.createElement('div'); head.className = 'cur-ad-head'; h2.before(head); }
        head.dataset.src = text;
        head.textContent = '';
        const tile = document.createElement('span');
        tile.className = 'cur-ad-tile';
        tile.style.setProperty('--i', 'var(--cur-icon-upload)');
        const name = document.createElement('span');
        name.className = 'cur-ad-name';
        name.textContent = label;
        head.append(tile, name);
        head.dataset.kind = icon;
      }
      if (!bar.querySelector(':scope > .cur-up-x')) {
        const x = document.createElement('button');
        x.type = 'button';
        x.className = 'cur-up-x';
        x.title = 'Close';
        x.setAttribute('aria-label', 'Close');
        x.addEventListener('click', () => { const c = esr.querySelector('ee-button.cancel-button'); if (c) c.click(); });
        bar.append(x);
      }
    }
    // the footer: Learn more on the left (GEE's additional-buttons slot), Upload with an icon
    const lm = sr.querySelector('.learn-more');
    const lmRow = lm && lm.parentElement;
    if (lmRow && lmRow.getAttribute('slot') !== 'additional-buttons') { lmRow.setAttribute('slot', 'additional-buttons'); lmRow.classList.add('cur-up-learn'); }
    const ok = esr.querySelector('ee-button.ok-button');
    upMark(ok, 'cur-up-ok');
    // sections
    const fl = sr.querySelector('file-list');
    upMark(fl, 'cur-up');
    const flr = fl && fl.shadowRoot;
    if (flr && !flr.querySelector('.cur-up-drop')) {
      const expl = flr.querySelector('.file-explanation');
      const ext = expl ? (/Allowed extensions:\s*(.*)$/i.exec(expl.textContent.replace(/\s+/g, ' ').trim()) || [])[1] || '' : '';
      const drop = document.createElement('div');
      drop.className = 'cur-up-drop';
      const ic = document.createElement('span');
      ic.className = 'cur-up-drop-ic';
      const t1 = document.createElement('div');
      t1.className = 'cur-up-drop-t';
      t1.append('Drop files here or ');
      const b = document.createElement('b');
      b.textContent = 'browse';
      t1.append(b);
      drop.append(ic, t1);
      if (ext) { const t2 = document.createElement('div'); t2.className = 'cur-up-drop-ext'; t2.textContent = ext.replace(/\.$/, '').replace(/\s+or\s+/g, ', ').split(/,\s*/).map((x) => (x.startsWith('.') ? x : `.${x}`)).join(', '); drop.append(t2); }
      const wrap = flr.querySelector('.file-button-wrapper');
      if (wrap) wrap.prepend(drop);
    }
    const dnd = sr.querySelector('#drag-and-drop-field');
    if (dnd && !dnd.__orbitDrag) {
      dnd.__orbitDrag = true;
      let n = 0;
      const set = (on) => { if (fl) fl.toggleAttribute('cur-drag', on); };
      dnd.addEventListener('dragenter', () => { n++; set(true); });
      dnd.addEventListener('dragleave', () => { n = Math.max(0, n - 1); if (!n) set(false); });
      dnd.addEventListener('drop', () => { n = 0; set(false); });
    }
    const files = flr ? flr.querySelectorAll('.file-list paper-item').length : 0;
    if (fl) fl.toggleAttribute('cur-has', files > 0);
    if (ok) ok.toggleAttribute('cur-up-wait', !files);
    sr.querySelectorAll('h3').forEach((h) => {
      const k = h.textContent.trim().toLowerCase();
      if (!h.dataset.cur) h.dataset.cur = k.startsWith('source') ? 'source' : k.startsWith('asset') ? 'id' : k.startsWith('prop') ? 'props' : k.startsWith('adv') ? 'adv' : '';
    });
    const row = sr.querySelector('#root-id-select') && sr.querySelector('#root-id-select').parentElement;
    if (row) upMark(row, 'cur-up-id');
    upField(sr.querySelector('#root-id-select'), true);
    upField(sr.querySelector('#asset-id-trailer'), true);
    const tri = sr.querySelector('#asset-id-trailer');
    const tpi = tri && tri.shadowRoot && tri.shadowRoot.querySelector('paper-input');
    const tf = tpi && tpi.shadowRoot && tpi.shadowRoot.querySelector('input');
    if (tf && tf.placeholder !== 'Asset name') tf.placeholder = 'Asset name';
    if (tpi && row) tpi.toggleAttribute('cur-tight', row.hasAttribute('cur-ws'));
    if (!d.__orbitOpen) { d.__orbitOpen = true; lockUpload(d, sr); }
    // the full asset ID under the field
    const dd = sr.querySelector('#root-id-select');
    if (row && dd && tri) {
      let full = sr.querySelector('.cur-up-full');
      if (!full) { full = document.createElement('div'); full.className = 'cur-up-full'; row.after(full); }
      const hint = sr.querySelector('.cur-ws-hint');
      if (hint && hint.previousElementSibling !== full) full.after(hint);
      const locked = row.hasAttribute('cur-ws');
      const ws = locked ? uploadWorkspace(dd.items || []) : null;
      const name = String(tri.value || '');
      const id = `${dd.selectedLabel || (dd.items || [])[dd.selectedIndex] || ''}${ws && !name.startsWith(ws.prefix) ? ws.prefix : ''}${name}`;
      const txt = name ? id : '';
      if (full.textContent !== txt) full.textContent = txt;
    }
    // properties
    const pl = sr.querySelector('ee-property-list');
    upMark(pl, 'cur-up');
    const plr = pl && pl.shadowRoot;
    if (plr) {
      pl.toggleAttribute('cur-rows', !!plr.querySelector('.property-row'));
      plr.querySelectorAll('.property-row > ee-date-input').forEach((x) => upMark(x, 'cur-up'));
      plr.querySelectorAll('.property-row > input.property').forEach((x) => { if (!x.placeholder) x.placeholder = 'Name'; });
      plr.querySelectorAll('.property-row > input.value').forEach((x) => { if (!x.placeholder) x.placeholder = 'Value'; });
    }
    // advanced options: a disclosure, closed at first
    const adv = sr.querySelector('image-advanced-options, table-advanced-options, csv-advanced-options, [id$="advanced-options"]');
    const advH = [...sr.querySelectorAll('h3')].find((h) => h.dataset.cur === 'adv');
    if (adv && advH) {
      upMark(adv, 'cur-up');
      if (!advH.hasAttribute('role')) {
        advH.setAttribute('role', 'button');
        advH.tabIndex = 0;
        advH.setAttribute('aria-expanded', 'false');
        const flip = () => advH.setAttribute('aria-expanded', String(advH.getAttribute('aria-expanded') !== 'true'));
        advH.addEventListener('click', flip);
        advH.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
        const sum = document.createElement('span');
        sum.className = 'cur-up-sum';
        advH.append(sum);
      }
      const ar = adv.shadowRoot;
      if (ar) {
        const parts = [];
        ar.querySelectorAll('.option-container').forEach((oc) => {
          const f = oc.querySelector('paper-input, ee-dropdown-menu, paper-checkbox');
          if (!f) return;
          if (f.tagName !== 'PAPER-CHECKBOX') {
            upField(f, f.tagName !== 'EE-DROPDOWN-MENU');
            const pdm = f.tagName === 'EE-DROPDOWN-MENU' && f.shadowRoot && f.shadowRoot.querySelector('paper-dropdown-menu-light');
            upMark(pdm, 'cur-up-sel');
            if (!oc.querySelector(':scope > .cur-up-label')) {
              const l = document.createElement('label');
              l.className = 'cur-up-label';
              l.textContent = f.label || '';
              oc.prepend(l);
            }
            const v = f.tagName === 'EE-DROPDOWN-MENU' ? f.selectedLabel || (f.items || [])[f.selectedIndex] : f.value;
            if (v != null && v !== '') parts.push(f.tagName === 'EE-DROPDOWN-MENU' ? `${String(f.label || '').split(' ')[0]}: ${v}` : String(v));
          } else if (f.checked) parts.push(f.textContent.trim());
        });
        const sum = advH.querySelector('.cur-up-sum');
        const s = parts.join(' · ');
        if (sum && sum.textContent !== s) sum.textContent = s;
      }
    }
  };

  // ----- Revision history (DS RevisionHistory) -----
  // GEE's Revision history dialog is replaced: a file's commits come from /repo/file/history and
  // each version's text from /repo/file/load (base = the commit); the diff (this version → latest)
  // is computed here. Restore puts the old text into the editor unsaved: nothing changes on the
  // server until the script is saved. A repository's history (GEE's ee-history-dialog, opened by
  // its own button) is taken from that dialog and listed without diffs.
  let histOpener = null;
  let histRepo = null; // the repository whose history GEE is opening (its dialog's path is empty)
  const lineDiff = (a, b) => {
    let p = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p++;
    let q = 0;
    while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
    const A = a.slice(p, a.length - q), B = b.slice(p, b.length - q);
    const ops = [];
    for (let i = 0; i < p; i++) ops.push(['eq', i, i]);
    const n = A.length, m = B.length;
    if (n * m <= 4e6) {
      const w = m + 1;
      const L = new Uint32Array((n + 1) * w);
      for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
        L[i * w + j] = A[i] === B[j] ? L[(i + 1) * w + j + 1] + 1 : Math.max(L[(i + 1) * w + j], L[i * w + j + 1]);
      }
      let i = 0, j = 0;
      while (i < n || j < m) {
        if (i < n && j < m && A[i] === B[j]) { ops.push(['eq', p + i, p + j]); i++; j++; }
        else if (j < m && (i >= n || L[i * w + j + 1] >= L[(i + 1) * w + j])) { ops.push(['add', -1, p + j]); j++; }
        else { ops.push(['del', p + i, -1]); i++; }
      }
    } else {
      for (let i = 0; i < n; i++) ops.push(['del', p + i, -1]);
      for (let j = 0; j < m; j++) ops.push(['add', -1, p + j]);
    }
    for (let i = 0; i < q; i++) ops.push(['eq', a.length - q + i, b.length - q + i]);
    return ops;
  };
  const histEl = (tag, cls, text) => dnEl(tag, cls, text);
  // the revision history is an editor tab (DS RevisionHistory): #cur-hist-view over the editor, like a doc tab
  let histTab = null; // { name }
  let histActive = false;
  const histView = () => {
    const panel = document.querySelector('.editor-panel');
    if (!panel) return null;
    let v = document.getElementById('cur-hist-view');
    if (!v || v.parentElement !== panel) {
      v = document.createElement('div');
      v.id = 'cur-hist-view';
      panel.appendChild(v);
      // GEE cancels wheel events over the editor panel (they are Ace's): the list and the diff scroll themselves
      v.addEventListener('wheel', (e) => {
        const box = e.target.closest && e.target.closest('.cur-hist-list, .cur-hist-lines');
        e.stopPropagation();
        if (!box) return;
        const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? box.clientHeight : 1;
        box.scrollBy({ left: e.deltaX * k, top: e.deltaY * k });
        e.preventDefault();
      }, { passive: false });
    }
    return v;
  };
  const syncHistView = () => {
    const panel = document.querySelector('.editor-panel');
    if (!panel) return;
    panel.classList.toggle('cur-hist-on', histActive);
    if (!histActive) { const ed = aceEditor(); if (ed) setTimeout(() => ed.resize(true), 0); }
  };
  const hideHist = () => { if (histActive) { histActive = false; syncHistView(); } };
  const showHist = () => {
    if (!histTab || busy) return;
    if (docActive) { docActive = null; syncDocView(); markDocNav(); }
    histActive = true;
    syncHistView();
    renderTabs();
    const l = document.querySelector('#cur-hist-view .cur-hist-list');
    if (l) l.focus();
  };
  const closeHistory = () => {
    if (!histTab) return;
    histTab = null;
    histActive = false;
    const v = document.getElementById('cur-hist-view');
    if (v) v.textContent = '';
    syncHistView();
    renderTabs();
    if (histOpener && histOpener.isConnected) histOpener.focus();
    histOpener = null;
  };
  const openHistory = async ({ type, repo, path, name, opener, entries }) => {
    const view = histView();
    if (!view) return;
    if (opener) histOpener = opener;
    const isFile = type === 'FILE' && repo && path;
    const dlg = histEl('div', `cur-hist is-tab${isFile ? '' : ' is-repo'}`);
    dlg.setAttribute('role', 'region');
    dlg.setAttribute('aria-label', `Revision history: ${name}`);
    const head = histEl('header', 'cur-hist-head');
    head.append(dnIcon('history', 'cur-hist-ic'), histEl('b', '', 'Revision history'), histEl('code', '', name));
    const body = histEl('div', 'cur-hist-body');
    const list = histEl('div', 'cur-hist-list');
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', 'Commits');
    list.tabIndex = 0;
    list.append(histEl('div', 'cur-hist-loading', 'Loading history…'));
    body.append(list);
    const pane = histEl('div', 'cur-hist-diff');
    const bar = histEl('div', 'cur-hist-bar');
    const lines = histEl('div', 'cur-hist-lines');
    pane.append(bar, lines);
    if (isFile) body.append(pane);
    const foot = histEl('footer', 'cur-hist-foot');
    const fbtn = (label, cls, run) => { const bt = histEl('button', `cur-hist-btn ${cls}`, label); bt.type = 'button'; bt.addEventListener('click', run); return bt; };
    let sel = 0, hist = entries || [], text = null, showAll = false;
    const copyBtn = fbtn('Copy this version', 'is-ghost', () => { if (text != null) { copyText(text); flashCopied(copyBtn); } });
    const restoreBtn = fbtn('Restore this version', 'is-primary', () => restore());
    if (isFile) foot.append(histEl('span', 'cur-hist-note', 'Restoring opens this version in the editor. Save it to keep it.'), copyBtn, restoreBtn);
    else foot.append(histEl('span', 'cur-hist-note', ''), fbtn('Close', 'is-ghost', closeHistory));
    dlg.append(head, body, foot);
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hideHist(); renderTabs(); }
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && isFile && hist.length) {
        e.preventDefault();
        pick(Math.max(0, Math.min(hist.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))));
      }
    });
    view.textContent = '';
    view.append(dlg);
    histTab = { name };
    showHist();
    list.focus();
    const drawDiff = (oldText, newText) => {
      lines.textContent = '';
      const ops = lineDiff(oldText.split('\n'), newText.split('\n'));
      const al = oldText.split('\n'), bl = newText.split('\n');
      const adds = ops.filter((o) => o[0] === 'add').length, dels = ops.filter((o) => o[0] === 'del').length;
      bar.textContent = '';
      const tog = histEl('button', 'cur-hist-toggle', 'Show unchanged');
      tog.type = 'button';
      tog.setAttribute('aria-pressed', String(showAll));
      tog.addEventListener('click', () => { showAll = !showAll; drawDiff(oldText, newText); });
      bar.append(histEl('span', 'cur-hist-what', 'Changes from this version to the latest'), histEl('span', 'cur-hist-add', `+${adds}`), histEl('span', 'cur-hist-del', `−${dels}`), tog);
      if (!adds && !dels) { lines.append(histEl('div', 'cur-hist-empty', 'No changes: this version has the same text as the latest.')); return; }
      const row = (o) => {
        const [t, i, j] = o;
        const r = histEl('div', `cur-hist-line is-${t}`);
        r.append(histEl('span', 'cur-hist-n', i >= 0 ? String(i + 1) : ''), histEl('span', 'cur-hist-n', j >= 0 ? String(j + 1) : ''),
          histEl('span', 'cur-hist-sign', t === 'add' ? '+' : t === 'del' ? '−' : ''), histEl('span', 'cur-hist-code', t === 'add' ? bl[j] : al[i]));
        return r;
      };
      const frag = document.createDocumentFragment();
      for (let k = 0; k < ops.length;) {
        if (ops[k][0] !== 'eq') { frag.append(row(ops[k])); k++; continue; }
        let e = k;
        while (e < ops.length && ops[e][0] === 'eq') e++;
        const run = ops.slice(k, e);
        const headKeep = k === 0 ? 0 : 3, tailKeep = e === ops.length ? 0 : 3;
        if (showAll || run.length - headKeep - tailKeep <= 6) run.forEach((o) => frag.append(row(o)));
        else {
          run.slice(0, headKeep).forEach((o) => frag.append(row(o)));
          const hidden = run.slice(headKeep, run.length - tailKeep);
          const fold = histEl('button', 'cur-hist-fold', `⋯ ${hidden.length} unchanged lines`);
          fold.type = 'button';
          fold.setAttribute('aria-label', `Show ${hidden.length} unchanged lines`);
          fold.addEventListener('click', () => { const f2 = document.createDocumentFragment(); hidden.forEach((o) => f2.append(row(o))); fold.replaceWith(f2); });
          frag.append(fold);
          run.slice(run.length - tailKeep).forEach((o) => frag.append(row(o)));
        }
        k = e;
      }
      lines.append(frag);
    };
    let seq = 0;
    const pick = async (i) => {
      sel = i;
      [...list.querySelectorAll('.cur-hist-row')].forEach((r, k) => r.setAttribute('aria-selected', String(k === i)));
      const cur = list.querySelectorAll('.cur-hist-row')[i];
      if (cur) cur.scrollIntoView({ block: 'nearest' });
      if (!isFile) return;
      const my = ++seq;
      text = null;
      restoreBtn.disabled = i === 0;
      copyBtn.disabled = true;
      bar.textContent = '';
      lines.textContent = '';
      const c = hist[i];
      if (i === 0) {
        lines.append(Object.assign(histEl('div', 'cur-hist-empty'), {}));
        lines.lastChild.append(dnIcon('history', 'cur-hist-empty-ic'), histEl('div', '', 'This is the current version.'));
        fileAt(repo, path, c.sha).then((t) => { if (my === seq) { text = t; copyBtn.disabled = false; } }, () => {});
        return;
      }
      if (c.deleted) { lines.append(histEl('div', 'cur-hist-empty', 'The file was deleted in this commit.')); return; }
      lines.append(histEl('div', 'cur-hist-loading', 'Loading this version…'));
      try {
        const [oldText, newText] = await Promise.all([fileAt(repo, path, c.sha), fileAt(repo, path, hist[0].sha)]);
        if (my !== seq) return;
        text = String(oldText);
        copyBtn.disabled = false;
        drawDiff(String(oldText), String(newText));
      } catch (err) {
        if (my === seq) { lines.textContent = ''; lines.append(histEl('div', 'cur-hist-empty', 'This version could not be loaded.')); }
      }
    };
    const restore = async () => {
      if (text == null || sel === 0) return;
      const t = text;
      closeHistory();
      const parts = [repo, ...path.split('/')];
      if (scriptTitle().label !== name || (activeTab() && tabKey(activeTab()) && tabKey(activeTab()) !== parts.join('/'))) {
        const item = await findTreeFile(parts);
        if (!item) return;
        const ev = new MouseEvent('click', { bubbles: true, cancelable: true });
        ev.orbitNav = true;
        item.dispatchEvent(ev);
        if (!(await waitFor(() => scriptTitle().label === name && !scriptTitle().dirty, 8000))) return;
        await sleep(300);
      }
      const ed = aceEditor();
      if (ed) ed.setValue(t, -1);
    };
    try {
      if (isFile) hist = await fileHistory(repo, path, true);
    } catch (err) { hist = []; }
    if (!dlg.isConnected) return;
    list.textContent = '';
    if (!hist.length) { list.append(histEl('div', 'cur-hist-empty', 'No history.')); if (isFile) { foot.hidden = true; pane.hidden = true; } return; }
    hist.forEach((c, i) => {
      const r = histEl('div', 'cur-hist-row');
      r.setAttribute('role', 'option');
      r.setAttribute('aria-selected', 'false');
      const msg = histEl('div', 'cur-hist-msg', c.message || '(no message)');
      const meta = histEl('div', 'cur-hist-meta', `${authorName(c.author)} · ${fullTime(+c.timestamp)}`);
      meta.title = String(c.author || '');
      if (i === 0) meta.prepend(histEl('span', 'cur-hist-latest', 'Latest'));
      r.append(histEl('span', 'cur-hist-dot'), msg, meta);
      r.title = c.message || '';
      if (isFile) r.addEventListener('click', () => pick(i));
      list.append(r);
    });
    pick(isFile && hist.length > 1 ? 1 : 0);
  };
  // GEE's own Revision history dialog (a repository's, from its header button): taken and shown here
  const takeHistoryDialog = async (h) => {
    document.documentElement.classList.add('cur-hist-taking');
    let hist = null;
    for (let i = 0; i < 100 && !(hist && hist.length); i++) { await sleep(50); hist = h.history; }
    const type = h.type;
    const pth = String(h.path || '');
    const dlg = h.shadowRoot && h.shadowRoot.querySelector('ee-dialog');
    const done = dlg && (dlg.querySelector('ee-button.ok-button') || (dlg.shadowRoot && dlg.shadowRoot.querySelector('ee-button.ok-button')));
    if (done) done.click();
    setTimeout(() => document.documentElement.classList.remove('cur-hist-taking'), 300);
    if (!hist) return;
    const known = snavRepos(snavHost() || document).map((z) => repoName(z)).sort((a, b) => b.length - a.length);
    const repo = known.find((r) => pth === r || pth.startsWith(`${r}/`) || pth.startsWith(`${r}:`)) || (type !== 'FILE' ? histRepo : null);
    histRepo = null;
    const rest = repo ? pth.slice(repo.length + 1) : '';
    if (type === 'FILE' && repo && rest) openHistory({ type, repo, path: rest, name: rest.split('/').pop(), opener: histOpener });
    else openHistory({ type: 'REPO', name: repo ? snavRepoParts(repo, snavMine(snavHost() || document))[1] : pth, entries: [...hist], opener: histOpener });
  };
  // marks the parts of GEE's save / create dialog that SHADOW_CSS restyles (their shadow roots
  // cannot see the dialog's classes): ee-dialog cur-commit, each ee-input / paper-input /
  // paper-input-container and the repository's ee-dropdown-menu / paper-dropdown-menu-light cur-field
  // the dialog's anatomy (DS ScriptsNavigator, the save dialog): a head with the action's tile and name
  // ("Save script", "New script", "New folder", "Save as") and an × that cancels, the OK as Save / Create
  // with its icon, and the full path under the location field, kept up to date while the dialog is open
  const COMMIT_KINDS = { save: ['Save script', 'save', 'Save'], file: ['New script', 'file-plus', 'Create'], folder: ['New folder', 'folder-plus', 'Create'], copy: ['Save as', 'copy', 'Save'] };
  const commitChrome = (d, dlg) => {
    const esr = dlg.shadowRoot;
    const bar = esr && esr.querySelector('.paper-dialog-title');
    const h2 = bar && bar.querySelector('h2');
    const cfg = d.config || {};
    const kind = cfg.action === 'create' ? (cfg.fileType === 'folder' ? 'folder' : 'file')
      : /save as|copy/i.test(h2 ? h2.textContent : '') || cfg.action === 'copy' ? 'copy' : 'save';
    const [label, icon, okLabel] = COMMIT_KINDS[kind];
    if (bar && h2 && !bar.querySelector(':scope > .cur-ad-head')) {
      const head = document.createElement('div');
      head.className = 'cur-ad-head';
      const tile = document.createElement('span');
      tile.className = 'cur-ad-tile';
      tile.style.setProperty('--i', `var(--cur-icon-${icon})`);
      const name = document.createElement('span');
      name.className = 'cur-ad-name';
      name.textContent = label;
      head.append(tile, name);
      h2.before(head);
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'cur-up-x';
      x.title = 'Close';
      x.setAttribute('aria-label', 'Close');
      x.addEventListener('click', () => { const c = esr.querySelector('ee-button.cancel-button'); if (c) c.click(); });
      bar.append(x);
    }
    const ok = esr && esr.querySelector('ee-button.ok-button');
    if (ok) {
      ok.setAttribute('cur-ok', icon === 'copy' ? 'save' : icon);
      ok.style.setProperty('--cur-ok-label', JSON.stringify(okLabel));
    }
    const sr = d.shadowRoot;
    const picker = sr.querySelector('.path-picker');
    if (!picker || sr.querySelector('.cur-commit-full')) return;
    const full = document.createElement('div');
    full.className = 'cur-commit-full';
    const hintAt = picker.parentElement.querySelector(':scope > .cur-ws-hint');
    picker.after(full);
    if (hintAt) full.after(hintAt);
    const dd = sr.querySelector('ee-dropdown-menu.repo-select');
    const inp = sr.querySelector('ee-input.script-path');
    const tick = () => {
      if (!d.isConnected || !full.isConnected) { clearInterval(t); return; }
      const repo = (dd && (dd.selectedLabel || (d.writeableRepoNames || [])[dd.selectedIndex])) || cfg.repoName || '';
      const ws = sr.querySelector('.cur-ws-path');
      const pre = d.hasAttribute('cur-ws') && ws ? (ws.title.split('/').slice(repo.split('/').length).join('/')) : '';
      const name = String((inp && inp.value) || '');
      const txt = [repo, pre, name].filter(Boolean).join('/');
      if (full.textContent !== txt) { full.textContent = txt; full.title = txt; }
      const hint = sr.querySelector('.cur-ws-hint');
      if (hint && hint.previousElementSibling !== full) full.after(hint);
    };
    const t = setInterval(tick, 250);
    tick();
  };
  const decorateCommit = async (d) => {
    for (let i = 0; i < 40; i++) {
      const sr = d.shadowRoot;
      const dlg = sr && sr.querySelector('ee-dialog');
      const inputs = sr ? [...sr.querySelectorAll('ee-input')] : [];
      const pis = inputs.map((x) => x.shadowRoot && x.shadowRoot.querySelector('paper-input'));
      const dd = sr && sr.querySelector('ee-dropdown-menu');
      const pdm = dd && dd.shadowRoot && dd.shadowRoot.querySelector('paper-dropdown-menu-light');
      if (dlg && inputs.length && pis.every((p) => p && p.shadowRoot)) {
        dlg.setAttribute('cur-commit', '');
        inputs.forEach((x, k) => {
          x.setAttribute('cur-field', '');
          const pi = pis[k];
          pi.setAttribute('cur-field', '');
          pi.setAttribute('cur-plain', '');
          const pc = pi.shadowRoot.querySelector('paper-input-container');
          if (pc) pc.setAttribute('cur-field', '');
          const f = pi.shadowRoot.querySelector('input');
          if (f && x.classList.contains('commit-change')) f.placeholder = d.config && d.config.action === 'create' ? 'What this script does' : 'What changed';
        });
        if (dd) { dd.setAttribute('cur-field', ''); dd.setAttribute('cur-plain', ''); }
        if (pdm) { pdm.setAttribute('cur-field', ''); pdm.setAttribute('cur-plain', ''); }
        commitChrome(d, dlg);
        const desc = sr.querySelector('.form-field.description');
        if (desc && !desc.querySelector('.cur-commit-hint')) {
          const hint = document.createElement('div');
          hint.className = 'cur-commit-hint';
          hint.textContent = 'Becomes the commit message in the revision history.';
          desc.append(hint);
        }
        return;
      }
      await new Promise((r) => requestAnimationFrame(r));
    }
  };
  const initScriptNav = () => {
    // GEE adds and removes items (loading, renames, saves): the screen follows
    let t = 0;
    const watch = (host) => new MutationObserver((muts) => {
      if (muts.every((m) => m.target.closest && m.target.closest('.cur-snav'))) return;
      const nav = host.querySelector(':scope > .cur-snav');
      if (nav && nav.classList.contains('is-loading')) { snavDirty = true; return; }
      clearTimeout(t);
      t = setTimeout(() => renderScriptNav(false), 250);
    }).observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'expanded'] });
    let watched = null;
    setInterval(() => {
      const host = snavHost();
      if (!host) return;
      if (host !== watched) { watched = host; watch(host); }
      if (!host.querySelector(':scope > .cur-snav')) renderScriptNav();
    }, 400);
    new MutationObserver((muts) => {
      for (const m of muts) for (const n of m.addedNodes) {
        if (n.nodeName === 'EE-COMMIT-CONFIG-DIALOG') { decorateCommit(n); prefillSave(n); }
        if (n.nodeName === 'EE-HISTORY-DIALOG') takeHistoryDialog(n);
        else if (/-CONFIG-DIALOG$/.test(n.nodeName) && n.nodeName !== 'EE-COMMIT-CONFIG-DIALOG') { let k = 0; const step = () => { syncTaskConfig(n); if (k++ < 30) requestAnimationFrame(step); }; step(); }
      }
    }).observe(document.body, { childList: true });
    const titleEl = document.querySelector('title');
    if (titleEl) new MutationObserver(() => markScriptNav()).observe(titleEl, { childList: true, characterData: true, subtree: true });
  };

  const initDocTabs = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(DOCS_KEY) || '[]');
      if (Array.isArray(stored)) docTabs = stored.filter((x) => x && x.id && x.name && x.node).slice(0, 1);
    } catch (_) { /* ignore */ }
    renderTabs();
    // GEE's method popup: take its node and close it before it is seen
    const take = (pop) => {
      let tries = 0;
      const step = () => {
        const dlg = pop.shadowRoot && pop.shadowRoot.querySelector('paper-dialog');
        if (pop.node && pop.node.name && dlg) {
          const node = pop.node;
          try { dlg.close(); } catch (_) { /* ignore */ }
          openDoc(node);
        } else if (tries++ < 30) requestAnimationFrame(step);
      };
      step();
    };
    new MutationObserver((muts) => {
      for (const m of muts) for (const el of m.addedNodes) if (el.nodeName === 'EE-DOCS-POPUP') take(el);
    }).observe(document.body, { childList: true });
    // the navigator takes the Docs panel once GEE's list is filled (and again if GEE rebuilds it)
    setInterval(() => {
      const host = docNavHost();
      if (host && (!host.querySelector(':scope > .cur-dnav') || host.querySelector(':scope > .cur-dnav > .cur-dnav-skel'))) { docTree = null; renderDocNav(); }
    }, 1000);
    document.addEventListener('keydown', (e) => {
      // ⌘W / Ctrl+W are the browser's; Escape on a doc tab goes back to the script
      if (e.key === 'Escape' && (docActive || histActive) && !e.defaultPrevented && !document.querySelector('.cur-menu')) { hideDoc(); renderTabs(); }
    });
  };

  // ----- editor toolbar: Run + cascade menu proxying GEE's buttons and dropdowns -----
  const geeTools = () => {
    const run = document.querySelector('.editor-panel > .header .run-button');
    return run && run.parentElement;
  };
  const origButton = (cls) => document.querySelector(`.editor-panel > .header .${cls}`);
  const clickOrig = (cls) => { const b = origButton(cls); if (b) b.click(); };
  const origDisabled = (cls) => { const b = origButton(cls); return !b || b.classList.contains('goog-button-disabled') || b.disabled; };
  // Open the dropdown next to a GEE button (kept invisible) and pick one of its items.
  const pickFrom = async (cls, re) => {
    const b = origButton(cls);
    const dd = b && b.nextElementSibling;
    if (!dd) return;
    const root = document.documentElement;
    root.classList.add('cur-proxy');
    try {
      press(dd, ['mousedown', 'mouseup']);
      const item = await waitFor(() => [...document.querySelectorAll('.goog-menu .goog-menuitem')]
        .find((i) => i.getBoundingClientRect().height > 0 && re.test(i.textContent.trim())), 1500);
      if (item && !item.classList.contains('goog-menuitem-disabled')) press(item, ['mouseover', 'mousedown', 'mouseup', 'click']);
      else press(dd, ['mousedown', 'mouseup']);
    } finally {
      setTimeout(() => root.classList.remove('cur-proxy'), 50);
    }
  };
  const shortcutOf = (cls) => { const m = /\(([^)]+)\)\s*$/.exec((origButton(cls) || {}).title || ''); return m ? m[1] : ''; };
  const openSettings = () => {
    const sm = document.querySelector('.editor-panel settings-menu');
    const btn = sm && sm.shadowRoot && sm.shadowRoot.querySelector('.settings-menu-button');
    if (btn) btn.click();
  };
  const KEEP_HINT = /Mac/i.test(navigator.platform || navigator.userAgent) ? '⇧⌘↵' : 'Ctrl+Shift+Enter';
  const MENU = () => [
    { label: 'Save', icon: 'save', hint: shortcutOf('save-button'), run: () => clickOrig('save-button'), disabled: () => origDisabled('save-button') },
    { label: 'Save as…', run: () => pickFrom('save-button', /^Save as/i) },
    { label: 'Save with a description…', run: () => pickFrom('save-button', /^Save with a description/i) },
    '-',
    { label: 'Find and replace…', icon: 'search', hint: FIND_HINT, run: () => toggleFind(true) },
    '-',
    { label: 'Run and keep layers', icon: 'layers', hint: KEEP_HINT, run: runKeepingLayers },
    { label: 'Run with profiler', icon: 'play', run: () => pickFrom('run-button', /^Run with profiler/i) },
    { label: 'Get link', icon: 'link', sub: [
      { label: 'Get link (shareable snapshot)', run: () => clickOrig('link-button') },
      { label: 'Manage links', run: () => pickFrom('link-button', /^Manage Links/i) },
      { label: 'Copy script path', run: () => pickFrom('link-button', /^Copy Script Path/i),
        disabled: () => scriptTitle().label === NEW_LABEL },
    ] },
    { label: 'Reset', icon: 'rotate-ccw', sub: [
      { label: 'Clear map, inspector and console', run: () => clickOrig('reset-button') },
      { label: 'Clear script', run: () => pickFrom('reset-button', /^Clear script/i) },
    ] },
    '-',
    { label: 'Apps', icon: 'app-window', run: () => clickOrig('manage-apps-button') },
    { label: 'Settings', icon: 'sliders', run: openSettings },
  ];

  let menuEl = null;
  const closeMenu = () => {
    if (menuEl) paintSyntax(savedSyntax());
    if (!menuEl) return;
    menuEl.remove();
    menuEl = null;
    const more = document.getElementById('cur-more');
    if (more) more.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.cur-rail-account, .cur-rail-orbit, .cur-basemap button, .cur-side-head button, .cur-layer-label, .cur-lg-pick, .cur-snav-act').forEach((b) => b.setAttribute('aria-expanded', 'false'));
  };
  const buildMenu = (items) => {
    const m = document.createElement('div');
    m.className = 'cur-menu';
    m.setAttribute('role', 'menu');
    if (!items.some((it) => it && typeof it === 'object' && (it.icon || 'checked' in it))) m.classList.add('plain');
    for (const it of items) {
      if (it === '-') { m.appendChild(railPiece('cur-menu-sep')); continue; }
      if (it.node) { m.appendChild(it.node()); continue; }
      if (it.header) { const h = railPiece('cur-menu-header'); h.textContent = it.header; m.appendChild(h); continue; }
      const row = document.createElement('div');
      row.className = 'cur-menu-item';
      row.setAttribute('role', 'menuitem');
      if ('toggle' in it) {
        row.className = 'cur-menu-item cur-mi-toggle';
        row.setAttribute('role', 'menuitemcheckbox');
        row.setAttribute('aria-checked', String(!!it.toggle));
        row.innerHTML = '<span class="cur-mi-label"></span>';
        row.querySelector('.cur-mi-label').textContent = it.label;
        row.addEventListener('click', (e) => {
          e.stopPropagation();
          const on = row.getAttribute('aria-checked') !== 'true';
          row.setAttribute('aria-checked', String(on));
          it.run(on);
        });
        m.appendChild(row);
        continue;
      }
      if (it.icon) row.style.setProperty('--cur-mi-icon', `var(--cur-icon-${it.icon})`);
      else if (it.checked) { row.style.setProperty('--cur-mi-icon', 'var(--cur-icon-check)'); row.setAttribute('aria-checked', 'true'); }
      else row.classList.add('no-icon');
      row.innerHTML = '<span class="cur-mi-label"></span><span class="cur-mi-hint"></span>';
      row.querySelector('.cur-mi-label').textContent = it.label;
      row.querySelector('.cur-mi-hint').textContent = it.hint || '';
      if (it.swatches) {
        const sw = document.createElement('span');
        sw.className = 'cur-mi-swatches';
        for (const c of it.swatches) { const d = document.createElement('i'); d.style.background = c; sw.appendChild(d); }
        row.querySelector('.cur-mi-hint').replaceWith(sw);
      }
      if (it.preview) row.addEventListener('mouseenter', it.preview);
      if (it.danger) row.classList.add('danger');
      if (it.selected) { row.classList.add('is-selected'); row.setAttribute('aria-checked', 'true'); }
      if ('checked' in it) { row.setAttribute('role', 'menuitemradio'); row.setAttribute('aria-checked', String(!!it.checked)); }
      const disabled = !!(it.disabled && it.disabled());
      if (disabled) row.setAttribute('aria-disabled', 'true');
      if (it.sub) {
        row.classList.add('has-sub');
        row.setAttribute('aria-haspopup', 'menu');
        const sub = buildMenu(it.sub);
        sub.classList.add('cur-submenu');
        if (it.leave) sub.addEventListener('mouseleave', it.leave);
        row.appendChild(sub);
      } else {
        row.addEventListener('click', (e) => {
          e.stopPropagation();
          if (disabled) return;
          closeMenu();
          it.run();
        });
      }
      m.appendChild(row);
    }
    return m;
  };
  const toggleMenu = (anchor) => {
    if (menuEl) { closeMenu(); return; }
    menuEl = buildMenu(MENU());
    menuEl.classList.add('cur-more-menu');
    document.body.appendChild(menuEl);
    const r = anchor.getBoundingClientRect();
    menuEl.style.top = `${Math.round(r.bottom + 4)}px`;
    menuEl.style.right = `${Math.max(4, Math.round(window.innerWidth - r.right))}px`;
    anchor.setAttribute('aria-expanded', 'true');
  };

  // ----- Find and replace (DS FindWidget) -----
  // GEE's Ace has the old ace/ext/searchbox: no match count and no replace toggle. Orbit regroups
  // its elements into two rows (they keep their action attributes, which Ace's click delegation
  // on the box reads), adds the toggle and the count, and wraps the box's methods so the count
  // and the toolbar's find button stay up to date.
  const FIND_HINT = /Mac/i.test(navigator.platform || navigator.userAgent) ? '⌘F' : 'Ctrl+F';
  const findOpen = () => {
    const ed = aceEditor();
    const sb = ed && ed.searchBox;
    return !!(sb && sb.element.isConnected && sb.element.style.display !== 'none');
  };
  const syncFindButton = () => {
    const b = document.getElementById('cur-find');
    if (b) b.setAttribute('aria-pressed', String(findOpen()));
  };
  const toggleFind = (replace) => {
    const ed = aceEditor();
    if (!ed) return;
    if (findOpen() && !replace) { ed.searchBox.hide(); return; }
    ed.execCommand(replace ? 'replace' : 'find');
  };
  const updateFindCount = (sb) => {
    const el = sb.element;
    const out = el.querySelector('.cur-find-count');
    if (!out) return;
    const needle = sb.searchInput.value;
    el.toggleAttribute('cur-empty', !needle);
    if (!needle) { el.removeAttribute('cur-nomatch'); out.textContent = ''; return; }
    let ranges = [];
    try {
      const { Search } = window.ace.require('ace/search');
      ranges = new Search().set({
        needle, regExp: !!sb.regExpOption.checked, caseSensitive: !!sb.caseSensitiveOption.checked, wholeWord: !!sb.wholeWordOption.checked,
      }).findAll(sb.editor.session) || [];
    } catch (e) { ranges = []; }
    el.toggleAttribute('cur-nomatch', !ranges.length);
    if (!ranges.length) { out.textContent = 'No results'; return; }
    const sel = sb.editor.getSelectionRange();
    const i = ranges.findIndex((r) => r.start.row === sel.start.row && r.start.column === sel.start.column);
    out.textContent = `${i < 0 ? '?' : i + 1} of ${ranges.length > 999 ? '999+' : ranges.length}`;
  };
  const decorateFind = (sb) => {
    const el = sb.element;
    if (el.classList.contains('cur-find')) return;
    el.classList.add('cur-find');
    // moving a focused input out of the DOM blurs it: Ace has just focused the find field
    const focused = document.activeElement;
    const mk = (tag, cls) => { const n = document.createElement(tag); n.className = cls; return n; };
    const label = (n, text) => { if (n) { n.title = text; n.setAttribute('aria-label', text.replace(/ \(.*\)$/, '')); } };
    const form = sb.searchBox;
    const rform = sb.replaceBox;
    const setReplace = (open) => {
      rform.style.display = open ? '' : 'none';
      sb.isReplace = open;
      el.toggleAttribute('cur-replace', open);
      toggle.setAttribute('aria-expanded', String(open));
      sb.activeInput = open ? sb.replaceInput : sb.searchInput;
      sb.activeInput.focus();
    };
    const toggle = mk('button', 'cur-find-toggle');
    toggle.type = 'button';
    label(toggle, 'Toggle replace');
    toggle.addEventListener('click', () => setReplace(!sb.isReplace));
    const f1 = mk('span', 'cur-find-field');
    sb.searchInput.before(f1);
    f1.append(sb.searchInput, sb.searchOptions);
    const count = mk('span', 'cur-find-count');
    count.setAttribute('aria-live', 'polite');
    const prev = form.querySelector('[action="findPrev"]');
    const next = form.querySelector('[action="findNext"]');
    const close = el.querySelector('.ace_searchbtn_close');
    form.prepend(toggle);
    form.append(count, prev, next, close);
    const f2 = mk('span', 'cur-find-field');
    sb.replaceInput.before(f2);
    f2.append(sb.replaceInput);
    rform.append(mk('span', 'cur-find-spacer'));
    sb.searchInput.placeholder = 'Find';
    sb.replaceInput.placeholder = 'Replace';
    label(prev, 'Previous match (⇧↵)');
    label(next, 'Next match (↵)');
    label(close, 'Close (Esc)');
    label(rform.querySelector('[action="replaceAndFindNext"]'), 'Replace (↵)');
    label(rform.querySelector('[action="replaceAll"]'), 'Replace all');
    label(sb.caseSensitiveOption, 'Match case');
    label(sb.wholeWordOption, 'Match whole word');
    label(sb.regExpOption, 'Use regular expression');
    sb.wholeWordOption.textContent = 'ab';
    sb.searchOptions.append(sb.regExpOption); // Aa, ab, .* (Ace has .* first)
    for (const o of [sb.caseSensitiveOption, sb.wholeWordOption, sb.regExpOption]) o.setAttribute('role', 'button');
    const upd = () => { updateFindCount(sb); syncFindButton(); };
    for (const m of ['find', 'findNext', 'findPrev', 'replace', 'replaceAndFindNext', 'replaceAll', '$syncOptions']) {
      const orig = sb[m];
      if (typeof orig !== 'function') continue;
      sb[m] = function () { const r = orig.apply(this, arguments); upd(); return r; };
    }
    const show = sb.show;
    sb.show = function (value, isReplace) {
      const r = show.apply(this, arguments);
      el.toggleAttribute('cur-replace', !!isReplace);
      toggle.setAttribute('aria-expanded', String(!!isReplace));
      upd();
      return r;
    };
    const hide = sb.hide;
    sb.hide = function () { const r = hide.apply(this, arguments); syncFindButton(); return r; };
    if (focused === sb.searchInput || focused === sb.replaceInput) { focused.focus(); focused.select(); }
    // the box was shown before it was decorated (Ace shows it right after creating it)
    el.toggleAttribute('cur-replace', !!sb.isReplace);
    toggle.setAttribute('aria-expanded', String(!!sb.isReplace));
    upd();
  };
  const initFindWidget = () => {
    const ed = aceEditor();
    if (!ed) { setTimeout(initFindWidget, 1000); return; }
    if (ed.__orbitFind) return;
    ed.__orbitFind = true;
    const seen = () => { if (ed.searchBox) decorateFind(ed.searchBox); syncFindButton(); };
    new MutationObserver(seen).observe(ed.container, { childList: true });
    seen();
    // the count follows edits and cursor moves while the box is open
    let raf = 0;
    const later = () => {
      if (raf || !findOpen()) return;
      raf = requestAnimationFrame(() => { raf = 0; if (ed.searchBox) updateFindCount(ed.searchBox); });
    };
    ed.on('change', later);
    ed.on('changeSelection', later);
  };

  // Easter egg ee-1 (DS CreatorMark): the creator's name gets a marker wherever it is written in the
  // code (comments, strings, loose text): João / Joao Siqueira, a middle initial allowed, or the handle
  const CREATOR_RE = /jo(?:[aã]|a\u0303)o(?:[ \t]+[a-zà-ÿ]\.?)?[ \t]+siqueira|joaosiqueira/gi;
  const EE1_LAP = 14000; // ms, the moon's orbit (CSS cur-ee1)
  const initCreatorMark = () => {
    const ed = aceEditor();
    if (!ed) { setTimeout(initCreatorMark, 1000); return; }
    if (ed.__orbitEe1) return;
    ed.__orbitEe1 = true;
    let Range;
    try { ({ Range } = window.ace.require('ace/range')); } catch (_) { return; }
    const esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    // Ace's custom marker renderer (html is its string builder); the pill steps aside while the cursor is in the
    // name, so it can be edited. Ace redraws markers on every render: a negative delay from the clock keeps
    // the moon's place in its orbit
    const draw = (text, r) => (html, range, left, top, c) => {
      const cur = ed.getCursorPosition();
      if (cur.row === r.start.row && cur.column >= r.start.column && cur.column <= r.end.column) return;
      const w = (range.end.column - range.start.column) * c.characterWidth;
      const active = cur.row === r.start.row && ed.getHighlightActiveLine() ? ' is-active' : '';
      html.push(`<div class="cur-ee1${active}" style="left:${Math.floor(left) - 1}px;top:${top}px;width:${Math.ceil(w) + 2}px;height:${c.lineHeight}px;--cur-ee1-delay:${-(performance.now() % EE1_LAP) / 1000}s"><b>${esc(text)}</b></div>`);
    };
    let timer = 0;
    const scan = () => {
      timer = 0;
      const s = ed.getSession();
      for (const id of s.__orbitEe1 || []) s.removeMarker(id);
      const ids = [];
      for (let row = 0, n = s.getLength(); row < n && ids.length < 500; row++) {
        const line = s.getLine(row);
        if (line.length > 4000 || !/siqueira/i.test(line)) continue;
        CREATOR_RE.lastIndex = 0;
        for (let m; (m = CREATOR_RE.exec(line));) {
          const r = new Range(row, m.index, row, m.index + m[0].length);
          ids.push(s.addMarker(r, 'cur-ee1', draw(m[0], r), true));
        }
      }
      s.__orbitEe1 = ids;
    };
    const later = () => { if (!timer) timer = setTimeout(scan, 150); };
    ed.on('change', later);
    ed.on('changeSession', later); // GEE makes a session per opened script
    ed.on('changeSelection', () => { // the active line's ground, and the pill stepping aside
      if ((ed.getSession().__orbitEe1 || []).length) ed.renderer.updateFrontMarkers();
    });
    scan();
  };

  const initToolbar = () => {
    const tools = geeTools();
    const header = tools && tools.parentElement;
    if (!header || document.getElementById('cur-toolbar')) return;
    tools.classList.add('cur-gee-tools');
    const sm = tools.querySelector('settings-menu');
    if (sm) sm.setAttribute('cur-hidden', '');
    const bar = document.createElement('div');
    bar.id = 'cur-toolbar';
    const run = document.createElement('button');
    run.type = 'button';
    run.id = 'cur-run';
    run.title = `${(origButton('run-button') || {}).title || 'Run script'}\nShift-click or ${KEEP_HINT}: run and keep the map's layers`;
    run.setAttribute('aria-label', 'Run');
    run.innerHTML = '<span class="cur-run-label">Running</span>';
    run.addEventListener('click', (e) => { e.stopPropagation(); if (e.shiftKey) runKeepingLayers(); else requestRun(run); });
    // Ctrl/⌘+Enter runs through requestRun (it may ask first); with Shift it adds to the map
    // without asking. GEE binds Ctrl+Enter itself, so the capture phase takes it first.
    window.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.altKey || !(e.ctrlKey || e.metaKey)) return;
      if (menuEl && menuEl.classList.contains('cur-run-prompt')) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.shiftKey) runKeepingLayers(); else requestRun(run);
    }, true);
    const more = document.createElement('button');
    more.type = 'button';
    more.id = 'cur-more';
    more.title = 'More actions';
    more.setAttribute('aria-label', 'More actions');
    more.setAttribute('aria-haspopup', 'menu');
    more.setAttribute('aria-expanded', 'false');
    more.addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(more); });
    const find = document.createElement('button');
    find.type = 'button';
    find.id = 'cur-find';
    find.title = `Find and replace (${FIND_HINT})`;
    find.setAttribute('aria-label', 'Find and replace');
    find.setAttribute('aria-pressed', 'false');
    find.addEventListener('mousedown', (e) => e.preventDefault());
    find.addEventListener('click', (e) => { e.stopPropagation(); toggleFind(); });
    // Save (left of Run): GEE's own Save; the floppy carries a dot while the script has unsaved changes
    const save = document.createElement('button');
    save.type = 'button';
    save.id = 'cur-save';
    save.setAttribute('aria-label', 'Save');
    save.addEventListener('mousedown', (e) => e.preventDefault());
    save.addEventListener('click', (e) => { e.stopPropagation(); if (!origDisabled('save-button')) clickOrig('save-button'); });
    const syncSave = () => {
      const dirty = scriptTitle().dirty;
      const off = origDisabled('save-button');
      const hint = shortcutOf('save-button');
      const t = `${dirty ? 'Save (unsaved changes)' : 'Save'}${hint ? ` (${hint})` : ''}`;
      if (save.title !== t) save.title = t;
      save.toggleAttribute('data-dirty', dirty);
      save.toggleAttribute('aria-disabled', off);
    };
    syncSave();
    const titleEl = document.querySelector('title');
    if (titleEl) new MutationObserver(syncSave).observe(titleEl, { childList: true, characterData: true, subtree: true });
    setInterval(syncSave, 1000);
    bar.append(find, save, run, more);
    header.appendChild(bar);
    initFindWidget();
    initCreatorMark();
    initCalendar();
    document.documentElement.classList.add('cur-toolbar');
    document.addEventListener('mousedown', (e) => {
      if (menuEl && !menuEl.contains(e.target) && !(e.target.closest && e.target.closest('#cur-more, #cur-run, .cur-rail-account, .cur-rail-orbit, .cur-basemap button, .cur-side-head button'))) closeMenu();
    }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); }, true);
    window.addEventListener('resize', closeMenu);
  };

  // ----- Geometries panel -----
  // The script's imports (GEE's .env-list above the code) are hidden in the editor and listed
  // here instead. Every action runs GEE's own control: the import's Configure / Delete buttons
  // (still in the hidden .env-list) and the Geometry Imports layer on the map (select = edit,
  // checkbox = show/hide). The panel only reads GEE's DOM and covers the side panel's box.
  let geoOpen = false;
  let geoSig = '';
  const GEO_KIND_ICON = { point: 'map-pin', line: 'spline', polygon: 'pentagon', rectangle: 'square', image: 'image', table: 'table', other: 'braces' };
  const geoKind = (desc) => (/Point/i.test(desc) ? 'point' : /Line|Ring/i.test(desc) ? 'line' : /Rectangle/i.test(desc) ? 'rectangle'
    : /Polygon/i.test(desc) ? 'polygon' : /Image/i.test(desc) ? 'image' : /Feature|Table/i.test(desc) ? 'table' : 'other');
  const geoLayerOf = (name) => [...document.querySelectorAll('.gm-style .geometry-editor .layer')].find((l) => {
    const n = l.querySelector('.name');
    return n && n.textContent.trim() === name;
  });
  const geoImports = () => [...document.querySelectorAll('.editor-panel .env-entry')].map((entry) => {
    const label = entry.querySelector('.env-entry-label');
    const name = label ? label.textContent.trim() : '';
    const header = entry.querySelector('.zippy > .header');
    const lab = header && header.querySelector('.label');
    const desc = header ? header.textContent.replace(lab ? lab.textContent : '', '').trim() : '';
    const layer = geoLayerOf(name);
    const sw = layer && layer.querySelector('.swatch');
    const img = layer && layer.querySelector('.map-control-checkbox-img');
    const selected = !!(layer && layer.classList.contains('selected'));
    // GEE calls a new import "MultiPoint" until its first shape: follow the active tool instead
    const tools = [...document.querySelectorAll('.gm-style .gmnoprint[role="menubar"] > div button')];
    const tool = selected ? GEO_TOOLS[tools.findIndex((b) => b.getAttribute('aria-checked') === 'true')] : null;
    return {
      entry, name, desc, layer, selected,
      kind: tool || geoKind(desc),
      color: sw ? sw.style.backgroundColor : '',
      visible: img ? !/display:\s*none/.test(img.getAttribute('style') || '') : true,
    };
  });
  // Closure controls listen to mousedown/mouseup or click; send the whole sequence.
  const geoPress = (el) => {
    if (!el) return;
    for (const t of ['mousedown', 'mouseup', 'click']) el.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, view: window }));
  };
  const geoButton = (icon, title, run, cls = '') => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = title;
    b.setAttribute('aria-label', title);
    if (cls) b.className = cls;
    b.style.setProperty('--i', `var(--cur-icon-${icon})`);
    b.addEventListener('click', (e) => { e.stopPropagation(); run(); setTimeout(() => { geoSig = ''; renderGeoPanel(); }, 150); });
    return b;
  };
  // ----- side panel headers (Scripts, Docs, Assets), like a code editor's explorer -----
  // Each header is built once per panel (syncSideHeads, 400 ms) and drives GEE's own controls,
  // which stay in the DOM out of sight: the NEW menus (their paper-items are clicked by text
  // while the menu stays closed), the refresh buttons, and the folders' own headers.
  const sideButton = (icon, title, run) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = title;
    b.setAttribute('aria-label', title);
    b.style.setProperty('--i', `var(--cur-icon-${icon})`);
    b.addEventListener('click', (e) => { e.stopPropagation(); run(b); });
    return b;
  };
  const sideHead = (title, buttons) => {
    const h = document.createElement('div');
    h.className = 'cur-side-head';
    const t = document.createElement('span');
    t.textContent = title;
    h.append(t, ...buttons);
    return h;
  };
  const geeMenuItems = (host) => {
    const mb = host && (host.shadowRoot || host).querySelector('ee-menu-button');
    return mb && mb.shadowRoot ? [...mb.shadowRoot.querySelectorAll('paper-item')] : [];
  };
  const pressGeeMenuItem = (host, re) => {
    const it = geeMenuItems(host).find((p) => re.test(p.textContent.trim()));
    if (it) it.click();
  };
  const pressRefresh = (root) => {
    const r = root.querySelector('ee-refresh-button');
    const b = r && r.shadowRoot && r.shadowRoot.querySelector('ee-button');
    if (b) b.click();
  };
  // every open folder closes, deepest first (GEE toggles a folder with a click on its header)
  // Assets' +: GEE's NEW menu as an Orbit menu (its disabled rows are section headers)
  const openAssetMenu = (anchor) => {
    if (menuEl) { const was = anchor.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
    const items = [];
    for (const p of geeMenuItems(document.querySelector('ee-new-asset-menu'))) {
      const label = p.textContent.trim().replace(/\s+/g, ' ');
      if (p.hasAttribute('disabled')) { if (items.length) items.push('-'); items.push({ header: label }); continue; }
      items.push({ label, run: () => p.click() });
    }
    if (!items.length) return;
    menuEl = buildMenu(items);
    menuEl.classList.add('cur-side-menu');
    document.body.appendChild(menuEl);
    const r = anchor.getBoundingClientRect();
    menuEl.style.left = `${Math.round(r.left)}px`;
    menuEl.style.top = `${Math.round(r.bottom + 4)}px`;
    anchor.setAttribute('aria-expanded', 'true');
  };
  const syncSideHeads = () => {
    const repo = document.querySelector('.repo-manager');
    if (repo && !repo.querySelector(':scope > .cur-side-head')) {
      const host = () => document.querySelector('ee-new-script-menu');
      repo.prepend(sideHead('Scripts', [
        sideButton('file-plus', 'New file', () => pressGeeMenuItem(host(), /^File$/i)),
        sideButton('folder-plus', 'New folder', () => pressGeeMenuItem(host(), /^Folder$/i)),
        sideButton('package-plus', 'New repository', () => pressGeeMenuItem(host(), /^Repository$/i)),
        sideButton('rotate-cw', 'Refresh', () => pressRefresh(repo)),
      ]));
    }
    const docs = document.querySelector('ee-docs-list');
    if (docs && docs.parentElement && !docs.parentElement.querySelector(':scope > .cur-side-head')) {
      docs.parentElement.prepend(sideHead('Docs', []));
    }
    const assets = document.querySelector('.asset-manager');
    if (assets && !assets.querySelector(':scope > .cur-side-head')) {
      const add = sideButton('plus', 'New asset', (b) => openAssetMenu(b));
      add.setAttribute('aria-haspopup', 'menu');
      add.setAttribute('aria-expanded', 'false');
      const project = sideButton('folder-plus', 'Add a project', () => {
        const b = assets.querySelector('.projects-picker-button ee-button');
        if (b) b.click();
      });
      project.classList.add('cur-add-project');
      assets.prepend(sideHead('Assets', [add, project,
        sideButton('rotate-cw', 'Refresh', () => pressRefresh(assets)),
      ]));
    }
    // "Add a project" only when GEE offers it
    const pp = assets && assets.querySelector('.projects-picker-button');
    const projectBtn = assets && assets.querySelector('.cur-add-project');
    if (projectBtn) projectBtn.hidden = !pp || getComputedStyle(pp).display === 'none';
  };

  const geoPanel = () => {
    let panel = document.getElementById('cur-geo-panel');
    if (panel) return panel;
    panel = document.createElement('aside');
    panel.id = 'cur-geo-panel';
    panel.hidden = true;
    panel.setAttribute('aria-label', 'Geometries');
    panel.innerHTML = '<div class="cur-geo-head"><span>Geometries</span><span class="cur-geo-count"></span><span class="cur-geo-grow"></span></div><div class="cur-geo-list"></div><p class="cur-geo-hint" hidden>Click a geometry to edit it on the map.</p>';
    const head = panel.querySelector('.cur-geo-head');
    head.appendChild(geoButton('plus', 'New geometry layer', () => geoPress(document.querySelector('.gm-style .geometry-editor .create-button'))));
    head.appendChild(geoButton('braces', 'Show generated code', () => geoPress(document.querySelector('.editor-panel .env-list > .header .env-text-button'))));
    document.body.appendChild(panel);
    return panel;
  };
  // ----- Console and Tasks toolbars, and the Console's welcome -----
  // GEE's help sentences become a 36px bar of ghost buttons at the top of each panel (light DOM,
  // before ee-console / ee-task-pane in their ee-tab, sticky). The Console's welcome shows while
  // nothing is printed; GEE's own intro is hidden (SHADOW_CSS and the hidden span below).
  const IS_MAC = /Mac/i.test(navigator.platform || navigator.userAgent);
  const barLink = (icon, label, href, title) => {
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    a.title = title || `${label} (opens in a new tab)`;
    a.style.setProperty('--i', `var(--cur-icon-${icon})`);
    return a;
  };
  const panelBar = (label) => {
    const bar = document.createElement('div');
    bar.className = 'cur-panel-bar';
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', label);
    return bar;
  };
  // Minimize / restore the bottom panel (Console, Tasks, Inspector) from its bar: the code group's divider is
  // moved through GEE's SplitPane (dragHandle), so GEE keeps the sizes. Right of the editor it becomes a 40px
  // strip; below it keeps its 36px bar. Restore brings back the size it had. Dragging it out ends the state.
  const PANEL_MIN = { side: 40, bottom: 40 };
  const panelMin = { on: false, size: 0 };
  const codeSplit = () => {
    const code = document.querySelector('#main > .goog-splitpane > div > .goog-splitpane');
    const handle = code && code.querySelector(':scope > .goog-splitpane-handle');
    const second = code && code.querySelector(':scope > .goog-splitpane-second-container');
    if (!handle || !second) return null;
    const h = handle.getBoundingClientRect();
    const below = h.width > h.height; // the panel sits below the editor (map right or left)
    const r = second.getBoundingClientRect();
    return { code, handle, h, below, size: below ? r.height : r.width };
  };
  const setPanelSize = (sp, size) => {
    const box = sp.code.getBoundingClientRect();
    const target = sp.below ? box.bottom - size - sp.h.height : box.right - size - sp.h.width;
    dragHandle(sp.handle, sp.h, target, sp.below);
    window.dispatchEvent(new Event('resize'));
    const ed = aceEditor();
    if (ed) setTimeout(() => ed.resize(true), 60);
  };
  const syncPanelMin = () => {
    const sp = codeSplit();
    const kind = sp && sp.below ? 'bottom' : 'side';
    if (panelMin.on && sp && sp.size > PANEL_MIN[kind] + 30) panelMin.on = false; // dragged out, or a new layout
    if (panels.panel) {
      if (panelMin.on) panels.panel.setAttribute('cur-min', kind); else panels.panel.removeAttribute('cur-min');
    }
    const icon = `panel-${kind === 'bottom' ? 'bottom' : 'right'}-${panelMin.on ? 'open' : 'close'}`;
    const label = panelMin.on ? 'Restore panel' : 'Minimize panel';
    document.querySelectorAll('.cur-panel-bar .cur-pb-min').forEach((b) => {
      if (b.title === label && b.dataset.icon === icon) return;
      b.title = label;
      b.setAttribute('aria-label', label);
      b.setAttribute('aria-pressed', String(panelMin.on));
      b.dataset.icon = icon;
      b.style.setProperty('--i', `var(--cur-icon-${icon})`);
    });
  };
  const togglePanelMin = () => {
    const sp = codeSplit();
    if (!sp) return;
    if (!panelMin.on) {
      panelMin.size = sp.size;
      panelMin.on = true;
      setPanelSize(sp, PANEL_MIN[sp.below ? 'bottom' : 'side']);
    } else {
      panelMin.on = false;
      const box = sp.code.getBoundingClientRect();
      const whole = sp.below ? box.height : box.width;
      setPanelSize(sp, panelMin.size > 120 ? Math.min(panelMin.size, whole - 160) : Math.round(whole * 0.3));
    }
    syncPanelMin();
  };
  const panelMinButton = () => {
    const b = iconBtn('panel-right-close', 'Minimize panel', togglePanelMin, 'cur-pb-min');
    const d = document.createElement('span');
    d.className = 'cur-pb-div';
    d.setAttribute('aria-hidden', 'true');
    return [d, b];
  };
  const syncPanelBars = () => {
    for (const con of document.querySelectorAll('ee-console')) {
      const tab = con.parentElement;
      // GEE's "Use print(...) to write to this console." is loose text in the shadow root: tuck it away
      const sr = con.shadowRoot;
      if (sr && !sr.querySelector('.cur-intro-orig')) {
        const box = document.createElement('span');
        box.className = 'cur-intro-orig';
        box.hidden = true;
        const loose = [...sr.childNodes].filter((n) => (n.nodeType === 3 && n.textContent.trim()) || (n.nodeType === 1 && n.tagName === 'CODE'));
        if (loose.length) { sr.insertBefore(box, loose[0]); loose.forEach((n) => box.appendChild(n)); }
      }
      if (!tab || tab.querySelector(':scope > .cur-panel-bar')) continue;
      new MutationObserver(() => con.toggleAttribute('cur-empty', !con.children.length)).observe(con, { childList: true });
      con.toggleAttribute('cur-empty', !con.children.length);
      const bar = panelBar('Console');
      const clear = document.createElement('button');
      clear.type = 'button';
      clear.className = 'cur-pb-icon';
      clear.title = 'Clear console';
      clear.setAttribute('aria-label', 'Clear console');
      clear.style.setProperty('--i', 'var(--cur-icon-brush-cleaning)');
      clear.addEventListener('click', () => { if (typeof con.clear === 'function') con.clear(); });
      const sp = document.createElement('span');
      sp.className = 'cur-pb-sp';
      bar.append(
        barLink('life-buoy', 'Help', 'https://developers.google.com/earth-engine/help'),
        barLink('book-open', 'Guides', 'https://developers.google.com/earth-engine/guides'),
        barLink('braces', 'API reference', 'https://developers.google.com/earth-engine/apidocs'),
        sp, clear, ...panelMinButton());
      const run = IS_MAC ? '<kbd>⌘</kbd><kbd>↵</kbd>' : '<kbd>Ctrl</kbd><kbd>Enter</kbd>';
      const keep = IS_MAC ? '<kbd>⇧</kbd><kbd>⌘</kbd><kbd>↵</kbd>' : '<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>Enter</kbd>';
      const wl = document.createElement('div');
      wl.className = 'cur-welcome';
      wl.innerHTML = '<span class="cur-wl-mark" role="img" aria-label="Earth Engine"></span>'
        + '<div class="cur-wl-title">Welcome to Earth Engine</div>'
        + '<div>Run a script to see its output here. Use <code>print(…)</code> to write to this console.</div>'
        + `<div class="cur-wl-keys"><span>${run} Run</span><span>${keep} Run and keep layers</span></div>`;
      tab.insertBefore(bar, con);
      tab.insertBefore(wl, con);
    }
    for (const tp of document.querySelectorAll('ee-task-pane')) {
      const tab = tp.parentElement;
      if (!tab || tab.querySelector(':scope > .cur-panel-bar')) continue;
      // the links come from GEE's own sentence (the Cloud Console one names the project)
      const links = tp.shadowRoot ? [...tp.shadowRoot.querySelectorAll('.header ee-link')] : [];
      if (!links.length) continue;
      const href = (re, fallback) => {
        const l = links.find((x) => re.test(x.textContent));
        try { return l ? new URL(l.getAttribute('href'), location.href).href : fallback; } catch (_) { return fallback; }
      };
      const bar = panelBar('Tasks');
      bar.classList.add('cur-insp-bar', 'cur-tk-bar');
      const f = document.createElement('input');
      f.type = 'search';
      f.className = 'cur-insp-filter';
      f.placeholder = 'Filter tasks';
      f.setAttribute('aria-label', 'Filter tasks');
      f.value = TASKF.q;
      f.addEventListener('input', () => { TASKF.q = f.value.trim(); syncTaskList(); });
      f.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Escape' && f.value) { f.value = ''; TASKF.q = ''; syncTaskList(); }
      });
      const seg = makeTaskSeg(TASK_STATES, syncTaskList);
      const linkBtn = (icon, label, url) => {
        const a = barLink(icon, '', url, label);
        a.classList.add('cur-pb-icon');
        a.setAttribute('aria-label', label);
        return a;
      };
      const d = document.createElement('span');
      d.className = 'cur-pb-div cur-tk-div';
      d.setAttribute('aria-hidden', 'true');
      bar.append(f, seg, d,
        linkBtn('list-checks', 'Task Manager: search or cancel tasks (opens in a new tab)', href(/Task Manager/i, 'https://code.earthengine.google.com/tasks')),
        linkBtn('cloud', 'Tasks page in the Cloud Console (opens in a new tab)', href(/Cloud Console/i, 'https://console.cloud.google.com/earth-engine/tasks')),
        ...panelMinButton());
      tab.insertBefore(bar, tp);
      syncTaskList();
    }
  };

  // the state filter as a segmented control (Tasks panel and the Task Manager page): All / Running / … with counts
  const makeTaskSeg = (states, onPick) => {
    const seg = document.createElement('div');
    seg.className = 'cur-ed-seg cur-insp-seg cur-tk-seg';
    seg.setAttribute('role', 'radiogroup');
    seg.setAttribute('aria-label', 'Show tasks');
    states.forEach(([k, label, icon]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.state = k;
      b.dataset.label = label;
      b.title = label;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(TASKF.state === k));
      // a narrow toolbar shows the icon alone (container query); the name and count stay in the tooltip
      const ic = document.createElement('span');
      ic.className = 'cur-tk-ic';
      ic.setAttribute('aria-hidden', 'true');
      ic.style.setProperty('--i', `var(--cur-icon-${icon})`);
      const l = document.createElement('span');
      l.className = 'cur-tk-l';
      l.textContent = label;
      const n = document.createElement('span');
      n.className = 'cur-tk-n';
      b.append(ic, l, n);
      b.addEventListener('click', () => {
        TASKF.state = k;
        seg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
        onPick();
      });
      seg.appendChild(b);
    });
    return seg;
  };

  // ----- Tasks as a list (syncTaskList; DS TaskList) -----
  // GEE's lists stay (ee-task-pane: the unsubmitted tasks; ee-remote-task-list: the submitted ones, each
  // .task.legacy.type-<KIND>.<state>); Orbit filters them by name and state (cur-hide on the rows), counts
  // each state into the toolbar's segments, and adds Copy task ID to an expanded task's links.
  const TASK_STATES = [['all', 'All', 'list'], ['running', 'Running', 'loader'], ['completed', 'Completed', 'circle-check'], ['failed', 'Failed', 'circle-x']];
  const TM_STATES = [...TASK_STATES, ['cancelled', 'Cancelled', 'circle-slash']]; // the Task Manager page lists cancelled tasks too
  const TASKF = { q: '', state: 'all' };
  const resyncTasks = () => (IS_TM ? syncTaskManager() : syncTaskList());
  const TASK_NAMES = new WeakMap(); // rows are keyed by task in GEE's list, so a row keeps its name
  const taskEl = (row) => (row.classList.contains('task') ? row : row.querySelector(':scope > .task'));
  const taskState = (t) => {
    const c = t.classList;
    if (c.contains('completed')) return 'completed';
    if (c.contains('failed')) return 'failed';
    if (c.contains('cancelled') || c.contains('cancel-requested') || t.hasAttribute('cur-cancelled')) return 'cancelled';
    if (c.contains('ready') || c.contains('submitted-to-backend') || [...c].some((x) => /running/.test(x))) return 'running';
    return 'other';
  };
  // an open task's details as a label / value grid: Status (phase · attempt), Runtime (· started), Compute,
  // Priority, Task ID; read from GEE's lines (hidden by CSS), rebuilt only when their text changes
  const taskMeta = (info) => {
    const line = (cls) => {
      const el = info.querySelector(`:scope > .${cls}`);
      if (!el) return null;
      const b = el.querySelector('b');
      const v = b ? b.textContent.trim() : '';
      const all = el.textContent.replace(/\s+/g, ' ').trim();
      const rest = b ? all.slice(all.indexOf(v) + v.length).trim() : '';
      return { v, rest };
    };
    const ph = line('phase');
    const at = line('attempt');
    const rt = line('start-time');
    const cu = line('compute');
    const pr = line('priority');
    const id = line('task-id');
    const rows = [];
    if (ph) rows.push(['Status', ph.v, at && at.v ? at.v : '']);
    if (rt) {
      const m = /started\s+([\d-]+\s+[\d:]+)/.exec(rt.rest);
      rows.push(['Runtime', rt.v, m ? `started ${m[1].replace(/:\d\d$/, '')}` : rt.rest.replace(/[()]/g, '')]);
    }
    if (cu && cu.v) {
      const m = /^([\d.,]+)\s*(.*)$/.exec(cu.v);
      const n = m ? parseFloat(m[1].replace(/,/g, '')) : NaN;
      rows.push(['Compute', Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: n < 10 ? 2 : 0 }) : cu.v, m ? m[2] : '', '', ' ']);
    }
    if (pr) rows.push(['Priority', pr.v, pr.rest.replace(/[()]/g, '')]);
    if (id && id.v) rows.push(['Task ID', id.v, '', 'is-id']);
    const sig = JSON.stringify(rows);
    let dl = info.querySelector(':scope > .cur-tk-meta');
    if (dl && dl.__sig === sig) return;
    if (!dl) {
      dl = document.createElement('dl');
      dl.className = 'cur-tk-meta';
      info.insertBefore(dl, info.querySelector(':scope > .links'));
    }
    dl.__sig = sig;
    dl.replaceChildren(...rows.flatMap(([k, v, extra, cls, sep = ' · ']) => {
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      if (cls) dd.className = cls;
      dd.textContent = v;
      if (extra) { const sp = document.createElement('span'); sp.textContent = `${sep}${extra}`; dd.append(sp); }
      dd.title = dd.textContent;
      return [dt, dd];
    }));
  };
  // Load more from the top. GEE's "Show more" fires increase-task-limit: GEE adds 100 to its limit and lists the
  // operations again from the first page (500 a page). Several events at once each start their own listing, so
  // the steps go one after the other: each waits until its rows arrive. The limit itself is in GEE's closure.
  const TASKLOAD = { on: false, stop: false, target: 0, n: 0 };
  const fmtN = (n) => n.toLocaleString('en-US');
  const taskRows = (sr) => sr.querySelectorAll('.remote-tasks > .task').length;
  const loadMoreTasks = async (more) => {
    const pane = document.querySelector('ee-task-pane');
    const rl = pane && pane.shadowRoot && pane.shadowRoot.querySelector('ee-remote-task-list');
    const sr = rl && rl.shadowRoot;
    if (!sr || TASKLOAD.on) return;
    Object.assign(TASKLOAD, { on: true, stop: false, n: taskRows(sr), target: taskRows(sr) + more });
    syncTaskList();
    try {
      while (!TASKLOAD.stop && pane.hasMoreTasks !== false && taskRows(sr) < TASKLOAD.target) {
        const before = taskRows(sr);
        rl.dispatchEvent(new Event('increase-task-limit', { bubbles: true, composed: true }));
        const ok = await waitFor(() => taskRows(sr) > before || pane.hasMoreTasks === false, 30000);
        TASKLOAD.n = taskRows(sr);
        syncTaskList();
        if (!ok || taskRows(sr) <= before) break;
      }
    } finally {
      TASKLOAD.on = false;
      syncTaskList();
    }
  };
  // Cancel the filtered tasks. GEE cancels one task at a time (each running task's Cancel); Orbit asks
  // ee.data.cancelOperation for each task the filter shows that can still stop (running, submitted,
  // queued), one after the other, after a confirmation. The rows follow GEE's tasks Map in order, so a row's
  // task (its remoteId) is the value at the same index. Only plain All with no text never offers it.
  const TASKCANCEL = { on: false, stop: false, n: 0, total: 0, ok: 0, bad: 0, done: 0 };
  const TASK_KINDS = { EXPORT_IMAGE: 'Image export', EXPORT_FEATURES: 'Table export', EXPORT_VIDEO: 'Video export', EXPORT_TILES: 'Map tiles',
    EXPORT_MAP: 'Map tiles', INGEST_IMAGE: 'Image upload', INGEST_TABLE: 'Table upload', EXPORT_CLASSIFIER: 'Classifier export' };
  const cancellableTasks = (rl) => {
    const sr = rl && rl.shadowRoot;
    if (!sr || !(rl.tasks instanceof Map) || (TASKF.state === 'all' && !TASKF.q)) return [];
    // the panel's rows are .task.legacy; the Task Manager's are earth-gm2-menu-item > .task.gm2
    const rows = [...sr.querySelectorAll('.remote-tasks > .task, .remote-tasks > earth-gm2-menu-item')];
    const tasks = [...rl.tasks.values()];
    if (rows.length !== tasks.length) return [];
    const out = [];
    rows.forEach((row, i) => {
      const st = tasks[i] && tasks[i].status;
      const t = taskEl(row);
      if (!st || !st.remoteId || !t || row.hasAttribute('cur-hide') || taskState(t) !== 'running') return;
      const kind = ([...t.classList].find((c) => c.startsWith('type-')) || '').slice(5);
      out.push({ row: t, id: st.remoteId, name: (t.querySelector('.content') || t).textContent.trim(), kind: TASK_KINDS[kind] || 'Task', ready: t.classList.contains('ready') });
    });
    return out;
  };
  const cancelTasks = async (list) => {
    if (TASKCANCEL.on || !list.length || !(window.ee && ee.data && ee.data.cancelOperation)) return;
    Object.assign(TASKCANCEL, { on: true, stop: false, n: 0, total: list.length, ok: 0, bad: 0, done: 0 });
    resyncTasks();
    try {
      for (const t of list) {
        if (TASKCANCEL.stop) break;
        const err = await new Promise((res) => {
          try { ee.data.cancelOperation(t.id, (_, e) => res(e || null)); } catch (e) { res(e); }
        });
        TASKCANCEL.n++;
        if (err) TASKCANCEL.bad++;
        else { TASKCANCEL.ok++; if (t.row.isConnected) t.row.setAttribute('cur-cancelled', ''); }
        resyncTasks();
      }
    } finally {
      TASKCANCEL.on = false;
      TASKCANCEL.done = Date.now();
      resyncTasks();
      setTimeout(() => { TASKCANCEL.done = 0; resyncTasks(); }, 4000);
    }
  };
  // Cancel 12 tasks? — the first five, the filter in effect; Keep running is focused (Enter is safe)
  const confirmTaskCancel = (list, opener) => {
    document.querySelector('.cur-confirm')?.remove();
    const n = list.length;
    const wrap = document.createElement('div');
    wrap.className = 'cur-confirm';
    const card = document.createElement('div');
    card.className = 'cur-cf-card';
    card.setAttribute('role', 'alertdialog');
    card.setAttribute('aria-modal', 'true');
    const title = `Cancel ${fmtN(n)} task${n === 1 ? '' : 's'}?`;
    card.setAttribute('aria-label', title);
    const head = document.createElement('div');
    head.className = 'cur-cf-head';
    const tile = document.createElement('span');
    tile.className = 'cur-cf-tile';
    const h = document.createElement('h2');
    h.textContent = title;
    const x = document.createElement('button');
    x.type = 'button';
    x.className = 'cur-cf-x';
    x.setAttribute('aria-label', 'Close');
    head.append(tile, h, x);
    const body = document.createElement('div');
    body.className = 'cur-cf-body';
    const p = document.createElement('p');
    p.textContent = `${n === 1 ? 'This task stops' : 'These tasks stop'} and cannot be resumed. Files already written stay where they are.`;
    const filt = document.createElement('p');
    filt.className = 'cur-cf-filter';
    const sl = (TM_STATES.find((s) => s[0] === TASKF.state) || [])[1];
    filt.textContent = `Filter: ${[TASKF.state !== 'all' ? sl : '', TASKF.q ? `“${TASKF.q}”` : ''].filter(Boolean).join(' · ')}`;
    const box = document.createElement('div');
    box.className = 'cur-cf-list';
    for (const t of list.slice(0, 5)) {
      const r = document.createElement('div');
      r.className = `cur-cf-row${t.ready ? ' is-ready' : ''}`;
      const nm = document.createElement('span');
      nm.className = 'cur-cf-name';
      nm.textContent = t.name;
      nm.title = t.name;
      const k = document.createElement('span');
      k.className = 'cur-cf-kind';
      k.textContent = t.kind;
      r.append(nm, k);
      box.append(r);
    }
    if (n > 5) {
      const r = document.createElement('div');
      r.className = 'cur-cf-row is-more';
      r.textContent = `+${fmtN(n - 5)} more`;
      box.append(r);
    }
    body.append(p, filt, box);
    const foot = document.createElement('div');
    foot.className = 'cur-cf-foot';
    const keep = document.createElement('button');
    keep.type = 'button';
    keep.textContent = 'Keep running';
    const go = document.createElement('button');
    go.type = 'button';
    go.className = 'is-danger';
    go.textContent = `Cancel ${fmtN(n)} task${n === 1 ? '' : 's'}`;
    foot.append(keep, go);
    card.append(head, body, foot);
    wrap.append(card);
    const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey, true); if (opener && opener.isConnected) opener.focus(); };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
      else if (e.key === 'Tab') {
        const f = [x, keep, go];
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
      }
    };
    document.addEventListener('keydown', onKey, true);
    wrap.addEventListener('mousedown', (e) => { if (e.target === wrap) close(); });
    x.addEventListener('click', close);
    keep.addEventListener('click', close);
    go.addEventListener('click', () => { close(); cancelTasks(list); });
    document.body.append(wrap);
    keep.focus();
  };
  const syncTaskMore = (title, pane, counts) => {
    let box = title.querySelector(':scope > .cur-tk-more');
    if (!box) {
      box = document.createElement('span');
      box.className = 'cur-tk-more';
      title.append(box);
    }
    const n = counts.all;
    const more = !IS_TM && pane.hasMoreTasks !== false; // the Task Manager keeps GEE's Show more at the list's end
    const rl = IS_TM ? tmParts().rl : title.getRootNode().host;
    const canc = TASKCANCEL.on || TASKLOAD.on ? [] : cancellableTasks(rl);
    const state = TASKCANCEL.on ? `cancel|${TASKCANCEL.n}|${TASKCANCEL.total}`
      : TASKLOAD.on ? `load|${TASKLOAD.n}|${TASKLOAD.target}`
      : `${more ? 'more' : 'all'}|${n}|${counts.running}|${canc.length}|${TASKCANCEL.done ? `${TASKCANCEL.ok},${TASKCANCEL.bad}` : ''}`;
    if (box.__state === state) return;
    box.__state = state;
    const sum = document.createElement('span');
    sum.className = 'cur-tk-sum';
    if (TASKCANCEL.on) {
      const prog = document.createElement('span');
      prog.className = 'cur-tk-prog';
      prog.setAttribute('role', 'status');
      prog.textContent = `Cancelling ${fmtN(TASKCANCEL.n)} / ${fmtN(TASKCANCEL.total)}`;
      const stop = document.createElement('button');
      stop.type = 'button';
      stop.className = 'cur-tk-stop';
      stop.title = 'Stop cancelling';
      stop.setAttribute('aria-label', 'Stop cancelling');
      stop.addEventListener('click', (e) => { e.stopPropagation(); TASKCANCEL.stop = true; });
      box.replaceChildren(prog, stop);
      return;
    }
    if (TASKLOAD.on) {
      const prog = document.createElement('span');
      prog.className = 'cur-tk-prog';
      prog.setAttribute('role', 'status');
      prog.textContent = `Loading ${fmtN(TASKLOAD.n)} / ${fmtN(TASKLOAD.target)}`;
      const stop = document.createElement('button');
      stop.type = 'button';
      stop.className = 'cur-tk-stop';
      stop.title = 'Stop loading';
      stop.setAttribute('aria-label', 'Stop loading');
      stop.addEventListener('click', (e) => { e.stopPropagation(); TASKLOAD.stop = true; });
      box.replaceChildren(prog, stop);
      return;
    }
    sum.textContent = IS_TM ? `${fmtN(n)} task${n === 1 ? '' : 's'}${counts.running ? ` · ${fmtN(counts.running)} running` : ''}`
      : more ? `${fmtN(n)} loaded${counts.running ? ` · ${fmtN(counts.running)} running` : ''}`
      : `All ${fmtN(n)} tasks loaded${counts.running ? ` · ${fmtN(counts.running)} running` : ''}`;
    if (TASKCANCEL.done) {
      sum.textContent = `${fmtN(TASKCANCEL.ok)} cancelled`;
      sum.setAttribute('role', 'status');
      if (TASKCANCEL.bad) {
        const bad = document.createElement('span');
        bad.className = 'cur-tk-bad';
        bad.textContent = ` · ${fmtN(TASKCANCEL.bad)} failed`;
        sum.append(bad);
      }
    }
    box.replaceChildren(sum);
    if (canc.length) {
      const c = document.createElement('button');
      c.type = 'button';
      c.className = 'cur-tk-cancel';
      c.textContent = `Cancel ${fmtN(canc.length)}`;
      c.title = `Cancel the ${fmtN(canc.length)} task${canc.length === 1 ? '' : 's'} shown that ${canc.length === 1 ? 'is' : 'are'} still running`;
      c.addEventListener('click', (e) => { e.stopPropagation(); confirmTaskCancel(cancellableTasks(rl), c); });
      box.append(c);
    }
    if (!more || !n) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'Load more';
    b.setAttribute('aria-haspopup', 'menu');
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      if (menuEl) { const was = b.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return; }
      const cur = taskRows(title.getRootNode());
      menuEl = buildMenu([{ header: 'Load more tasks' },
        ...[100, 500, 1000].map((k) => ({ label: `${fmtN(k)} more`, hint: `up to ${fmtN(cur + k)}`, run: () => loadMoreTasks(k) }))]);
      menuEl.classList.add('cur-side-menu', 'plain');
      document.body.appendChild(menuEl);
      const r = b.getBoundingClientRect();
      const h = menuEl.offsetHeight;
      menuEl.style.left = `${Math.round(Math.max(8, r.right - menuEl.offsetWidth))}px`;
      menuEl.style.top = `${Math.round(r.bottom + 4 + h > window.innerHeight ? Math.max(8, r.top - h - 4) : r.bottom + 4)}px`;
      b.setAttribute('aria-expanded', 'true');
      const off = () => { if (!document.body.contains(menuEl)) { b.setAttribute('aria-expanded', 'false'); clearInterval(t); } };
      const t = setInterval(off, 300);
    });
    box.append(b);
  };
  // an open task's links get Copy task ID
  const taskCopyId = (info) => {
    const links = info.querySelector('.links');
    if (!links || links.querySelector('.cur-tk-copy')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cur-tk-copy';
    b.textContent = 'Copy task ID';
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = ((info.querySelector('.task-id b') || {}).textContent || '').trim();
      if (!id) return;
      copyText(id);
      b.textContent = 'Copied';
      setTimeout(() => { b.textContent = 'Copy task ID'; }, 1200);
    });
    links.append(b);
  };
  let taskObs = null;
  const syncTaskList = () => {
    const pane = document.querySelector('ee-task-pane');
    const psr = pane && pane.shadowRoot;
    const rl = psr && psr.querySelector('ee-remote-task-list');
    const sr = rl && rl.shadowRoot;
    if (!sr) return;
    if (taskObs !== sr) {
      taskObs = sr;
      let raf = 0;
      new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; syncTaskList(); }); })
        .observe(sr, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    const q = TASKF.q.toLowerCase();
    // the segments count the tasks the name filter keeps; the title's summary counts every loaded task
    const counts = { all: 0, running: 0, completed: 0, failed: 0 };
    const total = { all: 0, running: 0 };
    let shown = 0;
    for (const t of sr.querySelectorAll('.remote-tasks > .task')) {
      const st = taskState(t);
      total.all++;
      if (st === 'running') total.running++;
      let name = '';
      if (q) {
        name = TASK_NAMES.get(t);
        if (name == null) { name = ((t.querySelector('.content') || t).textContent || '').toLowerCase(); TASK_NAMES.set(t, name); }
      }
      const named = !q || name.includes(q);
      if (named) { counts.all++; if (counts[st] != null) counts[st]++; }
      const hide = (TASKF.state !== 'all' && st !== TASKF.state) || !named;
      if (t.hasAttribute('cur-hide') !== hide) t.toggleAttribute('cur-hide', hide);
      if (!hide) shown++;
      const info = t.querySelector('.info');
      if (info) { taskMeta(info); taskCopyId(info); }
    }
    // the unsubmitted tasks: the name filter applies, a state filter hides them
    for (const t of psr.querySelectorAll('.client-task-list .task')) {
      const name = ((t.querySelector('.content') || t).textContent || '').toLowerCase();
      const hide = !!q && !name.includes(q);
      if (t.hasAttribute('cur-hide') !== hide) t.toggleAttribute('cur-hide', hide);
    }
    pane.toggleAttribute('cur-tstate', TASKF.state !== 'all');
    const list = sr.querySelector('.remote-tasks');
    if (list) {
      const label = { all: '', running: 'running', completed: 'completed', failed: 'failed' }[TASKF.state];
      const empty = shown || !total.all ? ''
        : q ? `No tasks match “${TASKF.q}”.` : `No ${label} tasks.`;
      if ((list.getAttribute('data-cur-empty') || '') !== empty) {
        if (empty) list.setAttribute('data-cur-empty', empty); else list.removeAttribute('data-cur-empty');
      }
    }
    const title = sr.querySelector('.section-title');
    if (title) syncTaskMore(title, pane, total);
    for (const b of document.querySelectorAll('.cur-tk-seg button')) {
      const n = counts[b.dataset.state];
      const el = b.querySelector('.cur-tk-n');
      const txt = n ? String(n) : '';
      if (el && el.textContent !== txt) el.textContent = txt;
      const tip = n ? `${b.dataset.label} · ${n}` : b.dataset.label;
      if (b.title !== tip) { b.title = tip; b.setAttribute('aria-label', tip); }
      b.toggleAttribute('data-alert', b.dataset.state === 'failed' && n > 0);
    }
  };

  // ----- Task Manager page (code.earthengine.google.com/tasks; initTaskManager, syncTaskManager; DS TaskManagerPage) -----
  // GEE's page: ee-task-manager-app (shadow) > ee-header (logo, account), .main (.title, .header, .project with
  // Choose Project, ee-message, .search with ee-search, .edit-container with Bulk cancel mode, .content >
  // ee-remote-task-list in its gm2 style: earth-gm2-menu-item > iron-icon + .task.gm2.type-<KIND>.<state>, an open
  // task's .info as the next sibling, Show more at the end), ee-footer. Orbit keeps it and drives it: the title
  // bar gets the crumb, the project chip and links; GEE's text, search and bulk mode are hidden; Orbit's page
  // head, the Tasks panel's toolbar (filter, state segments with counts) and the list header (summary, Cancel N,
  // the same confirmation and progress as the panel) are added; rows and details take the panel's look.
  const tmParts = () => {
    const app = document.querySelector('ee-task-manager-app');
    const sr = app && app.shadowRoot;
    const rl = sr && sr.querySelector('ee-remote-task-list');
    return { app, sr, main: sr && sr.querySelector('.main'), rl, rs: rl && rl.shadowRoot };
  };
  const tmProject = (sr) => ((sr.querySelector('.project b') || {}).textContent || '').trim();
  const tmBuild = ({ sr, main, rs }) => {
    const hdr = sr.querySelector('ee-header');
    const hs = hdr && hdr.shadowRoot;
    const hc = hs && hs.querySelector('.head-container');
    if (hc && !hc.querySelector(':scope > .cur-tm-tools')) {
      const logo = hc.querySelector('.logo');
      if (logo) {
        const crumb = document.createElement('span');
        crumb.className = 'cur-tm-crumb';
        crumb.innerHTML = '<span class="cur-tm-ee">Earth Engine</span><span class="cur-tm-sep">/</span><span>Tasks</span>';
        logo.append(crumb);
      }
      const tools = document.createElement('div');
      tools.className = 'cur-tm-tools';
      hc.insertBefore(tools, hc.querySelector('.account'));
      tmRail(cloud);
    }
    if (main && !main.querySelector(':scope > .cur-tm-head')) {
      const head = document.createElement('div');
      head.className = 'cur-tm-head';
      head.innerHTML = '<h1>Tasks</h1><span class="cur-tm-sub"></span>';
      const bar = document.createElement('div');
      bar.className = 'cur-panel-bar cur-insp-bar cur-tk-bar cur-tm-bar';
      const f = document.createElement('input');
      f.type = 'search';
      f.className = 'cur-insp-filter';
      f.placeholder = 'Filter by name';
      f.setAttribute('aria-label', 'Filter tasks by name');
      f.value = TASKF.q;
      f.addEventListener('input', () => { TASKF.q = f.value.trim(); syncTaskManager(); });
      f.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && f.value) { f.value = ''; TASKF.q = ''; syncTaskManager(); }
      });
      bar.append(f, makeTaskSeg(TM_STATES, syncTaskManager));
      main.insertBefore(head, main.firstChild);
      head.after(bar);
    }
    const list = rs.querySelector('.remote-tasks');
    if (list && !rs.querySelector('.cur-tm-cols')) {
      const cols = document.createElement('div');
      cols.className = 'cur-tm-cols';
      cols.innerHTML = '<span class="cur-tm-col-name">Name</span><span class="cur-tm-col-kind">Kind</span><span class="cur-tm-col-time">Runtime</span>';
      list.before(cols);
    }
  };
  // the Code Editor's activity rail (DS ActivityRail): Code Editor, Tasks (this page), Cloud Console; Orbit and the
  // account at the bottom. GEE routes same-site links itself (pushState, no load), so the editor is opened with assign.
  const tmRail = (cloud) => {
    if (document.getElementById('cur-rail')) return;
    const rail = document.createElement('nav');
    rail.id = 'cur-rail';
    rail.setAttribute('aria-label', 'Activity bar');
    const tasks = railButton('tasks', 'list-checks', 'Tasks', () => { const app = tmParts().app; if (app) app.scrollTo({ top: 0, behavior: 'smooth' }); });
    tasks.setAttribute('aria-pressed', 'true');
    rail.append(
      railButton('code', 'code-xml', 'Code Editor', () => location.assign('/')),
      railPiece('cur-rail-sep'), tasks,
      railButton('cloud', 'cloud', 'Tasks in the Cloud Console', () => openUrl(cloud)),
      railPiece('cur-rail-spacer'), orbitButton(), accountButton());
    document.body.append(rail);
    document.documentElement.classList.add('cur-rail');
    document.addEventListener('mousedown', (e) => {
      if (menuEl && !menuEl.contains(e.target) && !(e.target.closest && e.target.closest('.cur-rail-account, .cur-rail-orbit'))) closeMenu();
    }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); }, true);
    window.addEventListener('resize', closeMenu);
  };
  let tmObs = null;
  const syncTaskManager = () => {
    const p = tmParts();
    if (!p.rs) return;
    if (!p.sr.__orbitPage) { p.sr.__orbitPage = true; adopt(p.sr, pageSheet); }
    for (const pd of document.querySelectorAll('body > ee-dialog')) syncProjectDialog(pd);
    tmBuild(p);
    const { sr, rs } = p;
    if (tmObs !== rs) {
      tmObs = rs;
      let raf = 0;
      new MutationObserver((muts) => {
        if (muts.every((m) => m.target.closest && m.target.closest('.cur-tm-cols'))) return;
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; syncTaskManager(); });
      }).observe(rs, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    }
    const q = TASKF.q.toLowerCase();
    const counts = { all: 0, running: 0, completed: 0, failed: 0, cancelled: 0 };
    const total = { all: 0, running: 0 };
    let shown = 0;
    for (const row of rs.querySelectorAll('.remote-tasks > earth-gm2-menu-item')) {
      const t = taskEl(row);
      if (!t) continue;
      const st = taskState(t);
      total.all++;
      if (st === 'running') total.running++;
      let name = '';
      if (q) {
        name = TASK_NAMES.get(row);
        if (name == null) { name = ((t.querySelector('.content') || t).textContent || '').toLowerCase(); TASK_NAMES.set(row, name); }
      }
      const named = !q || name.includes(q);
      if (named) { counts.all++; if (counts[st] != null) counts[st]++; }
      const hide = (TASKF.state !== 'all' && st !== TASKF.state) || !named;
      if (row.hasAttribute('cur-hide') !== hide) row.toggleAttribute('cur-hide', hide);
      if (!hide) shown++;
      const info = row.nextElementSibling && row.nextElementSibling.classList.contains('info') ? row.nextElementSibling : null;
      if (info) { taskMeta(info); taskCopyId(info); }
    }
    const list = rs.querySelector('.remote-tasks');
    if (list) {
      const label = (TM_STATES.find((x) => x[0] === TASKF.state) || [])[1] || '';
      const empty = shown || !total.all ? '' : q ? `No tasks match “${TASKF.q}”.` : `No ${label.toLowerCase()} tasks.`;
      if ((list.getAttribute('data-cur-empty') || '') !== empty) {
        if (empty) list.setAttribute('data-cur-empty', empty); else list.removeAttribute('data-cur-empty');
      }
    }
    const bar = sr.querySelector('.cur-tm-bar'); // the summary, Cancel N and the progress sit at the toolbar's right end
    if (bar) syncTaskMore(bar, null, total);
    for (const b of sr.querySelectorAll('.cur-tk-seg button')) {
      const n = counts[b.dataset.state];
      const el = b.querySelector('.cur-tk-n');
      const txt = n ? fmtN(n) : '';
      if (el && el.textContent !== txt) el.textContent = txt;
      const tip = n ? `${b.dataset.label} · ${fmtN(n)}` : b.dataset.label;
      if (b.title !== tip) { b.title = tip; b.setAttribute('aria-label', tip); }
      b.toggleAttribute('data-alert', b.dataset.state === 'failed' && n > 0);
    }
    const tb = document.querySelector('#cur-rail button[data-key="tasks"]');
    if (tb) tb.classList.toggle('processing', total.running > 0);
    refreshAccount();
    const proj = tmProject(sr);
    const sub = sr.querySelector('.cur-tm-sub');
    const subTx = `Last 10 days${proj ? ` · ${proj}` : ''}`;
    if (sub && sub.textContent !== subTx) sub.textContent = subTx;
  };
  const initTaskManager = () => {
    document.documentElement.classList.add('cur-tm');
    setInterval(syncTaskManager, 400);
  };

  // ----- Inspector as a table (syncInspector, from syncEmptyStates and an observer) -----
  // GEE's .inspect-panel stays rendered but off-screen (its zippies load lazily and are opened from
  // here); Orbit reads it into { point, groups: [{ layer, kind, summary, rows: [{ name, value }] }] }
  // and draws a toolbar (filter, All / Pixels / Objects, copy as CSV, Earth Engine's view), the
  // clicked point (copy, copy as ee.Geometry.Point) and a table grouped by layer.
  const INSP = { data: null, filter: '', kind: 'all', raw: false, busy: false, sig: '' };
  const zw = (t) => (t || '').replace(/[​‌‍﻿]/g, '').trim();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const trivialRow = (t) => {
    const lab = t.querySelector(':scope > .label');
    const name = zw(lab ? lab.textContent : '').replace(/:\s*$/, '');
    let value = zw(t.textContent);
    if (lab) value = zw(value.slice(zw(lab.textContent).length));
    return { name, value };
  };
  const openZippy = async (z) => {
    if (z && z.classList.contains('collapsed')) { z.querySelector(':scope > .header').click(); await wait(120); }
  };
  // the direct entries of an explorer zippy: trivial rows, and nested zippies as name + summary
  const zippyEntries = (z) => {
    const out = [];
    for (const e of z.querySelectorAll(':scope > .body > .explorer, :scope > .body > .list > .explorer')) {
      const t = e.querySelector(':scope > .trivial');
      if (t) { out.push(trivialRow(t)); continue; }
      const zz = e.querySelector(':scope > .zippy');
      if (zz) {
        const h = zz.querySelector(':scope > .header');
        const lab = h.querySelector(':scope > .label');
        const name = zw(lab ? lab.textContent : '').replace(/:\s*$/, '');
        out.push({ name, value: zw(h.textContent).slice(zw(lab ? lab.textContent : '').length).trim(), zippy: zz });
      }
    }
    return out;
  };
  const readInspector = async (panel) => {
    const data = { point: null, groups: [] };
    const pt = panel.querySelector(':scope > .explorer > .zippy');
    if (pt) {
      await openZippy(pt);
      const v = {};
      pt.querySelectorAll('.trivial').forEach((t) => { const r = trivialRow(t); v[r.name] = r.value; });
      data.point = { lng: Number(v.Longitude), lat: Number(v.Latitude), zoom: v['Zoom Level'], scale: Number(v['Scale (approx. m/px)']) };
    }
    for (const view of panel.querySelectorAll('.inspect-view.inspect-image')) {
      const h = view.querySelector('.zippy > .header');
      const lab = h && h.querySelector('.label');
      const layer = lab ? (lab.getAttribute('title') || zw(lab.textContent).replace(/:\s*$/, '')) : '';
      if (!layer) continue;
      const summary = zw((h.querySelector('.message') || {}).textContent || '');
      const rows = [...view.querySelectorAll('.trivial')].map(trivialRow);
      data.groups.push({ layer, kind: 'pixels', summary, rows, empty: !rows.length, chart: view.classList.contains('mode-chart') });
    }
    for (const z of panel.querySelectorAll('.inspect-view.inspect-object > .explorer > .zippy')) {
      const h = z.querySelector(':scope > .header');
      const lab = h.querySelector(':scope > .label');
      const layer = zw(lab ? lab.textContent : '').replace(/:\s*$/, '');
      const summary = zw(h.textContent).slice(zw(lab ? lab.textContent : '').length).trim();
      await openZippy(z);
      let rows = [];
      const entries = zippyEntries(z);
      const features = entries.filter((e) => e.zippy && /^\d+$/.test(e.name) && /^Feature/.test(e.value));
      const props = async (fz, prefix) => {
        await openZippy(fz);
        const p = zippyEntries(fz).find((e) => e.name === 'properties' && e.zippy);
        if (!p) return;
        await openZippy(p.zippy);
        zippyEntries(p.zippy).forEach((r) => rows.push({ name: r.name, value: r.value, feature: prefix }));
      };
      if (features.length) { for (const f of features.slice(0, 20)) await props(f.zippy, f.name); }
      else if (/^Feature\b/.test(summary)) await props(z, null);
      else rows = entries.map(({ name, value }) => ({ name, value }));
      data.groups.push({ layer, kind: 'objects', summary, rows, empty: !rows.length });
    }
    return data;
  };
  // the table as tab-separated values: it pastes as a table in Sheets, Excel or a doc
  const tsvCell = (v) => String(v).replace(/[\t\n\r]+/g, ' ');
  const inspRows = () => {
    const d = INSP.data;
    if (!d) return [];
    const q = INSP.filter.toLowerCase();
    const out = [];
    for (const g of d.groups) {
      if (INSP.kind !== 'all' && g.kind !== INSP.kind) continue;
      const layerHit = !q || g.layer.toLowerCase().includes(q);
      const rows = g.rows.filter((r) => layerHit || `${r.name} ${r.value}`.toLowerCase().includes(q));
      if (!rows.length && !(layerHit && g.empty)) continue;
      out.push({ g, rows });
    }
    return out;
  };
  const markText = (el, text) => {
    const q = INSP.filter;
    const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (i < 0) { el.textContent = text; return; }
    const m = document.createElement('mark');
    m.textContent = text.slice(i, i + q.length);
    el.append(text.slice(0, i), m, text.slice(i + q.length));
  };
  const iconBtn = (icon, label, run, cls = '') => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `cur-pb-icon ${cls}`.trim();
    b.title = label;
    b.setAttribute('aria-label', label);
    b.style.setProperty('--i', `var(--cur-icon-${icon})`);
    b.addEventListener('click', (e) => { e.stopPropagation(); run(b); });
    return b;
  };
  const flashCopied = (b) => {
    const i = b.style.getPropertyValue('--i');
    b.style.setProperty('--i', 'var(--cur-icon-check)');
    setTimeout(() => b.style.setProperty('--i', i), 1100);
  };
  const renderInspector = (tab) => {
    const view = tab.querySelector(':scope > .cur-insp');
    view.textContent = '';
    const d = INSP.data;
    if (!d) {
      const e = document.createElement('div');
      e.className = 'cur-insp-empty';
      e.innerHTML = '<span class="cur-insp-empty-tile" aria-hidden="true"></span><div>Click on the map to inspect it</div><div class="cur-insp-empty-sub">Pixel values and objects of every layer at that point show up here.</div>';
      view.appendChild(e);
      return;
    }
    if (d.point && Number.isFinite(d.point.lng)) {
      const { lng, lat } = d.point;
      const c = document.createElement('div');
      c.className = 'cur-insp-point';
      c.innerHTML = '<span class="cur-insp-tile" aria-hidden="true"></span><span class="cur-insp-pt"><span class="cur-insp-coords"></span><span class="cur-insp-meta"></span></span>';
      c.querySelector('.cur-insp-coords').textContent = `${fx(lng)}, ${fx(lat)}`;
      const km = d.point.scale >= 1000 ? `${(d.point.scale / 1000).toFixed(2)} km/px` : `${Math.round(d.point.scale)} m/px`;
      c.querySelector('.cur-insp-meta').textContent = `Longitude, latitude · zoom ${d.point.zoom} · ${km}`;
      c.append(
        iconBtn('copy', 'Copy coordinates', (b) => { copyText(`${lng}, ${lat}`); flashCopied(b); }),
        iconBtn('map-pin', 'Copy as ee.Geometry.Point', (b) => { copyText(`ee.Geometry.Point([${lng}, ${lat}])`); flashCopied(b); }));
      view.appendChild(c);
    }
    const groups = inspRows();
    const t = document.createElement('div');
    t.className = 'cur-insp-table';
    t.setAttribute('role', 'table');
    t.innerHTML = '<div class="cur-insp-th" role="row"><span role="columnheader">Name</span><span role="columnheader">Value</span></div>';
    // copy the whole visible table, tab-separated: it pastes as a table in a spreadsheet
    t.firstChild.appendChild(iconBtn('copy', 'Copy table', (b) => { copyText(inspTsv()); flashCopied(b); }, 'cur-insp-copy'));
    for (const { g, rows } of groups) {
      const gh = document.createElement('div');
      gh.className = 'cur-insp-group';
      gh.setAttribute('role', 'row');
      gh.style.setProperty('--i', `var(--cur-icon-${g.kind === 'pixels' || /^Image/.test(g.summary) ? 'image' : 'table'})`);
      gh.innerHTML = '<span class="cur-insp-layer"></span><span class="cur-insp-sum"></span><span class="cur-insp-kind"></span>';
      markText(gh.querySelector('.cur-insp-layer'), g.layer);
      gh.querySelector('.cur-insp-sum').textContent = g.summary;
      gh.querySelector('.cur-insp-kind').textContent = g.kind === 'pixels' ? 'Pixel' : 'Object';
      t.appendChild(gh);
      if (g.empty) {
        const r = document.createElement('div');
        r.className = 'cur-insp-row is-none';
        r.textContent = g.chart ? 'A chart: open Earth Engine’s view' : 'No data at this point';
        t.appendChild(r);
      }
      for (const row of rows) {
        const r = document.createElement('div');
        r.className = 'cur-insp-row';
        r.setAttribute('role', 'row');
        r.innerHTML = '<span class="cur-insp-name" role="cell"></span><span class="cur-insp-val" role="cell"></span>';
        const n = r.querySelector('.cur-insp-name');
        if (row.feature != null) { const f = document.createElement('i'); f.textContent = `${row.feature} · `; n.appendChild(f); }
        const nn = document.createElement('span');
        markText(nn, row.name);
        n.appendChild(nn);
        markText(r.querySelector('.cur-insp-val'), row.value);
        r.querySelector('.cur-insp-val').title = row.value;
        t.appendChild(r);
      }
    }
    if (!groups.length) {
      const r = document.createElement('div');
      r.className = 'cur-insp-row is-none';
      r.textContent = INSP.filter ? 'Nothing matches the filter' : 'No layers at this point';
      t.appendChild(r);
    }
    view.appendChild(t);
  };
  const inspTsv = () => {
    const d = INSP.data;
    const lines = [['layer', 'kind', 'feature', 'name', 'value', 'longitude', 'latitude'].join('\t')];
    for (const { g, rows } of inspRows()) {
      for (const r of rows) {
        lines.push([g.layer, g.kind === 'pixels' ? 'pixel' : 'object', r.feature == null ? '' : r.feature, r.name, r.value,
          d.point ? d.point.lng : '', d.point ? d.point.lat : ''].map(tsvCell).join('\t'));
      }
    }
    return lines.join('\n');
  };
  const buildInspBar = (tab) => {
    const bar = panelBar('Inspector');
    bar.classList.add('cur-insp-bar');
    const f = document.createElement('input');
    f.type = 'search';
    f.className = 'cur-insp-filter';
    f.placeholder = 'Filter layers, bands, properties';
    f.setAttribute('aria-label', 'Filter the inspector');
    f.addEventListener('input', () => { INSP.filter = f.value.trim(); renderInspector(tab); });
    f.addEventListener('keydown', (e) => e.stopPropagation());
    const seg = document.createElement('div');
    seg.className = 'cur-ed-seg cur-insp-seg';
    seg.setAttribute('role', 'radiogroup');
    [['all', 'All'], ['pixels', 'Pixels'], ['objects', 'Objects']].forEach(([k, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.textContent = label;
      b.setAttribute('aria-checked', String(INSP.kind === k));
      b.addEventListener('click', () => {
        INSP.kind = k;
        seg.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
        renderInspector(tab);
      });
      seg.appendChild(b);
    });
    const title = document.createElement('span');
    title.className = 'cur-insp-title';
    title.textContent = 'Earth Engine’s view';
    // the toggle shows the view it switches to
    const raw = iconBtn('list-tree', 'Earth Engine’s view', () => {
      INSP.raw = !INSP.raw;
      tab.classList.toggle('cur-insp-raw', INSP.raw);
      raw.style.setProperty('--i', `var(--cur-icon-${INSP.raw ? 'table' : 'list-tree'})`);
      raw.title = INSP.raw ? 'Table view' : 'Earth Engine’s view';
      raw.setAttribute('aria-label', raw.title);
    });
    bar.append(title, f, seg, raw, ...panelMinButton());
    return bar;
  };
  let inspTimer = 0;
  const syncInspector = () => {
    const panel = document.querySelector('.inspect-panel');
    const tab = panel && panel.parentElement;
    if (!tab) return;
    if (!tab.querySelector(':scope > .cur-insp-bar')) {
      tab.classList.add('cur-insp-on');
      const view = document.createElement('div');
      view.className = 'cur-insp';
      tab.insertBefore(buildInspBar(tab), panel);
      tab.insertBefore(view, panel);
      new MutationObserver(() => { clearTimeout(inspTimer); inspTimer = setTimeout(syncInspector, 150); }).observe(panel, { childList: true, subtree: true });
      renderInspector(tab);
    }
    if (INSP.busy) return;
    // a new click replaces GEE's whole tree: key on the point's header and the views
    const head = panel.querySelector(':scope > .explorer > .zippy > .header');
    const sig = head ? `${zw(head.textContent)}|${panel.textContent.length}` : '';
    if (sig === INSP.sig) return;
    INSP.sig = sig;
    if (!head) { INSP.data = null; renderInspector(tab); return; }
    INSP.busy = true;
    readInspector(panel).then((d) => { INSP.data = d; }, () => {}).then(() => {
      INSP.busy = false;
      renderInspector(tab);
      // opening zippies changed the tree: take its new signature as read
      const h = panel.querySelector(':scope > .explorer > .zippy > .header');
      INSP.sig = h ? `${zw(h.textContent)}|${panel.textContent.length}` : '';
    });
  };

  const renderGeoPanel = () => {
    const panel = geoPanel();
    if (panel.hidden) return;
    const items = geoImports();
    const sig = items.map((i) => [i.name, i.desc, i.kind, i.color, i.visible, i.selected, !!i.layer].join('|')).join(';')
      + `#${!!document.querySelector('.gm-style .geometry-editor .create-button')}`;
    if (sig === geoSig) return;
    geoSig = sig;
    panel.querySelector('.cur-geo-count').textContent = items.length ? String(items.length) : '';
    const [addBtn, codeBtn] = panel.querySelectorAll('.cur-geo-head button');
    addBtn.hidden = !document.querySelector('.gm-style .geometry-editor .create-button');
    codeBtn.hidden = !items.length;
    const list = panel.querySelector('.cur-geo-list');
    list.textContent = '';
    panel.querySelector('.cur-geo-hint').hidden = !items.length;
    if (!items.length) {
      panel.querySelector('.cur-geo-hint').hidden = true;
      const empty = document.createElement('div');
      empty.className = 'cur-geo-empty';
      empty.innerHTML = '<span class="cur-geo-empty-icon"></span><b>No geometries yet</b><p>Pick a drawing tool on the map, or add a layer here.</p>';
      if (document.querySelector('.gm-style .geometry-editor .create-button')) {
        empty.appendChild(geoButton('plus', 'New layer', () => geoPress(document.querySelector('.gm-style .geometry-editor .create-button'))));
        empty.lastChild.append('New layer');
      }
      list.appendChild(empty);
      return;
    }
    for (const it of items) {
      const row = document.createElement('div');
      row.className = 'cur-geo-row';
      row.classList.toggle('is-selected', it.selected);
      row.classList.toggle('is-hidden', !it.visible);
      if (it.color) row.style.setProperty('--c', it.color);
      const kind = document.createElement('span');
      kind.className = 'cur-geo-kind';
      kind.style.setProperty('--i', `var(--cur-icon-${GEO_KIND_ICON[it.kind]})`);
      const text = document.createElement('div');
      text.className = 'cur-geo-text';
      text.innerHTML = '<div class="cur-geo-name"></div><div class="cur-geo-desc"></div>';
      text.firstChild.textContent = it.name;
      text.lastChild.textContent = it.desc;
      const actions = document.createElement('div');
      actions.className = 'cur-geo-actions';
      if (it.layer) {
        actions.appendChild(geoButton(it.visible ? 'eye' : 'eye-off', it.visible ? 'Hide on the map' : 'Show on the map',
          () => geoPress(geoLayerOf(it.name) && geoLayerOf(it.name).querySelector('.map-control-checkbox')), 'cur-geo-eye'));
      }
      const copy = document.createElement('button');
      copy.type = 'button';
      copy.title = 'Copy as GeoJSON';
      copy.setAttribute('aria-label', `Copy ${it.name} as GeoJSON`);
      copy.style.setProperty('--i', 'var(--cur-icon-copy)');
      copy.addEventListener('click', (e) => {
        e.stopPropagation();
        let json = null;
        try { json = geoJsonOf(it.name); } catch (_) { /* empty layer */ }
        if (!json) { copy.title = 'Nothing to copy yet'; return; }
        copyText(JSON.stringify(json));
        copy.style.setProperty('--i', 'var(--cur-icon-check)');
        copy.title = 'Copied';
        setTimeout(() => { copy.style.setProperty('--i', 'var(--cur-icon-copy)'); copy.title = 'Copy as GeoJSON'; }, 1200);
      });
      actions.appendChild(copy);
      actions.appendChild(geoButton('settings', 'Configure', () => geoPress(it.entry.querySelector('.env-config-button'))));
      actions.appendChild(geoButton('trash', 'Delete', () => geoPress(it.entry.querySelector('.env-entry-delete')), 'danger'));
      row.append(kind, text, actions);
      if (it.layer) {
        row.title = 'Edit on the map';
        row.addEventListener('click', () => {
          const l = geoLayerOf(it.name);
          geoPress(l && (l.querySelector('.description') || l));
          setTimeout(() => { geoSig = ''; renderGeoPanel(); }, 150);
        });
      }
      list.appendChild(row);
    }
  };
  const placeGeoPanel = () => {
    const panel = geoPanel();
    const box = sideContainer();
    const show = geoOpen && !!box && !sideCollapsed();
    if (panel.hidden === show) { panel.hidden = !show; geoSig = ''; }
    if (!show) return;
    const r = box.getBoundingClientRect();
    Object.assign(panel.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    renderGeoPanel();
  };
  const toggleGeo = () => {
    if (geoOpen && !sideCollapsed()) { geoOpen = false; toggleSide(); } else { geoOpen = true; if (sideCollapsed()) toggleSide(); }
    placeGeoPanel();
    setTimeout(() => { placeGeoPanel(); updateRail(); }, 80);
  };
  // GEE reserves room above the code for the imports through Ace's scroll margin; drop it.
  const initGeoPanel = () => {
    document.documentElement.classList.add('cur-geo');
    const ed = aceEditor();
    const r = ed && ed.renderer;
    if (r && !r.__curGeo) {
      r.__curGeo = true;
      const orig = r.setScrollMargin;
      r.setScrollMargin = function (top, bottom, left, right) { return orig.call(this, 0, bottom, left, right); };
      const m = r.scrollMargin || {};
      r.setScrollMargin(0, m.bottom || 0, m.left || 0, m.right || 0);
      // GEE also scrolls above the first line (negative scrollTop) to reveal a new import
      const SP = ed.session.constructor.prototype;
      const origST = SP.setScrollTop;
      SP.setScrollTop = function (v) { return origST.call(this, Math.max(0, v)); };
      const origY = r.scrollToY;
      r.scrollToY = function (v) { return origY.call(this, Math.max(0, v)); };
    }
    geoPanel();
    let n = -1;
    setInterval(() => {
      placeGeoPanel();
      const e = aceEditor();
      if (e && e.renderer.scrollTop < 0) e.renderer.scrollToY(0);
      const c = document.querySelectorAll('.editor-panel .env-entry').length;
      if (c !== n) { n = c; updateRail(); }
    }, 400);
  };

  const initWorkbench = () => {
    let tries = 60;
    const attempt = () => {
      const parts = layoutParts();
      if (!parts || !fitOuter(parts.outerEl) || !findPanels() || !aceEditor()) {
        if (--tries > 0) setTimeout(attempt, 500);
        return;
      }
      const head = document.querySelector('#head');
      const setHead = () => document.documentElement.style.setProperty('--cur-head-h', `${head ? Math.round(head.getBoundingClientRect().bottom) : 61}px`);
      setHead();
      document.documentElement.classList.add('cur-rail', 'cur-tabs', 'cur-account');
      buildRail();
      for (const tp of [panels.side, panels.panel]) {
        new MutationObserver(() => updateRail()).observe(tp.shadowRoot, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
      }
      // a real resize: GEE resizes #main for its own 61px bar, so fit it again to the 40px one
      window.addEventListener('resize', (e) => { setHead(); setTimeout(updateRail, 100); if (e.isTrusted) setTimeout(resizeAll, 120); });
      resizeAll();
      document.addEventListener('dblclick', () => setTimeout(updateRail, 60), true);
      document.addEventListener('mouseup', () => setTimeout(updateRail, 60), true);
      initTabs();
      initToolbar();
      // ee-console prints into its light DOM; GEE's welcome note is a p.intro-message in its shadow root
      // title-bar search: each results section gets cur-kind (places / rasters / tables) for its icon,
      // and cur-empty while it has no results
      const syncSearchKinds = () => {
        const box = document.querySelector('ee-search-box');
        if (!box || !box.shadowRoot) return;
        for (const src of box.shadowRoot.querySelectorAll('ee-search-source')) {
          const h = src.shadowRoot && src.shadowRoot.querySelector('.search-heading');
          const kind = h ? h.textContent.trim().toLowerCase() : '';
          if (kind && src.getAttribute('cur-kind') !== kind) src.setAttribute('cur-kind', kind);
          const sec = src.shadowRoot && src.shadowRoot.querySelector('.search-section');
          src.toggleAttribute('cur-empty', !!sec && sec.classList.contains('empty'));
          // the import action is an icon now: give it a name and a tooltip
          for (const ent of src.shadowRoot ? src.shadowRoot.querySelectorAll('ee-search-result-entry') : []) {
            const imp = ent.shadowRoot && ent.shadowRoot.querySelector('.search-result-secondary:not([cur-named])');
            if (imp) { imp.setAttribute('cur-named', ''); imp.title = 'Import into script'; imp.setAttribute('role', 'button'); imp.setAttribute('aria-label', 'Import into script'); }
          }
        }
      };
      const syncEmptyStates = () => {
        for (const con of document.querySelectorAll('ee-console')) con.toggleAttribute('cur-empty', !con.children.length);
        syncPanelBars();
        syncTaskList();
        syncPanelMin();
        syncInspector();
        syncRunning();
        syncSideHeads();
        syncSearchKinds();
        syncGoto();
        syncVisRamp();
        // Manage Apps: the header's New app is primary, Add Cloud project a ghost button
        for (const apps of document.querySelectorAll('ee-app-management-dialog')) {
          if (!apps.shadowRoot) continue;
          const hb = apps.shadowRoot.querySelectorAll('[slot="title-actions"] ee-button');
          hb.forEach((b, i) => { if (!b.hasAttribute('cur-btn')) b.setAttribute('cur-btn', i === hb.length - 1 ? 'primary' : 'ghost'); });
        }
        // Asset details: a head in place of the title text, icons on the header buttons
        for (const ad of document.querySelectorAll('asset-dialog')) syncAssetDialog(ad);
        for (const ud of document.querySelectorAll('body > ee-upload-dialog')) syncUploadDialog(ud);
        for (const pd of document.querySelectorAll('body > ee-dialog')) syncProjectDialog(pd);
        for (const tc of document.body.children) if (/-config-dialog$/i.test(tc.tagName) && tc.tagName !== 'EE-COMMIT-CONFIG-DIALOG') syncTaskConfig(tc);
        // script panels on the map: clear of Orbit's map controls (also on map resizes)
        watchMapPanels();
        layoutMapPanels();
        for (const h of document.body.children) { const sd = h.shadowRoot && h.shadowRoot.querySelector('ee-share-dialog'); if (sd) syncShareDialog(sd); }
        // "Delete import" and other destructive confirmations: their OK becomes a danger button
        for (const dlg of document.querySelectorAll('ee-dialog')) {
          const sr = dlg.shadowRoot;
          const title = sr && sr.querySelector('.paper-dialog-title h2');
          const ok = sr && sr.querySelector('ee-button.ok-button');
          if (ok) ok.toggleAttribute('cur-danger', !!title && /^(delete|remove|discard)\b/i.test(title.textContent.trim()));
        }
        // GEE keeps re-sizing #main for its own 61px title bar: fit it to the 40px one
        const sp = document.querySelector('#main > .goog-splitpane');
        if (sp && Math.abs((parseFloat(sp.style.height) || 0) - (window.innerHeight - sp.parentElement.getBoundingClientRect().top)) > 1) {
          if (relayout()) { const ed = aceEditor(); if (ed) ed.resize(true); }
        }
      };
      syncEmptyStates();
      setInterval(syncEmptyStates, 400);
      initSearchShortcut();
      initGeoPanel();
      setTimeout(() => refreshAccount(), 1500);
      resizeAll();
    };
    attempt();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }

  // The Chrome extension's popup (extension/popup.js) drives Orbit through `ext`, run in the
  // page by chrome.scripting; the userscript never uses it. Values must be serialisable.
  const ext = {
    state: () => ({
      version: orbitVersion(), theme: currentTheme, layout: currentLayout, syntax: savedSyntax(),
      schemes: themeSchemes().map(([key, t]) => ({ key, label: t.label, swatches: t.colors.slice(0, 3) })),
    }),
    // { theme, syntax, layout }, each optional; the layout waits for GEE's panes (a tab still loading)
    apply: (p = {}) => {
      if (THEMES.includes(p.theme)) setTheme(p.theme);
      if (SYNTAX_THEMES[p.syntax] && !!SYNTAX_THEMES[p.syntax].light === isLight()) setSyntax(p.syntax);
      if (LAYOUTS[p.layout] && p.layout !== currentLayout) {
        try { localStorage.setItem(LAYOUT_KEY, p.layout); } catch (_) { /* private mode */ }
        let tries = 120;
        const go = () => { if (!applyLayout(p.layout, { resetSplit: true }) && --tries > 0) setTimeout(go, 500); };
        go();
      }
      return { ...ext.state(), layout: LAYOUTS[p.layout] ? p.layout : currentLayout };
    },
    find: () => { const ed = aceEditor(); if (ed) ed.execCommand('find'); },
    editorSettings: () => { if (!edPanel) openEditorSettings(); },
  };

  // Expose a tiny handle for debugging / live tweaking from DevTools.
  window.__orbit = { CONFIG, pageSheet, shadowSheet, roots, ext };
})();
