// src/pages/Login.tsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlassCard } from "@/components/ui/glass-card";
import { Sprout } from "lucide-react";
// Remove mockAuth import: import { mockAuth } from "@/lib/mockApi";
import { toast } from "sonner";
import Navbar from "@/components/Layout/Navbar";

// Define your backend API URL (replace with environment variable in a real app)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // --- Replace mockAuth call with fetch ---
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Throw an error with the message from the backend, or a default one
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }
      // --- End of fetch replacement ---

      // Assuming the backend returns { message: string, user: User, token: string } on success
      const { user, token } = data;

      // Store the token (e.g., in localStorage) for future authenticated requests
      localStorage.setItem('authToken', token);
      // Optional: Store basic user info if needed frequently, but avoid storing sensitive data
      localStorage.setItem('fcx_user', JSON.stringify(user)); // Storing user might be useful for display

      toast.success(`Welcome back, ${user.name}!`);
      navigate("/dashboard"); // Redirect to dashboard after successful login

    } catch (error) {
      console.error("Login failed:", error);
      // Display specific error from backend if available, otherwise generic message
      toast.error(error instanceof Error ? error.message : "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex w-16 h-16 bg-gradient-hero rounded-xl items-center justify-center mb-4">
              <Sprout className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-serif text-3xl font-bold mb-2">Welcome Back</h1>
            <p className="text-muted-foreground">Sign in to access your dashboard</p>
          </div>

          <GlassCard className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading} // Disable input while loading
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading} // Disable input while loading
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-hero text-white"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
              </Button>

              {/* Removed demo credentials hint as it's now using the backend */}
              {/* <div className="text-center text-sm text-muted-foreground">
                 <p className="mb-2">Demo credentials:</p>
                 <p>john@farmchainx.com (Farmer)</p>
                 <p>admin@farmchainx.com (Admin)</p>
              </div> */}

              <div className="text-center text-sm">
                <span className="text-muted-foreground">Don't have an account? </span>
                <Link to="/register" className={`text-primary hover:underline font-medium ${loading ? 'pointer-events-none opacity-50' : ''}`}>
                  Join Network
                </Link>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}