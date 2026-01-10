export interface ReportDetail {
  id: string;
  hazardType: string;
  originalText: string;
  originalLanguage: string;
  aiSummary: string;
  aiCategory: string;
  aiConfidence: number;
  riskLevel: 'low' | 'medium' | 'high';
  timeReported: string;
  reporterLocation: {
    lat: number;
    lng: number;
    text: string;
  };
  imageUrl?: string;
  status: 'pending' | 'verified' | 'flagged' | 'duplicate';
}

export const mockReportDetails: Record<string, ReportDetail> = {
  '1': {
    id: '1',
    hazardType: 'Flooding',
    originalText: 'पानी बहुत तेजी से बढ़ रहा है। सड़क पूरी तरह डूब गई है। कई गाड़ियां फंसी हुई हैं। कृपया तुरंत मदद भेजें।',
    originalLanguage: 'Hindi',
    aiSummary: 'Severe flooding reported near Mumbai coastal road. Water level rising rapidly with multiple vehicles stranded. Immediate evacuation and rescue assistance recommended. High priority response required.',
    aiCategory: 'Urban Flooding - Critical',
    aiConfidence: 94,
    riskLevel: 'high',
    timeReported: '2026-01-10T14:30:00Z',
    reporterLocation: {
      lat: 19.0760,
      lng: 72.8777,
      text: 'Marine Drive, Mumbai, Maharashtra',
    },
    imageUrl: '/flood-sample.jpg',
    status: 'pending',
  },
  '2': {
    id: '2',
    hazardType: 'Storm Surge',
    originalText: 'সুন্দরবনে ঝড়ের জলোচ্ছ্বাস দেখা যাচ্ছে। অনেক গ্রাম বিপদে আছে। জরুরি সাহায্য দরকার।',
    originalLanguage: 'Bengali',
    aiSummary: 'Major storm surge detected in Sundarbans delta region. Multiple villages at risk of inundation. Emergency response teams should be deployed immediately. Evacuation protocols recommended.',
    aiCategory: 'Storm Surge - Emergency',
    aiConfidence: 91,
    riskLevel: 'high',
    timeReported: '2026-01-10T14:18:00Z',
    reporterLocation: {
      lat: 22.5726,
      lng: 88.3639,
      text: 'Sundarbans, West Bengal',
    },
    status: 'pending',
  },
  '3': {
    id: '3',
    hazardType: 'High Waves',
    originalText: 'Marina Beach-ல் அலைகள் மிகவும் உயரமாக உள்ளன. நீச்சல் ஆபத்தானது.',
    originalLanguage: 'Tamil',
    aiSummary: 'Unusually high waves observed at Marina Beach, Chennai. Wave height approximately 3-4 meters above normal. Swimming and water activities should be prohibited. Lifeguard alert issued.',
    aiCategory: 'High Waves - Warning',
    aiConfidence: 87,
    riskLevel: 'medium',
    timeReported: '2026-01-10T14:05:00Z',
    reporterLocation: {
      lat: 13.0827,
      lng: 80.2707,
      text: 'Marina Beach, Chennai, Tamil Nadu',
    },
    status: 'pending',
  },
};

export function getReportById(id: string): ReportDetail {
  return mockReportDetails[id] || mockReportDetails['1'];
}
