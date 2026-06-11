import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { BarChart3, Users, DollarSign, Activity } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Admin Dashboard</h1></div>
      </div>
      <div className="container py-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card><CardHeader><Users className="h-8 w-8 text-primary" /><CardTitle>2,543</CardTitle><CardDescription>Total Patients</CardDescription></CardHeader></Card>
        <Card><CardHeader><Activity className="h-8 w-8 text-primary" /><CardTitle>156</CardTitle><CardDescription>Active Cases</CardDescription></CardHeader></Card>
        <Card><CardHeader><DollarSign className="h-8 w-8 text-primary" /><CardTitle>₹12.5L</CardTitle><CardDescription>Revenue (Month)</CardDescription></CardHeader></Card>
        <Card><CardHeader><BarChart3 className="h-8 w-8 text-primary" /><CardTitle>95%</CardTitle><CardDescription>Bed Occupancy</CardDescription></CardHeader></Card>
      </div>
    </div>
  );
}
