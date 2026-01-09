export interface Hazard {
  id: string;
  type: string;
  name: string;
  description: string;
  riskLevel: number;
}

export type HazardType = 
  | 'erosion'
  | 'flooding'
  | 'storm-surge'
  | 'rip-current'
  | 'pollution'
  | 'other';
