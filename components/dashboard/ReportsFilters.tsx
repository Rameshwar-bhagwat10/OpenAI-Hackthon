'use client';

import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

interface ReportsFiltersProps {
  hazardType: string;
  riskLevel: string;
  status: string;
  onHazardTypeChange: (value: string) => void;
  onRiskLevelChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onReset: () => void;
}

const hazardOptions = [
  { value: '', label: 'All Types' },
  { value: 'Flooding', label: 'Flooding' },
  { value: 'High Waves', label: 'High Waves' },
  { value: 'Storm Surge', label: 'Storm Surge' },
  { value: 'Coastal Erosion', label: 'Coastal Erosion' },
  { value: 'Abnormal Tide', label: 'Abnormal Tide' },
];

const riskOptions = [
  { value: '', label: 'All Risk Levels' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'pending', label: 'Pending' },
  { value: 'verified', label: 'Verified' },
  { value: 'flagged', label: 'Flagged' },
  { value: 'resolved', label: 'Resolved' },
];

export default function ReportsFilters({
  hazardType, riskLevel, status,
  onHazardTypeChange, onRiskLevelChange, onStatusChange, onReset,
}: ReportsFiltersProps) {
  const hasFilters = hazardType || riskLevel || status;

  return (
    <div className="bg-bg-card rounded-xl border border-border shadow-soft p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Select label="Hazard Type" options={hazardOptions} value={hazardType} onChange={(e) => onHazardTypeChange(e.target.value)} />
        <Select label="Risk Level" options={riskOptions} value={riskLevel} onChange={(e) => onRiskLevelChange(e.target.value)} />
        <Select label="Status" options={statusOptions} value={status} onChange={(e) => onStatusChange(e.target.value)} />
        <div className="flex items-end">
          <Button variant="outline" size="md" onClick={onReset} disabled={!hasFilters} className="w-full">
            Reset Filters
          </Button>
        </div>
      </div>
    </div>
  );
}
