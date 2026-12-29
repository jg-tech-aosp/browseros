// Shared artwork for the built-in app icons. Existing emoji values remain valid
// in saved profiles and .beep manifests.
const artwork = {
  '📁': ['#fce5a4', '#a76412', '<path d="M5 10V8a2 2 0 0 1 2-2h6l3 3h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M5 13h22"/>'],
  '🌐': ['#c5e8ff', '#1768b4', '<circle cx="16" cy="16" r="11"/><ellipse cx="16" cy="16" rx="5" ry="11"/><path d="M5 16h22M7 10h18M7 22h18"/>'],
  '⚙': ['#dbe4f3', '#455b7a', '<path d="m13 5 1-2h4l1 3 3 1 3-1 2 3-2 3 1 3 3 1v4l-3 1-2 3 1 3-3 2-3-2-3 1-2 2-3-2 1-3-2-3-3-1v-4l3-1 1-3-2-3 2-3 3 1z" transform="translate(2 2) scale(.87)"/><circle cx="16" cy="16" r="4"/>'],
  '📝': ['#cfeaff', '#2264ad', '<path d="M8 5h14l4 4v18H8zM21 5v5h5M11 14h10M11 18h10M11 22h6"/>'],
  '⌨': ['#dbe4f3', '#354760', '<rect x="4" y="8" width="24" height="17" rx="3"/><path d="M8 13h2m4 0h2m4 0h2m3 0h1M8 17h2m4 0h2m4 0h2m3 0h1M11 21h10"/>'],
  '🎨': ['#ead8ff', '#7650b6', '<path d="M16 5a11 11 0 1 0 0 22h2a3 3 0 0 0 2-5c-1-2 1-4 3-4h2c5 0 3-13-9-13z"/><circle cx="10" cy="14" r="1.5"/><circle cx="15" cy="10" r="1.5"/><circle cx="21" cy="12" r="1.5"/>'],
  '📦': ['#ffdbb9', '#a55220', '<path d="m5 10 11-5 11 5v13l-11 5-11-5zM5 10l11 6 11-6M16 16v12M10 7l12 6"/>'],
  '🎵': ['#ffd4e5', '#ae356e', '<path d="M13 22V9l12-3v13M13 12l12-3"/><ellipse cx="10" cy="23" rx="3" ry="2.5"/><ellipse cx="22" cy="20" rx="3" ry="2.5"/>'],
  '📊': ['#c9efdf', '#207958', '<path d="M5 26h22M8 23v-7h4v7M14 23V9h4v14M20 23V6h4v17"/>'],
  '🖼': ['#d6e8ff', '#3868aa', '<rect x="5" y="6" width="22" height="20" rx="3"/><circle cx="12" cy="12" r="2"/><path d="m6 22 7-7 4 4 4-6 6 8"/>'],
  '🎬': ['#e0d9ff', '#5949a9', '<rect x="5" y="12" width="22" height="15" rx="2"/><path d="m5 10 20-5 2 6-21 5zM10 9l4 4m3-6 4 5m-8 9 5-3v6z"/>'],
  '📅': ['#d3e7ff', '#2866ad', '<rect x="5" y="8" width="22" height="19" rx="3"/><path d="M10 5v6m12-6v6M5 14h22M10 19h3m5 0h3m-11 4h3"/>'],
  '🕒': ['#d8eaff', '#315eaa', '<circle cx="16" cy="16" r="11"/><path d="M16 9v8l5 3"/>'],
  '❔': ['#d8eaff', '#315eaa', '<circle cx="16" cy="16" r="11"/><path d="M12 12a4 4 0 1 1 6 4c-2 1-2 2-2 4m0 3v1"/>'],
  '🧮': ['#d4e5ff', '#345e9f', '<rect x="8" y="4" width="16" height="24" rx="3"/><path d="M11 9h10v5H11zM12 18h2m4 0h2m-8 5h2m4 0h2"/>'],
  '📄': ['#e0e8f4', '#536982', '<path d="M8 4h12l6 6v18H8zM20 4v7h6M11 16h11m-11 4h11m-11 4h7"/>'],
  '⚡': ['#ffecb5', '#9c6511', '<path d="m18 4-11 14h8l-1 10 11-15h-9z"/>'],
  '🪟': ['#d5e7ff', '#3567aa', '<rect x="4" y="6" width="24" height="20" rx="3"/><path d="M4 12h24M8 9h1m3 0h1"/>'],
  '📋': ['#e0e8f4', '#536982', '<rect x="7" y="7" width="18" height="21" rx="3"/><path d="M12 7V4h8v3M11 14h10m-10 5h10m-10 5h7"/>'],
  '💾': ['#d2e7ff', '#315eaa', '<path d="M5 5h19l3 3v19H5zM10 5v8h12V5M10 27v-9h12v9"/>'],
  '🖥': ['#d2e7ff', '#315eaa', '<rect x="4" y="5" width="24" height="17" rx="3"/><path d="M16 22v5m-6 0h12"/>']
};
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;', "'":'&#39;'}[ch]));
}
export function iconUrl(value) {
  if (typeof value !== 'string') return null;
  if (value.startsWith('data:image/')) return value;
  const entry = artwork[value.replace(/\uFE0F/g, '')];
  if (!entry) return null;
  const [background, stroke, drawing] = entry;
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="' + background + '"/><g fill="none" stroke="' + stroke + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + drawing + '</g></svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
export function iconMarkup(value, size = 22) {
  const url = iconUrl(value);
  return url
    ? '<img alt="" aria-hidden="true" src="' + escapeHtml(url) + '" style="width:' + size + 'px;height:' + size + 'px;object-fit:contain;vertical-align:middle;border-radius:22%">'
    : escapeHtml(value || '⚡');
}
