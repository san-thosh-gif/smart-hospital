import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export default function CSSDManagement() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">CSSD Workflow Management</h1></div>
      </div>
      <div className="container py-8">
        <Card><CardHeader><CardTitle>Sterilization tracking, deliveries, and audit reports</CardTitle></CardHeader></Card>
      </div>
    </div>
  );
}
