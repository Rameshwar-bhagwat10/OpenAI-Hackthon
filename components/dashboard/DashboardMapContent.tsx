'use client';

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Clock } from 'lucide-react';
import { DashboardReport } from './mockDashboardData';
import Badge from '@/components/ui/Badge';

interface DashboardMapContentProps {
  reports: DashboardReport[];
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

export default function DashboardMapContent({ reports }: DashboardMapContentProps) {
  return (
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
      
      {reports.map((report) => (
        <CircleMarker
          key={report.id}
          center={[report.lat, report.lng]}
          radius={10}
          pathOptions={{
            color: riskColors[report.riskLevel],
            fillColor: riskColors[report.riskLevel],
            fillOpacity: 0.7,
            weight: 2,
          }}
        >
          <Popup>
            <div className="min-w-[180px]">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-semibold text-text-primary text-sm">
                  {report.hazardType}
                </span>
                <Badge variant={riskBadgeVariant[report.riskLevel]} size="sm">
                  {report.riskLevel.toUpperCase()}
                </Badge>
              </div>
              <p className="text-xs text-text-muted mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {report.location}
              </p>
              <p className="text-xs text-text-muted flex items-center gap-1">
                <Clock className="w-3 h-3" /> {report.time}
              </p>
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
