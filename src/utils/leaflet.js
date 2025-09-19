let fixed = false;
export async function fixLeafletIcons() {
  if (fixed) return;
  if (typeof window === 'undefined') return; // SSR guard
  const mod = await import('leaflet');
  const L = mod.default || mod;
  const iconRetinaUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png';
  const iconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
  const shadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';
  L.Icon.Default.mergeOptions({ iconRetinaUrl, iconUrl, shadowUrl });
  fixed = true;
}


