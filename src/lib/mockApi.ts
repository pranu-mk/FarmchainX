// Mock API utilities for FarmChainX
// These will be replaced with real API calls when backend is connected

import { User, Crop, TraceEvent, AIInsight, mockUsers, mockCrops, mockTraceEvents, mockAIInsights } from './mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Auth mock
export const mockAuth = {
  currentUser: null as User | null,
  
  async login(email: string, password: string): Promise<User> {
    await delay(500);
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      this.currentUser = user;
      localStorage.setItem('fcx_user', JSON.stringify(user));
      return user;
    }
    throw new Error('Invalid credentials');
  },
  
  async logout(): Promise<void> {
    await delay(300);
    this.currentUser = null;
    localStorage.removeItem('fcx_user');
  },
  
  async getCurrentUser(): Promise<User | null> {
    const stored = localStorage.getItem('fcx_user');
    if (stored) {
      this.currentUser = JSON.parse(stored);
      return this.currentUser;
    }
    return null;
  },
  
  async register(name: string, email: string, password: string, role: User['role']): Promise<User> {
    await delay(500);
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      role,
    };
    this.currentUser = newUser;
    localStorage.setItem('fcx_user', JSON.stringify(newUser));
    return newUser;
  }
};

// Crops API mock
export const mockCropsApi = {
  async getCrops(farmerId?: string): Promise<Crop[]> {
    await delay(300);
    if (farmerId) {
      return mockCrops.filter(c => c.farmerId === farmerId);
    }
    return mockCrops;
  },
  
  async getCropById(id: string): Promise<Crop | undefined> {
    await delay(300);
    return mockCrops.find(c => c.id === id);
  },
  
  async createCrop(crop: Omit<Crop, 'id' | 'qrCode'>): Promise<Crop> {
    await delay(500);
    const newCrop: Crop = {
      ...crop,
      id: `CROP${Date.now()}`,
      qrCode: `FCX-CROP${Date.now()}-2025`,
    };
    return newCrop;
  },
  
  async updateCrop(id: string, updates: Partial<Crop>): Promise<Crop> {
    await delay(400);
    const crop = mockCrops.find(c => c.id === id);
    if (!crop) throw new Error('Crop not found');
    return { ...crop, ...updates };
  }
};

// Traceability API mock
export const mockTraceApi = {
  async getTraceEvents(cropId: string): Promise<TraceEvent[]> {
    await delay(400);
    return mockTraceEvents.filter(e => e.cropId === cropId);
  },
  
  async addTraceEvent(event: Omit<TraceEvent, 'id' | 'timestamp'>): Promise<TraceEvent> {
    await delay(500);
    const newEvent: TraceEvent = {
      ...event,
      id: `EVT${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    return newEvent;
  },
  
  async verifyCrop(qrCode: string): Promise<Crop | undefined> {
    await delay(400);
    return mockCrops.find(c => c.qrCode === qrCode);
  }
};

// AI Insights API mock
export const mockAIApi = {
  async getInsights(filters?: { type?: AIInsight['type'], severity?: AIInsight['severity'] }): Promise<AIInsight[]> {
    await delay(500);
    let insights = [...mockAIInsights];
    
    if (filters?.type) {
      insights = insights.filter(i => i.type === filters.type);
    }
    
    if (filters?.severity) {
      insights = insights.filter(i => i.severity === filters.severity);
    }
    
    return insights;
  },
  
  async predictYield(cropId: string): Promise<AIInsight> {
    await delay(800);
    return {
      id: `AI${Date.now()}`,
      type: 'yield-prediction',
      title: 'Yield Prediction Generated',
      description: 'AI analysis complete based on historical data and current conditions',
      confidence: 0.88,
      timestamp: new Date().toISOString(),
      recommendations: ['Monitor weather patterns', 'Maintain current care routine'],
    };
  }
};

// Analytics mock
export interface AnalyticsData {
  totalCrops: number;
  activeCrops: number;
  totalYield: number;
  avgQuality: number;
  recentScans: number;
  trendsData: { date: string; scans: number; yields: number }[];
}

export const mockAnalyticsApi = {
  async getDashboardStats(role: User['role']): Promise<AnalyticsData> {
    await delay(600);
    return {
      totalCrops: 24,
      activeCrops: 16,
      totalYield: 12500,
      avgQuality: 94.5,
      recentScans: 342,
      trendsData: [
        { date: '2025-10-13', scans: 45, yields: 850 },
        { date: '2025-10-14', scans: 52, yields: 920 },
        { date: '2025-10-15', scans: 48, yields: 880 },
        { date: '2025-10-16', scans: 61, yields: 1050 },
        { date: '2025-10-17', scans: 58, yields: 990 },
        { date: '2025-10-18', scans: 67, yields: 1100 },
        { date: '2025-10-19', scans: 71, yields: 1180 },
      ],
    };
  }
};
