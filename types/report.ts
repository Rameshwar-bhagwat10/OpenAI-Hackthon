export interface Report {
  id: string;
  title: string;
  description: string;
  location: {
    lat: number;
    lng: number;
  };
  hazardType: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'verified' | 'resolved';
  imageUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
