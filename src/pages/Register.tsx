// src/pages/Register.tsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GlassCard } from "@/components/ui/glass-card";
import { Sprout } from "lucide-react";
// Remove mockAuth import: import { mockAuth } from "@/lib/mockApi";
import { User } from "@/lib/mockData"; // Keep User type if needed elsewhere, or define locally
import { toast } from "sonner";
import Navbar from "@/components/Layout/Navbar";

// Define your backend API URL (replace with environment variable in a real app)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<User['role']>('farmer'); // Assuming User type defines roles
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // --- Replace mockAuth call with fetch ---
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password, role }),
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
      localStorage.setItem('fcx_user', JSON.stringify(user)); // Storing user might be useful for display, depends on your needs

      toast.success(`Account created! Welcome, ${user.name}`);
      navigate("/dashboard"); // Redirect to dashboard after successful registration

    } catch (error) {
      console.error("Registration failed:", error);
      // Display specific error from backend if available, otherwise generic message
      toast.error((error instanceof Error ? error.message : "Registration failed. Please try again."));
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
            <h1 className="font-serif text-3xl font-bold mb-2">Join FarmChainX</h1>
            <p className="text-muted-foreground">Become part of the transparent food network</p>
          </div>

          <GlassCard className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={loading} // Disable input while loading
                />
              </div>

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
                  minLength={6} // Add basic password length validation if desired
                  required
                  disabled={loading} // Disable input while loading
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">I am a</Label>
                <Select
                    value={role}
                    onValueChange={(val) => setRole(val as User['role'])}
                    disabled={loading} // Disable select while loading
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="farmer">Farmer</SelectItem>
                    <SelectItem value="distributor">Distributor</SelectItem>
                    <SelectItem value="retailer">Retailer</SelectItem>
                    <SelectItem value="consumer">Consumer</SelectItem>
                    {/* Add admin role if self-registration is allowed */}
                    {/* <SelectItem value="admin">Admin</SelectItem> */}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-hero text-white"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create Account"}
              </Button>

              <div className="text-center text-sm">
                <span className="text-muted-foreground">Already have an account? </span>
                <Link to="/login" className={`text-primary hover:underline font-medium ${loading ? 'pointer-events-none opacity-50' : ''}`}>
                  Sign In
                </Link>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}