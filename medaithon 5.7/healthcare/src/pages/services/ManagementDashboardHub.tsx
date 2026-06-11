import { Navbar } from "@/components/Navbar";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

export default function ManagementDashboardHub() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="bg-gradient-hero text-white py-20">
        <div className="container">
          <h1 className="text-4xl font-bold">Management Dashboard</h1>
        </div>
      </div>
      <div className="container py-8 grid md:grid-cols-2 gap-6">
        <Link to="/services/quality-compliance">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Quality & Compliance</CardTitle>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/services/unified-operational-view">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Unified Operational View</CardTitle>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
