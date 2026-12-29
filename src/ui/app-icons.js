import { ICON_ART, ICON_ALIASES } from './icon-artwork.js';

const COLORS = ['#f5d992','#b8dfff','#d0def5','#bfe1fa','#d1dcee','#e4caff','#ffd1a8','#ffc6de','#b9ead5','#c6ddff','#d9caff','#c4dfff','#c8dfff','#c6dfff','#c7d9ff','#d9e3f0','#ffe3a2','#c9ddff','#d9e3f0','#c5dcff','#c6dfff','#d5dfff','#c5ddff','#ffcad6','#c9ddff'];
const INKS = ['#80510b','#175d9b','#38547b','#245b97','#384d69','#6941a5','#914614','#9a3263','#176c50','#305e9c','#57429e','#245b9b','#315a9d','#315a9d','#315a9d','#475d76','#87580d','#315a9d','#475d76','#315a9d','#315a9d','#315a9d','#315a9d','#963a58','#315a9d'];
let stylesInstalled = false;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;', "'":'&#39;'}[ch]));
}
function maskUrl(svg) {
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/[!'()*]/g, ch => '%' + ch.charCodeAt(0).toString(16)) + '")';
}
function installStyles() {
  if (stylesInstalled || typeof document === 'undefined') return;
  const style = document.createElement('style');
  style.id = 'bos-app-icon-styles';
  const rules = Object.entries(ICON_ART).map(([name, packs]) =>
    '.bos-icon-glyph[data-bos-glyph="' + name + '"]{' +
    Object.entries(packs).map(([pack, svg]) => '--bos-' + pack + ':' + maskUrl(svg) + ';').join('') + '}'
  ).join('\n');
  style.textContent = `
    .bos-app-icon{display:inline-flex;align-items:center;justify-content:center;flex:none;vertical-align:middle;overflow:hidden;
      background:var(--bos-icon-bg,var(--bos-app-bg));color:var(--bos-icon-ink,var(--bos-app-ink));border-radius:var(--bos-icon-radius,24%);}
    .bos-icon-glyph{display:block;width:var(--bos-glyph-size,72%);height:var(--bos-glyph-size,72%);background:currentColor;
      -webkit-mask:var(--bos-tabler) center/contain no-repeat;mask:var(--bos-tabler) center/contain no-repeat;}
    html[data-bos-icon-pack="lucide"] .bos-icon-glyph{-webkit-mask-image:var(--bos-lucide);mask-image:var(--bos-lucide);}
    html[data-bos-icon-pack="phosphor"] .bos-icon-glyph{-webkit-mask-image:var(--bos-phosphor);mask-image:var(--bos-phosphor);}
    .bos-app-icon img{width:100%;height:100%;object-fit:contain;}
    html[data-bos-icon-color="theme"]{--bos-icon-bg:color-mix(in srgb,var(--wm-accent) 24%,var(--wm-panel-bg));--bos-icon-ink:var(--wm-text);}
    html[data-bos-icon-color="mono"]{--bos-icon-bg:var(--wm-control-bg);--bos-icon-ink:var(--wm-text);}
    html[data-bos-icon-color="transparent"]{--bos-icon-bg:transparent;--bos-icon-ink:var(--wm-text);--bos-glyph-size:100%;}
    html[data-bos-icon-shape="circle"]{--bos-icon-radius:50%;}
    html[data-bos-icon-shape="rounded"]{--bos-icon-radius:16%;}
    html[data-bos-icon-shape="square"]{--bos-icon-radius:0%;}
    html[data-bos-icon-shape="squircle"]{--bos-icon-radius:32%;}
  ` + rules;
  document.head.appendChild(style);
  stylesInstalled = true;
}

export function applyIconPreferences({ iconPack, iconShape, iconColorMode } = {}) {
  const root = document.documentElement;
  root.dataset.bosIconPack = ['tabler','lucide','phosphor'].includes(iconPack) ? iconPack : 'tabler';
  root.dataset.bosIconShape = ['squircle','circle','rounded','square'].includes(iconShape) ? iconShape : 'squircle';
  root.dataset.bosIconColor = ['app','theme','mono','transparent'].includes(iconColorMode) ? iconColorMode : 'app';
  installStyles();
}

export function iconMarkup(value, size = 22) {
  installStyles();
  const custom = typeof value === 'string' && value.startsWith('data:image/');
  const key = typeof value === 'string' ? value.replace(/\uFE0F/g, '') : '';
  const name = ICON_ALIASES[key] || (Object.hasOwn(ICON_ART, key) ? key : 'app-window');
  const index = Object.keys(ICON_ART).indexOf(name);
  const bg = COLORS[index] || '#c9ddff';
  const ink = INKS[index] || '#315a9d';
  const content = custom
    ? '<img alt="" src="' + escapeHtml(value) + '">'
    : '<span class="bos-icon-glyph" data-bos-glyph="' + name + '"></span>';
  return '<span class="bos-app-icon" aria-hidden="true" style="width:' + size + 'px;height:' + size +
    'px;--bos-app-bg:' + bg + ';--bos-app-ink:' + ink + '">' + content + '</span>';
}
