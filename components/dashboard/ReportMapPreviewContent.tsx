'use client';

import { MapContainer, TileLayer, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface ReportMapPreviewContentProps {
  lat: number;
  lng: number;
}

export default function ReportMapPreviewContent({ lat, lng }: ReportMapPreviewContentProps) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={12}
      className="w-full h-[200px]"
      scrollWheelZoom={false}
      dragging={false}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <CircleMarker
        center={[lat, lng]}
        radius={12}
        pathOptions={{
          color: '#ef4444',
          fillColor: '#ef4444',
          fillOpacity: 0.7,
          weight: 3,
        }}
      />
    </MapContainer>
  );
}
