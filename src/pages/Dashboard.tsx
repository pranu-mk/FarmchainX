import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { mockAuth, mockAnalyticsApi, mockCropsApi, mockAIApi } from "@/lib/mockApi";
import { User, Crop, AIInsight } from "@/lib/mockData";
import Navbar from "@/components/Layout/Navbar";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import {
  Leaf,
  Package,
  TrendingUp,
  AlertCircle,
  Plus,
  QrCode,
  BarChart3,
  Brain,
} from "lucide-react";
import { toast } from "sonner";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [crops, setCrops] = useState<Crop[]>([]);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [stats, setStats] = useState({
    totalCrops: 0,
    activeCrops: 0,
    totalYield: 0,
    avgQuality: 0,
  });

  useEffect(() => {
    const loadData = async () => {
      const currentUser = await mockAuth.getCurrentUser();
      if (!currentUser) {
        navigate("/login");
        return;
      }

      setUser(currentUser);

      // Load data based on role
      if (currentUser.role === 'farmer') {
        const farmerCrops = await mockCropsApi.getCrops(currentUser.id);
        setCrops(farmerCrops);
      } else {
        const allCrops = await mockCropsApi.getCrops();
        setCrops(allCrops);
      }

      const analyticsData = await mockAnalyticsApi.getDashboardStats(currentUser.role);
      setStats(analyticsData);

      const aiInsights = await mockAIApi.getInsights();
      setInsights(aiInsights.slice(0, 3));

      setLoading(false);
    };

    loadData();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </div>
    );
  }

  const getDashboardTitle = () => {
    switch (user?.role) {
      case 'farmer': return 'Farmer Dashboard';
      case 'distributor': return 'Distributor Dashboard';
      case 'retailer': return 'Retailer Dashboard';
      case 'admin': return 'Admin Dashboard';
      default: return 'Dashboard';
    }
  };

  const handleAddCrop = () => {
    toast.info("Add crop feature - connect to backend to enable");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24 pb-20">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold mb-2">{getDashboardTitle()}</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm text-muted-foreground">Total Crops</span>
            </div>
            <div className="text-3xl font-bold">{stats.totalCrops}</div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm text-muted-foreground">Active</span>
            </div>
            <div className="text-3xl font-bold">{stats.activeCrops}</div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm text-muted-foreground">Total Yield</span>
            </div>
            <div className="text-3xl font-bold">{stats.totalYield.toLocaleString()}kg</div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-sm text-muted-foreground">Avg Quality</span>
            </div>
            <div className="text-3xl font-bold">{stats.avgQuality}%</div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Crops Section */}
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">My Crops</h2>
                {user?.role === 'farmer' && (
                  <Button onClick={handleAddCrop} className="bg-gradient-hero text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Crop
                  </Button>
                )}
              </div>

              <div className="space-y-4">
                {crops.length > 0 ? (
                  crops.slice(0, 5).map((crop) => (
                    <div
                      key={crop.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Leaf className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{crop.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {crop.variety} • {crop.quantity}{crop.unit}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            crop.status === 'harvested'
                              ? 'bg-green-100 text-green-700'
                              : crop.status === 'growing'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}
                        >
                          {crop.status}
                        </span>
                        <Button variant="outline" size="sm">
                          <QrCode className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Leaf className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No crops yet. Add your first crop to get started!</p>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Insights */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Brain className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-semibold">AI Insights</h2>
              </div>

              <div className="space-y-4">
                {insights.map((insight) => (
                  <div
                    key={insight.id}
                    className="p-4 bg-muted/50 rounded-lg space-y-2"
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="font-medium text-sm">{insight.title}</h3>
                      {insight.severity && (
                        <AlertCircle
                          className={`w-4 h-4 ${
                            insight.severity === 'high'
                              ? 'text-red-500'
                              : insight.severity === 'medium'
                              ? 'text-orange-500'
                              : 'text-blue-500'
                          }`}
                        />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {insight.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-muted rounded-full h-1.5">
                        <div
                          className="bg-primary h-full rounded-full"
                          style={{ width: `${insight.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {Math.round(insight.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="p-6">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" onClick={handleAddCrop}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Crop
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <QrCode className="w-4 h-4 mr-2" />
                  Generate QR Code
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
