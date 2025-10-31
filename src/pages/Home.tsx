import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import {
  Sprout,
  Shield,
  Brain,
  QrCode,
  TrendingUp,
  Users,
  Package,
  Store,
  Leaf,
  ArrowRight,
} from "lucide-react";
import heroImage from "@/assets/hero-farmer.jpg";
import vintageImage from "@/assets/vintage-farmer.jpg";
import produceImage from "@/assets/fresh-produce.jpg";
import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description: "Predictive analytics for yield optimization and quality assurance",
    },
    {
      icon: Shield,
      title: "Blockchain Ready",
      description: "Immutable records ensuring complete transparency",
    },
    {
      icon: QrCode,
      title: "QR Traceability",
      description: "Scan to view complete farm-to-fork journey",
    },
    {
      icon: TrendingUp,
      title: "Real-time Analytics",
      description: "Monitor trends, yields, and consumer preferences",
    },
  ];

  const roles = [
    {
      icon: Leaf,
      title: "Farmers",
      description: "Manage crops, generate QR codes, and access AI yield predictions",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Package,
      title: "Distributors",
      description: "Track shipments, monitor conditions, and prevent spoilage",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Store,
      title: "Retailers",
      description: "Verify authenticity, manage inventory, and understand trends",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: Users,
      title: "Consumers",
      description: "Scan QR codes to trace complete product journey",
      color: "from-orange-500 to-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-5" />
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="font-serif text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                From Farm to Fork,
                <span className="text-primary block">Transparency Unlocked</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                FarmChainX connects every step of the agricultural supply chain with AI-driven
                insights and blockchain-ready traceability. Know your food's story.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-hero text-white"
                  onClick={() => navigate("/register")}
                >
                  <span className="inline-flex items-center">
                    Join Network
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </span>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/trace">Trace a Product</Link>
                </Button>
              </div>
            </div>

            <div className="relative animate-slide-in-right">
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src={heroImage}
                  alt="Modern farmer using technology"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-xl overflow-hidden shadow-card animate-float">
                <img
                  src={vintageImage}
                  alt="Heritage farming"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4">
              Powered by Innovation
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Combining cutting-edge AI with agricultural expertise to revolutionize food traceability
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <GlassCard
                key={index}
                hover
                className="p-6 space-y-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-xl">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4">
              Built for Every Stakeholder
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tailored dashboards and tools for each role in the supply chain
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role, index) => (
              <GlassCard
                key={index}
                hover
                className="p-6 space-y-4 group cursor-pointer"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${role.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <role.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-xl">{role.title}</h3>
                <p className="text-muted-foreground text-sm">{role.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <GlassCard className="p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <img
                src={produceImage}
                alt="Fresh produce"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 space-y-6">
              <h2 className="font-serif text-4xl font-bold">
                Ready to Transform Your Supply Chain?
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Join thousands of farmers, distributors, and retailers building a more transparent food system
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg" className="bg-gradient-hero text-white">
                  <Link to="/register">Get Started</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </div>
  );
}
