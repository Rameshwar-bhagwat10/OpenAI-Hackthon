'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import MapFilters from '@/components/map/MapFilters';
import { mockHazards } from '@/components/map/mockHazardData';
import Loader from '@/components/ui/Loader';

// Dynamic import to avoid SSR issues with Leaflet
const HazardMap = dynamic(() => import('@/components/map/HazardMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] md:h-[600px] bg-slate-100 rounded-xl flex items-center justify-center">
      <Loader size="lg" text="Loading map..." />
    </div>
  ),
});

export default function MapPage() {
  const [hazardType, setHazardType] = useState('');
  const [riskLevel, setRiskLevel] = useState('');

  const filteredHazards = useMemo(() => {
    return mockHazards.filter((hazard) => {
      const matchesType = !hazardType || hazard.hazardType === hazardType;
      const matchesRisk = !riskLevel || hazard.riskLevel === riskLevel;
      return matchesType && matchesRisk;
    });
  }, [hazardType, riskLevel]);

  const handleReset = () => {
    setHazardType('');
    setRiskLevel('');
  };

  return (
    <section className="py-8 md:py-12">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🗺️</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary mb-3">
            Public Safety Map
          </h1>
          <p className="text-text-muted max-w-md mx-auto">
            View reported coastal hazards near you. Stay informed and stay safe.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <MapFilters
            hazardType={hazardType}
            riskLevel={riskLevel}
            onHazardTypeChange={setHazardType}
            onRiskLevelChange={setRiskLevel}
            onReset={handleReset}
          />
        </div>

        {/* Map */}
        <HazardMap hazards={filteredHazards} />

        {/* Info */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-text-muted">
          <div className="flex items-center gap-2">
            <span className="text-secondary">📍</span>
            <span>Click markers for details</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-secondary">🔄</span>
            <span>Data updates in real-time</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-secondary">🤖</span>
            <span>AI-verified reports</span>
          </div>
        </div>
      </div>
    </section>
  );
}
