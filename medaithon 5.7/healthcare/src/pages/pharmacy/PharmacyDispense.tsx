import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function PharmacyDispense() {
  const [uhid, setUhid] = useState("");

  const handleDispense = () => {
    toast.success("Medicines dispensed successfully!");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Dispense Medicine</h1></div>
      </div>
      <div className="container py-8">
        <Card>
          <CardHeader><CardTitle>Enter Patient UHID</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>UHID</Label>
              <Input value={uhid} onChange={(e) => setUhid(e.target.value)} placeholder="Enter UHID" />
            </div>
            <Button variant="hero" onClick={handleDispense}>Dispense Medicines</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
