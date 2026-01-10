'use client';

import { useState } from 'react';
import { MapPin, RefreshCw, X } from 'lucide-react';
import Button from '@/components/ui/Button';

interface LocationFieldProps {
  value: { lat: number; lng: number } | null;
  onChange: (location: { lat: number; lng: number } | null) => void;
  error?: string;
}

export default function LocationField({ value, onChange, error }: LocationFieldProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleGetLocation = () => {
    setIsLoading(true);
    setTimeout(() => {
      onChange({ lat: 19.0760 + (Math.random() * 0.1 - 0.05), lng: 72.8777 + (Math.random() * 0.1 - 0.05) });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-text-primary mb-1.5">
        Location <span className="text-danger">*</span>
      </label>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <div className={`w-full px-4 py-2.5 bg-slate-50 text-text-muted border rounded-xl ${error ? 'border-danger' : 'border-border'}`}>
            {isLoading ? (
              <span className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-primary" />
                Fetching your location...
              </span>
            ) : value ? (
              <span className="flex items-center gap-2 text-text-primary">
                <MapPin className="w-4 h-4 text-danger" />
                Lat: {value.lat.toFixed(4)}, Lng: {value.lng.toFixed(4)}
              </span>
            ) : (
              <span>No location selected</span>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="md" onClick={handleGetLocation} disabled={isLoading} isLoading={isLoading}>
            <MapPin className="w-4 h-4" />
            {value ? 'Refresh' : 'Use my location'}
          </Button>
          {value && (
            <Button type="button" variant="danger" size="md" onClick={() => onChange(null)}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
      <p className="mt-1.5 text-sm text-text-muted">We need your location to map the hazard accurately.</p>
    </div>
  );
}
