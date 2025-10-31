import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/ui/glass-card";
import { QrCode, Search, MapPin, Calendar, User, Package, CheckCircle } from "lucide-react";
import { mockTraceApi, mockCropsApi } from "@/lib/mockApi";
import { Crop, TraceEvent } from "@/lib/mockData";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import { toast } from "sonner";

export default function Trace() {
  const [qrCode, setQrCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [crop, setCrop] = useState<Crop | null>(null);
  const [events, setEvents] = useState<TraceEvent[]>([]);

  const handleTrace = async () => {
    if (!qrCode.trim()) {
      toast.error("Please enter a QR code");
      return;
    }

    setLoading(true);
    try {
      const foundCrop = await mockTraceApi.verifyCrop(qrCode);
      if (foundCrop) {
        setCrop(foundCrop);
        const traceEvents = await mockTraceApi.getTraceEvents(foundCrop.id);
        setEvents(traceEvents);
        toast.success("Product verified!");
      } else {
        toast.error("Product not found. Try: FCX-CROP001-2025");
        setCrop(null);
        setEvents([]);
      }
    } catch (error) {
      toast.error("Failed to trace product");
    } finally {
      setLoading(false);
    }
  };

  const getEventIcon = (type: TraceEvent['type']) => {
    switch (type) {
      case 'planted': return '🌱';
      case 'treated': return '💧';
      case 'harvested': return '🌾';
      case 'packed': return '📦';
      case 'shipped': return '🚚';
      case 'received': return '✅';
      case 'stocked': return '🏪';
      case 'sold': return '🛒';
      default: return '📍';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-24 pb-20">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex w-16 h-16 bg-gradient-hero rounded-xl items-center justify-center mb-4">
            <QrCode className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-serif text-4xl font-bold mb-4">Trace Your Product</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Enter a QR code to view the complete farm-to-fork journey of your product
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <GlassCard className="p-6">
            <div className="flex gap-4">
              <Input
                placeholder="Enter QR code (e.g., FCX-CROP001-2025)"
                value={qrCode}
                onChange={(e) => setQrCode(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTrace()}
                className="flex-1"
              />
              <Button
                onClick={handleTrace}
                disabled={loading}
                className="bg-gradient-hero text-white"
              >
                <Search className="w-4 h-4 mr-2" />
                {loading ? "Tracing..." : "Trace"}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Try demo code: <span className="font-mono font-semibold">FCX-CROP001-2025</span>
            </p>
          </GlassCard>
        </div>

        {/* Results */}
        {crop && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            {/* Product Info */}
            <GlassCard className="p-8">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Package className="w-12 h-12 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="font-serif text-3xl font-bold mb-2">{crop.name}</h2>
                      <p className="text-muted-foreground">Variety: {crop.variety}</p>
                    </div>
                    <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                      Verified ✓
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">From:</span> {crop.farmerName}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Location:</span> {crop.location.address}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Planted:</span>{' '}
                        {new Date(crop.plantedDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">
                        <span className="text-muted-foreground">Quantity:</span> {crop.quantity}{crop.unit}
                      </span>
                    </div>
                  </div>

                  {crop.certifications.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {crop.certifications.map((cert, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>

            {/* Timeline */}
            <GlassCard className="p-8">
              <h3 className="font-serif text-2xl font-bold mb-8">Journey Timeline</h3>
              
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent" />

                <div className="space-y-8">
                  {events.map((event, idx) => (
                    <div key={event.id} className="relative flex gap-6" style={{ animationDelay: `${idx * 100}ms` }}>
                      {/* Timeline dot */}
                      <div className="relative z-10">
                        <div className="w-16 h-16 bg-white border-4 border-primary rounded-full flex items-center justify-center text-2xl shadow-lg">
                          {getEventIcon(event.type)}
                        </div>
                      </div>

                      {/* Event content */}
                      <div className="flex-1 pb-8">
                        <div className="bg-muted/50 rounded-lg p-6 hover:bg-muted transition-colors">
                          <div className="flex items-start justify-between mb-3">
                            <h4 className="font-semibold text-lg capitalize">
                              {event.type.replace('-', ' ')}
                            </h4>
                            <span className="text-sm text-muted-foreground">
                              {new Date(event.timestamp).toLocaleString()}
                            </span>
                          </div>
                          
                          <p className="text-sm mb-3">{event.details}</p>
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {event.actor}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {event.location}
                            </div>
                            {event.temperature && (
                              <div className="flex items-center gap-1">
                                🌡️ {event.temperature}°C
                              </div>
                            )}
                            {event.humidity && (
                              <div className="flex items-center gap-1">
                                💧 {event.humidity}%
                              </div>
                            )}
                          </div>

                          {event.documents && event.documents.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-border">
                              <p className="text-xs text-muted-foreground mb-2">Documents:</p>
                              <div className="flex gap-2 flex-wrap">
                                {event.documents.map((doc, i) => (
                                  <span
                                    key={i}
                                    className="px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                                  >
                                    📄 {doc}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
