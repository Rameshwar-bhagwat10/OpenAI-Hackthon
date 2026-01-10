'use client';

import dynamic from 'next/dynamic';
import Card, { CardBody } from '@/components/ui/Card';
import Loader from '@/components/ui/Loader';

const MapContent = dynamic(() => import('./ReportMapPreviewContent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[200px] bg-slate-100 rounded-xl flex items-center justify-center">
      <Loader size="sm" text="Loading map..." />
    </div>
  ),
});

interface ReportMapPreviewProps {
  lat: number;
  lng: number;
  locationText: string;
}

export default function ReportMapPreview({ lat, lng, locationText }: ReportMapPreviewProps) {
  return (
    <Card>
      <CardBody className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg">📍</span>
          <h3 className="font-semibold text-text-primary">Location</h3>
        </div>
        
        <div className="rounded-xl overflow-hidden border border-border mb-3">
          <MapContent lat={lat} lng={lng} />
        </div>
        
        <p className="text-sm text-text-muted">
          {locationText}
        </p>
        <p className="text-xs text-text-muted mt-1">
          Coordinates: {lat.toFixed(4)}, {lng.toFixed(4)}
        </p>
      </CardBody>
    </Card>
  );
}
