export interface FullReport {
  id: string;
  hazardType: string;
  riskLevel: 'low' | 'medium' | 'high';
  status: 'pending' | 'verified' | 'flagged' | 'resolved';
  summary: string;
  location: string;
  reportedAt: string;
  reporterType: 'citizen' | 'sensor' | 'authority';
  aiConfidence: number;
}

export const mockAllReports: FullReport[] = [
  { id: '1', hazardType: 'Flooding', riskLevel: 'high', status: 'pending', summary: 'Severe flooding near coastal road', location: 'Mumbai, MH', reportedAt: '2026-01-10T14:30:00Z', reporterType: 'citizen', aiConfidence: 94 },
  { id: '2', hazardType: 'Storm Surge', riskLevel: 'high', status: 'verified', summary: 'Major storm surge in delta region', location: 'Kolkata, WB', reportedAt: '2026-01-10T14:18:00Z', reporterType: 'citizen', aiConfidence: 91 },
  { id: '3', hazardType: 'High Waves', riskLevel: 'medium', status: 'pending', summary: 'Unusually high waves at beach', location: 'Chennai, TN', reportedAt: '2026-01-10T14:05:00Z', reporterType: 'citizen', aiConfidence: 87 },
  { id: '4', hazardType: 'Coastal Erosion', riskLevel: 'high', status: 'flagged', summary: 'Severe erosion threatening village', location: 'Thanjavur, TN', reportedAt: '2026-01-10T13:45:00Z', reporterType: 'authority', aiConfidence: 89 },
  { id: '5', hazardType: 'Abnormal Tide', riskLevel: 'medium', status: 'resolved', summary: 'Tide levels above normal', location: 'Kochi, KL', reportedAt: '2026-01-10T13:30:00Z', reporterType: 'sensor', aiConfidence: 95 },
  { id: '6', hazardType: 'Flooding', riskLevel: 'low', status: 'resolved', summary: 'Minor waterlogging in low areas', location: 'Puri, OD', reportedAt: '2026-01-10T12:15:00Z', reporterType: 'citizen', aiConfidence: 82 },
  { id: '7', hazardType: 'High Waves', riskLevel: 'medium', status: 'verified', summary: 'Wave height increasing along beaches', location: 'Panaji, GA', reportedAt: '2026-01-10T11:45:00Z', reporterType: 'citizen', aiConfidence: 88 },
  { id: '8', hazardType: 'Storm Surge', riskLevel: 'low', status: 'resolved', summary: 'Minor surge activity detected', location: 'Visakhapatnam, AP', reportedAt: '2026-01-10T10:30:00Z', reporterType: 'sensor', aiConfidence: 91 },
  { id: '9', hazardType: 'Flooding', riskLevel: 'high', status: 'pending', summary: 'Flash flooding in coastal village', location: 'Ratnagiri, MH', reportedAt: '2026-01-10T09:20:00Z', reporterType: 'citizen', aiConfidence: 93 },
  { id: '10', hazardType: 'Coastal Erosion', riskLevel: 'medium', status: 'verified', summary: 'Moderate erosion near fishing harbor', location: 'Mangalore, KA', reportedAt: '2026-01-10T08:45:00Z', reporterType: 'authority', aiConfidence: 86 },
  { id: '11', hazardType: 'High Waves', riskLevel: 'high', status: 'pending', summary: 'Dangerous wave conditions reported', location: 'Trivandrum, KL', reportedAt: '2026-01-09T22:30:00Z', reporterType: 'citizen', aiConfidence: 90 },
  { id: '12', hazardType: 'Abnormal Tide', riskLevel: 'high', status: 'verified', summary: 'Extreme tidal surge in mangroves', location: 'Sundarbans, WB', reportedAt: '2026-01-09T20:15:00Z', reporterType: 'sensor', aiConfidence: 96 },
];

export const mockAnalyticsData = {
  totalReports: 247,
  verifiedReports: 156,
  pendingReports: 52,
  flaggedReports: 18,
  resolvedReports: 21,
  avgResponseTime: '2.4 hrs',
  reportsByType: [
    { type: 'Flooding', count: 78 },
    { type: 'High Waves', count: 54 },
    { type: 'Storm Surge', count: 42 },
    { type: 'Coastal Erosion', count: 38 },
    { type: 'Abnormal Tide', count: 35 },
  ],
  reportsByRisk: [
    { level: 'High', count: 67 },
    { level: 'Medium', count: 98 },
    { level: 'Low', count: 82 },
  ],
  weeklyTrend: [
    { day: 'Mon', count: 32 },
    { day: 'Tue', count: 28 },
    { day: 'Wed', count: 45 },
    { day: 'Thu', count: 38 },
    { day: 'Fri', count: 52 },
    { day: 'Sat', count: 31 },
    { day: 'Sun', count: 21 },
  ],
  topLocations: [
    { location: 'Mumbai, MH', count: 42 },
    { location: 'Chennai, TN', count: 38 },
    { location: 'Kolkata, WB', count: 31 },
    { location: 'Kochi, KL', count: 28 },
    { location: 'Visakhapatnam, AP', count: 24 },
  ],
};
