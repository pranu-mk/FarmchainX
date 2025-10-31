// Mock data for FarmChainX

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'farmer' | 'distributor' | 'retailer' | 'consumer';
  avatar?: string;
}

export interface Crop {
  id: string;
  name: string;
  variety: string;
  farmerId: string;
  farmerName: string;
  plantedDate: string;
  harvestDate?: string;
  quantity: number;
  unit: string;
  status: 'planted' | 'growing' | 'harvested' | 'in-transit' | 'retail' | 'sold';
  qrCode: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  images: string[];
  certifications: string[];
}

export interface TraceEvent {
  id: string;
  cropId: string;
  timestamp: string;
  type: 'planted' | 'treated' | 'harvested' | 'packed' | 'shipped' | 'received' | 'stocked' | 'sold';
  actor: string;
  actorRole: string;
  location: string;
  details: string;
  documents?: string[];
  temperature?: number;
  humidity?: number;
}

export interface AIInsight {
  id: string;
  type: 'yield-prediction' | 'anomaly-detection' | 'consumer-trend' | 'spoilage-alert';
  title: string;
  description: string;
  confidence: number;
  timestamp: string;
  severity?: 'low' | 'medium' | 'high';
  recommendations?: string[];
}

// Mock users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Farmer',
    email: 'john@farmchainx.com',
    role: 'farmer',
  },
  {
    id: '2',
    name: 'Sarah Distributor',
    email: 'sarah@farmchainx.com',
    role: 'distributor',
  },
  {
    id: '3',
    name: 'Mike Retailer',
    email: 'mike@farmchainx.com',
    role: 'retailer',
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@farmchainx.com',
    role: 'admin',
  },
];

// Mock crops
export const mockCrops: Crop[] = [
  {
    id: 'CROP001',
    name: 'Organic Tomatoes',
    variety: 'Beefsteak',
    farmerId: '1',
    farmerName: 'John Farmer',
    plantedDate: '2025-08-15',
    harvestDate: '2025-10-10',
    quantity: 500,
    unit: 'kg',
    status: 'retail',
    qrCode: 'FCX-CROP001-2025',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: 'Green Valley Farm, Vermont'
    },
    images: ['/placeholder.svg'],
    certifications: ['USDA Organic', 'Non-GMO'],
  },
  {
    id: 'CROP002',
    name: 'Sweet Corn',
    variety: 'Golden Bantam',
    farmerId: '1',
    farmerName: 'John Farmer',
    plantedDate: '2025-09-01',
    quantity: 800,
    unit: 'kg',
    status: 'growing',
    qrCode: 'FCX-CROP002-2025',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: 'Green Valley Farm, Vermont'
    },
    images: ['/placeholder.svg'],
    certifications: ['USDA Organic'],
  },
];

// Mock trace events
export const mockTraceEvents: TraceEvent[] = [
  {
    id: 'EVT001',
    cropId: 'CROP001',
    timestamp: '2025-08-15T08:00:00Z',
    type: 'planted',
    actor: 'John Farmer',
    actorRole: 'farmer',
    location: 'Green Valley Farm, Vermont',
    details: 'Planted 500kg of organic tomato seeds in Field A3',
  },
  {
    id: 'EVT002',
    cropId: 'CROP001',
    timestamp: '2025-09-20T14:30:00Z',
    type: 'treated',
    actor: 'John Farmer',
    actorRole: 'farmer',
    location: 'Green Valley Farm, Vermont',
    details: 'Applied organic fertilizer and pest control',
    documents: ['organic-cert-2025.pdf'],
  },
  {
    id: 'EVT003',
    cropId: 'CROP001',
    timestamp: '2025-10-10T09:00:00Z',
    type: 'harvested',
    actor: 'John Farmer',
    actorRole: 'farmer',
    location: 'Green Valley Farm, Vermont',
    details: 'Harvested 480kg of organic tomatoes',
    temperature: 18,
  },
  {
    id: 'EVT004',
    cropId: 'CROP001',
    timestamp: '2025-10-11T06:00:00Z',
    type: 'packed',
    actor: 'Sarah Distributor',
    actorRole: 'distributor',
    location: 'Fresh Distribution Center, Boston',
    details: 'Packed and prepared for shipment to retailers',
    temperature: 4,
    humidity: 85,
  },
  {
    id: 'EVT005',
    cropId: 'CROP001',
    timestamp: '2025-10-12T15:00:00Z',
    type: 'received',
    actor: 'Mike Retailer',
    actorRole: 'retailer',
    location: 'Green Grocers, New York',
    details: 'Received shipment and quality verified',
    temperature: 5,
  },
  {
    id: 'EVT006',
    cropId: 'CROP001',
    timestamp: '2025-10-12T17:00:00Z',
    type: 'stocked',
    actor: 'Mike Retailer',
    actorRole: 'retailer',
    location: 'Green Grocers, New York',
    details: 'Placed on retail shelves with QR codes',
  },
];

// Mock AI insights
export const mockAIInsights: AIInsight[] = [
  {
    id: 'AI001',
    type: 'yield-prediction',
    title: 'High Yield Expected for Sweet Corn',
    description: 'Based on weather patterns and soil conditions, expect 15% higher yield than average for CROP002',
    confidence: 0.87,
    timestamp: '2025-10-18T10:00:00Z',
    severity: 'low',
    recommendations: [
      'Prepare additional storage capacity',
      'Consider early harvest if weather changes',
    ],
  },
  {
    id: 'AI002',
    type: 'anomaly-detection',
    title: 'Temperature Spike Detected',
    description: 'Unusual temperature increase detected in cold storage unit B',
    confidence: 0.92,
    timestamp: '2025-10-19T14:30:00Z',
    severity: 'high',
    recommendations: [
      'Check refrigeration system immediately',
      'Move perishable items to backup storage',
    ],
  },
  {
    id: 'AI003',
    type: 'consumer-trend',
    title: 'Organic Tomato Demand Increasing',
    description: 'Consumer scans show 40% increase in organic tomato interest this week',
    confidence: 0.85,
    timestamp: '2025-10-19T09:00:00Z',
    severity: 'low',
    recommendations: [
      'Increase organic tomato stock',
      'Promote organic certification prominently',
    ],
  },
];
