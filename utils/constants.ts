export const HAZARD_TYPES = [
  'erosion',
  'flooding',
  'storm-surge',
  'rip-current',
  'pollution',
  'other',
] as const;

export const SEVERITY_LEVELS = ['low', 'medium', 'high', 'critical'] as const;

export const REPORT_STATUS = ['pending', 'verified', 'resolved'] as const;
