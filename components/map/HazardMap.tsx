'use client';

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Clock } from 'lucide-react';
import { HazardData } from './mockHazardData';
import MapLegend from './MapLegend';
import Badge from '@/components/ui/Badge';

interface HazardMapProps {
  hazards: HazardData[];
}

const riskColors: Record<string, string> = {
  low: '#10b981',
  medium: '#f97316',
  high: '#ef4444',
};

const riskBadgeVariant: Record<string, 'safe' | 'warning' | 'danger'> = {
  low: 'safe',
  medium: 'warning',
  high: 'danger',
};

export default function HazardMap({ hazards }: HazardMapProps) {
  return (
    <div className="relative w-full h-[500px] md:h-[600px] rounded-xl overflow-hidden border border-border shadow-soft">
      <MapContainer
        center={[15.5, 78.5]}
        zoom={5}
        className="w-full h-full"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {hazards.map((hazard) => (
          <CircleMarker
            key={hazard.id}
            center={[hazard.lat, hazard.lng]}
            radius={12}
            pathOptions={{
              color: riskColors[hazard.riskLevel],
              fillColor: riskColors[hazard.riskLevel],
              fillOpacity: 0.7,
              weight: 2,
            }}
          >
            <Popup>
              <div className="min-w-[200px]">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-semibold text-text-primary">
                    {hazard.hazardType}
                  </span>
                  <Badge variant={riskBadgeVariant[hazard.riskLevel]} size="sm">
                    {hazard.riskLevel.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm text-text-muted mb-2">
                  {hazard.shortSummary}
                </p>
                <p className="text-xs text-text-muted flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {hazard.time}
                </p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {/* Legend Overlay */}
      <div className="absolute bottom-4 left-4 z-1000">
        <MapLegend />
      </div>

      {/* Hazard Count */}
      <div className="absolute top-4 right-4 z-1000 bg-bg-card/95 backdrop-blur-sm rounded-xl border border-border shadow-soft px-3 py-2">
        <p className="text-sm font-medium text-text-primary">
          {hazards.length} hazard{hazards.length !== 1 ? 's' : ''} shown
        </p>
      </div>
    </div>
  );
}
