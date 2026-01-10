export interface DashboardStats {
  totalReports: number;
  highRiskZones: number;
  activeAlerts: number;
  lastHourReports: number;
}

export interface DashboardReport {
  id: string;
  hazardType: string;
  riskLevel: 'low' | 'medium' | 'high';
  summary: string;
  time: string;
  location: string;
  lat: number;
  lng: number;
}

export const mockStats: DashboardStats = {
  totalReports: 247,
  highRiskZones: 12,
  activeAlerts: 8,
  lastHourReports: 15,
};

export const mockReports: DashboardReport[] = [
  {
    id: '1',
    hazardType: 'Flooding',
    riskLevel: 'high',
    summary: 'Severe flooding reported near Mumbai coastal road. Water level rising rapidly. Immediate evacuation recommended.',
    time: '5 min ago',
    location: 'Mumbai, Maharashtra',
    lat: 19.0760,
    lng: 72.8777,
  },
  {
    id: '2',
    hazardType: 'Storm Surge',
    riskLevel: 'high',
    summary: 'Major storm surge detected in Sundarbans. Multiple villages at risk. Emergency response activated.',
    time: '12 min ago',
    location: 'Kolkata, West Bengal',
    lat: 22.5726,
    lng: 88.3639,
  },
  {
    id: '3',
    hazardType: 'High Waves',
    riskLevel: 'medium',
    summary: 'Unusually high waves observed at Marina Beach. Swimming prohibited. Lifeguards on alert.',
    time: '25 min ago',
    location: 'Chennai, Tamil Nadu',
    lat: 13.0827,
    lng: 80.2707,
  },
  {
    id: '4',
    hazardType: 'Coastal Erosion',
    riskLevel: 'high',
    summary: 'Severe erosion threatening fishing village infrastructure. Urgent relocation assessment needed.',
    time: '32 min ago',
    location: 'Thanjavur, Tamil Nadu',
    lat: 10.7867,
    lng: 79.1378,
  },
  {
    id: '5',
    hazardType: 'Abnormal Tide',
    riskLevel: 'medium',
    summary: 'Tide levels 40% above normal. Coastal areas advised to stay alert. Monitoring continues.',
    time: '45 min ago',
    location: 'Kochi, Kerala',
    lat: 9.9312,
    lng: 76.2673,
  },
  {
    id: '6',
    hazardType: 'Flooding',
    riskLevel: 'low',
    summary: 'Minor waterlogging in low-lying areas. Drainage teams deployed. Situation under control.',
    time: '1 hour ago',
    location: 'Puri, Odisha',
    lat: 20.2961,
    lng: 85.8245,
  },
  {
    id: '7',
    hazardType: 'High Waves',
    riskLevel: 'medium',
    summary: 'Wave height increasing along Goa beaches. Tourist activities restricted until further notice.',
    time: '1.5 hours ago',
    location: 'Panaji, Goa',
    lat: 15.2993,
    lng: 74.1240,
  },
  {
    id: '8',
    hazardType: 'Storm Surge',
    riskLevel: 'low',
    summary: 'Minor surge activity detected. Weather improving. Alert level downgraded.',
    time: '2 hours ago',
    location: 'Visakhapatnam, AP',
    lat: 17.6868,
    lng: 83.2185,
  },
];
