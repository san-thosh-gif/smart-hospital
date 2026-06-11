import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function OrganTransplant() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Organ Transplant</h1></div>
      </div>
      <div className="container py-8">
        <Card><CardHeader><CardTitle>Centralized platform for legal, clinical, and procedural documentation</CardTitle></CardHeader></Card>
      </div>
    </div>
  );
}
