'use client';

import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

interface MapFiltersProps {
  hazardType: string;
  riskLevel: string;
  onHazardTypeChange: (value: string) => void;
  onRiskLevelChange: (value: string) => void;
  onReset: () => void;
}

const hazardTypeOptions = [
  { value: '', label: 'All Hazard Types' },
  { value: 'Flooding', label: 'Flooding' },
  { value: 'High Waves', label: 'High Waves' },
  { value: 'Storm Surge', label: 'Storm Surge' },
  { value: 'Abnormal Tide', label: 'Abnormal Tide' },
  { value: 'Coastal Erosion', label: 'Coastal Erosion' },
];

const riskLevelOptions = [
  { value: '', label: 'All Risk Levels' },
  { value: 'low', label: 'Low Risk' },
  { value: 'medium', label: 'Medium Risk' },
  { value: 'high', label: 'High Risk' },
];

export default function MapFilters({
  hazardType,
  riskLevel,
  onHazardTypeChange,
  onRiskLevelChange,
  onReset,
}: MapFiltersProps) {
  const hasFilters = hazardType || riskLevel;

  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft p-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Select
            label="Hazard Type"
            options={hazardTypeOptions}
            value={hazardType}
            onChange={(e) => onHazardTypeChange(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <Select
            label="Risk Level"
            options={riskLevelOptions}
            value={riskLevel}
            onChange={(e) => onRiskLevelChange(e.target.value)}
          />
        </div>
        <div className="flex items-end">
          <Button
            variant="outline"
            size="md"
            onClick={onReset}
            disabled={!hasFilters}
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}
