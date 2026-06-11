import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function InsuranceClaims() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero text-white py-8">
        <div className="container"><h1 className="text-3xl font-bold">Insurance & Claims Management</h1></div>
      </div>
      <div className="container py-8">
        <Card><CardHeader><CardTitle>Online Insurance Portal</CardTitle></CardHeader><CardContent><p>Secure insurance claim processing</p><Button variant="hero" className="mt-4">File Claim Online</Button></CardContent></Card>
      </div>
    </div>
  );
}
