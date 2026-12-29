// Sample the current desktop wallpaper for a coordinated accent.
export async function extractWallpaperAccent() {
  const wallpaper = getComputedStyle(document.documentElement).getPropertyValue('--wm-wallpaper');
  const match = wallpaper.match(/url\(["']?(.*?)["']?\)/);
  let pixels = [];
  if (match) {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = match[1];
    });
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 32;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas unavailable');
    context.drawImage(image, 0, 0, 32, 32);
    const data = context.getImageData(0, 0, 32, 32).data;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 128) pixels.push([data[i], data[i + 1], data[i + 2]]);
    }
  } else {
    pixels = (wallpaper.match(/#[0-9a-f]{6}\b/gi) || []).map(hex =>
      [1,3,5].map(i => parseInt(hex.slice(i, i + 2), 16)));
  }
  let sum = [0, 0, 0], weight = 0;
  for (const pixel of pixels) {
    const high = Math.max(...pixel), low = Math.min(...pixel);
    const w = Math.max(0, high - low) * (high > 30 && low < 225 ? 1 : .15);
    if (!w) continue;
    sum = sum.map((v, i) => v + pixel[i] * w);
    weight += w;
  }
  if (!weight) throw new Error('No color found');
  return '#' + sum.map(v => Math.round(v / weight).toString(16).padStart(2, '0')).join('');
}
