import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function MortuaryRecords() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Mortuary Records</h1></div>
      </div>
      <div className="container py-8">
        <Card><CardHeader><CardTitle>Death Records & Autopsy Reports</CardTitle></CardHeader><CardContent><p>Secure storage of mortuary documentation</p></CardContent></Card>
      </div>
    </div>
  );
}
