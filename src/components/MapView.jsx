import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { fixLeafletIcons } from '../utils/leaflet';

const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(m => m.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false });

export default function MapView({ points }) {
  useEffect(() => {
    fixLeafletIcons();
  }, []);

  const valid = Array.isArray(points) && points.length > 0;
  const center = valid ? [points[0].lat, points[0].lng] : [48.8566, 2.3522];

  return (
    <div className="h-80 w-full overflow-hidden rounded">
      <MapContainer center={center} zoom={12} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
        {valid && points.map((p, idx) => (
          <Marker key={idx} position={[p.lat, p.lng]}>
            <Popup>{p.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}


