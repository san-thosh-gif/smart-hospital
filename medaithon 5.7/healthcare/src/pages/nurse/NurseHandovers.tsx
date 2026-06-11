import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function NurseHandovers() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Shift Handovers</h1></div>
      </div>
      <div className="container py-8">
        <Card>
          <CardHeader><CardTitle>Digital Care Logs</CardTitle></CardHeader>
          <CardContent><p>Shift handover notes and patient updates</p></CardContent>
        </Card>
      </div>
    </div>
  );
}
