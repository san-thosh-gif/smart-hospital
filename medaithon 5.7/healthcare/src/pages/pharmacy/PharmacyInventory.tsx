import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PharmacyInventory() {
  const medicines = [
    { name: "Paracetamol 500mg", stock: 5000, status: "Available" },
    { name: "Aspirin 75mg", stock: 3000, status: "Available" },
    { name: "Atorvastatin 10mg", stock: 500, status: "Low Stock" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Medicine Inventory</h1></div>
      </div>
      <div className="container py-8">
        <Input placeholder="Search medicines..." className="mb-6" />
        <div className="space-y-4">
          {medicines.map((med, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>{med.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Stock: {med.stock} units - {med.status}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
