'use client';

import { useState } from 'react';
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
    // Simulate location fetch
    setTimeout(() => {
      const mockLocation = {
        lat: 19.0760 + (Math.random() * 0.1 - 0.05),
        lng: 72.8777 + (Math.random() * 0.1 - 0.05),
      };
      onChange(mockLocation);
      setIsLoading(false);
    }, 1500);
  };

  const handleClear = () => {
    onChange(null);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-text-primary mb-1.5">
        Location <span className="text-danger">*</span>
      </label>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <div
            className={`
              w-full px-4 py-2.5
              bg-slate-50 text-text-muted
              border rounded-xl
              ${error ? 'border-danger' : 'border-border'}
            `}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Fetching your location...
              </span>
            ) : value ? (
              <span className="text-text-primary">
                📍 Lat: {value.lat.toFixed(4)}, Lng: {value.lng.toFixed(4)}
              </span>
            ) : (
              <span>No location selected</span>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleGetLocation}
            disabled={isLoading}
            isLoading={isLoading}
          >
            {value ? 'Refresh' : 'Use my location'}
          </Button>
          {value && (
            <Button
              type="button"
              variant="danger"
              size="md"
              onClick={handleClear}
            >
              Clear
            </Button>
          )}
        </div>
      </div>

      {error && (
        <p className="mt-1.5 text-sm text-danger">{error}</p>
      )}
      <p className="mt-1.5 text-sm text-text-muted">
        We need your location to map the hazard accurately.
      </p>
    </div>
  );
}
