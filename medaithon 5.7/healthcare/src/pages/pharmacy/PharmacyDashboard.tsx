import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pill, Package, ShoppingCart } from "lucide-react";

export default function PharmacyDashboard() {
  const navigate = useNavigate();

  const modules = [
    { icon: Package, title: "Medicine Inventory", desc: "Check stock availability", link: "/pharmacy/inventory" },
    { icon: ShoppingCart, title: "Dispense Medicine", desc: "Process UHID-based orders", link: "/pharmacy/dispense" },
    { icon: Pill, title: "Narcotics Medication Control & Record Management", desc: "Track, request, and dispense narcotic drugs", link: "/pharmacy/narcotics" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container">
          <h1 className="text-3xl font-bold mb-2">Pharmacy Portal</h1>
        </div>
      </div>
      <div className="container py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {modules.map((module, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate(module.link)}>
              <CardHeader>
                <module.icon className="h-12 w-12 text-primary mb-4" />
                <CardTitle>{module.title}</CardTitle>
                <CardDescription>{module.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">Access</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
