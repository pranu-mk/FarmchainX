import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import { GlassCard } from "@/components/ui/glass-card";
import { Shield, Brain, Users, Globe } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Shield,
      title: "Transparency",
      description: "Every step from farm to fork is recorded and verifiable",
    },
    {
      icon: Brain,
      title: "Innovation",
      description: "Leveraging AI and blockchain for smarter agriculture",
    },
    {
      icon: Users,
      title: "Community",
      description: "Connecting all stakeholders in the supply chain",
    },
    {
      icon: Globe,
      title: "Sustainability",
      description: "Building a more sustainable and efficient food system",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-24 pb-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl font-bold mb-6 text-center">About FarmChainX</h1>
          
          <div className="space-y-12">
            <GlassCard className="p-8">
              <h2 className="font-serif text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                FarmChainX is revolutionizing agricultural traceability by connecting every stakeholder
                in the supply chain through transparent, AI-powered tracking. We believe consumers
                deserve to know the complete story of their food, from the farm where it was grown
                to the store where they purchase it.
              </p>
            </GlassCard>

            <div className="grid md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <GlassCard key={index} hover className="p-6">
                  <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-xl mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </GlassCard>
              ))}
            </div>

            <GlassCard className="p-8">
              <h2 className="font-serif text-3xl font-bold mb-4">How It Works</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">For Farmers</h3>
                  <p className="text-muted-foreground">
                    Register your crops, generate QR codes, and access AI-powered yield predictions
                    based on historical data and weather patterns.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">For Distributors</h3>
                  <p className="text-muted-foreground">
                    Track shipments in real-time, monitor environmental conditions, and receive
                    AI alerts for potential spoilage or quality issues.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">For Retailers</h3>
                  <p className="text-muted-foreground">
                    Verify product authenticity, manage inventory efficiently, and gain insights
                    into consumer preferences and trends.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">For Consumers</h3>
                  <p className="text-muted-foreground">
                    Simply scan a QR code to view the complete journey of your product, including
                    certifications, handling conditions, and farmer information.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
