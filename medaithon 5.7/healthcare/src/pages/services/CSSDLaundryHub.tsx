import { Navbar } from "@/components/Navbar";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

export default function CSSDLaundryHub() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="bg-gradient-hero text-white py-20">
        <div className="container">
          <h1 className="text-4xl font-bold">CSSD & Laundry Services</h1>
        </div>
      </div>
      <div className="container py-8 grid md:grid-cols-2 gap-6">
        <Link to="/services/cssd">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>CSSD (Central Sterile Supply Dept)</CardTitle>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/services/laundry">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>Laundry Services</CardTitle>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
